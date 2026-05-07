// DOM Elements
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.section');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.sidebar');
const logoutBtn = document.querySelector('.logout-btn');

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    setupNavigation();
    setupModals();
    setupMenuToggle();
    setupLogout();
    setupFormHandlers();
});

// Navigation Setup
function setupNavigation() {
    navItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            switchSection(sectionId);
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Close sidebar on mobile
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('open');
            }
        });
    });
}

// Switch Section
function switchSection(sectionId) {
    sections.forEach(section => section.classList.remove('active'));
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// Modal Handlers
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = 'auto';
    }
}

// Profile Photo Preview
function previewPhoto(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('profilePhotoPreview');
            if (preview) {
                preview.src = e.target.result;
                showNotification('Photo updated successfully!', 'success');
            }
        };
        reader.readAsDataURL(file);
    }
}

function setupModals() {
    // Close modal when clicking outside
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('open');
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            const openModals = document.querySelectorAll('.modal.open');
            openModals.forEach(modal => {
                modal.classList.remove('open');
            });
            document.body.style.overflow = 'auto';
        }
    });
}

// Menu Toggle for Mobile
function setupMenuToggle() {
    if (menuToggle) {
        menuToggle.addEventListener('click', function () {
            sidebar.classList.toggle('open');
        });
    }

    // Close sidebar when clicking outside
    document.addEventListener('click', function (e) {
        if (window.innerWidth <= 768 && !e.target.closest('.sidebar') && !e.target.closest('.menu-toggle')) {
            sidebar.classList.remove('open');
        }
    });
}

// Logout Handler
function setupLogout() {
    logoutBtn.addEventListener('click', function () {
        if (confirm('Are you sure you want to logout?')) {
            alert('You have been logged out successfully!');
            // In a real application, this would redirect to login page
            // window.location.href = '/login';
        }
    });
}

// Form Handlers
function setupFormHandlers() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Get modal parent
            const modal = this.closest('.modal');
            const modalId = modal ? modal.id : null;
            
            // Show success message
            showNotification('Success! Your action has been completed.', 'success');
            
            // Close modal
            if (modalId) {
                closeModal(modalId);
            }
            
            // Reset form
            this.reset();
        });
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 6px;
        background: ${type === 'success' ? '#48bb78' : type === 'error' ? '#f56565' : '#667eea'};
        color: white;
        font-weight: 600;
        z-index: 3000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    
    document.body.appendChild(notification);
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Search Functionality
const searchBox = document.querySelector('.search-box');
if (searchBox) {
    searchBox.addEventListener('input', function (e) {
        const searchTerm = e.target.value.toLowerCase();
        // Implement search logic here
        console.log('Searching for:', searchTerm);
    });
}

// Table Row Hover Effects
const tableRows = document.querySelectorAll('.data-table tbody tr');
tableRows.forEach(row => {
    row.addEventListener('mouseenter', function () {
        this.style.backgroundColor = 'rgba(102, 126, 234, 0.05)';
    });
    
    row.addEventListener('mouseleave', function () {
        this.style.backgroundColor = '';
    });
});

// Button Click Handlers for Demo
const viewClassButtons = document.querySelectorAll('.class-card .btn-small');
viewClassButtons.forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();
        const className = this.closest('.class-card').querySelector('h4').textContent;
        showNotification(`Opened: ${className}`, 'success');
    });
});

// Responsive Design Handler
window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
        sidebar.classList.remove('open');
    }
});

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            // Handled by navigation setup
        }
    });
});

// Dark mode toggle (optional feature)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Initialize dark mode if it was enabled before
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// Chart/Graph Data (for future implementation)
const chartData = {
    classes: {
        labels: ['CS 201', 'CS 350', 'CS 300', 'CS 210'],
        students: [45, 38, 52, 40]
    },
    grades: {
        labels: ['A', 'B', 'C', 'D', 'F'],
        count: [35, 45, 30, 20, 5]
    },
    attendance: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        percentage: [85, 87, 88, 86, 90]
    }
};

// Export data as CSV
function exportToCSV(data, filename) {
    let csv = 'data:text/csv;charset=utf-8,';
    
    // Add headers
    if (Array.isArray(data) && data.length > 0) {
        csv += Object.keys(data[0]).join(',') + '\n';
        
        // Add rows
        data.forEach(row => {
            csv += Object.values(row).join(',') + '\n';
        });
    }
    
    const encodedUri = encodeURI(csv);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Print functionality
function printContent(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const printWindow = window.open('', '', 'height=600,width=800');
        printWindow.document.write('<pre>' + section.innerHTML + '</pre>');
        printWindow.document.close();
        printWindow.print();
    }
}

// Filter table rows
function filterTable(tableSelector, searchTerm) {
    const table = document.querySelector(tableSelector);
    if (!table) return;
    
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm.toLowerCase()) ? '' : 'none';
    });
}

// Attendance chart data visualization (basic)
function createAttendanceChart() {
    const data = chartData.attendance;
    console.log('Attendance Data:', data);
    // In a real application, you would use a charting library like Chart.js
}

// Student performance analytics
function getStudentPerformance() {
    return {
        totalStudents: 142,
        averageGrade: 82,
        highestGrade: 98,
        lowestGrade: 55,
        passRate: 94
    };
}

// Class statistics
function getClassStatistics(classCode) {
    const stats = {
        'CS 201': { enrolled: 45, attendance: 87, avgGrade: 81, submissions: 43 },
        'CS 350': { enrolled: 38, attendance: 85, avgGrade: 84, submissions: 35 },
        'CS 300': { enrolled: 52, attendance: 90, avgGrade: 80, submissions: 50 },
        'CS 210': { enrolled: 40, attendance: 88, avgGrade: 83, submissions: 39 }
    };
    return stats[classCode] || null;
}

// Get pending tasks
function getPendingTasks() {
    return [
        { type: 'assignment', count: 12 },
        { type: 'grading', count: 8 },
        { type: 'feedback', count: 5 }
    ];
}

// Schedule next class
function scheduleNextClass(classCode, date, time) {
    const event = {
        class: classCode,
        date: date,
        time: time,
        scheduled: true
    };
    console.log('Class scheduled:', event);
    showNotification(`${classCode} scheduled for ${date} at ${time}`, 'success');
}

// Generate report
function generateReport(type) {
    const report = {
        type: type,
        generatedAt: new Date().toLocaleString(),
        data: {} // Report data would be populated here
    };
    console.log('Report generated:', report);
    showNotification(`${type} report has been generated successfully!`, 'success');
}

// Add keyboard shortcuts
document.addEventListener('keydown', function (e) {
    // Ctrl/Cmd + S: Search
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        searchBox?.focus();
    }
    
    // Ctrl/Cmd + D: Dashboard
    if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        switchSection('dashboard');
    }
});

// Auto-save form draft
function autoSaveFormDraft(formId, storageKey) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    form.addEventListener('input', function () {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        localStorage.setItem(storageKey, JSON.stringify(data));
    });
}

// Restore form draft
function restoreFormDraft(formId, storageKey) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    const saved = localStorage.getItem(storageKey);
    if (saved) {
        const data = JSON.parse(saved);
        Object.keys(data).forEach(key => {
            const field = form.querySelector(`[name="${key}"]`);
            if (field) field.value = data[key];
        });
    }
}

// Loading indicator
function showLoading() {
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 50px;
        height: 50px;
        border: 4px solid rgba(102, 126, 234, 0.2);
        border-top-color: #667eea;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        z-index: 2500;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            to { transform: translate(-50%, -50%) rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(loader);
    
    return loader;
}

// Hide loading indicator
function hideLoading() {
    const loader = document.querySelector('.loader');
    if (loader) loader.remove();
}

// Data validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateForm(formSelector) {
    const form = document.querySelector(formSelector);
    if (!form) return true;
    
    const inputs = form.querySelectorAll('[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value) {
            input.style.borderColor = '#f56565';
            isValid = false;
        } else {
            input.style.borderColor = '';
        }
    });
    
    return isValid;
}

console.log('Dashboard script loaded successfully!');
