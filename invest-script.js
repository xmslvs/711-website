// DOM Elements
const investTabs = document.querySelectorAll('.invest-tab');
const platformBtns = document.querySelectorAll('.platform-btn');
const navButtons = document.querySelectorAll('.nav-btn');

// Investment Category Sections
const stocksSection = document.getElementById('stocks-section');
const etfsSection = document.getElementById('etfs-section');
const cryptoSection = document.getElementById('crypto-section');
const predictionSection = document.getElementById('prediction-section');

// Prediction Market Sections
const kalshiMarkets = document.getElementById('kalshi-markets');
const polymarketMarkets = document.getElementById('polymarket-markets');

let currentCategory = 'stocks';
let currentPlatform = 'kalshi';

// Investment Category Tab Switching
investTabs.forEach(tab => {
    tab.addEventListener('click', function() {
        investTabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        currentCategory = this.getAttribute('data-category');
        switchInvestmentCategory(currentCategory);
    });
});

function switchInvestmentCategory(category) {
    // Hide all sections
    stocksSection.classList.add('hidden');
    etfsSection.classList.add('hidden');
    cryptoSection.classList.add('hidden');
    predictionSection.classList.add('hidden');
    
    // Show selected section
    switch(category) {
        case 'stocks':
            stocksSection.classList.remove('hidden');
            break;
        case 'etfs':
            etfsSection.classList.remove('hidden');
            break;
        case 'crypto':
            cryptoSection.classList.remove('hidden');
            break;
        case 'prediction':
            predictionSection.classList.remove('hidden');
            break;
    }
    
    // Scroll to top of content
    document.querySelector('.main-content').scrollTo({ top: 0, behavior: 'smooth' });
}

// Market Platform Switching
platformBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        platformBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        currentPlatform = this.getAttribute('data-platform');
        switchMarketPlatform(currentPlatform);
    });
});

function switchMarketPlatform(platform) {
    kalshiMarkets.classList.add('hidden');
    polymarketMarkets.classList.add('hidden');
    
    if (platform === 'kalshi') {
        kalshiMarkets.classList.remove('hidden');
    } else if (platform === 'polymarket') {
        polymarketMarkets.classList.remove('hidden');
    }
}

// Navigation Tab Switching
navButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href !== '#') {
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        }
    });
});

// Button Event Listeners
document.getElementById('depositBtn')?.addEventListener('click', function() {
    showNotification('Deposit feature coming soon! 💰');
});

document.getElementById('withdrawBtn')?.addEventListener('click', function() {
    showNotification('Withdraw feature coming soon! 💳');
});

// Notification function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    notification.style.display = 'block';
    notification.style.animation = 'slideUp 0.3s ease';
    
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Price animation effect
function animatePriceChange() {
    const priceElements = document.querySelectorAll('.current-price, .holdingValue');
    priceElements.forEach(el => {
        el.style.animation = 'pulse 0.5s ease';
    });
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Invest page loaded');
    
    // Set active tab on navigation
    const investNav = document.querySelector('a[href="invest.html"]');
    if (investNav) {
        investNav.classList.add('active');
    }
});

// Add some interactivity to holding cards
const holdingCards = document.querySelectorAll('.holding-card');
holdingCards.forEach(card => {
    card.addEventListener('click', function() {
        console.log('Card clicked - full details view would open');
    });
    
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Market card interactions
const marketCards = document.querySelectorAll('.market-card');
marketCards.forEach(card => {
    card.addEventListener('click', function() {
        console.log('Market card clicked - trading interface would open');
    });
});

// Watchlist item interactions
const watchlistItems = document.querySelectorAll('.watchlist-item');
watchlistItems.forEach(item => {
    item.addEventListener('click', function() {
        const symbol = this.querySelector('.watchlist-symbol').textContent;
        showNotification(`${symbol} details view coming soon! 📊`);
    });
});
