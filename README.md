# 🚀 BOMBA SPORTS - Premium Sports Equipment Shop

A modern, responsive e-commerce website for sports equipment with smooth animations, multiple categories, and full-featured shopping experience.

## 📋 Features

✅ **Modern Design**
- Black and red color scheme with smooth animations
- Responsive design (mobile, tablet, desktop)
- Gradient effects and glowing elements
- Smooth page transitions and hover effects

✅ **Multiple Sport Categories**
- Basketball equipment
- Tennis gear
- MMA/Combat sports
- Football/Soccer equipment

✅ **Complete E-Commerce Functionality**
- Product catalog with detailed pages
- Shopping cart system
- User authentication (Login/Sign Up)
- Review and rating system
- Image upload capability
- Wishlist functionality

✅ **User Features**
- Secure login and sign up system
- Profile management
- Shopping cart with quantity adjustment
- Order checkout
- Review and rate products
- Save customer reviews in browser storage

✅ **Administrator Features**
- Add/manage products
- Upload custom product images
- View customer reviews
- Track inventory

## 🎯 Getting Started

### Requirements
- Any modern web browser (Chrome, Firefox, Edge, Safari)
- No server required - runs completely in browser with localStorage

### Installation
1. Download all files to your computer
2. Keep all files in the same folder:
   - index.html
   - basketball.html, tennis.html, mma.html, football.html
   - product-detail.html
   - login.html, signup.html, cart.html
   - styles.css
   - app.js

3. Open `index.html` in your web browser

## 📁 File Structure

```
bomba-sports/
├── index.html              # Home page
├── basketball.html         # Basketball category
├── tennis.html             # Tennis category
├── mma.html                # MMA category
├── football.html           # Football category
├── product-detail.html     # Product detail page
├── login.html              # Login page
├── signup.html             # Sign up page
├── cart.html               # Shopping cart
├── styles.css              # All styling and animations
└── app.js                  # All JavaScript functionality
```

## 🎨 Color Scheme

- **Primary Dark**: #0a0a0a (Black)
- **Primary Red**: #e31937 (Bomba Red)
- **Accent Red**: #ff3a47 (Bright Red)
- **Light Background**: #1a1a1a
- **Text Color**: #f0f0f0 (Light Gray)

## 🔧 How to Use

### Browsing Products
1. Click on any category (Basketball, Tennis, MMA, Football)
2. View products with prices, ratings, and reviews
3. Click "View Details" for more information
4. Read customer reviews and ratings

### Shopping
1. Click "Add to Cart" to add products
2. Go to Cart page to review items
3. Adjust quantities as needed
4. Click "Checkout" to complete purchase
5. (Must be logged in to checkout)

### User Account
1. Click "Login" or navigate to login.html
2. To create account: Click "Sign up here" link
3. Fill in your details and create password
4. After signup, you can login with your credentials
5. Click on your name in navbar to logout

### Adding Reviews
1. Visit a product detail page
2. Scroll to "Customer Reviews" section
3. Click on stars to rate (1-5)
4. Enter your name and review text
5. Click "Submit Review"
6. Your review appears immediately

### Adding Product Images
Images are currently displayed as emojis. To add custom images:

**Method 1: Direct HTML Edit**
1. Replace the emoji in product data with image path
2. In app.js, change product images from "🏀" to "images/basketball.jpg"
3. Place actual images in an "images" folder

**Method 2: Using File Input (Advanced)**
Add this to product detail page:
```html
<input type="file" id="imageUpload" onchange="handleImageUpload(event, 'productImage')">
<img id="productImage" src="" alt="Product">
```

The `handleImageUpload()` function in app.js handles converting images to base64 and storing them.

## 💾 Data Storage

All data is stored in browser's localStorage:
- **bomba_users**: User accounts
- **bomba_currentUser**: Currently logged-in user
- **bomba_cart**: Shopping cart items
- **bomba_reviews**: Customer reviews

Data persists even after closing the browser.

## 🎬 Animations Included

1. **Navbar**: Slide down on page load
2. **Logo**: Continuous glow effect
3. **Hero Section**: Fade in and bounce effects
4. **Cards**: Scale and transform on hover
5. **Buttons**: Scale and glow on hover
6. **Products**: Staggered fade-in animations
7. **Forms**: Smooth fade and slide effects
8. **Reviews**: Slide in from left animation

## 🔐 Security Notes

This is a frontend-only application for educational/demonstration purposes.
- Passwords are stored in browser storage (not secure for production)
- Use a backend server with proper authentication for real applications
- Never deploy this with real user data in production

## 🚀 Enhancement Ideas

1. **Backend Integration**
   - Connect to a real database (Firebase, MongoDB, etc.)
   - Implement secure authentication
   - Real payment processing

2. **Features**
   - Search functionality
   - Product filtering and sorting
   - Wishlist management
   - Order history
   - User profiles
   - Email notifications

3. **Design**
   - Image gallery for products
   - Video demonstrations
   - Live chat support
   - Dark/Light mode toggle

4. **Performance**
   - Optimize images
   - Lazy loading
   - Service workers for offline support

## 📱 Browser Support

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Mobile browsers (iOS Safari, Chrome Android)

## 🐛 Troubleshooting

**Problem**: Products not showing
- **Solution**: Clear browser cache (Ctrl+Shift+Delete)
- Check console for errors (F12 > Console)

**Problem**: Login not working
- **Solution**: Check localStorage hasn't exceeded quota
- Try private/incognito window

**Problem**: Images not displaying
- **Solution**: Check file paths are correct
- Ensure images folder exists in same directory as HTML files

**Problem**: Animations not smooth
- **Solution**: Update your browser to latest version
- Check if hardware acceleration is enabled

## 💡 Tips

1. **Test Accounts**: Sign up with any email/password to create account
2. **Product Features**: Hover over cards to see animations
3. **Mobile**: Website is fully responsive on mobile devices
4. **Reviews**: Each product maintains separate reviews
5. **Cart**: Cart persists even after closing browser

## 📞 Support

For issues or questions:
1. Check browser console for error messages (F12)
2. Ensure all files are in same directory
3. Try clearing cache and reloading
4. Test in different browser

## 📄 License

This project is open source and available for educational and personal use.

## 🎉 Enjoy!

Start shopping at Bomba Sports! 🏀🎾🥊⚽
