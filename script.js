// Vehicle Data
const vehicles = [
    {
        id: 1,
        name: 'Toyota Camry',
        brand: 'Toyota',
        type: 'Sedan',
        year: 2024,
        price: 28500,
        image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?auto=format&fit=crop&w=300&q=80',
        mileage: '5,000 km',
        transmission: 'Automatic',
        engine: '2.5L V6',
        fuelType: 'Petrol',
        description: 'The Toyota Camry is a reliable sedan with excellent fuel efficiency and modern features. Perfect for families and daily commuters.'
    },
    {
        id: 2,
        name: 'Honda CR-V',
        brand: 'Honda',
        type: 'SUV',
        year: 2024,
        price: 35000,
        image: 'https://images.unsplash.com/photo-1559416523-cd4628902d4a?auto=format&fit=crop&w=300&q=80',
        mileage: '8,000 km',
        transmission: 'CVT',
        engine: '1.5L Turbocharged',
        fuelType: 'Petrol',
        description: 'Spacious SUV with advanced safety features and comfortable seating for 5 passengers. Great for adventures and daily driving.'
    },
    {
        id: 3,
        name: 'BMW 3 Series',
        brand: 'BMW',
        type: 'Sedan',
        year: 2023,
        price: 45000,
        image: 'https://images.unsplash.com/photo-1517654931202-7a0c3917ce63?auto=format&fit=crop&w=300&q=80',
        mileage: '12,000 km',
        transmission: 'Automatic',
        engine: '2.0L Turbocharged',
        fuelType: 'Petrol',
        description: 'Premium sedan with luxury features, sport handling, and cutting-edge technology. An ideal choice for those seeking elegance.'
    },
    {
        id: 4,
        name: 'Mercedes-Benz E-Class',
        brand: 'Mercedes',
        type: 'Sedan',
        year: 2023,
        price: 55000,
        image: 'https://images.unsplash.com/photo-1533473359331-35b3c3d0aaf4?auto=format&fit=crop&w=300&q=80',
        mileage: '10,000 km',
        transmission: 'Automatic',
        engine: '2.0L Turbocharged',
        fuelType: 'Petrol',
        description: 'Luxury sedan with superior comfort, advanced technology, and refined interior. The epitome of German engineering.'
    },
    {
        id: 5,
        name: 'Audi Q5',
        brand: 'Audi',
        type: 'SUV',
        year: 2024,
        price: 50000,
        image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=300&q=80',
        mileage: '7,500 km',
        transmission: 'Automatic',
        engine: '2.0L Turbocharged',
        fuelType: 'Petrol',
        description: 'Premium SUV with dynamic performance, luxurious interior, and state-of-the-art technology.'
    },
    {
        id: 6,
        name: 'Tesla Model 3',
        brand: 'Tesla',
        type: 'Electric',
        year: 2024,
        price: 42000,
        image: 'https://images.unsplash.com/photo-1560958089-b8a63c2c8a93?auto=format&fit=crop&w=300&q=80',
        mileage: '3,000 km',
        transmission: 'Automatic',
        engine: 'Electric Motor',
        fuelType: 'Electric',
        description: 'Advanced electric sedan with impressive range, autopilot features, and zero emissions. The future of driving.'
    },
    {
        id: 7,
        name: 'Ford Mustang',
        brand: 'Ford',
        type: 'Sports',
        year: 2023,
        price: 48000,
        image: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=300&q=80',
        mileage: '15,000 km',
        transmission: 'Automatic',
        engine: '3.0L V6',
        fuelType: 'Petrol',
        description: 'Iconic American sports car with powerful performance, aggressive styling, and thrilling driving experience.'
    },
    {
        id: 8,
        name: 'Toyota Prius',
        brand: 'Toyota',
        type: 'Sedan',
        year: 2024,
        price: 32000,
        image: 'https://images.unsplash.com/photo-1590362891990-f8023379867f?auto=format&fit=crop&w=300&q=80',
        mileage: '2,000 km',
        transmission: 'CVT',
        engine: '1.8L Hybrid',
        fuelType: 'Hybrid',
        description: 'Eco-friendly hybrid sedan with exceptional fuel efficiency. Perfect for environmentally conscious drivers.'
    }
];

// Customer Reviews
const reviews = [
    {
        name: 'John Smith',
        stars: 5,
        text: 'Excellent experience! The car is in perfect condition and the service was outstanding. Highly recommended!'
    },
    {
        name: 'Sarah Johnson',
        stars: 5,
        text: 'Best dealership experience ever. Professional staff, great selection, and fair prices. Will definitely buy again!'
    },
    {
        name: 'Michael Brown',
        stars: 4,
        text: 'Good variety of vehicles and friendly staff. The booking process was smooth and hassle-free.'
    },
    {
        name: 'Emily Davis',
        stars: 5,
        text: 'I found my dream car here! The entire process from browsing to purchase was seamless and enjoyable.'
    },
    {
        name: 'David Wilson',
        stars: 5,
        text: 'Outstanding customer service! The team answered all my questions and made me feel valued.'
    },
    {
        name: 'Lisa Martinez',
        stars: 4,
        text: 'Great selection of cars and competitive prices. The test drive was informative and helpful.'
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayVehicles(vehicles);
    displayReviews();
    populateBookingForm();
    setupEventListeners();
});

// Display vehicles
function displayVehicles(vehiclesToDisplay) {
    const grid = document.getElementById('vehiclesGrid');
    grid.innerHTML = '';

    vehiclesToDisplay.forEach(vehicle => {
        const card = document.createElement('div');
        card.className = 'vehicle-card';
        card.innerHTML = `
            <img src="${vehicle.image}" alt="${vehicle.name}" class="vehicle-image">
            <div class="vehicle-info">
                <div class="vehicle-name">${vehicle.name}</div>
                <div class="vehicle-specs">
                    <div><strong>Year:</strong> ${vehicle.year}</div>
                    <div><strong>Type:</strong> ${vehicle.type}</div>
                    <div><strong>Engine:</strong> ${vehicle.engine}</div>
                    <div><strong>Fuel:</strong> ${vehicle.fuelType}</div>
                </div>
                <div class="vehicle-price">$${vehicle.price.toLocaleString()}</div>
                <button class="vehicle-button" onclick="showVehicleDetails(${vehicle.id})">View Details</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Show vehicle details in modal
function showVehicleDetails(vehicleId) {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    const modal = document.getElementById('vehicleModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <img src="${vehicle.image}" alt="${vehicle.name}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;">
        <h2>${vehicle.name}</h2>
        <p style="color: #666; margin: 1rem 0;">${vehicle.description}</p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 1.5rem 0;">
            <div><strong>Brand:</strong> ${vehicle.brand}</div>
            <div><strong>Year:</strong> ${vehicle.year}</div>
            <div><strong>Type:</strong> ${vehicle.type}</div>
            <div><strong>Transmission:</strong> ${vehicle.transmission}</div>
            <div><strong>Engine:</strong> ${vehicle.engine}</div>
            <div><strong>Mileage:</strong> ${vehicle.mileage}</div>
            <div><strong>Fuel Type:</strong> ${vehicle.fuelType}</div>
            <div><strong>Price:</strong> <span style="color: #e74c3c; font-weight: bold;">$${vehicle.price.toLocaleString()}</span></div>
        </div>
        <button class="btn btn-primary" style="width: 100%; padding: 15px;" onclick="bookVehicle(${vehicle.id})">Book Test Drive for ${vehicle.name}</button>
    `;

    modal.style.display = 'block';
}

// Close modal
document.querySelector('.close').onclick = function() {
    document.getElementById('vehicleModal').style.display = 'none';
};

window.onclick = function(event) {
    const modal = document.getElementById('vehicleModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};

// Filter vehicles
function filterVehicles() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const brand = document.getElementById('filterBrand').value;
    const type = document.getElementById('filterType').value;
    const maxPrice = document.getElementById('filterPrice').value;

    const filtered = vehicles.filter(vehicle => {
        const matchesSearch = vehicle.name.toLowerCase().includes(searchTerm) ||
                            vehicle.brand.toLowerCase().includes(searchTerm);
        const matchesBrand = !brand || vehicle.brand === brand;
        const matchesType = !type || vehicle.type === type;
        const matchesPrice = !maxPrice || vehicle.price <= parseInt(maxPrice);

        return matchesSearch && matchesBrand && matchesType && matchesPrice;
    });

    displayVehicles(filtered);
}

// Display reviews
function displayReviews() {
    const grid = document.getElementById('reviewsGrid');
    grid.innerHTML = '';

    reviews.forEach(review => {
        const card = document.createElement('div');
        card.className = 'review-card';
        const stars = '★'.repeat(review.stars) + '☆'.repeat(5 - review.stars);
        card.innerHTML = `
            <div class="review-stars">${stars}</div>
            <p class="review-text">"${review.text}"</p>
            <p class="review-author">- ${review.name}</p>
        `;
        grid.appendChild(card);
    });
}

// Populate booking form
function populateBookingForm() {
    const vehicleSelect = document.getElementById('vehicleSelect');
    vehicles.forEach(vehicle => {
        const option = document.createElement('option');
        option.value = vehicle.id;
        option.textContent = `${vehicle.name} - $${vehicle.price.toLocaleString()}`;
        vehicleSelect.appendChild(option);
    });
}

// Book vehicle from details
function bookVehicle(vehicleId) {
    const vehicleSelect = document.getElementById('vehicleSelect');
    vehicleSelect.value = vehicleId;
    document.getElementById('vehicleModal').style.display = 'none';
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// Handle booking form submission
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const vehicleId = document.getElementById('vehicleSelect').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const message = document.getElementById('message').value;

    const vehicle = vehicles.find(v => v.id === parseInt(vehicleId));

    // Simulate booking confirmation
    const bookingMessage = document.getElementById('bookingMessage');
    bookingMessage.textContent = `✓ Thank you, ${name}! Your test drive for ${vehicle.name} on ${date} at ${time} has been confirmed. We'll contact you at ${phone} shortly.`;
    bookingMessage.classList.add('success');
    bookingMessage.classList.remove('error');

    // Reset form
    this.reset();
    document.getElementById('vehicleSelect').value = '';

    // Hide message after 5 seconds
    setTimeout(() => {
        bookingMessage.classList.remove('success');
    }, 5000);
});

// Handle contact form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Simulate sending message
    alert('Thank you for your message! We will get back to you soon.');
    this.reset();
});

// Real-time search
document.getElementById('searchInput').addEventListener('keyup', filterVehicles);
document.getElementById('filterBrand').addEventListener('change', filterVehicles);
document.getElementById('filterType').addEventListener('change', filterVehicles);

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            const navLinks = document.querySelector('.nav-links');
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });
    }
}