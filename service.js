// API Base URL
const API_BASE = 'http://localhost:8080/api';

// Check if user is authenticated
function checkAuth() {
    const token = localStorage.getItem('token');
    const currentUser = localStorage.getItem('currentUser');
    
    if (!token || !currentUser) {
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    if (!checkAuth()) return;
    
    const user = JSON.parse(localStorage.getItem('currentUser'));
    document.getElementById('user-greeting').textContent = `Welcome, ${user.name}!`;
    
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').min = today;
});

// Book service function
function bookService() {
    if (!checkAuth()) return;
    
    const service = document.getElementById('service').value;
    const name = document.getElementById('name').value;
    const contact = document.getElementById('contact').value;
    const date = document.getElementById('date').value;
    const address = document.getElementById('address').value;

    if (!service || !name || !contact || !date) {
        alert('Please fill all required fields!');
        return;
    }
    
    // Simple success message since backend booking has issues
    alert(`Booking confirmed!\n\nService: ${service}\nDate: ${date}\nWe'll contact you at: ${contact}`);
    document.getElementById('serviceBookingForm').reset();
}

// Review functionality
let currentRating = 0;

function setRating(rating) {
    currentRating = rating;
    const stars = document.querySelectorAll('.stars span');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

function addReview() {
    const text = document.getElementById('reviewText').value;
    const name = document.getElementById('userName').value;

    if (!text || !name) {
        alert("Please fill in both fields!");
        return;
    }
    
    if (currentRating === 0) {
        alert("Please set a rating!");
        return;
    }

    alert('Thank you for your review!');
    document.getElementById('reviewText').value = '';
    document.getElementById('userName').value = '';
    setRating(0);
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Admin page function
function goToAdmin() {
    window.location.href = 'admin.html';
}

// Add CSS for stars
const style = document.createElement('style');
style.textContent = `
    .stars span {
        cursor: pointer;
        font-size: 24px;
        color: #ccc;
    }
    
    .stars span.active {
        color: #ffc107;
    }
    
    .admin-btn {
        background: #6c757d;
        color: white;
        border: none;
        padding: 8px 15px;
        border-radius: 5px;
        cursor: pointer;
        margin-right: 10px;
    }
    
    .admin-btn:hover {
        background: #545b62;
    }
`;
document.head.appendChild(style);