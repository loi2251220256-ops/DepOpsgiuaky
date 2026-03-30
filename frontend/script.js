const API_URL = ''; // Use relative URLs through Nginx proxy

// Initialize app on page load
document.addEventListener('DOMContentLoaded', () => {
  checkHealth();
  setInterval(checkHealth, 30000); // Check health every 30 seconds
});

// Check API Health
async function checkHealth() {
  try {
    const response = await fetch(`${API_URL}/health`);
    const data = await response.json();
    
    if (data.status === 'ok') {
      updateHealthStatus(true);
    } else {
      updateHealthStatus(false);
    }
  } catch (error) {
    console.error('Health check error:', error);
    updateHealthStatus(false);
  }
}

function updateHealthStatus(isHealthy) {
  const statusDot = document.getElementById('healthStatus');
  const statusText = document.getElementById('healthText');
  
  if (isHealthy) {
    statusDot.classList.add('healthy');
    statusText.textContent = 'Healthy ✓';
    statusText.style.color = '#27ae60';
  } else {
    statusDot.classList.remove('healthy');
    statusText.textContent = 'Disconnected ✗';
    statusText.style.color = '#e74c3c';
  }
}

// Show/Hide Pages
function showPage(pageName) {
  // Hide all pages
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));
  
  // Show selected page
  const selectedPage = document.getElementById(pageName);
  if (selectedPage) {
    selectedPage.classList.add('active');
  }

  // Update nav active state
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => link.classList.remove('active'));
  event.target.classList.add('active');

  // Load page-specific data
  if (pageName === 'about') {
    loadAboutInfo();
  } else if (pageName === 'students') {
    loadStudentsList();
  }
}

// Load About Information with Student Info
async function loadAboutInfo() {
  const appInfo = document.getElementById('appInfo');
  try {
    const response = await fetch(`/about`);
    const data = await response.json();
    
    let infoHTML = `
      <div class="student-info-box">
        <h3>🎓 Thông tin sinh viên</h3>
        <p><span class="label">Họ tên:</span> ${data.student_info.name}</p>
        <p><span class="label">Mã số sinh viên:</span> ${data.student_info.student_id}</p>
        <p><span class="label">Lớp:</span> ${data.student_info.class}</p>
      </div>

      <div style="padding: 20px 0;">
        <p><span class="label">App Name:</span> ${data.app_name}</p>
        <p><span class="label">Version:</span> ${data.version}</p>
        <p><span class="label">Description:</span> ${data.description}</p>
        <p><span class="label">Author:</span> ${data.author}</p>
        
        <h3 style="margin-top: 20px; color: #2c3e50;">Available Endpoints:</h3>
        <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
          <thead>
            <tr style="background: #ecf0f1;">
              <th style="border: 1px solid #bdc3c7; padding: 10px; text-align: left;">Method</th>
              <th style="border: 1px solid #bdc3c7; padding: 10px; text-align: left;">Path</th>
              <th style="border: 1px solid #bdc3c7; padding: 10px; text-align: left;">Description</th>
            </tr>
          </thead>
          <tbody>
    `;
    
    data.endpoints.forEach(endpoint => {
      infoHTML += `
        <tr>
          <td style="border: 1px solid #bdc3c7; padding: 10px; font-weight: bold; color: #3498db;">${endpoint.method}</td>
          <td style="border: 1px solid #bdc3c7; padding: 10px; font-family: monospace;">${endpoint.path}</td>
          <td style="border: 1px solid #bdc3c7; padding: 10px;">${endpoint.description}</td>
        </tr>
      `;
    });
    
    infoHTML += `
          </tbody>
        </table>
      </div>
    `;
    
    appInfo.innerHTML = infoHTML;
  } catch (error) {
    appInfo.innerHTML = `<p style="color: #e74c3c;">Error loading application info: ${error.message}</p>`;
  }
}

// Load Students List
async function loadStudentsList() {
  const studentsList = document.getElementById('studentsList');
  try {
    const response = await fetch(`/api/students`);
    const students = await response.json();
    
    if (students.length === 0) {
      studentsList.innerHTML = '<p>No students found.</p>';
      return;
    }
    
    let studentsHTML = '';
    students.forEach(student => {
      studentsHTML += `
        <div class="student-card">
          <h3>${student.name}</h3>
          <p><span class="label">ID:</span> ${student.id}</p>
          <p><span class="label">Email:</span> ${student.email}</p>
          <p><span class="label">Class:</span> ${student.class}</p>
        </div>
      `;
    });
    
    studentsList.innerHTML = studentsHTML;
  } catch (error) {
    studentsList.innerHTML = `<p style="color: #e74c3c;">Error loading students: ${error.message}</p>`;
  }
}

// Handle Form Submit
async function handleFormSubmit(event) {
  event.preventDefault();
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const studentClass = document.getElementById('class').value.trim() || 'C5';
  
  if (!name || !email) {
    showFormMessage('Please fill in all required fields', 'error');
    return;
  }
  
  try {
    const response = await fetch(`/api/students`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name,
        email,
        class: studentClass
      })
    });
    
    if (response.status === 201) {
      const data = await response.json();
      showFormMessage(`✓ Student added successfully! ID: ${data.id}`, 'success');
      document.getElementById('studentForm').reset();
      
      // Reload students list if it's visible
      setTimeout(() => {
        loadStudentsList();
      }, 1500);
    } else {
      showFormMessage('Failed to add student. Please try again.', 'error');
    }
  } catch (error) {
    showFormMessage(`Error: ${error.message}`, 'error');
  }
}

function showFormMessage(message, type) {
  const messageDiv = document.getElementById('formMessage');
  messageDiv.textContent = message;
  messageDiv.className = `message ${type}`;
  
  if (type === 'success') {
    setTimeout(() => {
      messageDiv.className = 'message';
    }, 3000);
  }
}
