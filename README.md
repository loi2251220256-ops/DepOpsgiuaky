# DevOps Mini Project

## I. Mục tiêu

- Làm việc với project thực tế từ GitHub
- Áp dụng DevOps cơ bản: Git, Environment Variables, Docker, Docker Compose
- Triển khai hệ thống gồm Backend + Frontend + Database

## II. Yêu cầu

Làm một nhân (một sinh viên 1 bài)

### 1. Tạo project

**Cách 1:** Clone từ GitHub:
- Repo public
- Có Backend + Frontend + Database

**Cách 2:** Tự tạo trên Local, phải có tối thiểu:
- Backend: ≥ 2 API (GET + POST/PUT)
- Frontend: hiển thị dữ liệu từ backend, có tương tác (form/button)
- Database: lưu trữ dữ liệu thực (bất buộc)

### 2. Git

**2.1. Tạo repository riêng**
- Có commit history
- ≥ 5 commit
- message rõ ràng

**2.2. Có commit history:**
- ≥ 5 commit
- message rõ ràng

**2.3. Có ít nhất 3 branch (main/master, develop, feature)**

### 3. Tính năng ứng dụng

**3.1. Trang thông tin cá nhân**
- Trang chủ:
  - Tên sinh viên
  - Mã số sinh viên
  - Lớp
  - Cần ảnh chup màn hình trang này khi app đang chạy

**3.2. Health Check**
- Endpoint: `/health`
- Trả về:
  ```json
  {
    "status": "ok"
  }
  ```

**3.3. Environment Variables**
- Phải sử dụng .env:
  - PORT
  - DB_HOST / DB_URL
  - APP_NAME

### 4. Database

- Ứng dụng sử dụng database:
  - MySQL / PostgreSQL / MongoDB / ...
  - Không được dùng dữ liệu hard-code

### 5. Docker

- Phải có Dockerfile cho:
  - Backend
  - Frontend
  - Database chạy container riêng

### 6. Docker Compose

- Phải có file docker-compose.yml
- Yêu cầu:
  - Chạy được toàn bộ hệ thống:
    - Backend
    - Frontend

---

## III. Sản phẩm NỘP

### 1. File tài liệu (.pdf hoặc .docx):

**1.1. Cấu trúc file tài liệu:**
- Phần A: Thông tin chung
  - Thông tin sinh viên
  - Giới thiệu ứng dụng (mục đích, người dùng, phạm vi)
  - Tính năng
  - Use cases

- Phần B: Minh chứng
  - Link repository GitHub
  - Link Docker Hub
  - Ảnh chup:
    - Ảnh VSCode thể hiện lịch sử commit
    - Ảnh github.com thể hiện danh sách các branch
    - Ảnh Docker đã cài đặt xong các ứng dụng
    - Trang /about
    - Endpoint /health hoạt động

**1.2. CheckList**
- Có commit history
- Có BE + FE + DB
- Có /about (có thông tin sinh viên)
- Có /health
- Có .env và .env.example
- Có Dockerfile
- Có docker-compose
- Push Docker Hub

---

## IV. Cách chạy project

### Prerequisites
- Node.js và npm
- Docker & Docker Compose
- MySQL (nếu chạy local không dùng Docker)

### 1. Clone / Download project
```bash
git clone <repository-url>
cd devops-app
```

### 2. Setup Environment
```bash
# Copy .env.example to .env
cp backend/.env.example backend/.env
```

### 3. Chạy với Docker Compose (Recommended)
```bash
docker-compose up -d
```

Truy cập ứng dụng:
- Frontend: http://localhost:80
- Backend API: http://localhost:3000
- Health Check: http://localhost:3000/health

### 4. Chạy Local (không dùng Docker)

**Backend:**
```bash
cd backend
npm install
npm start
# Backend chạy tại http://localhost:3000
```

**Frontend:**
```bash
cd frontend
# Mở index.html với Live Server hoặc mở trực tiếp trong trình duyệt
```

**Database (MySQL):**
```bash
# Tạo database
mysql -u root -p < database/init.sql
```

---

## V. Project Structure

```
devops-app/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── .env.example
│   └── Dockerfile
├── frontend/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── nginx.conf
│   └── Dockerfile
├── database/
│   ├── init.sql
│   └── Dockerfile
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## VI. API Endpoints

### Health Check
```
GET /health
Response: { "status": "ok" }
```

### About (Information Page)
```
GET /about
Response: {
  "app_name": "DevOps-Mini-App",
  "version": "1.0.0",
  "description": "DevOps Mini Project - Backend API",
  "author": "DevOps Team",
  "class": "C5",
  "endpoints": [...]
}
```

### Get Students
```
GET /api/students
Response: [
  {
    "id": 1,
    "name": "Nguyễn Văn A",
    "email": "nguyenvana@example.com",
    "class": "C5"
  },
  ...
]
```

### Create Student
```
POST /api/students
Body: {
  "name": "Tên sinh viên",
  "email": "email@example.com",
  "class": "C5"
}
Response: {
  "id": 123,
  "name": "Tên sinh viên",
  "email": "email@example.com",
  "class": "C5"
}
```

### Update Student
```
PUT /api/students/:id
Body: {
  "name": "Tên sinh viên",
  "email": "email@example.com",
  "class": "C5"
}
```

---

## VII. Docker Commands

### Build Images
```bash
docker-compose build
```

### Start Services
```bash
docker-compose up -d
```

### Stop Services
```bash
docker-compose down
```

### View Logs
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql
```

### Push to Docker Hub
```bash
docker tag devops-app-backend <username>/devops-app-backend:1.0
docker tag devops-app-frontend <username>/devops-app-frontend:1.0

docker push <username>/devops-app-backend:1.0
docker push <username>/devops-app-frontend:1.0
```

---

## VIII. Troubleshooting

### Frontend không kết nối được Backend
- Kiểm tra CORS configuration
- Kiểm tra Backend có chạy: `curl http://localhost:3000/health`
- Kiểm tra network trong Docker: `docker network ls`

### Database connection error
- Kiểm tra credentials trong .env
- Kiểm tra MySQL container chạy: `docker ps | grep mysql`
- Kiểm tra log: `docker logs devops_mysql`

### Port conflict
- Thay đổi port trong docker-compose.yml
- Kill process: `lsof -i :3000` hoặc `netstat -ano | findstr 3000`

---

## IX. Technologies

- **Backend:** Node.js, Express.js
- **Frontend:** HTML5, CSS3, JavaScript
- **Database:** MySQL 8.0
- **Containerization:** Docker, Docker Compose
- **Version Control:** Git

---

## X. Contact & Support

Dành cho mục đích học tập và thực hành DevOps.

---

**Last Updated:** March 30, 2024
