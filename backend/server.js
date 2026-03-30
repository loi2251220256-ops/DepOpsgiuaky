require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'DevOps-Mini-App';

// Routes
// Health Check - Endpoint: /health
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok'
  });
});

// About Page - Endpoint: /about
app.get('/about', (req, res) => {
  res.status(200).json({
    app_name: APP_NAME,
    version: '1.0.0',
    description: 'DevOps Mini Project - Backend API',
    student_info: {
      name: 'Nguyễn Công Lợi',
      student_id: '2251220256',
      class: '22CT2'
    },
    author: 'Nguyễn Công Lợi',
    class: '22CT2',
    endpoints: [
      {
        method: 'GET',
        path: '/health',
        description: 'Health check endpoint'
      },
      {
        method: 'GET',
        path: '/about',
        description: 'Application information page'
      },
      {
        method: 'GET',
        path: '/api/students',
        description: 'Get list of students'
      }
    ]
  });
});

// API Endpoints - Get Students
app.get('/api/students', (req, res) => {
  const students = [
    {
      id: 1,
      name: 'Nguyễn Văn A',
      email: 'nguyenvana@example.com',
      class: 'C5'
    },
    {
      id: 2,
      name: 'Trần Thị B',
      email: 'tranthib@example.com',
      class: 'C5'
    },
    {
      id: 3,
      name: 'Phạm Văn C',
      email: 'phamvanc@example.com',
      class: 'C5'
    }
  ];
  res.status(200).json(students);
});

// Health Check POST
app.post('/api/students', (req, res) => {
  const { name, email, class: studentClass } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({
      error: 'Name and email are required'
    });
  }

  const newStudent = {
    id: Date.now(),
    name,
    email,
    class: studentClass || 'C5'
  };

  res.status(201).json(newStudent);
});

// PUT endpoint
app.put('/api/students/:id', (req, res) => {
  const { id } = req.params;
  const { name, email, class: studentClass } = req.body;

  const updatedStudent = {
    id: parseInt(id),
    name: name || 'Unknown',
    email: email || 'unknown@example.com',
    class: studentClass || 'C5'
  };

  res.status(200).json(updatedStudent);
});

// Server
app.listen(PORT, () => {
  console.log(`✓ Server is running on http://localhost:${PORT}`);
  console.log(`✓ App Name: ${APP_NAME}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV}`);
});
