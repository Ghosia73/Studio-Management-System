// Navigation
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth'
        });
        navLinks.classList.remove('active'); // Close mobile menu
    });
});

// Calendar
function createCalendar(year, month) {
    const calendar = document.getElementById('calendar');
    calendar.innerHTML = '';

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const firstDay = new Date(year, month, 1);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    // Month header
    const monthHeader = document.createElement('div');
    monthHeader.className = 'calendar-header';
    monthHeader.style.gridColumn = 'span 7';
    monthHeader.textContent = `${monthNames[month]} ${year}`;
    calendar.appendChild(monthHeader);

    // Day headers
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    days.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-header';
        dayHeader.textContent = day;
        calendar.appendChild(dayHeader);
    });

    // Calendar days
    const currentDate = new Date(startDate);
    for (let i = 0; i < 42; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'calendar-day';
        dayDiv.textContent = currentDate.getDate();

        if (currentDate.getMonth() !== month) {
            dayDiv.classList.add('other-month');
        } else if (currentDate.toDateString() === new Date().toDateString()) {
            dayDiv.classList.add('today');
        }

        dayDiv.addEventListener('click', () => {
            document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
            dayDiv.classList.add('selected');
            // Store selected date
            selectedDate = currentDate.toISOString().split('T')[0];
        });

        calendar.appendChild(dayDiv);
        currentDate.setDate(currentDate.getDate() + 1);
    }
}

// Initialize calendar
let selectedDate = '';
const now = new Date();
createCalendar(now.getFullYear(), now.getMonth());

// Booking form with validation
const bookingForm = document.getElementById('booking-form');
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const service = document.getElementById('service').value;
    const time = document.getElementById('time').value;
    const notes = document.getElementById('notes').value;

    if (!name || !email || !service || !time) {
        alert('Please fill in all required fields.');
        return;
    }

    if (!selectedDate) {
        alert('Please select a date from the calendar.');
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    const booking = {
        name,
        email,
        service,
        date: selectedDate,
        time,
        notes,
        status: 'Pending'
    };

    // Save to localStorage
    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    alert('Booking submitted successfully!');
    bookingForm.reset();
    updateDashboard('bookings');
});

// Dashboard tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        document.getElementById(`${tab}-tab`).classList.add('active');
        updateDashboard(tab);
    });
});

function updateDashboard(activeTab = 'bookings') {
    if (activeTab === 'bookings') {
        const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        const tbody = document.querySelector('#bookings-table tbody');
        tbody.innerHTML = '';

        if (bookings.length === 0) {
            const row = document.createElement('tr');
            row.innerHTML = '<td colspan="6">No bookings yet.</td>';
            tbody.appendChild(row);
        } else {
            bookings.forEach(booking => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${booking.name}</td>
                    <td>${booking.email}</td>
                    <td>${booking.service}</td>
                    <td>${booking.date}</td>
                    <td>${booking.time}</td>
                    <td>${booking.status}</td>
                `;
                tbody.appendChild(row);
            });
        }
    } else if (activeTab === 'clients') {
        const mockClients = [
            { name: 'John Doe', email: 'john@example.com', phone: '(555) 111-2222', bookings: 3, status: 'Active' },
            { name: 'Jane Smith', email: 'jane@example.com', phone: '(555) 333-4444', bookings: 1, status: 'Active' },
            { name: 'Bob Johnson', email: 'bob@example.com', phone: '(555) 555-6666', bookings: 5, status: 'VIP' }
        ];
        const tbody = document.querySelector('#clients-table tbody');
        tbody.innerHTML = '';

        mockClients.forEach(client => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${client.name}</td>
                <td>${client.email}</td>
                <td>${client.phone}</td>
                <td>${client.bookings}</td>
                <td>${client.status}</td>
            `;
            tbody.appendChild(row);
        });
    } else if (activeTab === 'staff') {
        const mockStaff = [
            { name: 'Alice Brown', role: 'Photographer', email: 'alice@studiopro.com', availability: 'Full-time', assignments: 12 },
            { name: 'Charlie Davis', role: 'Videographer', email: 'charlie@studiopro.com', availability: 'Part-time', assignments: 8 },
            { name: 'Diana Evans', role: 'Technician', email: 'diana@studiopro.com', availability: 'Full-time', assignments: 15 }
        ];
        const tbody = document.querySelector('#staff-table tbody');
        tbody.innerHTML = '';

        mockStaff.forEach(staff => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${staff.name}</td>
                <td>${staff.role}</td>
                <td>${staff.email}</td>
                <td>${staff.availability}</td>
                <td>${staff.assignments}</td>
            `;
            tbody.appendChild(row);
        });
    }
}

// Contact form with basic validation
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    const message = contactForm.querySelector('textarea').value.trim();

    if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
});

// Initialize dashboard
updateDashboard();