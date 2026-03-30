# DEPLOYMENT.md

## Deployment Guide

### Prerequisites
- Docker & Docker Compose
- Git
- Docker Hub account (for image registry)
- Linux/Windows Server with Docker installed

---

## Step 1: Prepare for Deployment

### 1.1 Update Configuration Files

**Backend (.env for production):**
```env
PORT=3000
APP_NAME=DevOps-Mini-App-Production
DB_HOST=mysql.example.com
DB_USER=prod_user
DB_PASSWORD=<secure_password>
DB_NAME=devops_db_prod
NODE_ENV=production
```

### 1.2 Update docker-compose.yml

Add production settings:
```yaml
version: '3.8'
services:
  backend:
    ...
    environment:
      NODE_ENV: production
    restart: always
    
  frontend:
    ...
    restart: always
    
  mysql:
    ...
    environment:
      MYSQL_ROOT_PASSWORD: <secure_password>
    restart: always
```

---

## Step 2: Build Docker Images

```bash
# Build all services
docker-compose build

# Verify builds
docker images | grep devops

# Output should show:
# devops-app-backend     latest    <ID>   <date>
# devops-app-frontend    latest    <ID>   <date>
# mysql                  8.0       <ID>   <date>
```

---

## Step 3: Push to Docker Registry

### Option A: Docker Hub

```bash
# Login to Docker Hub
docker login

# Tag images
docker tag devops-app-backend:latest <username>/devops-app-backend:1.0.0
docker tag devops-app-frontend:latest <username>/devops-app-frontend:1.0.0

# Push images
docker push <username>/devops-app-backend:1.0.0
docker push <username>/devops-app-frontend:1.0.0

# Verify
docker images | grep <username>/devops
```

### Option B: Private Registry

```bash
# Tag for private registry
docker tag devops-app-backend:latest registry.example.com/devops-app-backend:1.0.0

# Push
docker push registry.example.com/devops-app-backend:1.0.0
```

---

## Step 4: Deploy to Server

### Method 1: SSH to Server and Clone

```bash
# SSH to server
ssh user@production-server.com

# Clone repository
git clone https://github.com/username/devops-app.git
cd devops-app

# Update .env with production values
vi backend/.env

# Update docker-compose.yml with image registry
vi docker-compose.yml

# Start services
docker-compose up -d

# View logs
docker-compose logs -f
```

### Method 2: Automated Deployment Script

Create `deploy.sh`:
```bash
#!/bin/bash

# Variables
REPO_URL="https://github.com/username/devops-app.git"
APP_DIR="/opt/devops-app"
REGISTRY="<username>"

# Pull latest code
cd $APP_DIR
git pull origin main

# Build images
docker-compose build

# Push to registry
docker push $REGISTRY/devops-app-backend:1.0.0
docker push $REGISTRY/devops-app-frontend:1.0.0

# Deploy
docker-compose down
docker-compose up -d

# Health check
sleep 10
curl -f http://localhost:3000/health || exit 1

echo "Deployment successful!"
```

Run script:
```bash
chmod +x deploy.sh
./deploy.sh
```

---

## Step 5: Verify Deployment

```bash
# Check running containers
docker-compose ps

# Output:
# NAME              STATUS          PORTS
# devops_backend    Up 2 minutes    0.0.0.0:3000->3000/tcp
# devops_frontend   Up 2 minutes    0.0.0.0:80->80/tcp
# devops_mysql      Up 2 minutes    0.0.0.0:3306->3306/tcp

# Test endpoints
curl -f http://production-server.com:3000/health
curl -f http://production-server.com/about

# View logs
docker-compose logs backend | tail -20
```

---

## Step 6: Setup Monitoring

### Container Health Checks

status are already defined in docker-compose.yml:

```yaml
healthcheck:
  test: ["CMD", "wget", "--quiet", "--tries=1", "--spider", "http://localhost:3000/health"]
  interval: 30s
  timeout: 10s
  retries: 3
```

### Log Aggregation

```bash
# View combined logs
docker-compose logs --tail 100

# Stream logs
docker-compose logs -f

# Export logs
docker-compose logs > deployment.log
```

### Monitor Resource Usage

```bash
# Real-time stats
docker stats

# Memory usage
docker stats --no-stream | grep devops
```

---

## Step 7: Backup Strategy

### Database Backup

```bash
# Create backup
docker exec devops_mysql mysqldump -u root -proot devops_db > backup.sql

# Restore from backup
docker exec -i devops_mysql mysql -u root -proot devops_db < backup.sql

# Automated daily backup
# Add to crontab:
0 2 * * * docker exec devops_mysql mysqldump -u root -proot devops_db > /backups/devops_db_$(date +\%Y\%m\%d).sql
```

### Volume Backup

```bash
# Backup MySQL data volume
docker run --rm -v devops-app_mysql_data:/data -v /backup:/backup alpine tar czf /backup/mysql_data.tar.gz /data

# Restore volume
docker run --rm -v devops-app_mysql_data:/data -v /backup:/backup alpine tar xzf /backup/mysql_data.tar.gz -C /data
```

---

## Step 8: Scaling (Optional)

### Load Balancing with Nginx

Create `nginx-lb.conf`:
```nginx
upstream backend {
    server backend-1:3000;
    server backend-2:3000;
    server backend-3:3000;
}

server {
    listen 80;
    location / {
        proxy_pass http://backend;
    }
}
```

### Multiple Backend Instances

```bash
# Scale backend service
docker-compose up -d --scale backend=3

# Nginx will distribute requests
```

---

## Step 9: SSL/HTTPS Setup

### Using Let's Encrypt with Certbot

```bash
# Install certbot
sudo apt-get install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot certonly --standalone -d yourdomain.com

# Update docker-compose.yml to mount certificates
volumes:
  - /etc/letsencrypt:/etc/letsencrypt:ro
```

### Update Nginx Configuration

```nginx
server {
    listen 443 ssl http2;
    
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    # Redirect HTTP to HTTPS
}

server {
    listen 80;
    return 301 https://$server_name$request_uri;
}
```

---

## Rollback Procedure

### If deployment fails:

```bash
# Stop current deployment
docker-compose down

# Pull previous version
git checkout <previous-commit>

# Start previous version
docker-compose up -d

# Verify
curl http://localhost:3000/health
```

---

## CI/CD Integration (GitHub Actions Example)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Build images
      run: docker-compose build
    
    - name: Push to registry
      run: |
        echo ${{ secrets.DOCKER_PASSWORD }} | docker login -u ${{ secrets.DOCKER_USERNAME }} --password-stdin
        docker push myusername/devops-app-backend:1.0.0
        docker push myusername/devops-app-frontend:1.0.0
    
    - name: Deploy to server
      uses: appleboy/ssh-action@master
      with:
        host: ${{ secrets.SERVER_HOST }}
        username: ${{ secrets.SERVER_USER }}
        key: ${{ secrets.SERVER_KEY }}
        script: |
          cd /opt/devops-app
          git pull origin main
          docker-compose down
          docker-compose up -d
```

---

## Troubleshooting Deployment

### Issue: Services won't start

```bash
# Check logs
docker-compose logs

# Validate docker-compose.yml
docker-compose config

# Rebuild images
docker-compose build --no-cache

# Prune system
docker system prune -a
```

### Issue: Database connection failed

```bash
# Check MySQL container
docker exec devops_mysql mysql -u root -proot -e "SELECT 1;"

# Check network connectivity
docker exec devops_backend ping mysql

# Restart MySQL
docker-compose restart mysql
```

### Issue: Ports already in use

```bash
# Check port usage
sudo netstat -tulpn | grep LISTEN

# Change ports in docker-compose.yml or kill processes
sudo lsof -i :80
sudo kill -9 <PID>
```

---

## Performance Tuning

### Database Optimization

```sql
-- Create indexes
CREATE INDEX idx_student_email ON students(email);
CREATE INDEX idx_student_class ON students(class);

-- Check query performance
EXPLAIN SELECT * FROM students WHERE email = 'test@example.com';
```

### Container Resource Limits

```yaml
services:
  backend:
    ...
    deploy:
      resources:
        limits:
          cpus: '1'
          memory: 512M
        reservations:
          cpus: '0.5'
          memory: 256M
```

### Caching Strategy

Add Redis for caching:

```yaml
redis:
  image: redis:alpine
  ports:
    - "6379:6379"
```

---

**Last Updated:** March 30, 2024
