// API Base URL
const API_BASE = 'http://localhost:8080/api';

// Check if admin is authenticated
function checkAdminAuth() {
    const token = localStorage.getItem('token');
    const currentUser = localStorage.getItem('currentUser');
    
    if (!token || !currentUser) {
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

// Initialize admin page
document.addEventListener('DOMContentLoaded', function() {
    if (!checkAdminAuth()) return;
    
    const user = JSON.parse(localStorage.getItem('currentUser'));
    document.getElementById('admin-greeting').textContent = `Welcome, ${user.name}!`;
    
    loadAdminData();
});

// Load admin data
async function loadAdminData() {
    try {
        // For now, use mock data since backend has issues
        const mockBookings = [
            {
                id: 1,
                service: "Bike Service",
                customerName: "John Doe",
                contactNumber: "1234567890",
                preferredDate: "2024-10-20",
                address: "123 Main St",
                status: "PENDING"
            },
            {
                id: 2,
                service: "Car Service", 
                customerName: "Jane Smith",
                contactNumber: "0987654321",
                preferredDate: "2024-10-22",
                address: "456 Oak Ave",
                status: "CONFIRMED"
            }
        ];
        
        updateStats(mockBookings);
        displayAdminBookings(mockBookings);
        
    } catch (error) {
        console.error('Error loading admin data:', error);
        document.getElementById('adminList').innerHTML = '<p>Error loading bookings data</p>';
    }
}

// Update statistics
function updateStats(bookings) {
    const totalBookings = bookings.length;
    const pendingBookings = bookings.filter(b => b.status === 'PENDING').length;
    const confirmedBookings = bookings.filter(b => b.status === 'CONFIRMED').length;
    
    document.getElementById('totalBookings').textContent = totalBookings;
    document.getElementById('pendingBookings').textContent = pendingBookings;
    document.getElementById('confirmedBookings').textContent = confirmedBookings;
    document.getElementById('totalUsers').textContent = '2'; // Mock users count
}

// Display bookings in admin panel
function displayAdminBookings(bookings) {
    const list = document.getElementById('adminList');
    list.innerHTML = '';
    
    if (bookings.length === 0) {
        list.innerHTML = '<p>No bookings found</p>';
        return;
    }
    
    bookings.forEach(booking => {
        const statusClass = booking.status === 'CONFIRMED' ? 'status-confirmed' : 'status-pending';
        
        list.innerHTML += `
            <div class="booking-card">
                <div class="booking-info">
                    <h4>${booking.service}</h4>
                    <p><strong>Customer:</strong> ${booking.customerName}</p>
                    <p><strong>Contact:</strong> ${booking.contactNumber}</p>
                    <p><strong>Date:</strong> ${new Date(booking.preferredDate).toLocaleDateString()}</p>
                    <p><strong>Address:</strong> ${booking.address || 'N/A'}</p>
                </div>
                <div class="booking-actions">
                    <span class="status ${statusClass}">${booking.status}</span>
                    <div class="action-buttons">
                        ${booking.status === 'PENDING' ? 
                            `<button class="confirm-btn" onclick="updateBookingStatus(${booking.id}, 'CONFIRMED')">Confirm</button>` : 
                            `<button class="pending-btn" onclick="updateBookingStatus(${booking.id}, 'PENDING')">Mark Pending</button>`
                        }
                        <button class="delete-btn" onclick="deleteBooking(${booking.id})">Delete</button>
                    </div>
                </div>
            </div>
        `;
    });
}

// Filter bookings
function filterBookings(status) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // For now, just reload with mock data
    loadAdminData();
}

// Update booking status
function updateBookingStatus(bookingId, status) {
    if (confirm(`Are you sure you want to mark this booking as ${status}?`)) {
        alert(`Booking ${bookingId} status updated to ${status}`);
        loadAdminData(); // Reload to show changes
    }
}

// Delete booking
function deleteBooking(bookingId) {
    if (confirm('Are you sure you want to delete this booking?')) {
        alert(`Booking ${bookingId} deleted`);
        loadAdminData(); // Reload to show changes
    }
}

// Logout function
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Add CSS styles dynamically
const style = document.createElement('style');
style.textContent = `
    .booking-card {
        border: 1px solid #ddd;
        border-radius: 8px;
        padding: 15px;
        margin-bottom: 15px;
        background: white;
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
    }
    
    .booking-info {
        flex: 1;
    }
    
    .booking-actions {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 10px;
    }
    
    .status {
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 0.8em;
        font-weight: bold;
    }
    
    .status-confirmed {
        background: #d4edda;
        color: #155724;
    }
    
    .status-pending {
        background: #fff3cd;
        color: #856404;
    }
    
    .action-buttons {
        display: flex;
        gap: 5px;
    }
    
    .confirm-btn, .pending-btn, .delete-btn {
        padding: 5px 10px;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.8em;
    }
    
    .confirm-btn {
        background: #28a745;
        color: white;
    }
    
    .pending-btn {
        background: #ffc107;
        color: black;
    }
    
    .delete-btn {
        background: #dc3545;
        color: white;
    }
    
    .filter-btn {
        padding: 8px 16px;
        border: 1px solid #ddd;
        background: white;
        cursor: pointer;
        margin-right: 10px;
    }
    
    .filter-btn.active {
        background: #007bff;
        color: white;
    }
    
    .back-btn {
        display: inline-block;
        margin-top: 20px;
        padding: 10px 20px;
        background: #6c757d;
        color: white;
        text-decoration: none;
        border-radius: 5px;
    }
`;
document.head.appendChild(style);