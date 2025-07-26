from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
import models
from routers.auth import get_current_user
from pydantic import BaseModel
import boto3
import os

router = APIRouter()

class NotificationRequest(BaseModel):
    message: str
    phone_number: str = ""
    email: str = ""

def send_sms(phone_number: str, message: str):
    try:
        sns = boto3.client('sns',
            aws_access_key_id=os.getenv('AWS_ACCESS_KEY_ID'),
            aws_secret_access_key=os.getenv('AWS_SECRET_ACCESS_KEY'),
            region_name=os.getenv('AWS_REGION', 'us-east-1')
        )
        
        response = sns.publish(
            PhoneNumber=phone_number,
            Message=message
        )
        return {"success": True, "message_id": response['MessageId']}
    except Exception as e:
        return {"success": False, "error": str(e)}

def send_email(email: str, subject: str, message: str):
    try:
        sns = boto3.client('sns',
            aws_access_key_id=os.getenv('AWS_ACCESS_KEY_ID'),
            aws_secret_access_key=os.getenv('AWS_SECRET_ACCESS_KEY'),
            region_name=os.getenv('AWS_REGION', 'us-east-1')
        )
        
        # Pour l'email via SNS, vous devez d'abord créer un topic et confirmer l'abonnement
        response = sns.publish(
            TopicArn=f"arn:aws:sns:{os.getenv('AWS_REGION', 'us-east-1')}:123456789012:mediconnect-notifications",
            Subject=subject,
            Message=message
        )
        return {"success": True, "message_id": response['MessageId']}
    except Exception as e:
        return {"success": False, "error": str(e)}

@router.post("/send-prescription-reminder")
def send_prescription_reminder(notification: NotificationRequest, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    if current_user.role != "doctor":
        raise HTTPException(status_code=403, detail="Seuls les médecins peuvent envoyer des rappels")
    
    results = []
    
    if notification.phone_number:
        sms_result = send_sms(notification.phone_number, f"Rappel MediConnect: {notification.message}")
        results.append({"type": "SMS", "result": sms_result})
    
    if notification.email:
        email_result = send_email(notification.email, "Rappel de prescription - MediConnect", notification.message)
        results.append({"type": "Email", "result": email_result})
    
    return {"message": "Notifications envoyées", "results": results}

@router.post("/appointment-confirmation")
def send_appointment_confirmation(appointment_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    appointment = db.query(models.Appointment).filter(models.Appointment.id == appointment_id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Rendez-vous non trouvé")
    
    message = f"Confirmation de rendez-vous MediConnect: {appointment.appointment_date.strftime('%d/%m/%Y à %H:%M')} avec Dr. {appointment.doctor.user.full_name}"
    
    # Envoyer SMS au patient
    sms_result = send_sms(appointment.patient.user.phone, message)
    
    return {"message": "Confirmation envoyée", "result": sms_result}