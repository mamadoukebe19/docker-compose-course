#!/bin/bash

echo "🚀 Démarrage de MediConnect..."

# Vérifier si Docker est installé
if ! command -v docker &> /dev/null; then
    echo "❌ Docker n'est pas installé. Veuillez l'installer d'abord."
    exit 1
fi

# Vérifier si Docker Compose est installé
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose n'est pas installé. Veuillez l'installer d'abord."
    exit 1
fi

# Construire et démarrer les services
echo "📦 Construction des images Docker..."
docker-compose build

echo "🔄 Démarrage des services..."
docker-compose up -d

echo "⏳ Attente du démarrage des services..."
sleep 10

# Vérifier que les services sont en cours d'exécution
if docker-compose ps | grep -q "Up"; then
    echo "✅ MediConnect est maintenant en cours d'exécution !"
    echo ""
    echo "🌐 Accès aux services :"
    echo "   Frontend: http://localhost:3000"
    echo "   Backend API: http://localhost:8000"
    echo "   Documentation API: http://localhost:8000/docs"
    echo ""
    echo "📋 Pour voir les logs : docker-compose logs -f"
    echo "🛑 Pour arrêter : docker-compose down"
else
    echo "❌ Erreur lors du démarrage des services"
    docker-compose logs
fi