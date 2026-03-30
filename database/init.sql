-- Create database
CREATE DATABASE IF NOT EXISTS devops_db;
USE devops_db;

-- Create students table
CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  class VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO students (name, email, class) VALUES
('Nguyễn Văn A', 'nguyenvana@example.com', 'C5'),
('Trần Thị B', 'tranthib@example.com', 'C5'),
('Phạm Văn C', 'phamvanc@example.com', 'C5'),
('Hoàng Minh D', 'hoangminhd@example.com', 'C5'),
('Đinh Thị E', 'dinhthe@example.com', 'C5');

-- Create users table for authentication (optional)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create logs table for tracking
CREATE TABLE IF NOT EXISTS logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  action VARCHAR(100) NOT NULL,
  description TEXT,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Select all students to verify
SELECT * FROM students;
