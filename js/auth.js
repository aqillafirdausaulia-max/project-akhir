// Demo Accounts
const DEMO_ACCOUNTS = {
    admin: {
        email: 'admin@example.com',
        password: 'admin123'
    },
    user: {
        email: 'user@example.com',
        password: 'user123'
    }
};

// Current Role
let currentRole = 'admin';

// Switch Role
function switchRole(role) {
    currentRole = role;
    
    const roleButtons = document.querySelectorAll('.role-btn');
    roleButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Update demo credentials display
    updateDemoCredentials();
}

// Update Demo Credentials Display
function updateDemoCredentials() {
    const credentialsEl = document.getElementById('demoCredentials');
    if (credentialsEl) {
        const account = DEMO_ACCOUNTS[currentRole];
        credentialsEl.innerHTML = `
            Email: <strong>${account.email}</strong><br>
            Password: <strong>${account.password}</strong>
        `;
    }
}

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    
    // Get the selected role from active button
    const activeRole = document.querySelector('.role-btn.active');
    const role = activeRole ? activeRole.textContent.includes('Admin') ? 'admin' : 'user' : currentRole;
    
    // Validate credentials
    const account = DEMO_ACCOUNTS[role];
    
    if (email === account.email && password === account.password) {
        // Login successful
        localStorage.setItem('currentUser', JSON.stringify({
            email: email,
            role: role
        }));
        
        // Redirect
        if (role === 'admin') {
            window.location.href = 'admin-dashboard.html';
        } else {
            window.location.href = 'user-dashboard.html';
        }
    } else {
        // Login failed
        errorMessage.textContent = 'Email atau password salah!';
        errorMessage.classList.add('show');
        setTimeout(() => {
            errorMessage.classList.remove('show');
        }, 3000);
    }
}

// Check Admin Auth
function checkAdminAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!user || user.role !== 'admin') {
        window.location.href = 'login.html';
    }
}

// Check User Auth
function checkUserAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!user || user.role !== 'user') {
        window.location.href = 'login.html';
    }
}

// Display User Greeting
function displayGreeting() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const greetingEl = document.getElementById('userGreeting');
    
    if (user && greetingEl) {
        const roleText = user.role === 'admin' ? 'Admin' : 'User';
        greetingEl.textContent = `Welcome, ${roleText}! (${user.email})`;
    }
}

// Logout
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Initialize on login page
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('loginForm')) {
        updateDemoCredentials();
    }
});
