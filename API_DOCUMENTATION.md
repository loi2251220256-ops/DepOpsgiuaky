# API Documentation

## Base URL
```
http://localhost:3000
```

## Endpoints

### 1. Health Check
**Endpoint:** `GET /health`

**Description:** Check if the API server is running and healthy.

**Response:**
```json
{
  "status": "ok"
}
```

**Status Code:** 200 OK

---

### 2. About / Application Info
**Endpoint:** `GET /about`

**Description:** Get detailed information about the application.

**Response:**
```json
{
  "app_name": "DevOps-Mini-App",
  "version": "1.0.0",
  "description": "DevOps Mini Project - Backend API",
  "author": "DevOps Team",
  "class": "C5",
  "endpoints": [...]
}
```

**Status Code:** 200 OK

---

### 3. Get All Students
**Endpoint:** `GET /api/students`

**Description:** Retrieve all students from the database.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Nguyễn Văn A",
    "email": "nguyenvana@example.com",
    "class": "C5"
  },
  {
    "id": 2,
    "name": "Trần Thị B",
    "email": "tranthib@example.com",
    "class": "C5"
  }
]
```

**Status Code:** 200 OK

---

### 4. Create New Student
**Endpoint:** `POST /api/students`

**Description:** Add a new student to the database.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Phạm Văn C",
  "email": "phamvanc@example.com",
  "class": "C5"
}
```

**Response:**
```json
{
  "id": 3,
  "name": "Phạm Văn C",
  "email": "phamvanc@example.com",
  "class": "C5"
}
```

**Status Code:** 201 Created

**Error Response (400):**
```json
{
  "error": "Name and email are required"
}
```

---

### 5. Update Student
**Endpoint:** `PUT /api/students/:id`

**Description:** Update an existing student's information.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Phạm Văn C Updated",
  "email": "phamvanc.updated@example.com",
  "class": "C5"
}
```

**Response:**
```json
{
  "id": 3,
  "name": "Phạm Văn C Updated",
  "email": "phamvanc.updated@example.com",
  "class": "C5"
}
```

**Status Code:** 200 OK

---

## Testing with cURL

### Health Check
```bash
curl -X GET http://localhost:3000/health
```

### Get About Info
```bash
curl -X GET http://localhost:3000/about
```

### Get All Students
```bash
curl -X GET http://localhost:3000/api/students
```

### Create Student
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Nguyễn Văn Test",
    "email": "test@example.com",
    "class": "C5"
  }'
```

### Update Student
```bash
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Nguyễn Văn A Updated",
    "email": "nguyenvana.updated@example.com",
    "class": "C5"
  }'
```

---

## Environment Variables

### Backend (.env)
```
PORT=3000
APP_NAME=DevOps-Mini-App
DB_HOST=mysql
DB_USER=root
DB_PASSWORD=root
DB_NAME=devops_db
NODE_ENV=development
```

---

## Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error |

---

## Notes

- All endpoints return JSON format
- CORS is enabled for cross-origin requests
- Database operations are logged
- Health check should return status 200 for successful server operation

---

**Last Updated:** March 30, 2024
