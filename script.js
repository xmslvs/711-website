// DOM Elements
const navButtons = document.querySelectorAll('.nav-btn');
const locationSelector = document.querySelector('.location-selector');
const universityModal = document.getElementById('universityModal');
const modalCloseBtn = document.querySelector('.close-btn');
const uniItems = document.querySelectorAll('.uni-item');
const mainContent = document.querySelector('.main-content');
const searchBtn = document.getElementById('searchBtn');
const notificationBtn = document.getElementById('notificationBtn');

let currentUniversity = 'Stanford';

// Navigation Tab Switching
navButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        navButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        const tab = this.getAttribute('data-tab');
        handleTabSwitch(tab);
    });
});

function handleTabSwitch(tab) {
    console.log('Switching to tab:', tab);
    
    // Show different content based on selected tab
    switch(tab) {
        case 'items':
            console.log('Showing items');
            break;
        case 'delivery':
            console.log('Showing delivery options');
            showNotification('Delivery options coming soon!');
            break;
        case 'deals':
            console.log('Showing deals');
            mainContent.scrollTo({ top: 0, behavior: 'smooth' });
            break;
        case 'rewards':
            console.log('Showing rewards');
            showNotification('You have 1,250 reward points! 🎉');
            break;
        case 'account':
            console.log('Showing account');
            showNotification('Account settings coming soon!');
            break;
    }
}

// University Selection Modal
locationSelector.addEventListener('click', function(e) {
    e.preventDefault();
    universityModal.classList.add('active');
});

modalCloseBtn.addEventListener('click', function() {
    universityModal.classList.remove('active');
});

// Close modal when clicking outside
universityModal.addEventListener('click', function(e) {
    if (e.target === universityModal) {
        universityModal.classList.remove('active');
    }
});

// University Selection
uniItems.forEach(item => {
    item.addEventListener('click', function() {
        const selectedUniversity = this.getAttribute('data-university');
        
        // Update current university
        currentUniversity = selectedUniversity;
        
        // Remove active class from all items
        uniItems.forEach(u => u.classList.remove('active'));
        
        // Add active class to selected item
        this.classList.add('active');
        
        // Update the location selector display
        const locationLabel = document.querySelector('.location-label');
        const locationDetail = document.querySelector('.location-detail');
        
        const universityNames = {
            'Stanford': { name: 'Stanford University', detail: '🦁 Memorial Church Area' },
            'Berkeley': { name: 'UC Berkeley', detail: '🐻 Sproul Plaza' },
            'Harvard': { name: 'Harvard University', detail: '🐴 Harvard Yard' },
            'Yale': { name: 'Yale University', detail: '🪶 Old Campus' },
            'MIT': { name: 'MIT', detail: '🔴 Infinite Corridor' }
        };
        
        if (universityNames[selectedUniversity]) {
            locationLabel.textContent = universityNames[selectedUniversity].name;
            locationDetail.textContent = universityNames[selectedUniversity].detail;
        }
        
        // Close modal with animation
        setTimeout(() => {
            universityModal.classList.remove('active');
            showNotification(`Switched to ${currentUniversity}! 🎓`);
            
            // Scroll to top to see the new content
            mainContent.scrollTo({ top: 0, behavior: 'smooth' });
        }, 200);
    });
});

// Search Button
searchBtn.addEventListener('click', function() {
    showNotification('Search feature coming soon! 🔍');
});

// Notification Button
notificationBtn.addEventListener('click', function() {
    showNotification('You have 2 new deals in your area! 🚨');
});

// Notification Toast System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 80px;
        left: 50%;
        transform: translateX(-50%);
        background-color: var(--primary-color);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        font-size: 14px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 300;
        animation: slideUp 0.3s ease;
        max-width: 90%;
        word-wrap: break-word;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add slide down animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(10px);
        }
    }
`;
document.head.appendChild(style);

// Deal Card Click Handler
document.querySelectorAll('.deal-card').forEach(card => {
    card.addEventListener('click', function() {
        const title = this.querySelector('.card-content h3').textContent;
        const price = this.querySelector('.sale-price').textContent;
        showNotification(`Adding ${title} (${price}) to cart! 🛒`);
    });
});

// Reward Card Redeem Handler
document.querySelectorAll('.redeem-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const title = this.parentElement.querySelector('h3').textContent;
        showNotification(`${title} redeemed! 🎉`);
    });
});

// University Card Click Handler
document.querySelectorAll('.university-card').forEach(card => {
    card.addEventListener('click', function() {
        const uniName = this.querySelector('h3').textContent;
        showNotification(`Viewing deals at ${uniName}!`);
    });
});

// Delivery Option Click Handler
document.querySelectorAll('.delivery-option').forEach(option => {
    option.addEventListener('click', function() {
        const deliveryType = this.querySelector('h3').textContent;
        showNotification(`${deliveryType} selected! ✓`);
    });
});

// CTA Button Handler
document.querySelector('.cta-button').addEventListener('click', function() {
    showNotification('Enrolled in Campus Rewards! 🎁 Start earning points today!');
});

// Smooth scroll for gallery
function setupGalleryScroll() {
    const galleries = document.querySelectorAll('.gallery-scroll');
    
    galleries.forEach(gallery => {
        // Add scrollbar animation on scroll
        gallery.addEventListener('scroll', function() {
            // This enables visual feedback
        });
    });
}

setupGalleryScroll();

// Page Load Animation
window.addEventListener('load', function() {
    console.log('711 Campus App loaded successfully! 🎓');
    showNotification('Welcome to 711 Campus! 👋');
    
    // Add fade-in animation to all cards
    const cards = document.querySelectorAll('.deal-card, .reward-card, .university-card, .delivery-option');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animation = `fadeIn 0.3s ease ${index * 0.05}s forwards`;
    });
});

// Debug info in console
console.log('%c711 CAMPUS - Finance App for College Students', 'font-size: 20px; color: #ff6b35; font-weight: bold;');
console.log('%cPowered by 7-Eleven Campus Stores', 'font-size: 14px; color: #004e89; font-weight: bold;');
console.log('Current University:', currentUniversity);
console.log('Available Features: Navigation, University Selection, Deal Cards, Rewards, Notifications');

// Service Worker Placeholder (for future PWA functionality)
if ('serviceWorker' in navigator) {
    console.log('Service Worker available for PWA functionality');
}

// Add keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // ESC key to close modal
    if (event.key === 'Escape') {
        universityModal.classList.remove('active');
    }
});

// Simulate real-time notifications (demo purposes)
setTimeout(() => {
    showNotification('⚡ Hot Deal Alert: 50% off select drinks today!');
}, 5000);

// Dynamic content update for current time
function updateTimeDisplay() {
    const now = new Date();
    const hours = now.getHours();
    let timeMessage = '';
    
    if (hours < 12) {
        timeMessage = 'Good Morning! ☀️';
    } else if (hours < 18) {
        timeMessage = 'Good Afternoon! 🌤️';
    } else {
        timeMessage = 'Good Evening! 🌙';
    }
    
    // This can be used to update a greeting if you add one to the HTML
    console.log(timeMessage);
}

updateTimeDisplay();

// Allow for tab switching via keyboard
const tabOrder = ['items', 'delivery', 'deals', 'rewards', 'account'];
let currentTabIndex = 0;

document.addEventListener('keydown', function(e) {
    // Arrow keys for tab navigation (optional feature)
    if (e.key === 'ArrowRight' && e.shiftKey) {
        currentTabIndex = (currentTabIndex + 1) % tabOrder.length;
        navButtons[currentTabIndex].click();
    } else if (e.key === 'ArrowLeft' && e.shiftKey) {
        currentTabIndex = (currentTabIndex - 1 + tabOrder.length) % tabOrder.length;
        navButtons[currentTabIndex].click();
    }
});
