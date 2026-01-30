from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
import models
from routers.auth import get_current_user
from pydantic import BaseModel
from typing import List

router = APIRouter()

class MedicalRecordCreate(BaseModel):
    patient_name: str  # Changé de patient_id à patient_name
    diagnosis: str
    prescription: str
    notes: str = ""

class MedicalRecordResponse(BaseModel):
    id: int
    patient_name: str
    doctor_name: str
    diagnosis: str
    prescription: str
    notes: str
    created_at: str

@router.post("/")
def create_medical_record(record: MedicalRecordCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    if current_user.role != "doctor":
        raise HTTPException(status_code=403, detail="Seuls les médecins peuvent créer des dossiers médicaux")
    
    # Trouver le patient par son nom
    patient_user = db.query(models.User).filter(
        models.User.full_name == record.patient_name,
        models.User.role == "patient"
    ).first()
    
    if not patient_user:
        raise HTTPException(status_code=404, detail=f"Patient '{record.patient_name}' non trouvé")
    
    patient = db.query(models.Patient).filter(models.Patient.user_id == patient_user.id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Profil patient non trouvé")
    
    doctor = db.query(models.Doctor).filter(models.Doctor.user_id == current_user.id).first()
    if not doctor:
        raise HTTPException(status_code=404, detail="Profil médecin non trouvé")
    
    db_record = models.MedicalRecord(
        patient_id=patient.id,
        doctor_id=doctor.id,
        diagnosis=record.diagnosis,
        prescription=record.prescription,
        notes=record.notes
    )
    db.add(db_record)
    db.commit()
    db.refresh(db_record)
    
    return {"message": "Dossier médical créé avec succès", "record_id": db_record.id, "patient_name": record.patient_name}

@router.get("/", response_model=List[MedicalRecordResponse])
def get_medical_records(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    if current_user.role == "patient":
        # Les patients ne voient que leurs propres dossiers
        patient = db.query(models.Patient).filter(models.Patient.user_id == current_user.id).first()
        records = db.query(models.MedicalRecord).filter(models.MedicalRecord.patient_id == patient.id).all()
    elif current_user.role == "doctor":
        # Les médecins voient TOUS les dossiers médicaux
        records = db.query(models.MedicalRecord).all()
    else:
        records = []
    
    result = []
    for record in records:
        result.append(MedicalRecordResponse(
            id=record.id,
            patient_name=record.patient.user.full_name,
            doctor_name=record.doctor.user.full_name,
            diagnosis=record.diagnosis,
            prescription=record.prescription,
            notes=record.notes,
            created_at=record.created_at.isoformat()
        ))
    
    return result