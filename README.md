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
  - Tên sinh viên: Nguyễn Công Lợi
  - Mã số sinh viên: 2251220256
  - Lớp: 22CT2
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
  - Thông tin sinh viên: Nguyễn Công Lợi - 2251220256 - Lớp 22CT2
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
- Frontend: http://localhost:8082
- Backend API: http://localhost:3001
- Health Check: http://localhost:3001/health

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
  "student_info": {
    "name": "Nguyễn Công Lợi",
    "student_id": "2251220256",
    "class": "22CT2"
  },
  "author": "Nguyễn Công Lợi",
  "class": "22CT2",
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

## VII. Student Information

**Sinh viên thực hiện:**
- **Họ tên:** Nguyễn Công Lợi
- **Mã số SV:** 2251220256
- **Lớp:** 22CT2

---

**Last Updated:** March 30, 2026
