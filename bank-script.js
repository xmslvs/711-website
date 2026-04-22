// Bank Page Script

const searchBtn = document.getElementById('searchBtn');
const notificationBtn = document.getElementById('notificationBtn');

// Balance Card Buttons
document.getElementById('transferBtn').addEventListener('click', function() {
    showNotification('Opening transfer interface... 💸');
});

document.getElementById('payBtn').addEventListener('click', function() {
    showNotification('Opening bill payment system... 📋');
});

// Feature Cards - Main Section
document.getElementById('depositBtn').addEventListener('click', function() {
    showNotification('Opening mobile check deposit... 📸');
});

document.getElementById('withdrawBtn').addEventListener('click', function() {
    showNotification('Finding nearby ATMs... 🏧');
});

document.getElementById('transferBtn2').addEventListener('click', function() {
    showNotification('Opening transfer options... 💳');
});

document.getElementById('loanBtn').addEventListener('click', function() {
    showNotification('Loading student loan dashboard... 🎓');
});

// ATM Directions and Call Buttons
const atmLocations = [
    { name: 'Stanford Shopping Center ATM', phone: '(650) 555-0100' },
    { name: 'Campus Bank Branch - Palo Alto', phone: '(650) 555-0101' },
    { name: 'Memorial Church ATM', phone: '(650) 555-0102' },
    { name: 'Downtown Palo Alto ATM', phone: '(650) 555-0103' }
];

for (let i = 1; i <= 4; i++) {
    const directionsBtn = document.getElementById(`directions${i}`);
    const callBtn = document.getElementById(`call${i}`);
    
    directionsBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showNotification(`Opening directions to ${atmLocations[i-1].name}... 🗺️`);
    });
    
    callBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showNotification(`Calling ${atmLocations[i-1].phone}... ☎️`);
    });
}

// View Map Button
document.getElementById('viewMapBtn').addEventListener('click', function(e) {
    e.preventDefault();
    showNotification('Opening interactive ATM map... 🗺️');
});

// Transaction List - View All
document.getElementById('viewAllBtn').addEventListener('click', function(e) {
    e.preventDefault();
    showNotification('Loading full transaction history... 📜');
});

// Security Features
document.getElementById('passwordBtn').addEventListener('click', function() {
    showNotification('Opening password change interface... 🔐');
});

document.getElementById('notificationsBtn').addEventListener('click', function() {
    showNotification('Configuring transaction alerts... 🔔');
});

document.getElementById('cardLockBtn').addEventListener('click', function() {
    showNotification('Card lock feature - Coming soon! 🚫');
});

document.getElementById('supportBtn').addEventListener('click', function() {
    showNotification('Initiating chat with support team... 💬');
});

// Financial Tips Click Handlers
document.querySelectorAll('.bank-features .feature-card').forEach(card => {
    card.addEventListener('click', function() {
        const title = this.querySelector('h4').textContent;
        const description = this.querySelector('p').textContent;
        showNotification(`${title}: ${description} 📚`);
    });
});

// Search Button
searchBtn.addEventListener('click', function() {
    showNotification('Search feature coming soon! 🔍');
});

// Notification Button
notificationBtn.addEventListener('click', function() {
    showNotification('You have 1 pending transaction! 📬');
});

// Transaction Item Click Handler
document.querySelectorAll('.transaction-item').forEach(item => {
    item.addEventListener('click', function() {
        const name = this.querySelector('.transaction-name').textContent;
        const amount = this.querySelector('.transaction-amount').textContent;
        showNotification(`${name}: ${amount} 📊`);
    });
});

// Notification Toast System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 80px;
        left: 50%;
        transform: translateX(-50%);
        background-color: #667eea;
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
    
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Page Load Animation
window.addEventListener('load', function() {
    console.log('711 Campus Bank Page Loaded! 🏦');
    showNotification('Welcome to Campus Bank! 💰');
    
    // Add fade-in animation to all cards
    const cards = document.querySelectorAll('.atm-card, .transaction-item, .feature-card, .bank-stat');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animation = `fadeIn 0.3s ease ${index * 0.05}s forwards`;
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        // Can be used for modal closes in future
    }
});

// Add animations to style if needed
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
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
    
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

console.log('%c711 CAMPUS BANK', 'font-size: 18px; color: #667eea; font-weight: bold;');
console.log('Account Balance: $1,247.50');
console.log('Savings Account: $847.50');
console.log('Account Status: Good Standing');
console.log('Recent Transactions:', '6 visible');
console.log('Nearby ATMs:', '4 available');

// Simulate real-time notifications (demo purposes)
setTimeout(() => {
    showNotification('💡 Tip: Set up automatic savings to reach your financial goals!');
}, 5000);
