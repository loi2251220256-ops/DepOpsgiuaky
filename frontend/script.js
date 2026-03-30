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
      <!-- Student Info and App Info Cards -->
      <div class="student-info-container">
        <!-- Student Information Card -->
        <div class="student-info-card">
          <h3>🎓 Thông Tin Sinh Viên</h3>
          <div class="info-item">
            <span class="label">Họ và Tên</span>
            <span class="value">${data.student_info.name}</span>
          </div>
          <div class="info-item">
            <span class="label">Mã Số Sinh Viên</span>
            <span class="value">${data.student_info.student_id}</span>
          </div>
          <div class="info-item">
            <span class="label">Lớp</span>
            <span class="value">${data.student_info.class}</span>
          </div>
        </div>

        <!-- App Information Card -->
        <div class="app-info-card">
          <h3>📱 Thông Tin Ứng Dụng</h3>
          <p><span class="label">App Name:</span> ${data.app_name}</p>
          <p><span class="label">Version:</span> ${data.version}</p>
          <p><span class="label">Description:</span> ${data.description}</p>
          <p><span class="label">Author:</span> ${data.author}</p>
          <p><span class="label">Class:</span> ${data.class}</p>
        </div>
      </div>

      <!-- API Endpoints Table -->
      <div class="endpoints-section">
        <h3>🔗 API Endpoints</h3>
        <table class="endpoints-table">
          <thead>
            <tr>
              <th>Method</th>
              <th>Path</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
    `;
    
    data.endpoints.forEach(endpoint => {
      const methodClass = endpoint.method.toLowerCase();
      infoHTML += `
        <tr>
          <td><span class="method ${methodClass}">${endpoint.method}</span></td>
          <td><span class="path">${endpoint.path}</span></td>
          <td>${endpoint.description}</td>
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
    appInfo.innerHTML = `<p style="color: #e74c3c; text-align: center; padding: 20px;">Error loading application info: ${error.message}</p>`;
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
