// Sample property data
const properties = [
    {
        id: 1,
        title: "Modern Downtown Apartment",
        location: "Downtown District",
        price: 750000,
        type: "apartment",
        bedrooms: 2,
        bathrooms: 2,
        area: 1200,
        description: "Beautiful modern apartment in the heart of downtown with stunning city views and premium amenities.",
        features: ["Balcony", "Gym", "Pool", "Parking"],
        image: "🏢"
    },
    {
        id: 2,
        title: "Luxury Family House",
        location: "Suburban Heights",
        price: 1200000,
        type: "house",
        bedrooms: 4,
        bathrooms: 3,
        area: 2500,
        description: "Spacious family home with large backyard, modern kitchen, and excellent school district.",
        features: ["Garden", "Garage", "Fireplace", "Pool"],
        image: "🏠"
    },
    {
        id: 3,
        title: "Contemporary Condo",
        location: "Riverside",
        price: 650000,
        type: "condo",
        bedrooms: 2,
        bathrooms: 2,
        area: 1100,
        description: "Stylish condo with river views, open floor plan, and access to community amenities.",
        features: ["River View", "Concierge", "Gym", "Rooftop"],
        image: "🏙️"
    },
    {
        id: 4,
        title: "Charming Townhouse",
        location: "Historic Quarter",
        price: 850000,
        type: "townhouse",
        bedrooms: 3,
        bathrooms: 2,
        area: 1800,
        description: "Historic townhouse with modern updates, private courtyard, and walking distance to shops.",
        features: ["Historic", "Courtyard", "Walkable", "Updated"],
        image: "🏘️"
    },
    {
        id: 5,
        title: "Penthouse Suite",
        location: "Skyline Tower",
        price: 2500000,
        type: "apartment",
        bedrooms: 3,
        bathrooms: 3,
        area: 2000,
        description: "Luxurious penthouse with panoramic city views, private elevator, and premium finishes.",
        features: ["City Views", "Private Elevator", "Terrace", "Premium"],
        image: "🏗️"
    },
    {
        id: 6,
        title: "Cozy Starter Home",
        location: "Garden District",
        price: 450000,
        type: "house",
        bedrooms: 2,
        bathrooms: 1,
        area: 1200,
        description: "Perfect starter home with updated kitchen, hardwood floors, and charming character.",
        features: ["Updated Kitchen", "Hardwood", "Garden", "Affordable"],
        image: "🏡"
    }
];

// DOM Elements
const propertiesGrid = document.getElementById('propertiesGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchBtn = document.querySelector('.search-btn');
const locationSearch = document.getElementById('locationSearch');
const bedroomsSelect = document.getElementById('bedrooms');
const priceRangeSelect = document.getElementById('priceRange');
const modal = document.getElementById('propertyModal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.querySelector('.close');
const contactForm = document.getElementById('contactForm');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    displayProperties(properties);
    initializeEventListeners();
    initializeNavigation();
});

// Display properties in the grid
function displayProperties(propertiesToShow) {
    propertiesGrid.innerHTML = '';
    
    propertiesToShow.forEach(property => {
        const propertyCard = createPropertyCard(property);
        propertiesGrid.appendChild(propertyCard);
    });
}

// Create property card element
function createPropertyCard(property) {
    const card = document.createElement('div');
    card.className = 'property-card';
    card.setAttribute('data-type', property.type);
    
    const priceFormatted = formatPrice(property.price);
    
    card.innerHTML = `
        <div class="property-image">
            <div class="property-badge">${property.type.charAt(0).toUpperCase() + property.type.slice(1)}</div>
            <span style="font-size: 4rem;">${property.image}</span>
        </div>
        <div class="property-info">
            <div class="property-price">${priceFormatted}</div>
            <h3 class="property-title">${property.title}</h3>
            <div class="property-location">
                <i class="fas fa-map-marker-alt"></i>
                ${property.location}
            </div>
            <div class="property-features">
                <div class="feature">
                    <i class="fas fa-bed"></i>
                    ${property.bedrooms} beds
                </div>
                <div class="feature">
                    <i class="fas fa-bath"></i>
                    ${property.bathrooms} baths
                </div>
                <div class="feature">
                    <i class="fas fa-ruler-combined"></i>
                    ${property.area} sq ft
                </div>
            </div>
            <p class="property-description">${property.description}</p>
            <button class="property-btn" onclick="openPropertyModal(${property.id})">
                View Details
            </button>
        </div>
    `;
    
    return card;
}

// Format price for display
function formatPrice(price) {
    if (price >= 1000000) {
        return `$${(price / 1000000).toFixed(1)}M`;
    } else if (price >= 1000) {
        return `$${(price / 1000).toFixed(0)}K`;
    } else {
        return `$${price.toLocaleString()}`;
    }
}

// Filter properties by type
function filterProperties(type) {
    const filteredProperties = type === 'all' 
        ? properties 
        : properties.filter(property => property.type === type);
    
    displayProperties(filteredProperties);
    
    // Update active filter button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Search properties
function searchProperties() {
    const location = locationSearch.value.toLowerCase();
    const bedrooms = bedroomsSelect.value;
    const priceRange = priceRangeSelect.value;
    
    let filteredProperties = properties;
    
    // Filter by location
    if (location) {
        filteredProperties = filteredProperties.filter(property => 
            property.location.toLowerCase().includes(location) ||
            property.title.toLowerCase().includes(location)
        );
    }
    
    // Filter by bedrooms
    if (bedrooms) {
        filteredProperties = filteredProperties.filter(property => 
            property.bedrooms >= parseInt(bedrooms)
        );
    }
    
    // Filter by price range
    if (priceRange) {
        const [minPrice, maxPrice] = priceRange.split('-').map(Number);
        filteredProperties = filteredProperties.filter(property => 
            property.price >= minPrice && property.price <= maxPrice
        );
    }
    
    displayProperties(filteredProperties);
    
    // Scroll to properties section
    document.getElementById('properties').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Open property modal
function openPropertyModal(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;
    
    const priceFormatted = formatPrice(property.price);
    
    modalContent.innerHTML = `
        <div style="position: relative;">
            <div style="height: 300px; background: linear-gradient(45deg, #667eea, #764ba2); display: flex; align-items: center; justify-content: center; color: white; font-size: 5rem;">
                ${property.image}
            </div>
            <div style="padding: 30px;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px;">
                    <div>
                        <h2 style="font-size: 2rem; color: #2c5aa0; margin-bottom: 10px;">${property.title}</h2>
                        <div style="display: flex; align-items: center; gap: 5px; color: #666; margin-bottom: 15px;">
                            <i class="fas fa-map-marker-alt"></i>
                            ${property.location}
                        </div>
                    </div>
                    <div style="text-align: right;">
                        <div style="font-size: 2.5rem; font-weight: 700; color: #2c5aa0;">${priceFormatted}</div>
                        <div style="color: #666; font-size: 0.9rem;">${property.type.charAt(0).toUpperCase() + property.type.slice(1)}</div>
                    </div>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 30px;">
                    <div style="text-align: center; padding: 15px; background: #f8f9fa; border-radius: 8px;">
                        <i class="fas fa-bed" style="font-size: 1.5rem; color: #ff6b35; margin-bottom: 8px;"></i>
                        <div style="font-weight: 600;">${property.bedrooms} Bedrooms</div>
                    </div>
                    <div style="text-align: center; padding: 15px; background: #f8f9fa; border-radius: 8px;">
                        <i class="fas fa-bath" style="font-size: 1.5rem; color: #ff6b35; margin-bottom: 8px;"></i>
                        <div style="font-weight: 600;">${property.bathrooms} Bathrooms</div>
                    </div>
                    <div style="text-align: center; padding: 15px; background: #f8f9fa; border-radius: 8px;">
                        <i class="fas fa-ruler-combined" style="font-size: 1.5rem; color: #ff6b35; margin-bottom: 8px;"></i>
                        <div style="font-weight: 600;">${property.area} sq ft</div>
                    </div>
                </div>
                
                <div style="margin-bottom: 30px;">
                    <h3 style="font-size: 1.3rem; margin-bottom: 15px; color: #333;">Description</h3>
                    <p style="color: #666; line-height: 1.6;">${property.description}</p>
                </div>
                
                <div style="margin-bottom: 30px;">
                    <h3 style="font-size: 1.3rem; margin-bottom: 15px; color: #333;">Features</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                        ${property.features.map(feature => 
                            `<span style="background: #e3f2fd; color: #1976d2; padding: 8px 15px; border-radius: 20px; font-size: 0.9rem;">${feature}</span>`
                        ).join('')}
                    </div>
                </div>
                
                <div style="display: flex; gap: 15px;">
                    <button style="flex: 1; background: #2c5aa0; color: white; border: none; padding: 15px; border-radius: 8px; font-weight: 600; cursor: pointer; transition: background 0.3s ease;" onmouseover="this.style.background='#1e3d6f'" onmouseout="this.style.background='#2c5aa0'">
                        <i class="fas fa-phone"></i> Contact Agent
                    </button>
                    <button style="flex: 1; background: #ff6b35; color: white; border: none; padding: 15px; border-radius: 8px; font-weight: 600; cursor: pointer; transition: background 0.3s ease;" onmouseover="this.style.background='#e55a2b'" onmouseout="this.style.background='#ff6b35'">
                        <i class="fas fa-calendar"></i> Schedule Tour
                    </button>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close property modal
function closePropertyModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Handle contact form submission
function handleContactForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Simulate form submission
    const submitBtn = event.target.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Initialize event listeners
function initializeEventListeners() {
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            filterProperties(e.target.getAttribute('data-filter'));
        });
    });
    
    // Search button
    searchBtn.addEventListener('click', searchProperties);
    
    // Enter key search
    locationSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchProperties();
        }
    });
    
    // Modal close
    closeModal.addEventListener('click', closePropertyModal);
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closePropertyModal();
        }
    });
    
    // Contact form
    contactForm.addEventListener('submit', handleContactForm);
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize navigation
function initializeNavigation() {
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navMenu.addEventListener('click', (e) => {
        if (e.target.classList.contains('nav-link')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = '#fff';
            navbar.style.backdropFilter = 'none';
        }
    });
}

// Add some interactive animations
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe property cards
    document.querySelectorAll('.property-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Initialize scroll animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(addScrollAnimations, 100);
});

// Add loading animation for property cards
function showLoadingAnimation() {
    propertiesGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 50px;">
            <div style="display: inline-block; width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #2c5aa0; border-radius: 50%; animation: spin 1s linear infinite;"></div>
            <p style="margin-top: 20px; color: #666;">Loading properties...</p>
        </div>
    `;
}

// Add CSS for loading animation
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Export functions for global access
window.openPropertyModal = openPropertyModal;
window.searchProperties = searchProperties;
window.filterProperties = filterProperties;
