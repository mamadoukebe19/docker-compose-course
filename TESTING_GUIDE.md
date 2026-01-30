# 🏥 MediConnect - Guide de Test Local

## 📋 Analyse du Projet

**MediConnect** est une plateforme de santé numérique sénégalaise avec :

### 🏗️ Architecture
- **Backend**: FastAPI (Python) - Port 8000
- **Frontend**: React + Material-UI - Port 3000  
- **Database**: PostgreSQL - Port 5432
- **Notifications**: AWS SNS intégré

### 🔧 Services Docker
1. **postgres**: Base de données avec données d'initialisation
2. **backend**: API FastAPI avec authentification JWT
3. **frontend**: Interface React responsive

---

## 🚀 Test Local - Étapes Rapides

### 1. Prérequis
```bash
# Vérifier Docker
docker --version
docker-compose --version
```

### 2. Navigation
```bash
cd containers/docker-compose/mediconnect
```

### 3. Démarrage Rapide
```bash
# Option 1: Script automatique
chmod +x scripts/start.sh
./scripts/start.sh

# Option 2: Commandes manuelles
docker-compose up --build -d
```

### 4. Vérification des Services
```bash
# Voir les conteneurs
docker-compose ps

# Voir les logs
docker-compose logs -f
```

---

## 🌐 Accès aux Services

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:3000 | Interface utilisateur |
| **Backend API** | http://localhost:8000 | API REST |
| **API Docs** | http://localhost:8000/docs | Documentation Swagger |
| **Database** | localhost:5432 | PostgreSQL |

---

## 🧪 Tests Fonctionnels

### 1. Test de l'API Backend
```bash
# Santé de l'API
curl http://localhost:8000/

# Documentation interactive
open http://localhost:8000/docs
```

### 2. Test d'Inscription
```bash
curl -X POST "http://localhost:8000/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "full_name": "Test User",
    "role": "patient"
  }'
```

### 3. Test de Connexion
```bash
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 4. Test Frontend
- Ouvrir http://localhost:3000
- Tester l'inscription/connexion
- Naviguer dans les différentes pages

---

## 🔍 Débogage

### Vérifier les Logs
```bash
# Tous les services
docker-compose logs

# Service spécifique
docker-compose logs backend
docker-compose logs frontend
docker-compose logs postgres
```

### Problèmes Courants

#### Port déjà utilisé
```bash
# Changer les ports dans docker-compose.yml
ports:
  - "3001:3000"  # Frontend
  - "8001:8000"  # Backend
  - "5433:5432"  # PostgreSQL
```

#### Base de données non prête
```bash
# Attendre que PostgreSQL soit prêt
docker-compose logs postgres | grep "ready to accept connections"
```

#### Problème de build
```bash
# Rebuild complet
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

---

## 📊 Monitoring

### État des Services
```bash
# Statut des conteneurs
docker-compose ps

# Utilisation des ressources
docker stats

# Santé des services
curl http://localhost:8000/health
curl http://localhost:3000
```

### Base de Données
```bash
# Connexion à PostgreSQL
docker-compose exec postgres psql -U postgres -d mediconnect

# Voir les tables
\dt

# Quitter
\q
```

---

## 🛠️ Commandes Utiles

### Gestion des Services
```bash
# Démarrer
docker-compose up -d

# Arrêter
docker-compose down

# Redémarrer un service
docker-compose restart backend

# Voir les logs en temps réel
docker-compose logs -f backend
```

### Nettoyage
```bash
# Arrêter et supprimer
docker-compose down -v

# Nettoyer les images
docker system prune -f
```

---

## 🎯 Scénarios de Test

### Scénario 1: Utilisateur Patient
1. S'inscrire comme patient
2. Se connecter
3. Voir la liste des médecins
4. Prendre un rendez-vous
5. Consulter ses dossiers médicaux

### Scénario 2: Utilisateur Médecin
1. S'inscrire comme médecin
2. Se connecter
3. Voir ses rendez-vous
4. Créer un dossier médical
5. Envoyer une notification

### Scénario 3: API Testing
1. Tester tous les endpoints avec Swagger
2. Vérifier l'authentification JWT
3. Tester les permissions par rôle

---

## 🚨 Dépannage Rapide

### Service ne démarre pas
```bash
# Vérifier les erreurs
docker-compose logs [service-name]

# Redémarrer le service
docker-compose restart [service-name]
```

### Frontend ne charge pas
```bash
# Vérifier les variables d'environnement
docker-compose exec frontend env | grep REACT_APP

# Rebuild le frontend
docker-compose build frontend
```

### Backend API erreur
```bash
# Vérifier la connexion DB
docker-compose exec backend python -c "from database import engine; print('DB OK')"

# Vérifier les migrations
docker-compose exec postgres psql -U postgres -d mediconnect -c "\dt"
```

---

## ✅ Checklist de Test

- [ ] Services démarrent sans erreur
- [ ] Frontend accessible sur port 3000
- [ ] Backend API répond sur port 8000
- [ ] Documentation Swagger accessible
- [ ] Base de données initialisée
- [ ] Inscription utilisateur fonctionne
- [ ] Connexion utilisateur fonctionne
- [ ] Navigation entre pages OK
- [ ] API endpoints répondent
- [ ] Logs sans erreurs critiques

**🎉 Votre MediConnect est prêt pour les tests !**