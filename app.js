// PRODUCT DATABASE
const products = {
    basketball: [
        {
            id: 1,
            name: 'Basketball',
            price: 59.99,
            image: 'pics/Basketball.jpeg',
            category: 'basketball',
            rating: 4.8,
            reviews: 234,
            description: 'Professional-grade basketball with superior grip and durability.',
            hook: 'Feel the perfect bounce. Own the court with every shot.'
        },
        {
            id: 2,
            name: 'Hoop / Rim',
            price: 189.99,
            image: 'pics/Hoop.jpeg',
            category: 'basketball',
            rating: 4.9,
            reviews: 245,
            description: 'Regulation basketball hoop and rim system.',
            hook: 'Swish worthy. Build your home court championship dreams.'
        },
        {
            id: 3,
            name: 'Backboard',
            price: 299.99,
            image: 'pics/backboard.jpeg',
            category: 'basketball',
            rating: 4.8,
            reviews: 156,
            description: 'Professional tempered glass backboard with mounting hardware.',
            hook: 'Glass clarity for glass plays. Professional quality, pro results.'
        },
        {
            id: 4,
            name: 'Basketball Jersey',
            price: 49.99,
            image: 'pics/Jers.jpeg',
            category: 'basketball',
            rating: 4.6,
            reviews: 189,
            description: 'Breathable, moisture-wicking basketball jersey.',
            hook: 'Look the part. Play like a pro in ultimate comfort.'
        },
        {
            id: 5,
            name: 'Basketball Sneakers',
            price: 129.99,
            image: 'pics/sneakers.jpeg',
            category: 'basketball',
            rating: 4.7,
            reviews: 278,
            description: 'High-performance basketball shoes with ankle support.',
            hook: 'Elevate your game. Step up with championship-level support.'
        },
        {
            id: 6,
            name: 'Shot Clock',
            price: 349.99,
            image: 'pics/shot clock.jpeg',
            category: 'basketball',
            rating: 4.7,
            reviews: 67,
            description: 'Professional 24-second shot clock with wireless remote.',
            hook: 'Time is everything. Bring tournament standards home.'
        },
        {
            id: 7,
            name: 'Basketball Whistle',
            price: 14.99,
            image: 'pics/Whistle.jpeg',
            category: 'basketball',
            rating: 4.5,
            reviews: 145,
            description: 'Official referee whistle for basketball games.',
            hook: 'Command the court. Official sound for official play.'
        }
    ],
    football: [
        {
            id: 8,
            name: 'Football (Soccer Ball)',
            price: 49.99,
            image: 'pics/Football.jpeg',
            category: 'football',
            rating: 4.9,
            reviews: 456,
            description: 'Official FIFA-approved soccer ball with premium construction.',
            hook: 'One ball. Infinite possibilities. Pure football bliss.'
        },
        {
            id: 9,
            name: 'Goalposts',
            price: 299.99,
            image: 'pics/Goalposts.jpeg',
            category: 'football',
            rating: 4.8,
            reviews: 198,
            description: 'Regulation soccer goalposts set with sturdy frame.',
            hook: 'Find the back of the net. Build your winning field.'
        },
        {
            id: 10,
            name: 'Soccer Net',
            price: 79.99,
            image: 'pics/Net.jpeg',
            category: 'football',
            rating: 4.7,
            reviews: 123,
            description: 'Durable nylon soccer net for official goalposts.',
            hook: 'Every goal deserves glory. Net the wins, keep the goals.'
        },
        {
            id: 11,
            name: 'Football Cleats',
            price: 139.99,
            image: 'pics/Cleats.jpeg',
            category: 'football',
            rating: 4.7,
            reviews: 334,
            description: 'Professional football cleats with superior grip and comfort.',
            hook: 'Cut, turn, conquer. Feel the ground beneath your feet.'
        },
        {
            id: 12,
            name: 'Shin Guards',
            price: 34.99,
            image: 'pics/Shin guard.jpeg',
            category: 'football',
            rating: 4.6,
            reviews: 287,
            description: 'Protective shin guards for soccer games and training.',
            hook: 'Play fearless. Protection that keeps you in the game.'
        },
        {
            id: 13,
            name: 'Corner Flag',
            price: 24.99,
            image: 'pics/Corner flag.jpeg',
            category: 'football',
            rating: 4.5,
            reviews: 112,
            description: 'Official corner flag set for soccer fields.',
            hook: 'Mark the territory. Official standards for official fields.'
        },
        {
            id: 14,
            name: 'Referee Whistle',
            price: 12.99,
            image: 'pics/Whistle.jpeg',
            category: 'football',
            rating: 4.4,
            reviews: 156,
            description: 'Loud, clear referee whistle for soccer matches.',
            hook: 'Call the action. Command respect with authority.'
        }
    ],
    mma: [
        {
            id: 15,
            name: 'MMA Gloves',
            price: 89.99,
            image: 'pics/Gloves.jpeg',
            category: 'mma',
            rating: 4.8,
            reviews: 267,
            description: 'Professional leather MMA training gloves with wrist support.',
            hook: 'Unleash your power. Train like a champion fighter.'
        },
        {
            id: 16,
            name: 'Octagon Cage',
            price: 1999.99,
            image: 'pics/Octagon cage.jpeg',
            category: 'mma',
            rating: 4.9,
            reviews: 34,
            description: 'Official 30-foot octagon fighting cage for professional use.',
            hook: 'The ultimate battleground. Where legends are made.'
        },
        {
            id: 17,
            name: 'Mouthguard',
            price: 24.99,
            image: 'pics/Mouthguard.jpeg',
            category: 'mma',
            rating: 4.6,
            reviews: 198,
            description: 'Professional protective mouthguard for combat sports.',
            hook: 'Protect your smile. Fight with complete confidence.'
        },
        {
            id: 18,
            name: 'Hand Wraps',
            price: 19.99,
            image: 'pics/Handwrap.jpeg',
            category: 'mma',
            rating: 4.7,
            reviews: 289,
            description: 'Professional 180-inch hand wraps for MMA and boxing.',
            hook: 'Wrap it up. Lock your hands, lock in your victory.'
        },
        {
            id: 19,
            name: 'Fight Shorts',
            price: 59.99,
            image: 'pics/fight shorts.jpg',
            category: 'mma',
            rating: 4.5,
            reviews: 145,
            description: 'Professional MMA fight shorts with premium materials.',
            hook: 'Move like a warrior. Shorts built for champions.'
        },
        {
            id: 20,
            name: 'Championship Belt',
            price: 399.99,
            image: 'pics/Championship belt.jpeg',
            category: 'mma',
            rating: 4.8,
            reviews: 87,
            description: 'Replica championship belt for display and training.',
            hook: 'Claim your legacy. Wear your victory with pride.'
        },
        {
            id: 21,
            name: 'Heavy Bag',
            price: 149.99,
            image: 'pics/Heavy bag.jpeg',
            category: 'mma',
            rating: 4.7,
            reviews: 234,
            description: 'Professional heavy bag for cardio and strength training.',
            hook: 'Pound your goals. Every punch counts in your journey.'
        }
    ],
    tennis: [
        {
            id: 22,
            name: 'Tennis Racket',
            price: 149.99,
            image: 'pics/Tennis racket.jpeg',
            category: 'tennis',
            rating: 4.8,
            reviews: 212,
            description: 'High-tension carbon fiber tennis racket for professionals.',
            hook: 'Ace your game. Strike with precision, serve with power.'
        },
        {
            id: 23,
            name: 'Tennis Balls',
            price: 19.99,
            image: 'pics/tennis ball.jpg',
            category: 'tennis',
            rating: 4.7,
            reviews: 398,
            description: 'Premium tennis balls with official felt and pressure.',
            hook: 'Perfect bounce. Play like a champion every time.'
        },
        {
            id: 24,
            name: 'Tennis Net',
            price: 99.99,
            image: 'pics/tennis net.jpeg',
            category: 'tennis',
            rating: 4.6,
            reviews: 134,
            description: 'Professional tennis net with height adjustment feature.',
            hook: 'Cross the net. Where legends challenge each other.'
        },
        {
            id: 25,
            name: 'Court Lines (Tape)',
            price: 29.99,
            image: 'pics/Court Lines.jpeg',
            category: 'tennis',
            rating: 4.4,
            reviews: 87,
            description: 'Professional court marking tape for tennis courts.',
            hook: 'Draw the lines. Build your tournament-ready court.'
        },
        {
            id: 26,
            name: 'Tennis Wristbands',
            price: 14.99,
            image: 'pics/Wristbands.jpeg',
            category: 'tennis',
            rating: 4.5,
            reviews: 256,
            description: 'Moisture-wicking wristbands for tennis players.',
            hook: 'Stay dry, stay focused. Win every rally in style.'
        },
        {
            id: 27,
            name: 'Tennis Shoes',
            price: 119.99,
            image: 'pics/Tennis shoes.jpeg',
            category: 'tennis',
            rating: 4.7,
            reviews: 267,
            description: 'Professional tennis shoes with superior court grip.',
            hook: 'Plant your feet. Move like lightning on the court.'
        },
        {
            id: 28,
            name: 'Tennis Scoreboard',
            price: 199.99,
            image: 'pics/Scoreboard.jpeg',
            category: 'tennis',
            rating: 4.6,
            reviews: 92,
            description: 'Digital tennis scoreboard with easy-to-read display.',
            hook: 'Keep score in style. Tournament-grade display for every match.'
        }
    ]
};

// TRAINERS DATABASE
const trainers = [
    {
        id: 101,
        name: 'Maroun Nurmogamadov',
        specialty: 'MMA',
        image: 'pics/maroun.jpeg',
        bio: 'Elite MMA coach with championship experience. Expert in combat techniques, striking, grappling, and fight strategy. Trained numerous champions.',
        bundles: [
            { duration: '20/month', price: 20, sessions: 4 },
            { duration: '50/month', price: 50, sessions: 12 },
            { duration: '100/month', price: 100, sessions: 30 }
        ]
    },
    {
        id: 102,
        name: 'Cristiano Abirizk',
        specialty: 'Football (Soccer)',
        image: 'pics/cristiano.jpeg',
        bio: 'World-class football coach with elite player experience. Specializes in technical skills, tactical awareness, and championship-level performance training.',
        bundles: [
            { duration: '20/month', price: 20, sessions: 4 },
            { duration: '50/month', price: 50, sessions: 12 },
            { duration: '100/month', price: 100, sessions: 30 }
        ]
    },
    {
        id: 103,
        name: 'George James',
        specialty: 'Basketball',
        image: 'pics/george.jpeg',
        bio: 'Professional basketball coach specializing in advanced shooting, defensive techniques, and game intelligence. Develops complete basketball players.',
        bundles: [
            { duration: '20/month', price: 20, sessions: 4 },
            { duration: '50/month', price: 50, sessions: 12 },
            { duration: '100/month', price: 100, sessions: 30 }
        ]
    },
    {
        id: 104,
        name: 'Stephane Djokovic',
        specialty: 'Tennis',
        image: 'pics/stephane.jpeg',
        bio: 'Elite tennis coach with experience at the highest levels of professional tennis. Masters racket technique, court strategy, and mental conditioning for competition.',
        bundles: [
            { duration: '20/month', price: 20, sessions: 4 },
            { duration: '50/month', price: 50, sessions: 12 },
            { duration: '100/month', price: 100, sessions: 30 }
        ]
    }
];

// AUTHENTICATION SYSTEM
class AuthSystem {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('bomba_users')) || {};
        this.currentUser = JSON.parse(localStorage.getItem('bomba_currentUser')) || null;
        this.updateAuthUI();
    }

    signup(email, password, name) {
        if (this.users[email]) {
            return { success: false, message: 'Email already registered' };
        }
        this.users[email] = {
            email,
            password,
            name,
            createdAt: new Date().toISOString()
        };
        localStorage.setItem('bomba_users', JSON.stringify(this.users));
        return { success: true, message: 'Account created successfully' };
    }

    login(email, password) {
        const user = this.users[email];
        if (!user || user.password !== password) {
            return { success: false, message: 'Invalid email or password' };
        }
        this.currentUser = { email, name: user.name };
        localStorage.setItem('bomba_currentUser', JSON.stringify(this.currentUser));
        this.updateAuthUI();
        return { success: true, message: 'Logged in successfully' };
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('bomba_currentUser');
        this.updateAuthUI();
        window.location.href = 'index.html';
    }

    updateAuthUI() {
        const authBtn = document.querySelector('.auth-btn');
        if (!authBtn) return;

        if (this.currentUser) {
            authBtn.textContent = `👤 ${this.currentUser.name}`;
            authBtn.onclick = () => {
                if (confirm('Logout?')) {
                    this.logout();
                }
            };
        } else {
            authBtn.textContent = 'Login';
            authBtn.href = 'login.html';
        }
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }
}

// CART SYSTEM
class Cart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('bomba_cart')) || [];
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({ ...product, quantity: 1, originalPrice: product.originalPrice || product.price });
        }
        this.save();
        return true;
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.save();
        }
    }

    save() {
        localStorage.setItem('bomba_cart', JSON.stringify(this.items));
        if (window.updateCartCount) window.updateCartCount();
    }

    getTotal() {
        return this.items.reduce((total, item) => {
            const base = (item.originalPrice !== undefined) ? item.originalPrice : item.price;
            const eff = getEffectivePrice(item.id, base);
            return total + (eff.price * item.quantity);
        }, 0);
    }

    clear() {
        this.items = [];
        this.save();
    }
}

// WISHLIST SYSTEM
class Wishlist {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('bomba_wishlist')) || [];
    }

    addItem(product) {
        if (!this.items.find(item => item.id === product.id)) {
            this.items.push(product);
            this.save();
            return true;
        }
        return false;
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
    }

    isInWishlist(productId) {
        return this.items.some(item => item.id === productId);
    }

    save() {
        localStorage.setItem('bomba_wishlist', JSON.stringify(this.items));
        if (window.updateWishlistCount) window.updateWishlistCount();
    }

    clear() {
        this.items = [];
        this.save();
    }
}

// REVIEW SYSTEM
class ReviewSystem {
    constructor() {
        this.reviews = JSON.parse(localStorage.getItem('bomba_reviews')) || {};
    }

    addReview(productId, author, rating, text) {
        if (!this.reviews[productId]) {
            this.reviews[productId] = [];
        }
        this.reviews[productId].push({
            author,
            rating,
            text,
            date: new Date().toLocaleDateString()
        });
        localStorage.setItem('bomba_reviews', JSON.stringify(this.reviews));
    }

    getReviews(productId) {
        return this.reviews[productId] || [];
    }
}

// INITIALIZE SYSTEMS
const auth = new AuthSystem();
const cart = new Cart();
const wishlist = new Wishlist();
const reviews = new ReviewSystem();

// Update cart count badge in navbar
function updateCartCount() {
    try {
        const count = cart.items.reduce((sum, it) => sum + (it.quantity || 0), 0);
        document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
    } catch (e) {
        // ignore if elements not present yet
    }
}
window.updateCartCount = updateCartCount;

function updateWishlistCount() {
    try {
        const count = wishlist.items.length;
        document.querySelectorAll('.wishlist-count').forEach(el => el.textContent = count);
    } catch (e) {
        // ignore if elements not present yet
    }
}
window.updateWishlistCount = updateWishlistCount;
// initialize badge on load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateWishlistCount();
});

// Align floating cart to username level when present
(function() {
    function alignFloatingCartToUser() {
        const floating = document.querySelector('.floating-cart');
        const wishlistEl = document.querySelector('.floating-wishlist');
        if (!floating && !wishlistEl) return;

        const userEl = document.querySelector('.user-cart') || document.querySelector('.auth-btn') || document.querySelector('.username');
        if (!userEl) return;

        const userRect = userEl.getBoundingClientRect();

        const margin = 6;

        if (floating) {
            const cartRect = floating.getBoundingClientRect();
            // Compute top relative to viewport so the cart is vertically centered with the user element
            let top = userRect.top + (userRect.height / 2) - (cartRect.height / 2);
            // Clamp to viewport bounds with a small margin
            top = Math.max(margin, Math.min(window.innerHeight - cartRect.height - margin, top));
            floating.style.position = 'fixed';
            floating.style.top = top + 'px';
        }

        if (wishlistEl) {
            const wishRect = wishlistEl.getBoundingClientRect();
            // Center wishlist independently so both sit on the same Y center as the user
            let wishTop = userRect.top + (userRect.height / 2) - (wishRect.height / 2);
            wishTop = Math.max(margin, Math.min(window.innerHeight - wishRect.height - margin, wishTop));
            wishlistEl.style.position = 'fixed';
            wishlistEl.style.top = wishTop + 'px';
        }
    }

    document.addEventListener('DOMContentLoaded', function() {
        // Initial align (allow small delay for fonts/layout)
        setTimeout(alignFloatingCartToUser, 60);
        // Keep aligned during interactions
        window.addEventListener('resize', alignFloatingCartToUser);
        window.addEventListener('scroll', alignFloatingCartToUser, { passive: true });
    });

    // expose for debugging
    window.alignFloatingCartToUser = alignFloatingCartToUser;
})();

// PAYMENT SYSTEM
function openPaymentModal() {
    const modal = document.createElement('div');
    modal.id = 'paymentModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10001;
        overflow-y: auto;
    `;

    modal.innerHTML = `
        <div style="background: #111; border-radius: 15px; padding: 40px; max-width: 600px; width: 90%; border: 2px solid #e31937; box-shadow: 0 10px 50px rgba(227, 25, 55, 0.3); margin: 20px auto;">
            
            <!-- DELIVERY ADDRESS SECTION -->
            <h2 style="color: #e31937; margin-bottom: 25px; text-align: center;">📍 Delivery Address</h2>
            
            <div style="margin-bottom: 20px;">
                <label style="color: #999; font-size: 14px;">Full Name</label>
                <input type="text" id="addressName" placeholder="John Doe" style="width: 100%; padding: 12px; margin-top: 8px; background: #1a1a1a; border: 1px solid #333; border-radius: 5px; color: #fff; font-size: 14px; box-sizing: border-box;">
            </div>

            <div style="margin-bottom: 20px;">
                <label style="color: #999; font-size: 14px;">Phone Number</label>
                <input type="tel" id="addressPhone" placeholder="+1 (555) 123-4567" style="width: 100%; padding: 12px; margin-top: 8px; background: #1a1a1a; border: 1px solid #333; border-radius: 5px; color: #fff; font-size: 14px; box-sizing: border-box;">
            </div>

            <div style="margin-bottom: 20px;">
                <label style="color: #999; font-size: 14px;">Street Address</label>
                <input type="text" id="addressStreet" placeholder="123 Main Street, Apt 4B" style="width: 100%; padding: 12px; margin-top: 8px; background: #1a1a1a; border: 1px solid #333; border-radius: 5px; color: #fff; font-size: 14px; box-sizing: border-box;">
            </div>

            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 15px; margin-bottom: 20px;">
                <div>
                    <label style="color: #999; font-size: 14px;">City</label>
                    <input type="text" id="addressCity" placeholder="New York" style="width: 100%; padding: 12px; margin-top: 8px; background: #1a1a1a; border: 1px solid #333; border-radius: 5px; color: #fff; font-size: 14px; box-sizing: border-box;">
                </div>
                <div>
                    <label style="color: #999; font-size: 14px;">ZIP Code</label>
                    <input type="text" id="addressZip" placeholder="10001" style="width: 100%; padding: 12px; margin-top: 8px; background: #1a1a1a; border: 1px solid #333; border-radius: 5px; color: #fff; font-size: 14px; box-sizing: border-box;">
                </div>
            </div>

            <div style="margin-bottom: 30px;">
                <label style="color: #999; font-size: 14px;">Country</label>
                <input type="text" id="addressCountry" placeholder="United States" style="width: 100%; padding: 12px; margin-top: 8px; background: #1a1a1a; border: 1px solid #333; border-radius: 5px; color: #fff; font-size: 14px; box-sizing: border-box;">
            </div>

            <hr style="border: none; border-top: 1px solid #333; margin-bottom: 30px;">

            <!-- PAYMENT METHOD SECTION -->
            <h2 style="color: #e31937; margin-bottom: 25px; text-align: center;">💳 Payment Method</h2>
            
            <div style="margin-bottom: 30px;">
                <label style="display: flex; align-items: center; margin-bottom: 20px; cursor: pointer; padding: 15px; border: 2px solid #333; border-radius: 8px; transition: all 0.3s;">
                    <input type="radio" name="paymentMethod" value="card" checked style="width: 20px; height: 20px; margin-right: 15px; cursor: pointer;">
                    <span style="color: #fff; font-size: 16px; font-weight: bold;">💳 Credit/Debit Card</span>
                </label>
                
                <label style="display: flex; align-items: center; cursor: pointer; padding: 15px; border: 2px solid #333; border-radius: 8px; transition: all 0.3s;">
                    <input type="radio" name="paymentMethod" value="cash" style="width: 20px; height: 20px; margin-right: 15px; cursor: pointer;">
                    <span style="color: #fff; font-size: 16px; font-weight: bold;">💵 Cash on Delivery</span>
                </label>
            </div>

            <div id="cardForm" style="display: none; margin-bottom: 30px;">
                <div style="margin-bottom: 20px;">
                    <label style="color: #999; font-size: 14px;">Card Number</label>
                    <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" style="width: 100%; padding: 12px; margin-top: 8px; background: #1a1a1a; border: 1px solid #333; border-radius: 5px; color: #fff; font-size: 14px; box-sizing: border-box;">
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                    <div>
                        <label style="color: #999; font-size: 14px;">Expiry (MM/YY)</label>
                        <input type="text" id="cardExpiry" placeholder="MM/YY" style="width: 100%; padding: 12px; margin-top: 8px; background: #1a1a1a; border: 1px solid #333; border-radius: 5px; color: #fff; font-size: 14px; box-sizing: border-box;">
                    </div>
                    <div>
                        <label style="color: #999; font-size: 14px;">CVV</label>
                        <input type="text" id="cardCVV" placeholder="123" style="width: 100%; padding: 12px; margin-top: 8px; background: #1a1a1a; border: 1px solid #333; border-radius: 5px; color: #fff; font-size: 14px; box-sizing: border-box;">
                    </div>
                </div>
                <div style="margin-bottom: 20px;">
                    <label style="color: #999; font-size: 14px;">Cardholder Name</label>
                    <input type="text" id="cardName" placeholder="John Doe" style="width: 100%; padding: 12px; margin-top: 8px; background: #1a1a1a; border: 1px solid #333; border-radius: 5px; color: #fff; font-size: 14px; box-sizing: border-box;">
                </div>
            </div>

            <div style="margin-bottom: 30px; padding: 20px; background: #1a1a1a; border-radius: 8px; border-left: 4px solid #e31937;">
                <div style="color: #999; margin-bottom: 15px;">Order Total</div>
                <div style="color: #e31937; font-size: 28px; font-weight: bold;">${formatPrice(cart.getTotal())}</div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                <button onclick="closePaymentModal()" style="background: #333; color: #fff; border: none; padding: 12px; border-radius: 5px; cursor: pointer; font-size: 14px; font-weight: bold; transition: background 0.3s;">Cancel</button>
                <button onclick="processPayment()" style="background: #e31937; color: #fff; border: none; padding: 12px; border-radius: 5px; cursor: pointer; font-size: 14px; font-weight: bold; transition: background 0.3s; hover: background #d60b26;">Complete Payment</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Toggle card form visibility
    document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
        radio.addEventListener('change', function() {
            const cardForm = document.getElementById('cardForm');
            if (this.value === 'card') {
                cardForm.style.display = 'block';
            } else {
                cardForm.style.display = 'none';
            }
        });
    });
}

function closePaymentModal() {
    const modal = document.getElementById('paymentModal');
    if (modal) modal.remove();
}

function processPayment() {
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    if (paymentMethod === 'card') {
        const cardNumber = document.getElementById('cardNumber').value.trim();
        const cardExpiry = document.getElementById('cardExpiry').value.trim();
        const cardCVV = document.getElementById('cardCVV').value.trim();
        const cardName = document.getElementById('cardName').value.trim();

        if (!cardNumber || !cardExpiry || !cardCVV || !cardName) {
            showNotification('Please fill all card fields');
            return;
        }
    }

    closePaymentModal();
    showThankYouPopup();
    cart.clear();
}

function showThankYouPopup() {
    const popup = document.createElement('div');
    popup.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10002;
    `;

    popup.innerHTML = `
        <div style="background: linear-gradient(135deg, #e31937, #ff3a47); border-radius: 20px; padding: 60px 40px; text-align: center; max-width: 500px; width: 90%; box-shadow: 0 20px 60px rgba(227, 25, 55, 0.5); animation: popupSlide 0.5s ease;">
            <div style="font-size: 80px; margin-bottom: 30px;">🎉</div>
            <h2 style="color: white; font-size: 36px; margin-bottom: 20px; font-weight: bold;">Thank You!</h2>
            <p style="color: rgba(255, 255, 255, 0.95); font-size: 18px; margin-bottom: 30px; line-height: 1.6;">
                Your order has been successfully placed. 
                <br><strong>Your delivery will be done in 9-11 days.</strong>
            </p>
            <p style="color: rgba(255, 255, 255, 0.8); font-size: 14px; margin-bottom: 40px;">
                A confirmation email has been sent to your registered email address.
            </p>
            <button onclick="closeThankYouPopup()" style="background: white; color: #e31937; border: none; padding: 15px 40px; border-radius: 8px; cursor: pointer; font-size: 16px; font-weight: bold; transition: all 0.3s;">Continue Shopping</button>
        </div>
    `;

    // Add animation keyframes if not present
    if (!document.getElementById('popupAnimation')) {
        const style = document.createElement('style');
        style.id = 'popupAnimation';
        style.textContent = `
            @keyframes popupSlide {
                from {
                    opacity: 0;
                    transform: scale(0.8);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(popup);
}

function closeThankYouPopup() {
    const popups = document.querySelectorAll('[style*="position: fixed"]');
    popups.forEach(el => {
        if (el.querySelector('h2') && el.querySelector('h2').textContent.includes('Thank')) {
            el.remove();
        }
    });
    setTimeout(() => window.location.href = 'index.html', 500);
}

// UTILITY FUNCTIONS
function scrollToCategories() {
    const categoriesSection = document.getElementById('categories');
    if (categoriesSection) {
        categoriesSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    let stars = '★'.repeat(fullStars);
    if (hasHalf) stars += '½';
    stars += '☆'.repeat(5 - Math.ceil(rating));
    return stars;
}

function formatPrice(price) {
    return '$' + price.toFixed(2);
}

// Returns effective price and percent discount for a product id
function getEffectivePrice(productId, basePrice) {
    try {
        const globalDisc = JSON.parse(localStorage.getItem('bomba_global_discount') || 'null');
        if (globalDisc && globalDisc.active && typeof globalDisc.percent === 'number') {
            const p = globalDisc.percent;
            return { price: +(basePrice * (1 - p / 100)).toFixed(2), percent: p };
        }
        const discounts = JSON.parse(localStorage.getItem('bomba_discounts') || '{}');
        const d = discounts[productId];
        if (d && typeof d.percent === 'number') {
            const p = d.percent;
            return { price: +(basePrice * (1 - p / 100)).toFixed(2), percent: p };
        }
    } catch (e) {}
    return { price: basePrice, percent: 0 };
}

// PRODUCT DISPLAY
function displayProducts(productsArray, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = productsArray.map(product => {
        const imgHtml = (typeof product.image === 'string' && product.image.includes('/'))
            ? `<img src="${product.image}" alt="${product.name}" class="product-thumb">`
            : product.image;

        const eff = getEffectivePrice(product.id, product.price);
        const priceHtml = eff.percent > 0
            ? `<div class="product-price"><span style="text-decoration:line-through;color:#999;margin-right:8px">${formatPrice(product.price)}</span><span style="color:#e31937;font-weight:800">${formatPrice(eff.price)}</span></div>`
            : `<div class="product-price">${formatPrice(product.price)}</div>`;

        return `
        <div class="product-card">
            <div class="product-image">
                ${imgHtml}
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                ${priceHtml}
                <div class="product-rating">
                    <span class="stars">${generateStars(product.rating)}</span>
                    <span class="review-count">(${product.reviews})</span>
                </div>
                <div class="product-actions">
                    <button class="btn-view" onclick="viewProduct(${product.id})">View Details</button>
                    <button class="btn-cart" onclick="addToCart(event, ${product.id})">🛒</button>
                    <button class="btn-wishlist" onclick="addToWishlist(${product.id})">❤️</button>
                </div>
            </div>
        </div>
        `;
    }).join('');
}

function displayFeaturedProducts() {
    const allProducts = [];
    for (let category in products) {
        allProducts.push(...products[category]);
    }
    const featured = allProducts.slice(0, 6);
    displayProducts(featured, 'featuredProducts');
}

// PRODUCT FINDER
function getProductById(id) {
    for (let category in products) {
        const product = products[category].find(p => p.id === id);
        if (product) return product;
    }
    return null;
}

function viewProduct(id) {
    localStorage.setItem('selectedProductId', id);
    window.location.href = 'product-detail.html';
}

function addToCart(eOrId, maybeId) {
    let event = null;
    let id;
    if (eOrId && typeof eOrId === 'object' && eOrId.target) {
        event = eOrId;
        id = maybeId;
    } else {
        id = eOrId;
    }

    const product = getProductById(id);
    if (product) {
        // add original product to cart; pricing will be computed on display/total using active discounts
        cart.addItem(product);

        // If we received an event (clicked button), animate a plane flying to the cart
        try {
            const sourceEl = event && event.target ? event.target : null;
            const cartEl = document.querySelector('.cart-btn-floating');
            if (sourceEl && cartEl) {
                animatePlaneFromTo(sourceEl, cartEl);
            }
        } catch (err) {
            // ignore animation errors
            console.warn('Plane animation error', err);
        }

        showNotification(`${product.name} added to cart!`);
    }
}

// Creates a flying plane element and animates it from source element to destination element
function animatePlaneFromTo(sourceEl, destEl) {
    const planeSize = 48;
    const plane = document.createElement('div');
    plane.className = 'flying-plane';
    // simple emoji plane for a lighter, brand-free look
    plane.innerHTML = `<span class="plane-emoji" aria-hidden="true">✈️</span>`;
    document.body.appendChild(plane);

    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = destEl.getBoundingClientRect();

    const srcCenterX = srcRect.left + srcRect.width / 2;
    const srcCenterY = srcRect.top + srcRect.height / 2;
    const dstCenterX = dstRect.left + dstRect.width / 2;
    const dstCenterY = dstRect.top + dstRect.height / 2;

    // position plane at source center
    const size = planeSize;
    plane.style.left = (srcCenterX - size / 2) + 'px';
    plane.style.top = (srcCenterY - size / 2) + 'px';
    plane.style.width = size + 'px';
    plane.style.height = size + 'px';
    plane.style.fontSize = Math.max(28, Math.min(56, Math.floor(size * 0.9))) + 'px';
    plane.style.lineHeight = size + 'px';
    plane.style.textAlign = 'center';

    // force reflow so transition will occur
    plane.getBoundingClientRect();

    // calculate translation deltas
    const deltaX = dstCenterX - srcCenterX;
    const deltaY = dstCenterY - srcCenterY;

    // play audio (HTMLAudioElement if available, else synth)
    const engineAudio = playPlaneSound();

    // smoke removed — no smoke spawned during flight


    // animate by changing transform (slower, smoother)
    requestAnimationFrame(() => {
        plane.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0.9) rotate(8deg)`;
        plane.style.opacity = '0.95';
    });

    // on transition end, bump cart and remove plane
    plane.addEventListener('transitionend', () => {
        try {
            destEl.animate([
                { transform: 'scale(1)' },
                { transform: 'scale(1.12)' },
                { transform: 'scale(1)' }
            ], { duration: 320, easing: 'ease' });
        } catch (e) {}
        // sound disabled — nothing to stop
        plane.remove();
    }, { once: true });

    // fallback remove in case transitionend doesn't fire (longer to match slower animation)
    const fallTimeout = setTimeout(() => {
        plane.remove();
    }, 2800);
}

// smoke removed — stub left in place to avoid runtime errors if any call remains
function spawnSmoke() { /* no-op — smoke disabled */ }

// Synth fallback that returns a controller with a stop() method
function synthPlay() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;

        // master gain with a soft envelope
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, now);
        master.connect(ctx.destination);

        // low drone - fundamental engine core
        const core = ctx.createOscillator();
        core.type = 'sine';
        core.frequency.setValueAtTime(70, now); // base rumble
        core.frequency.exponentialRampToValueAtTime(60, now + 1.6);
        const coreGain = ctx.createGain();
        coreGain.gain.setValueAtTime(0.06, now);
        coreGain.gain.exponentialRampToValueAtTime(0.02, now + 1.6);
        core.connect(coreGain);
        coreGain.connect(master);

        // subtle higher harmonic for realism
        const harmonic = ctx.createOscillator();
        harmonic.type = 'sawtooth';
        harmonic.frequency.setValueAtTime(220, now);
        harmonic.frequency.exponentialRampToValueAtTime(160, now + 1.6);
        const harmGain = ctx.createGain();
        harmGain.gain.setValueAtTime(0.012, now);
        harmGain.gain.exponentialRampToValueAtTime(0.006, now + 1.6);
        harmonic.connect(harmGain);
        harmGain.connect(master);

        // filtered noise (air whoosh) for texture
        const bufferSize = ctx.sampleRate * 0.45; // ~450ms texture buffer
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            // pink-ish shaping: more energy at the start
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.2);
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = 'lowpass';
        noiseFilter.frequency.setValueAtTime(1200, now);
        // slowly close filter to simulate intake
        noiseFilter.frequency.exponentialRampToValueAtTime(700, now + 1.4);
        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.12, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.02, now + 1.4);
        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(master);

        // master envelope: quick attack then slow decay
        master.gain.setValueAtTime(0.0001, now);
        master.gain.exponentialRampToValueAtTime(1.0, now + 0.06);
        master.gain.exponentialRampToValueAtTime(0.02, now + 1.6);

        core.start(now);
        harmonic.start(now);
        noise.start(now);

        // schedule stops
        noise.stop(now + 1.6);
        core.stop(now + 1.8);
        harmonic.stop(now + 1.8);

        // provide a controller to stop early
        const controller = {
            stop: () => {
                try { noise.stop(); } catch (e) {}
                try { core.stop(); } catch (e) {}
                try { harmonic.stop(); } catch (e) {}
                try { ctx.close(); } catch (e) {}
            }
        };

        // ensure AudioContext closed after the sound finishes
        setTimeout(() => {
            try { ctx.close(); } catch (e) {}
        }, 2200);

        return controller;
    } catch (e) {
        console.warn('Plane synth error', e);
        return null;
    }
}

// Sound disabled by user request — placeholder that returns null
function playPlaneSound() {
    return null;
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #e31937, #ff3a47);
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 5px 20px rgba(227, 25, 55, 0.4);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// CATEGORY PAGE INITIALIZATION
function initCategoryPage(categoryName) {
    const categoryProducts = products[categoryName] || [];
    displayProducts(categoryProducts, 'categoryProducts');
}

// TRAINERS PAGE INITIALIZATION
function initTrainersPage() {
    const container = document.getElementById('trainersContainer');
    if (!container) return;

    container.innerHTML = trainers.map(trainer => {
        const imgHtml = trainer.image.includes('/') || trainer.image.includes('.')
            ? `<img src="${trainer.image}" alt="${trainer.name}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 10px; margin-bottom: 20px;">`
            : `<div style="font-size: 80px; text-align: center; margin-bottom: 20px;">${trainer.image}</div>`;

        return `
        <div class="trainer-card">
            ${imgHtml}
            <h3 style="color: #e31937; margin-bottom: 10px; font-size: 22px;">${trainer.name}</h3>
            <p style="color: #999; font-size: 14px; margin-bottom: 15px;"><strong>Specialty:</strong> ${trainer.specialty}</p>
            <p style="color: #ccc; font-size: 13px; line-height: 1.6; margin-bottom: 20px;">${trainer.bio}</p>
            <button onclick="viewTrainer(${trainer.id})" style="background: #e31937; color: white; border: none; padding: 12px 25px; border-radius: 5px; cursor: pointer; font-weight: bold; width: 100%; transition: background 0.3s;">
                View & Book Training
            </button>
        </div>
        `;
    }).join('');
}

function viewTrainer(trainerId) {
    localStorage.setItem('selectedTrainerId', trainerId);
    window.location.href = 'trainer-detail.html';
}

function getTrainerById(id) {
    return trainers.find(t => t.id === id);
}

// TRAINER DETAIL PAGE
function initTrainerDetailPage() {
    const trainerId = parseInt(localStorage.getItem('selectedTrainerId'));
    const trainer = getTrainerById(trainerId);

    if (!trainer) {
        document.body.innerHTML = '<h2 style="color: white; text-align: center; margin-top: 100px;">Trainer not found</h2>';
        return;
    }

    const detailContainer = document.getElementById('trainerDetail');
    if (detailContainer) {
        const imgHtml = trainer.image.includes('/') || trainer.image.includes('.')
            ? `<img src="${trainer.image}" alt="${trainer.name}" style="width: 100%; height: 500px; object-fit: cover; border-radius: 10px; border: 3px solid #e31937;">`
            : `<div style="font-size: 200px; margin-bottom: 30px;">${trainer.image}</div>`;

        detailContainer.innerHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 50px; margin-bottom: 60px; align-items: start;">
                <div>
                    ${imgHtml}
                </div>
                <div>
                    <h1 style="color: #e31937; font-size: 48px; margin-bottom: 15px;">${trainer.name}</h1>
                    <p style="color: #e31937; font-size: 20px; margin-bottom: 30px; font-weight: bold;">🏆 ${trainer.specialty} Specialist</p>
                    <p style="color: #ccc; font-size: 18px; line-height: 1.8; margin-bottom: 40px;">${trainer.bio}</p>
                </div>
            </div>

            <div style="background: #1a1a1a; border-radius: 15px; padding: 40px; border: 2px solid #e31937; margin-bottom: 60px;">
                <h2 style="color: #e31937; margin-bottom: 30px; text-align: center;">Training Bundles</h2>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px;">
                    ${trainer.bundles.map((bundle, idx) => `
                        <div style="background: #111; border: 2px solid #333; border-radius: 10px; padding: 30px; text-align: center; transition: all 0.3s;">
                            <h3 style="color: #e31937; font-size: 28px; margin-bottom: 15px;">${bundle.price === 20 ? 'Starter' : bundle.price === 50 ? 'Professional' : 'Elite'}</h3>
                            <div style="color: #fff; font-size: 42px; font-weight: bold; margin-bottom: 15px;">$${bundle.price}</div>
                            <p style="color: #999; margin-bottom: 20px;">Per Month</p>
                            <p style="color: #ccc; margin-bottom: 30px; font-size: 16px;">${bundle.sessions} Sessions/Month</p>
                            <button onclick="addTrainerBundleToCart(event, ${trainer.id}, ${idx})" style="background: #e31937; color: white; border: none; padding: 12px 25px; border-radius: 5px; cursor: pointer; font-weight: bold; width: 100%; transition: background 0.3s;">
                                Get ${bundle.duration}
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
}

function addTrainerBundleToCart(eOrTrainerId, maybeTrainerId, maybeBundleIndex) {
    // support both old signature addTrainerBundleToCart(trainerId, bundleIndex)
    // and new signature addTrainerBundleToCart(event, trainerId, bundleIndex)
    let event = null;
    let trainerId, bundleIndex;
    if (eOrTrainerId && typeof eOrTrainerId === 'object' && eOrTrainerId.target) {
        event = eOrTrainerId;
        trainerId = maybeTrainerId;
        bundleIndex = maybeBundleIndex;
    } else {
        trainerId = eOrTrainerId;
        bundleIndex = maybeTrainerId;
    }

    const trainer = getTrainerById(trainerId);
    if (!trainer) return;

    const bundle = trainer.bundles[bundleIndex];
    const bundleProduct = {
        id: trainerId * 1000 + bundleIndex,
        name: `${trainer.name} - ${bundle.duration} Training Bundle`,
        price: bundle.price,
        image: trainer.image,
        category: 'training',
        rating: 4.8,
        reviews: 0,
        description: `${bundle.sessions} training sessions per month with ${trainer.name}. Specialty: ${trainer.specialty}`
    };

    cart.addItem(bundleProduct);

    // Animate plane from the clicked button to the cart if we have an event
    try {
        if (event && event.target) {
            const src = (event.target.closest && event.target.closest('button')) ? event.target.closest('button') : event.target;
            const cartEl = document.querySelector('.cart-btn-floating');
            if (src && cartEl) animatePlaneFromTo(src, cartEl);
        }
    } catch (err) {
        console.warn('Bundle plane animation failed', err);
    }

    showNotification(`${trainer.name} bundle added to cart!`);
}

// PRODUCT DETAIL PAGE
function initProductDetailPage() {
    const productId = parseInt(localStorage.getItem('selectedProductId'));
    const product = getProductById(productId);

    if (!product) {
        document.body.innerHTML = '<h2 style="color: white; text-align: center; margin-top: 100px;">Product not found</h2>';
        return;
    }

    const detailContainer = document.getElementById('productDetail');
    if (detailContainer) {
        const base = (product.originalPrice !== undefined) ? product.originalPrice : product.price;
        const eff = getEffectivePrice(productId, base);
        const discountedPriceHtml = eff.percent > 0
            ? `<div style="font-size:28px; color:#e31937; font-weight:800; margin-bottom:10px;">${formatPrice(eff.price)}</div><div style="color:#999; text-decoration:line-through; margin-bottom:12px;">${formatPrice(base)}</div><div style="background:#e31937; color:#111; display:inline-block; padding:6px 10px; border-radius:8px; font-weight:700;">${eff.percent}% OFF</div>`
            : `<div class="product-detail-price">${formatPrice(base)}</div>`;

        detailContainer.innerHTML = `
            <div class="product-detail">
                <div class="product-detail-image">
                    ${typeof product.image === 'string' && product.image.includes('/') ? `<img src="${product.image}" alt="${product.name}" class="product-detail-thumb">` : product.image}
                </div>
                <div class="product-detail-info">
                    <h1>${product.name}</h1>
                    ${product.hook ? `<div style="color: #e31937; font-size: 18px; font-weight: bold; margin: 20px 0; line-height: 1.6; italic;">"${product.hook}"</div>` : ''}
                    ${discountedPriceHtml}
                    <div class="product-detail-rating">
                        <span class="stars">${generateStars(product.rating)}</span>
                        <span class="review-count">${product.reviews} reviews</span>
                    </div>
                    <div class="product-detail-description">${product.description}</div>
                    <div class="product-detail-actions">
                        <button class="btn-large btn-buy" onclick="addToCart(event, ${product.id})">Add to Cart</button>
                        <button class="btn-large btn-wishlist" onclick="addToWishlist(${product.id})">❤️ Wishlist</button>
                    </div>
                </div>
            </div>
        `;
    }

    initReviewSection(productId);
}

function addToWishlist(id) {
    const product = getProductById(id);
    if (product) {
        if (wishlist.addItem(product)) {
            showNotification(`${product.name} added to wishlist!`);
        } else {
            wishlist.removeItem(product.id);
            showNotification(`${product.name} removed from wishlist`);
        }
        updateWishlistCount();
    }
}

// REVIEW SYSTEM DISPLAY
function initReviewSection(productId) {
    const reviewsContainer = document.getElementById('reviewsSection');
    if (!reviewsContainer) return;

    const productReviews = reviews.getReviews(productId);

    reviewsContainer.innerHTML = `
        <h3>Customer Reviews</h3>
        
        <div class="review-form">
            <h4 style="color: #e31937; margin-bottom: 20px;">Leave a Review</h4>
            <div class="rating-input">
                <label>Rating:</label>
                <div class="star-rating" id="starRating">
                    <span class="star" data-value="1">★</span>
                    <span class="star" data-value="2">★</span>
                    <span class="star" data-value="3">★</span>
                    <span class="star" data-value="4">★</span>
                    <span class="star" data-value="5">★</span>
                </div>
            </div>
            
            <div class="form-group">
                <label>Your Name:</label>
                <input type="text" id="reviewName" placeholder="Enter your name">
            </div>
            
            <div class="form-group">
                <label>Your Review:</label>
                <textarea id="reviewText" placeholder="Share your experience..." rows="5"></textarea>
            </div>
            
            <button class="btn-submit" onclick="submitReview(${productId})">Submit Review</button>
        </div>
        
        <div class="reviews-list" id="reviewsList"></div>
    `;

    // Star rating interaction
    let selectedRating = 0;
    document.querySelectorAll('.star').forEach(star => {
        star.addEventListener('click', function() {
            selectedRating = this.dataset.value;
            document.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
            this.classList.add('active');
            for (let i = 0; i < selectedRating; i++) {
                document.querySelectorAll('.star')[i].classList.add('active');
            }
        });
        star.addEventListener('mouseover', function() {
            document.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
            for (let i = 0; i <= this.dataset.value - 1; i++) {
                document.querySelectorAll('.star')[i].classList.add('active');
            }
        });
    });

    document.getElementById('starRating').addEventListener('mouseout', function() {
        document.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
        for (let i = 0; i < selectedRating; i++) {
            document.querySelectorAll('.star')[i].classList.add('active');
        }
    });

    displayReviews(productId);
}

function submitReview(productId) {
    const name = document.getElementById('reviewName').value;
    const text = document.getElementById('reviewText').value;
    const rating = document.querySelectorAll('.star.active').length;

    if (!name || !text || rating === 0) {
        showNotification('Please fill all fields and select a rating');
        return;
    }

    reviews.addReview(productId, name, rating, text);
    document.getElementById('reviewName').value = '';
    document.getElementById('reviewText').value = '';
    document.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
    
    showNotification('Review submitted successfully!');
    displayReviews(productId);
}

function displayReviews(productId) {
    const reviewsList = document.getElementById('reviewsList');
    if (!reviewsList) return;

    const productReviews = reviews.getReviews(productId);
    
    if (productReviews.length === 0) {
        reviewsList.innerHTML = '<p style="color: #999; text-align: center; padding: 20px;">No reviews yet. Be the first to review!</p>';
        return;
    }

    reviewsList.innerHTML = productReviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <span class="review-author">${review.author}</span>
                <span class="review-date">${review.date}</span>
            </div>
            <div class="review-rating">${generateStars(review.rating)}</div>
            <div class="review-text">${review.text}</div>
        </div>
    `).join('');
}

// LOGIN PAGE
function initLoginPage() {
    const container = document.getElementById('loginForm');
    if (!container) return;

    container.innerHTML = `
        <div class="form-container">
            <h2>Login to Bomba Sports</h2>
            <form onsubmit="handleLogin(event)">
                <div class="form-group">
                    <label>Email:</label>
                    <input type="email" id="loginEmail" required placeholder="your@email.com">
                </div>
                <div class="form-group">
                    <label>Password:</label>
                    <input type="password" id="loginPassword" required placeholder="••••••••">
                </div>
                <button type="submit" class="btn-submit">Login</button>
            </form>
            <div class="link-text">
                Don't have an account? <a href="signup.html">Sign up here</a>
            </div>
        </div>
    `;
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const result = auth.login(email, password);
    if (result.success) {
        showNotification('Login successful!');
        setTimeout(() => window.location.href = 'index.html', 1500);
    } else {
        showNotification(result.message);
    }
}

// SIGNUP PAGE
function initSignupPage() {
    const container = document.getElementById('signupForm');
    if (!container) return;

    container.innerHTML = `
        <div class="form-container">
            <h2>Create Bomba Account</h2>
            <form onsubmit="handleSignup(event)">
                <div class="form-group">
                    <label>Full Name:</label>
                    <input type="text" id="signupName" required placeholder="John Doe">
                </div>
                <div class="form-group">
                    <label>Email:</label>
                    <input type="email" id="signupEmail" required placeholder="your@email.com">
                </div>
                <div class="form-group">
                    <label>Password:</label>
                    <input type="password" id="signupPassword" required placeholder="••••••••">
                </div>
                <div class="form-group">
                    <label>Confirm Password:</label>
                    <input type="password" id="signupConfirmPassword" required placeholder="••••••••">
                </div>
                <button type="submit" class="btn-submit">Sign Up</button>
            </form>
            <div class="link-text">
                Already have an account? <a href="login.html">Login here</a>
            </div>
        </div>
    `;
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;

    if (password !== confirmPassword) {
        showNotification('Passwords do not match');
        return;
    }

    const result = auth.signup(email, password, name);
    if (result.success) {
        showNotification('Account created! Redirecting to login...');
        setTimeout(() => window.location.href = 'login.html', 1500);
    } else {
        showNotification(result.message);
    }
}

// CART PAGE
function initCartPage() {
    const container = document.getElementById('cartContainer');
    if (!container) return;

    if (cart.items.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 60px 20px;">
                <h2 style="color: #e31937; margin-bottom: 20px;">Your cart is empty</h2>
                <a href="index.html" class="btn-view" style="display: inline-block;">Continue Shopping</a>
            </div>
        `;
        return;
    }

    let html = '<table style="width: 100%; border-collapse: collapse; margin-bottom: 40px;">';
    html += '<tr style="border-bottom: 2px solid #333;"><th style="text-align: left; padding: 15px; color: #e31937;">Product</th><th style="padding: 15px; color: #e31937;">Price</th><th style="padding: 15px; color: #e31937;">Quantity</th><th style="padding: 15px; color: #e31937;">Total</th><th style="padding: 15px; color: #e31937;">Action</th></tr>';

    cart.items.forEach(item => {
        const base = (item.originalPrice !== undefined) ? item.originalPrice : item.price;
        const eff = getEffectivePrice(item.id, base);
        const rowPrice = eff.price;
        html += `
            <tr style="border-bottom: 1px solid #333;">
                <td style="padding: 15px;">${item.name}</td>
                <td style="padding: 15px;">${eff.percent > 0 ? `<span style=\"text-decoration:line-through;color:#999;margin-right:8px\">${formatPrice(base)}</span><span style=\"color:#e31937;font-weight:800\">${formatPrice(rowPrice)}</span>` : `${formatPrice(rowPrice)}`}</td>
                <td style="padding: 15px;"><input type="number" min="1" value="${item.quantity}" onchange="updateCartQuantity(${item.id}, this.value)" style="width: 60px; padding: 5px; background: #1a1a1a; color: white; border: 1px solid #333; border-radius: 3px;"></td>
                <td style="padding: 15px;">${formatPrice((rowPrice * item.quantity))}</td>
                <td style="padding: 15px;"><button onclick="removeFromCart(${item.id})" style="background: #e31937; color: white; border: none; padding: 8px 15px; border-radius: 3px; cursor: pointer;">Remove</button></td>
            </tr>
        `;
    });

    html += '</table>';
    html += `
        <div style="text-align: right; padding: 20px; background: #1a1a1a; border-radius: 10px; border: 2px solid #e31937;">
            <h3 style="color: #e31937; margin-bottom: 15px;">Total: ${formatPrice(cart.getTotal())}</h3>
            <button class="btn-large btn-buy" style="width: 200px; margin-right: 10px;" onclick="checkout()">Checkout</button>
            <a href="index.html" class="btn-large btn-wishlist" style="width: 200px; display: inline-block; text-align: center; text-decoration: none;">Continue Shopping</a>
        </div>
    `;

    container.innerHTML = html;
}

function updateCartQuantity(productId, quantity) {
    cart.updateQuantity(productId, parseInt(quantity));
    initCartPage();
}

function removeFromCart(productId) {
    cart.removeItem(productId);
    initCartPage();
    showNotification('Item removed from cart');
}

function checkout() {
    if (!auth.isLoggedIn()) {
        showNotification('Please login to checkout');
        window.location.href = 'login.html';
        return;
    }
    openPaymentModal();
}

// IMAGE UPLOAD HANDLER
function handleImageUpload(event, imageId) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = document.getElementById(imageId);
            if (img) {
                img.src = e.target.result;
                localStorage.setItem(imageId, e.target.result);
            }
        };
        reader.readAsDataURL(file);
    }
}

// Right-click handler: play explosion if promo is active
document.addEventListener('contextmenu', function(e) {
    try {
        const globalDisc = JSON.parse(localStorage.getItem('bomba_global_discount') || 'null');
        if (globalDisc && globalDisc.active) {
            playExplosionSound();
        }
    } catch (err) {}
});

// PAGE INITIALIZATION
document.addEventListener('DOMContentLoaded', function() {
    // initialize bomba audio so browsers unlock playback on first gesture
    try { initBombaAudio(); } catch (e) {}

    // Auto-initialize based on page
    const pageUrl = window.location.pathname;

    if (pageUrl.includes('basketball.html')) {
        initCategoryPage('basketball');
    } else if (pageUrl.includes('tennis.html')) {
        initCategoryPage('tennis');
    } else if (pageUrl.includes('mma.html')) {
        initCategoryPage('mma');
    } else if (pageUrl.includes('football.html')) {
        initCategoryPage('football');
    } else if (pageUrl.includes('product-detail.html')) {
        initProductDetailPage();
    } else if (pageUrl.includes('trainer-detail.html')) {
        initTrainerDetailPage();
    } else if (pageUrl.includes('trainers.html')) {
        initTrainersPage();
    } else if (pageUrl.includes('login.html')) {
        initLoginPage();
    } else if (pageUrl.includes('signup.html')) {
        initSignupPage();
    } else if (pageUrl.includes('wishlist.html')) {
        initWishlistPage();
    } else if (pageUrl.includes('cart.html')) {
        initCartPage();
    } else if (pageUrl.includes('index.html') || pageUrl.endsWith('/')) {
        displayFeaturedProducts();
    }
    // if audio didn't unlock automatically, show a small prompt so user can enable sound instantly
    try {
        setTimeout(() => {
            if (!localStorage.getItem('bomba_audio_enabled')) {
                showAudioEnablePrompt();
            }
        }, 800);
    } catch (e) {}
});

// WISHLIST PAGE
function initWishlistPage() {
    const container = document.getElementById('wishlistContainer');
    if (!container) return;
    // Promo input and container header
    let headerHtml = `
        <div style="max-width: 920px; margin: 0 auto 30px; display:flex; gap:12px; align-items:center; justify-content: space-between;">
            <div style="display:flex; gap:12px; align-items:center;">
                <h2 class="section-title" style="margin:0;">Your Wishlist</h2>
                <div style="color:#999; font-size:14px; margin-left:12px;">Apply promo code for a surprise</div>
            </div>
            <div style="display:flex; gap:8px; align-items:center;">
                <input id="promoCodeInput" placeholder="Enter promo code" style="padding:10px 12px; border-radius:8px; background:#111; border:1px solid #333; color:#fff;">
                <button id="promoApplyBtn" style="background:#e31937; color:#fff; border:none; padding:10px 14px; border-radius:8px; cursor:pointer;">Apply</button>
            </div>
        </div>
    `;

    if (wishlist.items.length === 0) {
        container.innerHTML = headerHtml + `
            <div style="text-align: center; padding: 60px 20px;">
                <h2 style="color: #e31937; margin-bottom: 20px;">Your wishlist is empty</h2>
                <a href="index.html" class="btn-view" style="display: inline-block;">Continue Shopping</a>
            </div>
        `;
        // attach promo handler
        attachPromoHandler();
        return;
    }

    let html = headerHtml + '<div style="display: grid; grid-template-columns: 1fr; gap: 20px;">';

    wishlist.items.forEach(item => {
        const base = (item.originalPrice !== undefined) ? item.originalPrice : item.price;
        const eff = getEffectivePrice(item.id, base);
        const displayPrice = (eff.percent > 0)
            ? `<span style="text-decoration: line-through; color:#999; margin-right:8px;">${formatPrice(base)}</span><span style="color:#e31937; font-weight:800;">${formatPrice(eff.price)}</span><span style="background:#e31937; color:#111; padding:4px 8px; margin-left:10px; border-radius:6px; font-weight:700; font-size:12px;">${eff.percent}% OFF</span>`
            : `<span style="color:#fff; font-weight:800;">${formatPrice(base)}</span>`;

        html += `
            <div style="background: #111; border: 2px solid #333; border-radius: 10px; padding: 20px; display: grid; grid-template-columns: 1fr 2fr; gap: 20px; align-items: center;">
                <div style="width: 180px;">
                    ${typeof item.image === 'string' && item.image.includes('/') ? `<img src="${item.image}" alt="${item.name}" style="width:100%; height:140px; object-fit:cover; border-radius:8px;">` : item.image}
                </div>
                <div>
                    <h3 style="color: #e31937; margin-bottom: 10px;">${item.name}</h3>
                    <div style="color: #fff; margin-bottom: 10px;">${displayPrice}</div>
                    <p style="color: #999; margin-bottom: 15px;">${item.description || ''}</p>
                    <div style="display: flex; gap: 10px;">
                        <button onclick="moveWishlistToCart(${item.id})" style="background: #e31937; color: white; border: none; padding: 10px 16px; border-radius: 6px; cursor: pointer;">Move to Cart</button>
                        <button onclick="handleWishlistDetail(${item.id})" style="background: #111; color: #e31937; border: 1px solid #e31937; padding: 10px 16px; border-radius:6px; cursor: pointer;">Detail</button>
                        <button onclick="removeFromWishlist(${item.id})" style="background: transparent; border: 1px solid #444; color: #ff6b81; padding: 10px 16px; border-radius:6px; cursor: pointer;">Remove</button>
                    </div>
                </div>
            </div>
        `;
    });

    html += '</div>';
    container.innerHTML = html;
    attachPromoHandler();
}

function attachPromoHandler() {
    const input = document.getElementById('promoCodeInput');
    const btn = document.getElementById('promoApplyBtn');
    if (!input || !btn) return;
    btn.onclick = () => {
        const code = input.value.trim().toLowerCase();
        if (!code) return showNotification('Enter a promo code');
        if (code === 'bombasales') {
            // Activate global discount
            const global = { percent: 50, active: true, appliedAt: Date.now() };
            localStorage.setItem('bomba_global_discount', JSON.stringify(global));
            try { playExplosionSound(); } catch (e) {}
            triggerConfettiBombs();
            showNotification('Promo accepted — 50% OFF applied to all items!');
            // refresh relevant UI areas if present
            try { displayFeaturedProducts(); } catch (e) {}
            try { initWishlistPage(); } catch (e) {}
            try { initCartPage(); } catch (e) {}
            try { initProductDetailPage(); } catch (e) {}
            try { updateCartCount(); updateWishlistCount(); } catch (e) {}
        } else {
            showNotification('Invalid promo code');
        }
    };
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') btn.click();
    });
}

// Handle clicking "Detail" from wishlist: play explosion, apply 50% discount, then open detail
function handleWishlistDetail(productId) {
    try {
        playExplosionSound();
    } catch (e) {}
    applyDiscountToWishlistItem(productId, 50);
    // small delay to let sound/animation play
    setTimeout(() => {
        // Save discount mapping for product-detail page
        const discounts = JSON.parse(localStorage.getItem('bomba_discounts') || '{}');
        discounts[productId] = { percent: 50 };
        localStorage.setItem('bomba_discounts', JSON.stringify(discounts));
        // navigate to product detail
        localStorage.setItem('selectedProductId', productId);
        window.location.href = 'product-detail.html';
    }, 700);
}

function applyDiscountToWishlistItem(productId, percent) {
    const idx = wishlist.items.findIndex(i => i.id === productId);
    if (idx === -1) return;
    const item = wishlist.items[idx];
    if (!item || item.discountedPrice) return; // already discounted
    const discountedPrice = +(item.price * (1 - percent / 100)).toFixed(2);
    item.discountedPrice = discountedPrice;
    item.discountPercent = percent;
    wishlist.save();
    initWishlistPage();
}

// Confetti bombs animation (emoji-based)
function triggerConfettiBombs() {
    const count = 28;
    const container = document.createElement('div');
    container.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; pointer-events:none; z-index:10050; overflow:visible;';
    for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        el.textContent = '💣';
        const size = Math.floor(22 + Math.random() * 28);
        const startX = Math.random() * 100; // vw
        el.style.cssText = `position:fixed; left:${startX}vw; top:-6vh; font-size:${size}px; transform-origin:center; opacity:0; will-change:transform,opacity;`;
        container.appendChild(el);

        // animate falling, rotating and slightly drifting
        const delay = Math.random() * 300;
        setTimeout(() => {
            el.animate([
                { transform: `translateY(0) rotate(0deg)`, opacity: 0 },
                { transform: `translateY(${60 + Math.random() * 40}vh) rotate(${Math.random() * 720 - 360}deg) translateX(${(Math.random() - 0.5) * 20}vw)`, opacity: 1 }
            ], { duration: 1600 + Math.random() * 800, easing: 'cubic-bezier(0.2,0.9,0.2,1)' });
        }, delay);
    }
    document.body.appendChild(container);
    setTimeout(() => container.remove(), 3200);
}

// Initialize and preload the bomba MP3 and attempt to unlock audio on first user gesture
function initBombaAudio() {
    try {
        if (window.bombaAudio) return;

        // prefer explicit user path (Windows file URL) for the new file name, then relative names and fallbacks
        // New user-provided file: C:\Users\stefk\OneDrive\Desktop\nsi projet\bomba sound.mp3
        const userPath = 'file:///C:/Users/stefk/OneDrive/Desktop/nsi%20projet/bomba%20sound.mp3';
        const candidates = [userPath, 'bomba sound.mp3', 'bomba.mp3', 'assets/bomba.mp3'];
        let chosen = null;
        for (let p of candidates) {
            try {
                const t = new Audio(p);
                t.preload = 'auto';
                t.volume = 0.7;
                // try to load; if load throws we'll try next candidate
                try { t.load(); } catch (e) {}
                chosen = t;
                window.bombaAudioPath = p;
                break;
            } catch (e) {
                // try next
            }
        }
        if (!chosen) {
            // final fallback: create audio from assets path
            chosen = new Audio('assets/bomba.mp3');
            chosen.preload = 'auto';
            chosen.volume = 0.7;
            window.bombaAudioPath = 'assets/bomba.mp3';
        }

        window.bombaAudio = chosen;

        // Many browsers require a user gesture to play audio. Attempt to unlock on first click/key.
        const unlock = () => {
            try {
                const p = chosen.play();
                if (p && p.then) {
                    p.then(() => { chosen.pause(); chosen.currentTime = 0; console.debug('bomba audio unlocked (' + window.bombaAudioPath + ')'); }).catch((err) => { console.warn('bomba unlock play rejected', err); });
                }
            } catch (err) { console.warn('bomba unlock error', err); }
            document.removeEventListener('click', unlock);
            document.removeEventListener('keydown', unlock);
            document.removeEventListener('pointerdown', unlock);
            document.removeEventListener('touchstart', unlock);
        };
        document.addEventListener('click', unlock, { once: true });
        document.addEventListener('keydown', unlock, { once: true });
        document.addEventListener('pointerdown', unlock, { once: true });
        document.addEventListener('touchstart', unlock, { once: true });

        // diagnostic listeners
        chosen.addEventListener('error', (ev) => { console.warn('bomba audio error event', ev); window.bombaAudioError = ev; });
        chosen.addEventListener('canplaythrough', () => { console.debug('bomba audio canplaythrough'); });
        chosen.addEventListener('playing', () => { console.debug('bomba audio playing'); });
    } catch (e) { console.warn('initBombaAudio failed', e); }
}

// Show a small prompt inviting the user to enable sound immediately
function showAudioEnablePrompt() {
    try {
        if (document.getElementById('bomba-enable-prompt')) return;
        const wrapper = document.createElement('div');
        wrapper.id = 'bomba-enable-prompt';
        wrapper.style.cssText = 'position:fixed; left:14px; bottom:14px; background:rgba(0,0,0,0.85); color:#fff; padding:10px 12px; border-radius:8px; z-index:10090; font-family:inherit; display:flex; gap:10px; align-items:center; box-shadow:0 6px 18px rgba(0,0,0,0.6);';

        const text = document.createElement('div');
        text.textContent = 'Enable sound to hear promos';
        text.style.fontSize = '13px';

        const btn = document.createElement('button');
        btn.textContent = 'Enable';
        btn.style.cssText = 'background:#e31937; color:#fff; border:none; padding:8px 10px; border-radius:6px; cursor:pointer; font-weight:700;';
        btn.onclick = () => {
            try {
                initBombaAudio();
                try { playExplosionSound(); } catch (e) {}
                localStorage.setItem('bomba_audio_enabled', '1');
            } catch (e) {}
            wrapper.remove();
        };

        const close = document.createElement('button');
        close.textContent = '✕';
        close.style.cssText = 'background:transparent; color:#bbb; border:none; padding:4px; cursor:pointer; font-size:14px; margin-left:6px;';
        close.onclick = () => { localStorage.setItem('bomba_audio_enabled', 'dismissed'); wrapper.remove(); };

        wrapper.appendChild(text);
        wrapper.appendChild(btn);
        wrapper.appendChild(close);
        document.body.appendChild(wrapper);
    } catch (e) { console.warn('showAudioEnablePrompt failed', e); }
}


// Explosion sound: play preloaded bomba.mp3 (fallback to synthesized bomba drum)
function playExplosionSound() {
    try {
        // Play a fresh Audio instance using the chosen path so playback is immediate
        const path = window.bombaAudioPath || 'bomba.mp3';
        const inst = new Audio(path);
        inst.volume = 0.7;
        // try to play immediately; if playback fails, fallback to synth
        const playP = inst.play();
        if (playP && playP.catch) {
            playP.catch((err) => {
                console.warn('bomba play() failed for', path, err);
                try { showNotification('Audio blocked — using fallback sound'); } catch (e) {}
                synthesizeBombaDrum();
            });
        }
        return true;
    } catch (e) {
        console.warn('playExplosionSound caught', e);
        try { showNotification('Audio error — using fallback'); } catch (err) {}
        synthesizeBombaDrum();
        return null;
    }
}

// Synthesized bomba drum (deep, warm, percussive)
function synthesizeBombaDrum() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;
        const duration = 0.8;

        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, now);
        master.gain.exponentialRampToValueAtTime(1.0, now + 0.005);
        master.gain.exponentialRampToValueAtTime(0.1, now + duration);
        master.connect(ctx.destination);

        // Deep fundamental (60-80 Hz) - bomba bass
        const bass = ctx.createOscillator();
        bass.type = 'sine';
        bass.frequency.setValueAtTime(85, now);
        bass.frequency.exponentialRampToValueAtTime(50, now + 0.25);
        const bassGain = ctx.createGain();
        bassGain.gain.setValueAtTime(0.5, now);
        bassGain.gain.exponentialRampToValueAtTime(0.08, now + 0.35);
        bass.connect(bassGain);
        bassGain.connect(master);

        // Warm mid tone (150-200 Hz)
        const mid = ctx.createOscillator();
        mid.type = 'sine';
        mid.frequency.setValueAtTime(180, now);
        mid.frequency.exponentialRampToValueAtTime(100, now + 0.3);
        const midGain = ctx.createGain();
        midGain.gain.setValueAtTime(0.35, now);
        midGain.gain.exponentialRampToValueAtTime(0.05, now + 0.4);
        mid.connect(midGain);
        midGain.connect(master);

        // Percussive attack with subtle tone
        const bufferSize = ctx.sampleRate * 0.15;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize) * 0.6;
        }
        const perc = ctx.createBufferSource();
        perc.buffer = buffer;
        const percGain = ctx.createGain();
        percGain.gain.setValueAtTime(0.2, now);
        percGain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        perc.connect(percGain);
        percGain.connect(master);

        bass.start(now);
        bass.stop(now + 0.4);
        mid.start(now);
        mid.stop(now + 0.5);
        perc.start(now);

        setTimeout(() => { try { ctx.close(); } catch (e) {} }, 1200);
    } catch (e) {
        console.warn('Bomba synth failed', e);
    }
}

function removeFromWishlist(productId) {
    wishlist.removeItem(productId);
    initWishlistPage();
    updateWishlistCount();
    showNotification('Item removed from wishlist');
}

function moveWishlistToCart(productId) {
    const item = wishlist.items.find(i => i.id === productId);
    if (!item) return;
    cart.addItem(item);
    wishlist.removeItem(productId);
    initWishlistPage();
    updateCartCount();
    updateWishlistCount();
    showNotification(`${item.name} moved to cart`);
}

// Top-left timed popup: shows 10ms after page load
(function topLeftTimedPopup() {
    function createPopup() {
        if (document.querySelector('.top-left-popup')) return;
        const popup = document.createElement('div');
        popup.className = 'top-left-popup';
        popup.innerHTML = `<span>a beautiful girl is waiting for you</span><button class="close-btn" aria-label="Close">✕</button>`;
        const btn = popup.querySelector('.close-btn');
        btn.addEventListener('click', () => popup.remove());
        document.body.appendChild(popup);
        // trigger CSS transition
        requestAnimationFrame(() => setTimeout(() => popup.classList.add('show'), 10));
    }

    window.addEventListener('DOMContentLoaded', function() {
        // show popup after 10 seconds (10000ms)
        setTimeout(createPopup, 10000);
    });
})();
