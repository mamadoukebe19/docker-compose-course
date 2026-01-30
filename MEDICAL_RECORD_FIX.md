# 🩺 Guide de Test - Création Dossier Médical

## ❌ **PROBLÈME IDENTIFIÉ**
**Erreur**: `patient_id` inexistant utilisé (ID: 56)
**Solution**: Utiliser les IDs corrects des patients existants

---

## 📋 **IDs Disponibles dans la Base**

### **Patients Disponibles**
```json
[{"id": 1, "name": "Test Patient", "email": "patient@mediconnect.sn"}]
```

### **Médecins Disponibles**
```json
[
  {"id": 1, "name": "Dr. Test Doctor", "speciality": "Généraliste"},
  {"id": 2, "name": "mamadou amadou kebe", "speciality": "Généraliste"},
  {"id": 3, "name": "Dr. Nouveau Medecin", "speciality": "Généraliste"}
]
```

---

## ✅ **Test Correct - Création Dossier Médical**

### **Étape 1: Connexion Médecin**
```bash
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "medecin@test.sn",
    "password": "medecin123"
  }'
```

### **Étape 2: Création Dossier (avec patient_id: 1)**
```bash
curl -X POST "http://localhost:8000/medical-records/" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer [VOTRE_TOKEN]" \
  -d '{
    "patient_id": 1,
    "diagnosis": "Hypertension artérielle",
    "prescription": "Amlodipine 5mg - 1 comprimé/jour",
    "notes": "Contrôle dans 1 mois"
  }'
```

**Résultat Attendu:**
```json
{"message": "Dossier médical créé avec succès", "record_id": X}
```

---

## 🔧 **Endpoints Utiles Ajoutés**

### **Lister les Patients**
```bash
curl "http://localhost:8000/appointments/patients"
```

### **Lister les Médecins**
```bash
curl "http://localhost:8000/appointments/doctors"
```

---

## ⚠️ **Erreurs Communes à Éviter**

1. **Patient ID inexistant**: Utiliser seulement `patient_id: 1`
2. **Token expiré**: Renouveler le token de connexion
3. **Rôle incorrect**: Seuls les médecins peuvent créer des dossiers
4. **Champs manquants**: `patient_id`, `diagnosis`, `prescription` sont requis

---

## 🎯 **Test Complet Fonctionnel**

```bash
# 1. Créer un nouveau médecin
curl -X POST "http://localhost:8000/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "docteur@exemple.sn",
    "password": "docteur123",
    "full_name": "Dr. Exemple",
    "phone": "+221701234570",
    "role": "doctor"
  }'

# 2. Se connecter
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "docteur@exemple.sn",
    "password": "docteur123"
  }'

# 3. Créer dossier médical (remplacer TOKEN)
curl -X POST "http://localhost:8000/medical-records/" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "patient_id": 1,
    "diagnosis": "Consultation générale",
    "prescription": "Repos et hydratation",
    "notes": "Patient en bonne santé"
  }'
```

---

## ✅ **SOLUTION**

**Le problème était l'utilisation d'un `patient_id` inexistant (56).**
**Utilisez toujours `patient_id: 1` qui correspond au patient existant.**

**🩺 Les médecins peuvent maintenant créer des dossiers médicaux sans erreur !**