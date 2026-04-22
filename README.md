# 711 Campus - College Campus Finance App Mockup

A modern, mobile-optimized web application mockup for a 7-Eleven campus-based finance and deals platform targeting college-aged students in the US. Includes shopping deals, rewards analytics, and integrated banking features.

## 📱 Features

### Core Features
- **Mobile-First UI Design** - Fully responsive design optimized for smartphone screens
- **University Selection** - Switch between multiple partner universities (Stanford, UC Berkeley, Harvard, Yale, MIT)
- **Horizontal Scrolling Galleries** - UberEats-style scrollable deal sections
- **Location-Based Deals** - Hot deals, university-specific specials, and flash sales
- **Cross-University Rewards Program** - Earn points at any partner campus 711 store
- **Quick Delivery Integration** - Express (15 min), Standard (30 min), and In-Store Pickup options
- **Rewards Dashboard** - View savings, analyze spending by category, set spending limits, and access financial education
- **Campus Bank Integration** - Check balance, find nearby ATMs, view transaction history
- **Bottom Navigation Toolbar** - Five-tab navigation: Items, Delivery, Deals, Rewards, Bank

### Interactive Components
- University campus selector with modal
- Real-time notification system
- Interactive deal cards with add-to-cart functionality
- Interactive pie chart for spending analytics
- Reward redemption system and point tracking
- Spending limit trackers with progress bars
- Financial education content gallery
- ATM locator with directions
- Transaction history with categorization
- Bank account features and security options

## 🏗️ Project Structure

```
711-website/
├── index.html            # Main shopping/deals page
├── rewards.html          # Rewards, savings, and financial analytics page
├── bank.html             # Banking services and ATM locator page
├── styles.css            # Mobile-optimized CSS with responsive design
├── script.js             # Main page JavaScript interactivity
├── rewards-script.js     # Rewards page with Chart.js integration
├── bank-script.js        # Bank page interactive features
└── README.md             # This file
```

## 📄 Pages Overview

### 🛍️ Main Page (index.html)
- Hot Deals section with timed discounts
- University-specific specials
- Campus Rewards Program overview
- Partner university showcase
- Quick delivery options
- Navigation to other sections

### ⭐ Rewards Page (rewards.html)
- **Total Savings Display** - Shows monthly savings amount
- **Spending Analytics** - Interactive pie chart showing spending by category (Snacks & Drinks, Food & Meals, Coffee & Energy, Other)
- **Monthly Selector** - Switch between different months to view historical spending
- **Spending Limits** - Visual progress bars for each spending category with remaining budget
- **Financial Education Gallery** - 8 educational cards covering:
  - The 50/30/20 Budget Rule
  - Setting Smart Spending Goals
  - Emergency Fund Basics
  - Track & Analyze Spending
  - Smart Credit Card Use
  - College Discounts & Deals
  - Reduce Daily Expenses
  - Student Loan Basics
- **Quick Actions** - Redeem points, download reports, set alerts, get financial advice
- **Reward Points Tracker** - Current points and point value in dollars

### 🏦 Bank Page (bank.html)
- **Account Balance Display** - Large, prominent balance card with account details
- **Quick Stats** - Four stat cards showing:
  - Checking account balance
  - Savings account balance
  - Credit used / available
  - Account status (Good Standing)
  - Pending transactions count
- **Nearby ATMs & Branches** - 4 ATM/branch locations with:
  - Distance information
  - Full address
  - Directions button
  - Call button for phone contact
- **Recent Transactions** - 6 recent transactions with:
  - Transaction type and description
  - Date and time
  - Amount (color-coded for debit/credit)
- **Account Security Features** - Quick access buttons for:
  - Password management
  - Transaction alerts
  - Card lock
  - Customer support
- **Financial Tips Gallery** - 4 educational cards for students
- **Quick Features** - Four main banking actions:
  - Mobile deposits
  - ATM withdrawals
  - Account transfers
  - Student loan management

## 🎨 Design Features

### Color Scheme
- **Primary Orange**: `#ff6b35` - 7-Eleven brand red/orange
- **Secondary Blue**: `#004e89` - Professional secondary color
- **Accent Green**: `#1fab89` - Success and positive actions
- **Danger Red**: `#f24236` - Discounts and alerts
- **Purple**: `#667eea` - Alternative accent (used for Bank page)
- **Light Background**: `#f5f5f5` - Soft, clean interface

### UI Components
1. **Header** - Sticky location selector with search and notification buttons
2. **Deal Cards** - Horizontal scrolling galleries with discount badges
3. **Reward Cards** - Redemption options with point values
4. **University Cards** - Partner institution showcase
5. **Delivery Options** - Three delivery methods with features
6. **Bottom Navigation** - Five-tab navigation system (Items, Delivery, Deals, Rewards, Bank)
7. **Chart Widget** - Interactive pie chart for spending analytics
8. **Progress Bars** - Visual spending limit trackers
9. **ATM Cards** - Location cards with distance and contact info
10. **Transaction Items** - Color-coded transaction history
11. **University Modal** - Campus selector overlay

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Chart.js library (loaded via CDN for rewards page)
- No other external dependencies required

### Running the App

#### Option 1: Local File
1. Download all files to a folder
2. Open `index.html` in a web browser (or any of the pages directly)
3. The app will load immediately - all pages are interconnected via the navbar

#### Option 2: Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js http-server
npx http-server
```
Then visit `http://localhost:8000` to access the app.

#### Option 3: VS Code Live Server
1. Install "Live Server" extension
2. Right-click on any HTML file and select "Open with Live Server"
3. The app will automatically reload on file changes

## 🧭 Navigation

The app features a persistent bottom navigation bar with five main sections:

| Icon | Tab | Page | Purpose |
|------|-----|------|---------|
| 🛍️ | Items | index.html | Browse deals and shop |
| 🚚 | Delivery | index.html | View delivery options |
| 🎉 | Deals | index.html | Flash deals section |
| ⭐ | Rewards | rewards.html | Savings, analytics, and financial tips |
| 🏦 | Bank | bank.html | Banking services and ATM locator |

Click any navbar item to navigate to that section. All pages maintain the same navbar for consistent navigation.

## 📋 Main Page Sections & Mockup Data

### 🔥 Hot Deals
- **Monster Energy** - 40% off, expires in 2 hours
- **Hot Pizza Slice** - 35% off, expires in 4 hours
- **Fresh Donuts** - Buy 2 Get 1, expires in 6 hours
- **Iced Coffee** - 30% off, expires in 8 hours

### 🦁 Stanford Specials
- **Cardinal Snack Pack** - Stanford exclusive with free delivery
- **Deli Sandwich** - Lunch special 11am-2pm
- **Drink + Snack Combo** - Earns 100 reward points
- **Fresh Smoothie** - Health-conscious option

### ⭐ Campus Rewards Program
- Earn 10 points per $1 spent
- Redeem for gift cards, free items, and bonuses
- Cross-university point transfers
- Exclusive member deals

### 🌍 Partner Universities
- Stanford University - 3 Stores
- UC Berkeley - 5 Stores
- Harvard University - 4 Stores
- Yale University - 2 Stores
- MIT - 3 Stores

### 🚚 Delivery Options
- **Express (15 min)** - $0 delivery on first order
- **Standard (30 min)** - Free over $15
- **In-Store Pickup** - Ready in 5 minutes

## 💰 Rewards Page Data

### Monthly Spending Analytics
- **Snacks & Drinks**: $89.50 (42%)
- **Food & Meals**: $62.30 (29%)
- **Coffee & Energy**: $38.90 (18%)
- **Other**: $18.45 (11%)
- **Total**: $209.15

### Spending Limits Tracked
- Snacks & Drinks: $150/month
- Food & Meals: $100/month
- Coffee & Energy: $75/month
- Total Monthly Budget: $300

### User Stats
- Total Savings This Month: $247.56
- Reward Points: 1,850 (worth $18.50)
- Transactions: 12

## 🏦 Bank Page Data

### Account Information
- **Checking Balance**: $1,247.50
- **Savings Balance**: $847.50
- **Account Status**: Good Standing
- **Recent Transactions**: 6 visible

### Nearby ATMs/Branches
1. Stanford Shopping Center ATM - 0.3 miles
2. Campus Bank Branch (Palo Alto) - 0.8 miles
3. Memorial Church ATM - 0.5 miles
4. Downtown Palo Alto ATM - 1.2 miles

### Recent Transactions
- Direct Deposit: +$850.00
- Taco Bell Purchase: -$12.50
- Netflix Membership: -$15.99
- McDonald's: -$8.75
- Campus Work Payment: +$150.00
- Amazon Purchase: -$45.99

## 🎯 Interactive Features

### Rewards Page Features
- **Month Selector** - Switch between different months to view spending history
- **Spending Chart** - Interactive pie chart showing expense distribution
- **Edit Spending Limits** - Adjust your monthly budget caps
- **Education Cards** - Click to read financial tips
- **Redeem Points** - Convert reward points to discounts
- **Download Reports** - Export spending data
- **Set Alerts** - Get notifications for spending limit warnings

### Bank Page Features
- **Account Balance** - Large, easy-to-read balance display
- **ATM Locator** - Find nearby ATMs with one-click directions
- **Transaction History** - Color-coded recent transactions
- **Quick Actions** - Fast access to common banking functions
- **Security Settings** - Password, alerts, and card lock options
- **Financial Tips** - Tips for college students' financial health

### Interactive Elements (All Pages)
- **Location Selector** - Click to change university campus
- **Deal Cards** - Click to add to cart (shows toast notification)
- **Reward Cards** - Click Redeem to claim points
- **ATM Cards** - Click to view directions or call
- **Transfer/Payment Buttons** - Access banking functions
- **Educational Content** - Click cards to read full articles
- **Search Button** - Quick search functionality
- **Notification Bell** - System announcements

### Keyboard Shortcuts
- **ESC** - Close university selection modal (on all pages)
- **Shift + Right Arrow** - Navigate to next tab
- **Shift + Left Arrow** - Navigate to previous tab

## 📱 Responsive Design

### Mobile Layout (Default)
- Optimized for screens 320px - 480px
- Single column grid with full-width cards
- Horizontal scrolling galleries
- Bottom-fixed navigation bar
- Touch-friendly button sizes
- Readable font sizes on small screens

### Tablet Layout
- 480px - 768px width
- Two-column grids for education and feature cards
- Improved spacing between sections
- Larger card sizing

### Desktop Layout
- 768px+ width with centered container (max 800px)
- Four-column grids for galleries
- Professional presentation with hover effects
- Enhanced transitions and animations

## 🔧 Customization

### Adding New Deals (index.html)
Edit the hotDealsGallery section:
```html
<div class="deal-card">
    <div class="card-image [gradient-class]">
        <div class="discount-badge">-40%</div>
    </div>
    <div class="card-content">
        <h3>Product Name</h3>
        <p class="original-price"><strike>$9.99</strike></p>
        <p class="sale-price">$5.99</p>
        <p class="timer">⏱️ Expires in 2h</p>
    </div>
</div>
```

### Adding New Universities
Edit the university modal and cards in HTML:
```html
<div class="university-card" data-university="University Name">
    <div class="uni-logo">🎓</div>
    <h3>University Name</h3>
    <p class="location">City, State</p>
    <p class="stores">X Stores</p>
</div>
```

### Changing Brand Colors
Update CSS variables in `styles.css`:
```css
:root {
    --primary-color: #ff6b35;      /* Main brand color */
    --secondary-color: #004e89;    /* Accent color */
    --accent-color: #1fab89;       /* Success color */
    --danger-color: #f24236;       /* Alert/discount color */
}
```

## 🎓 Technology Stack

- **HTML5** - Semantic structure and markup
- **CSS3** - Flexbox, Grid, CSS Variables, Animations, Gradients
- **Vanilla JavaScript** - No frameworks, pure DOM manipulation
- **Chart.js** - Interactive pie chart for spending analytics (rewards page)
- **Responsive Design** - Mobile-first approach with media queries
- **Accessibility** - Semantic HTML and keyboard navigation support

## ✨ Key Features Explained

### Sticky Header
The header remains fixed at the top while scrolling, maintaining access to location selection and search/notification buttons across all pages.

### Horizontal Scrolling Galleries  
Deal, reward, and ATM cards are displayed in touch-friendly horizontal scrolling containers, similar to popular delivery apps (UberEats, DoorDash).

### Interactive Pie Chart
The Rewards page uses Chart.js to create an interactive doughnut chart showing spending distribution across categories with dynamic tooltips.

### Toast Notification System
Interactive toast notifications appear at the bottom of the screen for user actions, confirmations, and alerts. They automatically dismiss after 3 seconds.

### Modal University Selector
Click the campus location to open a beautiful modal overlay for selecting different university campuses (available on all pages).

### Persistent Bottom Navigation
Five-icon tab navigation system at the bottom of each page for easy access to all sections. The active tab is highlighted.

### Real-Time Data Visualization
Progress bars dynamically display spending against set limits with color-coded status indicators.

## 🚀 Future Enhancement Ideas

### Phase 2 Features
- User authentication and login system
- Backend integration for real deals and inventory
- Payment processing integration
- Order history and saved preferences
- Push notifications for deals
- In-app chat support with customer service

### Phase 3 Features
- Real-time location tracking
- Rating and review system for deals
- Social sharing features
- Gamification (badges, leaderboards)
- Sustainability tracking (carbon offset)
- Augmented Reality (AR) product preview

### Advanced Features
- Progressive Web App (PWA) functionality
- Offline mode support
- AI-powered personalized recommendations
- Integration with main 711 corporation systems
- Campus ambassador program
- Bill payment integration with utilities

## 📄 Browser Compatibility

### Desktop Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Opera 76+

### Mobile Browsers
- iOS Safari 13+
- Chrome Mobile 90+
- Firefox Mobile 88+
- Samsung Internet 14+
- UC Browser

### Notes
- For the rewards chart feature, browsers must support HTML5 Canvas
- Local storage is used for persistent app state
- Geolocation API used for ATM locator (with permission)

## 📝 License

This project is a mockup/design prototype for educational and demonstration purposes. All designs and code are theoretical.

## 👨‍💻 Development Notes

- No heavy external dependencies (Chart.js is lightweight, loaded from CDN)
- Pure vanilla JavaScript for maximum compatibility and performance
- CSS Grid and Flexbox for modern responsive layout
- Touch-friendly interface with adequate spacing and button sizes
- Scalable component-based CSS structure
- Mobile-first CSS approach with responsive media queries
- All CSS variables defined at root for easy theming
- Semantic HTML structure for accessibility
- Debounced interactions for better performance

## 🔐 Security Considerations

While this is a mockup, in production the following should be implemented:
- HTTPS/TLS encryption for all data transmission
- OAuth 2.0 for authentication
- API rate limiting to prevent abuse
- Input validation and sanitization
- SQL injection prevention
- CSRF token validation
- PCI DSS compliance for payment data
- Regular security audits

## 🤝 Support & Questions

For questions or suggestions about this mockup:
1. Review the inline code comments in each file
2. Check the customization section above for common modifications
3. Inspect elements using browser dev tools to understand the structure
4. Refer to the Pages Overview section for feature explanations

---

**🎓 711 Campus** - Connecting College Students to Flash Deals Everywhere
*A 7-Eleven Campus Retail Initiative*
*Mockup Version 1.0 | Created April 2026*