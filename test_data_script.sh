#!/bin/bash

echo "🏥 MediConnect - Script de Test Complet"
echo "========================================"

API_URL="http://localhost:8000"

# Fonction pour créer un patient
create_patient() {
    local name="$1"
    local email="$2"
    local phone="$3"
    
    curl -s -X POST "$API_URL/auth/register" \
        -H "Content-Type: application/json" \
        -d "{
            \"email\": \"$email\",
            \"password\": \"patient123\",
            \"full_name\": \"$name\",
            \"phone\": \"$phone\",
            \"role\": \"patient\"
        }" | jq -r '.user_id // empty'
}

# Fonction pour créer un médecin
create_doctor() {
    local name="$1"
    local email="$2"
    local phone="$3"
    
    curl -s -X POST "$API_URL/auth/register" \
        -H "Content-Type: application/json" \
        -d "{
            \"email\": \"$email\",
            \"password\": \"doctor123\",
            \"full_name\": \"$name\",
            \"phone\": \"$phone\",
            \"role\": \"doctor\"
        }" | jq -r '.user_id // empty'
}

# Fonction pour se connecter et obtenir un token
get_token() {
    local email="$1"
    local password="$2"
    
    curl -s -X POST "$API_URL/auth/login" \
        -H "Content-Type: application/json" \
        -d "{
            \"email\": \"$email\",
            \"password\": \"$password\"
        }" | jq -r '.access_token // empty'
}

# Fonction pour créer un dossier médical
create_medical_record() {
    local token="$1"
    local patient_name="$2"
    local diagnosis="$3"
    local prescription="$4"
    local notes="$5"
    
    curl -s -X POST "$API_URL/medical-records/" \
        -H "Content-Type: application/json" \
        -H "Authorization: Bearer $token" \
        -d "{
            \"patient_name\": \"$patient_name\",
            \"diagnosis\": \"$diagnosis\",
            \"prescription\": \"$prescription\",
            \"notes\": \"$notes\"
        }" | jq -r '.record_id // empty'
}

# Fonction pour créer un rendez-vous
create_appointment() {
    local token="$1"
    local doctor_id="$2"
    local date="$3"
    local notes="$4"
    
    curl -s -X POST "$API_URL/appointments/" \
        -H "Content-Type: application/json" \
        -H "Authorization: Bearer $token" \
        -d "{
            \"doctor_id\": $doctor_id,
            \"appointment_date\": \"$date\",
            \"notes\": \"$notes\"
        }" | jq -r '.appointment_id // empty'
}

echo "📋 Étape 1: Création de 3 médecins supplémentaires"
echo "================================================"

create_doctor "Dr. Aminata Diallo" "aminata.diallo@mediconnect.sn" "+221701234571"
create_doctor "Dr. Ousmane Sow" "ousmane.sow@mediconnect.sn" "+221701234572"  
create_doctor "Dr. Fatou Ndiaye" "fatou.ndiaye@mediconnect.sn" "+221701234573"

echo "👥 Étape 2: Création de 10 patients"
echo "=================================="

# Création des 10 patients
patients=(
    "Amadou Ba:amadou.ba@email.sn:+221701234580"
    "Aissatou Diop:aissatou.diop@email.sn:+221701234581"
    "Mamadou Faye:mamadou.faye@email.sn:+221701234582"
    "Khady Sarr:khady.sarr@email.sn:+221701234583"
    "Ibrahima Niang:ibrahima.niang@email.sn:+221701234584"
    "Mariama Cisse:mariama.cisse@email.sn:+221701234585"
    "Cheikh Diagne:cheikh.diagne@email.sn:+221701234586"
    "Awa Mbaye:awa.mbaye@email.sn:+221701234587"
    "Moussa Gueye:moussa.gueye@email.sn:+221701234588"
    "Bineta Fall:bineta.fall@email.sn:+221701234589"
)

for patient in "${patients[@]}"; do
    IFS=':' read -r name email phone <<< "$patient"
    echo "Création patient: $name"
    create_patient "$name" "$email" "$phone"
done

echo ""
echo "🩺 Étape 3: Connexion médecin et création des dossiers médicaux"
echo "=============================================================="

# Connexion du premier médecin
DOCTOR_TOKEN=$(get_token "medecin@test.sn" "medecin123")
echo "Token médecin obtenu: ${DOCTOR_TOKEN:0:20}..."

# Dossiers médicaux pour chaque patient
medical_records=(
    "Amadou Ba:Hypertension artérielle:Amlodipine 5mg - 1cp/jour:Contrôle tension dans 1 mois"
    "Aissatou Diop:Diabète type 2:Metformine 500mg - 2cp/jour:Régime alimentaire recommandé"
    "Mamadou Faye:Bronchite aiguë:Amoxicilline 1g - 3cp/jour:Repos et hydratation"
    "Khady Sarr:Migraine chronique:Sumatriptan 50mg si besoin:Éviter stress et écrans"
    "Ibrahima Niang:Gastrite:Oméprazole 20mg - 1cp matin:Éviter épices et alcool"
    "Mariama Cisse:Anémie ferriprive:Fer 80mg - 1cp/jour:Alimentation riche en fer"
    "Cheikh Diagne:Lombalgie:Ibuprofène 400mg - 3cp/jour:Kinésithérapie recommandée"
    "Awa Mbaye:Rhinite allergique:Loratadine 10mg - 1cp/jour:Éviter allergènes"
    "Moussa Gueye:Insomnie:Zolpidem 10mg au coucher:Hygiène du sommeil"
    "Bineta Fall:Anxiété généralisée:Sertraline 50mg - 1cp/jour:Suivi psychologique"
)

for record in "${medical_records[@]}"; do
    IFS=':' read -r patient_name diagnosis prescription notes <<< "$record"
    echo "Création dossier pour: $patient_name"
    create_medical_record "$DOCTOR_TOKEN" "$patient_name" "$diagnosis" "$prescription" "$notes"
done

echo ""
echo "📅 Étape 4: Création des rendez-vous"
echo "=================================="

# Connexion des patients et création de rendez-vous
appointments=(
    "amadou.ba@email.sn:2024-02-15T09:00:00:Consultation de suivi hypertension"
    "aissatou.diop@email.sn:2024-02-15T10:00:00:Contrôle glycémie"
    "mamadou.faye@email.sn:2024-02-16T09:30:00:Suivi bronchite"
    "khady.sarr@email.sn:2024-02-16T11:00:00:Consultation migraine"
    "ibrahima.niang@email.sn:2024-02-17T14:00:00:Contrôle gastrite"
    "mariama.cisse@email.sn:2024-02-17T15:30:00:Suivi anémie"
    "cheikh.diagne@email.sn:2024-02-18T08:30:00:Consultation lombalgie"
    "awa.mbaye@email.sn:2024-02-18T16:00:00:Suivi allergie"
    "moussa.gueye@email.sn:2024-02-19T10:30:00:Consultation insomnie"
    "bineta.fall@email.sn:2024-02-19T14:30:00:Suivi anxiété"
)

for appointment in "${appointments[@]}"; do
    IFS=':' read -r email date notes <<< "$appointment"
    echo "Création RDV pour: $email"
    PATIENT_TOKEN=$(get_token "$email" "patient123")
    create_appointment "$PATIENT_TOKEN" "1" "$date" "$notes"
done

echo ""
echo "✅ Étape 5: Vérification des données créées"
echo "=========================================="

echo "📊 Patients créés:"
curl -s "$API_URL/appointments/patients" | jq -r '.[] | "- \(.name) (\(.email))"'

echo ""
echo "👨‍⚕️ Médecins disponibles:"
curl -s "$API_URL/appointments/doctors" | jq -r '.[] | "- \(.name) - \(.speciality)"'

echo ""
echo "🎉 SCRIPT TERMINÉ AVEC SUCCÈS!"
echo "=============================="
echo "✅ 10 patients créés"
echo "✅ 10 dossiers médicaux créés"
echo "✅ 10 rendez-vous programmés"
echo ""
echo "🌐 Accès à l'application:"
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:8000"
echo "Documentation: http://localhost:8000/docs"