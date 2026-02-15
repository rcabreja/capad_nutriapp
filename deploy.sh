#!/bin/bash
# Deployment script for NutriApp

SERVER="capadpi@10.0.0.47"  
PASSWORD="8890"
REMOTE_DIR="~/capad_nutriapp"

echo "Step 1: Transferring files..."
scp -o StrictHostKeyChecking=no nutriapp.tar.gz ${SERVER}:~/

echo "Step 2: Extracting and deploying..."
ssh -o StrictHostKeyChecking=no ${SERVER} << 'ENDSSH'
cd ~
rm -rf capad_nutriapp
mkdir -p capad_nutriapp
cd capad_nutriapp
tar -xzf ~/nutriapp.tar.gz
echo "Step 3: Starting Docker containers..."
docker-compose down 2>/dev/null || true
docker-compose up -d --build
echo "Step 4: Checking deployment status..."
docker-compose ps
docker-compose logs --tail=20
ENDSSH

echo "Deployment complete!"
