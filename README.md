# MediConnect - Plateforme de Santé Numérique

## Description
MediConnect est une application web pour une startup MedTech sénégalaise offrant :
- Prise de rendez-vous en ligne avec des médecins
- Accès aux dossiers médicaux numériques
- Notifications pour prescriptions médicales (SMS/Email via AWS SNS)

## Stack Technologique
- **Backend**: FastAPI (Python)
- **Frontend**: React avec Material-UI
- **Base de données**: PostgreSQL
- **Authentification**: JWT
- **Notifications**: AWS SNS
- **Containerisation**: Docker + Docker Compose

## Installation et Démarrage

### Prérequis
- Docker et Docker Compose installés
- Compte AWS (pour les notifications)

### Configuration
1. Clonez le projet
2. Configurez les variables d'environnement AWS dans `docker-compose.yml`
3. Lancez l'application :

```bash
docker-compose up --build
```

### Accès aux services
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- Documentation API: http://localhost:8000/docs
- Base de données: localhost:5432

## Plan de Développement MVP

### Phase 1: Infrastructure de base (Semaine 1)
- [x] Configuration Docker
- [x] Base de données PostgreSQL
- [x] API FastAPI avec authentification JWT
- [x] Interface React de base

### Phase 2: Authentification et utilisateurs (Semaine 2)
- [x] Système d'inscription/connexion
- [x] Gestion des rôles (patient/médecin)
- [ ] Profils utilisateurs
- [ ] Validation des médecins

### Phase 3: Rendez-vous (Semaine 3)
- [x] Création de rendez-vous
- [x] Liste des médecins disponibles
- [ ] Calendrier interactif
- [ ] Gestion des créneaux horaires
- [ ] Annulation/modification de rendez-vous

### Phase 4: Dossiers médicaux (Semaine 4)
- [x] Création de dossiers par les médecins
- [x] Consultation des dossiers par les patients
- [ ] Upload de documents médicaux
- [ ] Historique médical complet
- [ ] Partage sécurisé entre médecins

### Phase 5: Notifications (Semaine 5)
- [x] Intégration AWS SNS
- [x] Rappels de prescriptions
- [x] Confirmations de rendez-vous
- [ ] Notifications push
- [ ] Personnalisation des préférences

### Phase 6: Tests et déploiement (Semaine 6)
- [ ] Tests unitaires et d'intégration
- [ ] Tests de sécurité
- [ ] Optimisation des performances
- [ ] Documentation utilisateur
- [ ] Déploiement en production

## Sécurité
- Authentification JWT avec refresh tokens
- Hachage des mots de passe avec bcrypt
- Validation des données avec Pydantic
- CORS configuré pour le frontend
- Variables d'environnement pour les secrets

## API Endpoints

### Authentification
- POST `/auth/register` - Inscription
- POST `/auth/login` - Connexion

### Rendez-vous
- GET `/appointments/` - Liste des rendez-vous
- POST `/appointments/` - Créer un rendez-vous
- GET `/appointments/doctors` - Liste des médecins

### Dossiers médicaux
- GET `/medical-records/` - Liste des dossiers
- POST `/medical-records/` - Créer un dossier

### Notifications
- POST `/notifications/send-prescription-reminder` - Rappel prescription
- POST `/notifications/appointment-confirmation` - Confirmation RDV

## Contribution
1. Fork le projet
2. Créez une branche feature
3. Committez vos changements
4. Poussez vers la branche
5. Ouvrez une Pull Request