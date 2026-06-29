# AutoDrive - Premium Car Dealership Website

A modern, feature-rich car dealership website built with HTML, CSS, and JavaScript.

## ✨ Features

### 🚗 Vehicle Catalog
- Browse a wide selection of vehicles (8+ pre-loaded cars)
- View detailed specifications for each car
- High-quality images and descriptions
- Filter by brand, type, and price
- Search functionality for quick discovery
- Modal popup with complete vehicle details

### 🔍 Advanced Search & Filter
- Search by vehicle name or model (real-time)
- Filter by brand (Toyota, Honda, BMW, Mercedes, Audi, Tesla, Ford)
- Filter by vehicle type (Sedan, SUV, Sports, Electric, Hybrid)
- Filter by maximum price
- Real-time filtering with instant results

### 📅 Test Drive Booking
- Easy-to-use booking form
- Select your preferred vehicle
- Choose date and time
- Add additional messages
- Form validation
- Instant confirmation message
- Beautiful gradient background

### ⭐ Customer Reviews
- Browse authentic customer testimonials
- 5-star ratings display
- Responsive review grid layout
- Social proof for customer trust
- 6 sample reviews included

### 📞 Contact & Location
- Multiple contact methods (phone, email, address)
- Business hours information
- Contact form for inquiries
- Social media links (Facebook, Twitter, Instagram, LinkedIn)
- Location information
- Icon-enhanced information display

### 📱 Responsive Design
- Fully responsive on all devices
- Mobile-first approach
- Touch-friendly navigation
- Mobile hamburger menu
- Optimized for tablets and desktops
- Smooth scrolling animations

## 🚀 Quick Start

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Amankumar0010/car-website.git
   ```

2. Navigate to the project directory:
   ```bash
   cd car-website
   ```

3. Open `index.html` in your web browser:
   ```bash
   # On macOS
   open index.html
   
   # On Windows
   start index.html
   
   # On Linux
   xdg-open index.html
   ```

### File Structure

```
car-website/
├── index.html       # Main HTML file with all sections
├── styles.css       # Complete styling and responsive design
├── script.js        # JavaScript functionality
└── README.md        # Documentation
```

## 📋 Features Breakdown

### Navigation
- Sticky navigation bar with AutoDrive logo
- Quick links to all sections (Home, Vehicles, Reviews, Booking, Contact)
- Mobile hamburger menu for smaller screens
- Smooth scrolling to sections
- Gradient background styling

### Hero Section
- Eye-catching banner with background image
- Welcome message and tagline
- Call-to-action button
- Semi-transparent overlay
- Responsive text sizing

### Vehicle Cards
- Beautiful card layout with hover effects
- Vehicle image, name, and specs
- Year, Type, Engine, and Fuel information
- Price display in red
- "View Details" button
- Smooth hover animations
- Grid layout that adapts to screen size

### Modal Popup
- Detailed vehicle information
- Full description and specifications
- Grid layout for specs
- "Book Test Drive" button
- Close button and click-outside to close
- Responsive sizing

### Booking System
- Professional form with gradient background
- Name and contact information fields
- Vehicle selection dropdown (auto-populated)
- Date and time picker
- Additional message field
- Form validation
- Success confirmation message with vehicle details
- Auto-hide message after 5 seconds

### Reviews Section
- Customer testimonials with authentic feedback
- 5-star rating display (★ symbols)
- Responsive grid layout
- Professional styling with left border accent
- White cards on gray background

### Contact Section
- Address with map icon
- Phone number with call icon
- Email address with envelope icon
- Business hours with clock icon
- Contact form for inquiries
- Grid layout for desktop, single column for mobile
- Icon-enhanced information display

### Footer
- Company information
- Quick links to main sections
- Social media links (clickable icons)
- Copyright information
- Dark gradient background
- Responsive layout

## 🚙 Pre-loaded Vehicles

1. **Toyota Camry** - $28,500 (Sedan)
2. **Honda CR-V** - $35,000 (SUV)
3. **BMW 3 Series** - $45,000 (Sedan)
4. **Mercedes-Benz E-Class** - $55,000 (Sedan)
5. **Audi Q5** - $50,000 (SUV)
6. **Tesla Model 3** - $42,000 (Electric)
7. **Ford Mustang** - $48,000 (Sports)
8. **Toyota Prius** - $32,000 (Hybrid)

## 🎨 Customization

### Adding New Vehicles

Edit `script.js` and add to the `vehicles` array:

```javascript
{
    id: 9,
    name: 'Vehicle Name',
    brand: 'Brand Name',
    type: 'Vehicle Type',
    year: 2024,
    price: 30000,
    image: 'image-url',
    mileage: '10,000 km',
    transmission: 'Automatic',
    engine: 'Engine specs',
    fuelType: 'Petrol',
    description: 'Vehicle description'
}
```

### Adding New Reviews

Edit `script.js` and add to the `reviews` array:

```javascript
{
    name: 'Customer Name',
    stars: 5,
    text: 'Review text here...'
}
```

### Customizing Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #e74c3c;      /* Red - Main accent */
    --secondary-color: #3498db;    /* Blue - Secondary */
    --dark-color: #2c3e50;         /* Dark gray - Text */
    --light-color: #ecf0f1;        /* Light gray - Background */
    --text-color: #333;            /* Dark text */
    --border-radius: 8px;          /* Border radius */
}
```

### Updating Contact Information

Edit in `index.html` contact section:
- Address: Line 248
- Phone number: Line 254
- Email: Line 260
- Business hours: Line 266
- Social media links: Footer section

## 🌐 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance

- Lightweight and fast loading
- Optimized images from Unsplash
- Minimal external dependencies (only Font Awesome)
- Clean, efficient vanilla JavaScript
- CSS Grid and Flexbox for responsive design
- No build process required

## 🎯 Future Enhancements

- Backend integration for real database
- User authentication system
- Online payment integration
- Admin panel for vehicle management
- Email notifications for bookings
- Customer account management
- Advanced analytics dashboard
- Multi-language support
- Real inventory management
- Customer testimonials submission form
- Vehicle comparison feature

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 📞 Contact

For questions or suggestions, please contact:
- **Email**: info@autodrive.com
- **Phone**: +1 (555) 123-4567
- **Address**: 123 Auto Street, Car City, CC 12345

## 👨‍💻 Author

Created by **Aman Kumar**

---

**Enjoy using AutoDrive!** 🚗✨