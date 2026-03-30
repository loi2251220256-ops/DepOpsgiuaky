# DevOps Mini Project - Setup Guide

## Quick Start

### Option 1: Using Docker Compose (Recommended)

#### Prerequisites
- Docker & Docker Compose installed
- Port 80, 3000, 3306 available

#### Steps
```bash
# Navigate to project directory
cd devops-app

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f
```

**Access:**
- Frontend: http://localhost:80 or http://localhost:8080
- Backend: http://localhost:3000
- Health Check: http://localhost:3000/health
- API About: http://localhost:3000/about

#### Stop Services
```bash
docker-compose down
```

---

### Option 2: Local Setup

#### Prerequisites
- Node.js (v16+) & npm
- MySQL 8.0 or later
- Port 3000, 5000 available

#### Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Start development server
npm start
```

Backend runs at: `http://localhost:3000`

#### Frontend Setup
```bash
cd frontend

# Option A: Using Python's built-in server
python -m http.server 5000

# Option B: Using Node.js http-server
npx http-server -p 5000

# Option C: Open index.html directly in browser
```

Frontend runs at: `http://localhost:5000` (if using server)

#### Database Setup
```bash
# Login to MySQL
mysql -u root -p

# Run initialization script
source database/init.sql;

# Verify
SELECT * FROM students;
```

---

## Project Structure

```
devops-app/
│
├── backend/                    # Node.js + Express API
│   ├── server.js              # Main server file
│   ├── package.json           # Dependencies
│   ├── .env                   # Environment variables (local)
│   ├── .env.example           # Example env file
│   ├── .dockerignore          # Docker ignore rules
│   └── Dockerfile             # Docker image definition
│
├── frontend/                  # Static website + Nginx
│   ├── index.html            # Main page
│   ├── styles.css            # Styling
│   ├── script.js             # Client-side logic
│   ├── nginx.conf            # Nginx configuration
│   ├── .dockerignore         # Docker ignore rules
│   └── Dockerfile            # Docker image definition
│
├── database/                  # MySQL Database
│   ├── init.sql              # Database initialization
│   └── Dockerfile            # Docker image definition
│
├── docker-compose.yml         # Docker Compose orchestration
├── .gitignore                # Git ignore rules
├── README.md                 # Project documentation
├── API_DOCUMENTATION.md      # API reference
└── SETUP.md                  # This file
```

---

## Key Files Explained

### Backend (server.js)
- **Routes:**
  - `GET /health` - Health check
  - `GET /about` - Application information
  - `GET /api/students` - List all students
  - `POST /api/students` - Create new student
  - `PUT /api/students/:id` - Update student

### Frontend (index.html)
- **Pages:**
  - Home - Application overview
  - About - App info from API
  - Student List - Dynamic list from API
  - Add Student - Form to create new student

### Database (init.sql)
- **Tables:**
  - `students` - Student records
  - `users` - User accounts (optional)
  - `logs` - Activity logging

---

## Environment Variables

### Backend (.env file)
```
PORT=3000                          # Server port
APP_NAME=DevOps-Mini-App          # Application name
DB_HOST=localhost                 # Database host
DB_USER=root                      # Database user
DB_PASSWORD=root                  # Database password
DB_NAME=devops_db                 # Database name
NODE_ENV=development              # Environment
```

### Frontend
Frontend reads Backend URL from `script.js`:
```javascript
const API_URL = 'http://localhost:3000';
```

---

## Docker Commands

### Build Images
```bash
# Build all services
docker-compose build

# Build specific service
docker-compose build backend
docker-compose build frontend
docker-compose build mysql
```

### Run Services
```bash
# Start in background
docker-compose up -d

# Start with logs displayed
docker-compose up

# Start specific service
docker-compose up -d backend
```

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql

# Last 50 lines
docker-compose logs --tail 50
```

### Stop Services
```bash
# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Stop specific service
docker-compose stop backend
```

### Check Container Status
```bash
# List running containers
docker-compose ps

# Inspect specific container
docker inspect devops_backend
```

---

## Docker Hub Deployment

### Prerequisites
- Docker Hub account
- Docker CLI logged in: `docker login`

### Push Images
```bash
# Tag images
docker tag devops-app-backend:latest <username>/devops-app-backend:1.0
docker tag devops-app-frontend:latest <username>/devops-app-frontend:1.0

# Push to registry
docker push <username>/devops-app-backend:1.0
docker push <username>/devops-app-frontend:1.0
```

### Pull and Run from Hub
```bash
# Create docker-compose-hub.yml with:
# image: <username>/devops-app-backend:1.0
# image: <username>/devops-app-frontend:1.0

docker-compose -f docker-compose-hub.yml up -d
```

---

## Troubleshooting

### Issue: Frontend can't connect to Backend

**Solution:**
1. Check Backend is running:
   ```bash
   curl http://localhost:3000/health
   ```

2. Check CORS is enabled in server.js:
   ```javascript
   app.use(cors());
   ```

3. Check API URL in script.js:
   ```javascript
   const API_URL = 'http://localhost:3000';
   ```

4. Check Docker network:
   ```bash
   docker network inspect devops_network
   ```

---

### Issue: Database connection error

**Solution:**
1. Check MySQL is running:
   ```bash
   docker ps | grep mysql
   ```

2. Verify credentials in .env:
   ```
   DB_HOST=mysql
   DB_USER=root
   DB_PASSWORD=root
   DB_NAME=devops_db
   ```

3. Check logs:
   ```bash
   docker logs devops_mysql
   ```

4. Test connection:
   ```bash
   docker exec devops_mysql mysql -u root -proot -e "SELECT 1;"
   ```

---

### Issue: Port already in use

**Solution:**
1. Find process using port:
   ```bash
   # Windows
   netstat -ano | findstr :3000
   
   # Linux/Mac
   lsof -i :3000
   ```

2. Kill process:
   ```bash
   # Windows
   taskkill /PID <PID> /F
   
   # Linux/Mac
   kill -9 <PID>
   ```

3. Change port in .env or docker-compose.yml

---

### Issue: Docker memory/resources

**Solution:**
```bash
# Check Docker stats
docker stats

# Restart Docker daemon
docker restart

# Clean up unused images
docker image prune -a
```

---

## Git Commands

### Initialize Repository
```bash
git init
git add .
git commit -m "Initial commit"
```

### Create Branches
```bash
# Create and switch to branch
git checkout -b develop
git checkout -b feature/user-management

# List branches
git branch -a

# Switch branch
git checkout develop
```

### Commit Messages
```bash
# Good commit messages
git commit -m "feat: Add student management feature"
git commit -m "fix: Fix database connection issue"
git commit -m "docs: Update README with setup guide"
```

---

## Testing APIs

### Using cURL
```bash
# Health check
curl -X GET http://localhost:3000/health

# Get about info
curl -X GET http://localhost:3000/about

# Get students
curl -X GET http://localhost:3000/api/students

# Create student
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","class":"C5"}'
```

### Using Postman
1. Import endpoints from API_DOCUMENTATION.md
2. Set Base URL: http://localhost:3000
3. Test each endpoint

---

## Production Checklist

- [ ] Update .env with production values
- [ ] Set NODE_ENV=production in Backend
- [ ] Configure proper database
- [ ] Setup SSL/HTTPS
- [ ] Configure logging and monitoring
- [ ] Setup CI/CD pipeline
- [ ] Push images to Docker registry
- [ ] Configure health checks
- [ ] Setup backup strategy
- [ ] Document deployment process

---

## Support & Documentation

- **API Docs:** See `API_DOCUMENTATION.md`
- **Project Docs:** See `README.md`
- **Backend:** See `backend/server.js` comments
- **Frontend:** See `frontend/script.js` and `frontend/index.html`

---

**Last Updated:** March 30, 2024
