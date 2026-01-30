from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
import models
from routers.auth import get_current_user
from pydantic import BaseModel
from datetime import datetime
from typing import List

router = APIRouter()

class AppointmentCreate(BaseModel):
    doctor_id: int
    appointment_date: datetime
    notes: str = ""

class AppointmentResponse(BaseModel):
    id: int
    patient_name: str
    doctor_name: str
    appointment_date: datetime
    status: str
    notes: str

@router.post("/")
def create_appointment(appointment: AppointmentCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    if current_user.role != "patient":
        raise HTTPException(status_code=403, detail="Seuls les patients peuvent prendre des rendez-vous")
    
    patient = db.query(models.Patient).filter(models.Patient.user_id == current_user.id).first()
    
    db_appointment = models.Appointment(
        patient_id=patient.id,
        doctor_id=appointment.doctor_id,
        appointment_date=appointment.appointment_date,
        notes=appointment.notes
    )
    db.add(db_appointment)
    db.commit()
    db.refresh(db_appointment)
    
    return {"message": "Rendez-vous créé avec succès", "appointment_id": db_appointment.id}

@router.get("/", response_model=List[AppointmentResponse])
def get_appointments(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    if current_user.role == "patient":
        # Les patients ne voient que leurs propres rendez-vous
        patient = db.query(models.Patient).filter(models.Patient.user_id == current_user.id).first()
        appointments = db.query(models.Appointment).filter(models.Appointment.patient_id == patient.id).all()
    elif current_user.role == "doctor":
        # Les médecins voient TOUS les rendez-vous
        appointments = db.query(models.Appointment).all()
    else:
        appointments = []
    
    result = []
    for apt in appointments:
        result.append(AppointmentResponse(
            id=apt.id,
            patient_name=apt.patient.user.full_name,
            doctor_name=apt.doctor.user.full_name,
            appointment_date=apt.appointment_date,
            status=apt.status,
            notes=apt.notes
        ))
    
    return result

@router.get("/doctors")
def get_doctors(db: Session = Depends(get_db)):
    doctors = db.query(models.Doctor).join(models.User).all()
    return [{"id": d.id, "name": d.user.full_name, "speciality": d.speciality} for d in doctors]

@router.get("/patients")
def get_patients(db: Session = Depends(get_db)):
    patients = db.query(models.Patient).join(models.User).all()
    return [{"id": p.id, "name": p.user.full_name, "email": p.user.email} for p in patients]