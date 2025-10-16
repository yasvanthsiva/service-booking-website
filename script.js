// DOM Elements
const signinCard = document.getElementById('signin-card');
const signupCard = document.getElementById('signup-card');
const signinForm = document.getElementById('signin-form');
const signupForm = document.getElementById('signup-form');
const showSignup = document.getElementById('show-signup');
const showSignin = document.getElementById('show-signin');
const signinMessage = document.getElementById('signin-message');
const signupMessage = document.getElementById('signup-message');

// API Base URL
const API_BASE = 'http://localhost:8080/api';

// Toggle between Sign In and Sign Up forms
showSignup.addEventListener('click', () => {
    signinCard.style.display = 'none';
    signupCard.style.display = 'block';
});

showSignin.addEventListener('click', () => {
    signupCard.style.display = 'none';
    signinCard.style.display = 'block';
});

// Handle Sign Up
signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm').value;
    
    // Validation
    if (password !== confirmPassword) {
        showMessage(signupMessage, 'Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage(signupMessage, 'Password must be at least 6 characters', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password })
        });
        
        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('token', data.token);
            localStorage.setItem('currentUser', JSON.stringify(data));
            showMessage(signupMessage, 'Account created successfully! You can now sign in.', 'success');
            signupForm.reset();
            
            // Switch to sign in form after a delay
            setTimeout(() => {
                signupCard.style.display = 'none';
                signinCard.style.display = 'block';
                signupMessage.style.display = 'none';
            }, 2000);
        } else {
            const error = await response.text();
            showMessage(signupMessage, error, 'error');
        }
    } catch (error) {
        showMessage(signupMessage, 'Network error. Please try again.', 'error');
    }
});

// Handle Sign In
signinForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('signin-email').value;
    const password = document.getElementById('signin-password').value;
    
    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password })
        });
        
        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('token', data.token);
            localStorage.setItem('currentUser', JSON.stringify(data));
            showMessage(signinMessage, 'Login successful! Redirecting...', 'success');
            
            // Redirect based on user role
            setTimeout(() => {
                if (data.role === 'ADMIN') {
                    window.location.href = 'admin.html';
                } else {
                    window.location.href = 'sec.html';
                }
            }, 1000);
        } else {
            const error = await response.text();
            showMessage(signinMessage, error, 'error');
        }
    } catch (error) {
        showMessage(signinMessage, 'Network error. Please try again.', 'error');
    }
});

// Helper function to show messages
function showMessage(element, message, type) {
    element.textContent = message;
    element.className = `message ${type}`;
    element.style.display = 'block';
    
    // Hide message after 3 seconds
    setTimeout(() => {
        element.style.display = 'none';
    }, 3000);
}

// Check if user is already logged in
document.addEventListener('DOMContentLoaded', function() {
    const token = localStorage.getItem('token');
    const currentUser = localStorage.getItem('currentUser');
    
    if (token && currentUser) {
        const user = JSON.parse(currentUser);
        if (user.role === 'ADMIN') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'sec.html';
        }
    }
});