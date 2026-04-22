# 711 Campus - College Campus Finance App Mockup

A modern, mobile-optimized web application mockup for a 7-Eleven campus-based finance and deals platform targeting college-aged students in the US.

## 📱 Features

### Core Features
- **Mobile-First UI Design** - Fully responsive design optimized for smartphone screens
- **University Selection** - Switch between multiple partner universities (Stanford, UC Berkeley, Harvard, Yale, MIT)
- **Horizontal Scrolling Galleries** - UberEats-style scrollable deal sections
- **Location-Based Deals** - Hot deals, university-specific specials, and flash sales
- **Cross-University Rewards Program** - Earn points at any partner campus 711 store
- **Quick Delivery Integration** - Express (15 min), Standard (30 min), and In-Store Pickup options
- **Bottom Navigation Toolbar** - Easy access to main sections: Items, Delivery, Deals, Rewards, Account

### Interactive Components
- University campus selector with modal
- Real-time notification system
- Interactive deal cards with add-to-cart functionality
- Reward redemption system
- Expandable sections and galleries
- Search and notification buttons
- Smooth animations and transitions

## 🏗️ Project Structure

```
711-website/
├── index.html       # Main HTML file with all page structure
├── styles.css       # Mobile-optimized CSS with responsive design
├── script.js        # JavaScript interactivity and event handlers
└── README.md        # This file
```

## 🎨 Design Features

### Color Scheme
- **Primary Orange**: `#ff6b35` - 7-Eleven brand red/orange
- **Secondary Blue**: `#004e89` - Professional secondary color
- **Accent Green**: `#1fab89` - Success and positive actions
- **Danger Red**: `#f24236` - Discounts and alerts
- **Light Background**: `#f5f5f5` - Soft, clean interface

### UI Components
1. **Header** - Sticky location selector with search and notification buttons
2. **Deal Cards** - Horizontal scrolling galleries with discount badges
3. **Reward Cards** - Redemption options with point values
4. **University Cards** - Partner institution showcase
5. **Delivery Options** - Three delivery methods with features
6. **Bottom Navigation** - Five-tab navigation system for main sections
7. **University Modal** - Campus selector overlay

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required (pure HTML/CSS/JS)

### Running the App

#### Option 1: Local File
1. Download all files to a folder
2. Open `index.html` in a web browser
3. The app should load immediately

#### Option 2: Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js http-server
npx http-server
```
Then open `http://localhost:8000` in your browser.

#### Option 3: VS Code Live Server
1. Install "Live Server" extension
2. Right-click on `index.html` and select "Open with Live Server"

## 📋 Sections & Mockup Data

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

## 🎯 Navigation & Interactions

### Bottom Toolbar Tabs
1. **Items** 🛍️ - Browse products
2. **Delivery** 🚚 - Delivery options
3. **Deals** 🎉 - Flash deals & specials
4. **Rewards** ⭐ - Loyalty program
5. **Account** 👤 - User profile & settings

### Interactive Elements
- **Location Selector** - Click to change university campus
- **Deal Cards** - Click to add to cart (shows notification)
- **Reward Cards** - Click Redeem to claim points
- **University Cards** - Click to view campus-specific deals
- **Delivery Options** - Click to select delivery method
- **Search Button** - Access search functionality
- **Notification Bell** - View system announcements

### Keyboard Shortcuts
- **ESC** - Close university selection modal
- **Shift + Right Arrow** - Next tab
- **Shift + Left Arrow** - Previous tab

## 📱 Responsive Design

### Mobile Layout (Default)
- Optimized for screens 320px - 480px
- Single column grid with full-width cards
- Horizontal scrolling galleries
- Bottom-fixed navigation

### Tablet Layout
- 768px and above
- Larger font sizes
- Improved spacing
- Card sizing adjustments

### Desktop Layout
- 800px+ width with centered container
- Professional presentation
- Hover effects and transitions

## 🔧 Customization

### Adding New Deals
Edit the HTML in the respective gallery section:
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

- **HTML5** - Semantic structure
- **CSS3** - Flexbox, Grid, CSS Variables, Animations
- **Vanilla JavaScript** - No frameworks, pure DOM manipulation
- **Responsive Design** - Mobile-first approach
- **Accessibility** - Semantic HTML and keyboard navigation

## ✨ Features Explained

### Sticky Header
The header remains fixed at the top while scrolling, maintaining access to location selection and search/notification buttons.

### Horizontal Scrolling Galleries
Deal and reward cards are displayed in touch-friendly horizontal scrolling containers, similar to popular delivery apps (UberEats, DoorDash).

### Notification System
Interactive toast notifications appear at the bottom of the screen for user actions, confirmations, and alerts.

### Modal University Selector
Click the campus location to open a beautiful modal overlay for selecting different university campuses.

### Bottom Navigation
Five-tab navigation system for easy access to main app sections, following modern mobile app patterns.

## 🚀 Future Enhancement Ideas

- Backend integration for real deals and inventory
- User authentication and login system
- Payment processing integration
- Real-time location tracking
- Push notifications
- Order history and saved preferences
- In-app chat support
- Rating and review system
- Augmented Reality (AR) product preview
- Progressive Web App (PWA) functionality
- Social sharing features
- Sustainability tracking (carbon offset)

## 📄 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile, Firefox Mobile)

## 📝 License

This project is a mockup/design prototype for educational and demonstration purposes.

## 👨‍💻 Development Notes

- No external dependencies or CDNs required
- Pure vanilla JavaScript for maximum compatibility
- CSS Grid and Flexbox for modern responsive layout
- Touch-friendly interface with adequate spacing
- Scalable component-based structure
- Mobile-first CSS approach

## 🤝 Support

For questions or suggestions about this mockup:
1. Review the code comments in each file
2. Check the customization section above
3. Inspect element using browser dev tools to understand structure

---

**🎓 711 Campus** - Connecting College Students to Flash Deals Everywhere
*A 7-Eleven Campus Retail Initiative*