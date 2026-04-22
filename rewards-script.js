// Rewards Page Script

const locationSelector = document.querySelector('.location-selector');
const universityModal = document.getElementById('universityModal');
const modalCloseBtn = document.querySelector('.close-btn');
const searchBtn = document.getElementById('searchBtn');
const notificationBtn = document.getElementById('notificationBtn');
const monthSelector = document.getElementById('monthSelector');

// Chart.js Pie Chart for Monthly Spending
const ctx = document.getElementById('spendingChart').getContext('2d');

// Monthly spending data
const spendingData = {
    april: {
        labels: ['Snacks & Drinks', 'Food & Meals', 'Coffee & Energy', 'Other'],
        data: [89.50, 62.30, 38.90, 18.45],
        colors: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3']
    },
    march: {
        labels: ['Snacks & Drinks', 'Food & Meals', 'Coffee & Energy', 'Other'],
        data: [95.75, 58.20, 42.15, 20.10],
        colors: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3']
    },
    february: {
        labels: ['Snacks & Drinks', 'Food & Meals', 'Coffee & Energy', 'Other'],
        data: [78.90, 71.40, 35.60, 15.25],
        colors: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3']
    },
    january: {
        labels: ['Snacks & Drinks', 'Food & Meals', 'Coffee & Energy', 'Other'],
        data: [82.30, 65.80, 39.50, 18.75],
        colors: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3']
    }
};

// Initialize default chart
let spendingChart = createChart('april');

function createChart(month) {
    const data = spendingData[month];
    
    if (spendingChart) {
        spendingChart.destroy();
    }

    spendingChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: data.labels,
            datasets: [{
                data: data.data,
                backgroundColor: data.colors,
                borderColor: '#ffffff',
                borderWidth: 3,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: { size: 14, weight: 'bold' },
                    bodyFont: { size: 13 },
                    callbacks: {
                        label: function(context) {
                            return '$' + context.parsed + '.00';
                        }
                    }
                }
            }
        }
    });

    return spendingChart;
}

// Month selector change handler
monthSelector.addEventListener('change', function(e) {
    const selectedMonth = e.target.value;
    createChart(selectedMonth);
    updateBreakdownDisplay(selectedMonth);
    showNotification(`Showing ${selectedMonth.charAt(0).toUpperCase() + selectedMonth.slice(1)} 2026 spending! 📊`);
});

// Update breakdown display when month changes
function updateBreakdownDisplay(month) {
    const breakdownItems = document.querySelectorAll('.breakdown-item');
    const data = spendingData[month];
    const total = data.data.reduce((a, b) => a + b, 0);

    breakdownItems.forEach((item, index) => {
        const amount = data.data[index];
        const percentage = ((amount / total) * 100).toFixed(0);
        
        item.querySelector('.breakdown-amount').textContent = '$' + amount.toFixed(2);
        item.querySelector('.breakdown-percentage').textContent = percentage + '%';
    });
}

// Education Card Click Handler
document.querySelectorAll('.education-card').forEach(card => {
    card.addEventListener('click', function() {
        const title = this.querySelector('h4').textContent;
        showNotification(`Opening: "${title}" 📖`);
    });
});

// Quick Action Buttons
document.querySelectorAll('.action-btn').forEach(button => {
    button.addEventListener('click', function() {
        const actionText = this.querySelector('span:last-child').textContent;
        
        switch(actionText) {
            case 'Redeem Points':
                showNotification('Navigating to redemption center with 1,850 points! 💎');
                break;
            case 'Download Report':
                showNotification('Generating monthly report... Download started! 📥');
                break;
            case 'Set Alerts':
                showNotification('Opening alert settings... Customize your notifications! 🔔');
                break;
            case 'Get Advice':
                showNotification('Loading AI financial advisor... Chat coming soon! 💬');
                break;
        }
    });
});

// Edit Limits Button
document.querySelector('.edit-limits-btn').addEventListener('click', function(e) {
    e.preventDefault();
    showNotification('Entering edit mode for spending limits... ✏️');
});

// Limit Item Click Handler
document.querySelectorAll('.limit-item').forEach(item => {
    item.addEventListener('click', function() {
        const category = this.querySelector('.limit-category').textContent;
        showNotification(`Managing ${category} limit... 🎯`);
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
    
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Search Button
searchBtn.addEventListener('click', function() {
    showNotification('Search feature coming soon! 🔍');
});

// Notification Button
notificationBtn.addEventListener('click', function() {
    showNotification('You have 2 new alerts! 🚨');
});

// Page Load Animation
window.addEventListener('load', function() {
    console.log('711 Campus Rewards Page Loaded! 💰');
    showNotification('Welcome to your Rewards Dashboard! 🎁');

    // Add fade-in animation to all cards
    const cards = document.querySelectorAll('.education-card, .limit-item, .action-btn');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animation = `fadeIn 0.3s ease ${index * 0.05}s forwards`;
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        universityModal.classList.remove('active');
    }
});

// Add fade-in animation to style if needed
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

console.log('%c711 CAMPUS - Rewards & Savings Dashboard', 'font-size: 18px; color: #ff6b35; font-weight: bold;');
console.log('Total Savings:', '$247.56');
console.log('Reward Points:', '1,850');
console.log('Categories Tracked:', 4);
