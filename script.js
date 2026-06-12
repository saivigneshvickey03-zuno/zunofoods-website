// ==================== PRODUCT DATA ====================
const products = [
    {
        id: 1,
        name: "Chocolate Millet Bar",
        category: "bars",
        price: 149,
        image: "🍫",
        description: "Rich chocolate with crunchy millet goodness",
        rating: 4.8,
        reviews: 245,
        isBestSeller: true
    },
    {
        id: 2,
        name: "Honey Almond Bar",
        category: "bars",
        price: 149,
        image: "🍯",
        description: "Golden honey with roasted almonds",
        rating: 4.7,
        reviews: 189,
        isBestSeller: false
    },
    {
        id: 3,
        name: "Cranberry Walnut Bar",
        category: "bars",
        price: 159,
        image: "🫐",
        description: "Tart cranberries with omega-3 walnuts",
        rating: 4.6,
        reviews: 156,
        isBestSeller: true
    },
    {
        id: 4,
        name: "Millet Thins - Sea Salt",
        category: "thins",
        price: 89,
        image: "🧂",
        description: "Crispy millet thins with sea salt",
        rating: 4.5,
        reviews: 203,
        isBestSeller: true
    },
    {
        id: 5,
        name: "Millet Thins - Herbs",
        category: "thins",
        price: 89,
        image: "🌿",
        description: "Savory blend with Italian herbs",
        rating: 4.4,
        reviews: 142,
        isBestSeller: false
    },
    {
        id: 6,
        name: "Millet Thins - Spicy",
        category: "thins",
        price: 99,
        image: "🌶️",
        description: "Bold spice kick with millet base",
        rating: 4.6,
        reviews: 178,
        isBestSeller: false
    },
    {
        id: 7,
        name: "Millet Porridge Mix",
        category: "porridge",
        price: 199,
        image: "🥣",
        description: "Instant millet porridge with oats and nuts",
        rating: 4.9,
        reviews: 321,
        isBestSeller: true
    },
    {
        id: 8,
        name: "Golden Millet Porridge",
        category: "porridge",
        price: 219,
        image: "🌾",
        description: "Premium millet porridge with turmeric",
        rating: 4.7,
        reviews: 267,
        isBestSeller: false
    },
    {
        id: 9,
        name: "Millet Smoothie - Berry Blend",
        category: "smoothies",
        price: 129,
        image: "🫐",
        description: "Antioxidant-rich berry smoothie mix",
        rating: 4.8,
        reviews: 198,
        isBestSeller: true
    },
    {
        id: 10,
        name: "Millet Smoothie - Tropical",
        category: "smoothies",
        price: 129,
        image: "🥭",
        description: "Refreshing mango and pineapple blend",
        rating: 4.6,
        reviews: 154,
        isBestSeller: false
    },
    {
        id: 11,
        name: "Millet Smoothie - Green Power",
        category: "smoothies",
        price: 139,
        image: "🥬",
        description: "Spinach, kale, and millet protein blend",
        rating: 4.9,
        reviews: 289,
        isBestSeller: true
    },
    {
        id: 12,
        name: "Millet Smoothie - Chai Spice",
        category: "smoothies",
        price: 129,
        image: "🍵",
        description: "Warm chai spices with millet goodness",
        rating: 4.7,
        reviews: 167,
        isBestSeller: false
    }
];

const testimonials = [
    {
        id: 1,
        name: "Priya Sharma",
        role: "Fitness Enthusiast",
        avatar: "PS",
        rating: 5,
        text: "ZunoFoods has become a staple in my fitness routine. The millet bars keep me energized throughout my workouts!"
    },
    {
        id: 2,
        name: "Amit Patel",
        role: "Working Professional",
        avatar: "AP",
        rating: 5,
        text: "Finally, a guilt-free snack I can enjoy at my desk. Nutritious and delicious!"
    },
    {
        id: 3,
        name: "Anjali Desai",
        role: "Mother of 2",
        avatar: "AD",
        rating: 5,
        text: "My kids love these snacks, and I'm happy knowing they're getting 100% natural nutrition."
    },
    {
        id: 4,
        name: "Rajesh Kumar",
        role: "Health Coach",
        avatar: "RK",
        rating: 4,
        text: "I recommend ZunoFoods to all my clients. The quality is unmatched in the millet snack category."
    },
    {
        id: 5,
        name: "Neha Singh",
        role: "Wellness Blogger",
        avatar: "NS",
        rating: 5,
        text: "Impressed by the transparency and commitment to natural ingredients. A brand worth supporting!"
    },
    {
        id: 6,
        name: "Vikram Sharma",
        role: "Marathon Runner",
        avatar: "VS",
        rating: 5,
        text: "Perfect pre-workout snack. The sustained energy from millets is exactly what I need."
    }
];

// ==================== SHOPPING CART ====================
class ShoppingCart {
    constructor() {
        this.items = this.loadCart();
        this.updateCartCount();
    }

    loadCart() {
        const saved = localStorage.getItem('zunofood-cart');
        return saved ? JSON.parse(saved) : [];
    }

    saveCart() {
        localStorage.setItem('zunofood-cart', JSON.stringify(this.items));
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({ ...product, quantity: 1 });
        }
        
        this.saveCart();
        this.updateCartCount();
        this.showNotification(`${product.name} added to cart!`);
        trackAddToCart(product);
    }

    updateCartCount() {
        const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
        const cartCountElements = document.querySelectorAll('#cartCount, #cartCountSticky');
        cartCountElements.forEach(el => {
            el.textContent = count;
        });
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: #6B8E23;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            animation: slideDown 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 2000);
    }
}

const cart = new ShoppingCart();

// ==================== PRODUCT RENDERING ====================
function renderProducts(filter = 'all') {
    const container = document.getElementById('productsGrid');
    const filtered = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    container.innerHTML = filtered.map(product => `
        <div class="product-card show">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <span class="product-category">${product.category.replace(/([A-Z])/g, ' $1').trim()}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <span class="stars">${'⭐'.repeat(Math.floor(product.rating))}</span>
                    <span class="reviews">(${product.reviews})</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">₹${product.price}</span>
                    <button class="add-to-cart-btn" onclick="cart.addItem({id: ${product.id}, name: '${product.name.replace(/'/g, "\\'")}', price: ${product.price}, category: '${product.category}'})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderBestSellers() {
    const container = document.getElementById('bestSellersGrid');
    const bestSellers = products.filter(p => p.isBestSeller).slice(0, 3);
    
    container.innerHTML = bestSellers.map(product => `
        <div class="best-seller-card">
            <div style="position: relative;">
                <div class="product-image">${product.image}</div>
                <span class="best-seller-badge">Best Seller</span>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <span class="stars">${'⭐'.repeat(Math.floor(product.rating))}</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">₹${product.price}</span>
                </div>
                <button class="cta-btn cta-primary" style="width: 100%; margin-top: 1rem;" onclick="cart.addItem({id: ${product.id}, name: '${product.name.replace(/'/g, "\\'")}', price: ${product.price}, category: '${product.category}'})">
                    Buy Now
                </button>
            </div>
        </div>
    `).join('');
}

function renderTestimonials() {
    const container = document.getElementById('testimonialsList');
    
    container.innerHTML = testimonials.map(testimonial => `
        <div class="testimonial-card">
            <div class="testimonial-header">
                <div class="testimonial-avatar">${testimonial.avatar}</div>
                <div class="testimonial-author">
                    <h4>${testimonial.name}</h4>
                    <p>${testimonial.role}</p>
                </div>
            </div>
            <div class="testimonial-rating">
                ${'⭐'.repeat(testimonial.rating)}
            </div>
            <p class="testimonial-text">"${testimonial.text}"</p>
        </div>
    `).join('');
}

// ==================== FILTER FUNCTIONALITY ====================
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.filter);
        });
    });
}

// ==================== FAQ ACCORDION ====================
function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active'));
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// ==================== MOBILE MENU ====================
function setupMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });
    
    document.querySelectorAll('.mobile-menu-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });
}

// ==================== NEWSLETTER SIGNUP ====================
function setupNewsletter() {
    const form = document.getElementById('newsletterForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        
        console.log('Newsletter signup:', email);
        
        cart.showNotification('✓ Successfully subscribed! Check your email for your 15% discount code.');
        trackEvent('newsletter_signup', { email: email });
        form.reset();
    });
}

// ==================== CONTACT FORM ====================
function setupContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: form.querySelector('input[type="text"]').value,
            email: form.querySelector('input[type="email"]').value,
            message: form.querySelector('textarea').value
        };
        
        console.log('Contact form submitted:', formData);
        cart.showNotification('✓ Message sent! We\'ll get back to you soon.');
        trackEvent('contact_form_submit', formData);
        form.reset();
    });
}

// ==================== EXIT INTENT POPUP ====================
function setupExitIntent() {
    const popup = document.getElementById('exitPopup');
    
    document.addEventListener('mouseleave', (e) => {
        if (e.clientY < 10) {
            popup.style.display = 'block';
        }
    });
    
    let exitTimeout = setTimeout(() => {
        popup.style.display = 'block';
    }, 30000);
    
    document.addEventListener('mousemove', () => {
        clearTimeout(exitTimeout);
        exitTimeout = setTimeout(() => {
            if (popup.style.display === 'none' || popup.style.display === '') {
                popup.style.display = 'block';
            }
        }, 30000);
    });
}

// ==================== LAZY IMAGE LOADING ====================
function setupLazyImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// ==================== GOOGLE ANALYTICS INTEGRATION ====================
function trackEvent(eventName, eventData = {}) {
    if (window.gtag) {
        gtag('event', eventName, eventData);
    }
}

function trackProductView(product) {
    trackEvent('view_item', {
        items: [{
            item_id: product.id,
            item_name: product.name,
            price: product.price
        }]
    });
}

function trackAddToCart(product) {
    trackEvent('add_to_cart', {
        items: [{
            item_id: product.id,
            item_name: product.name,
            quantity: 1,
            price: product.price
        }]
    });
}

// ==================== META PIXEL INTEGRATION ====================
function trackPixelEvent(eventName, data = {}) {
    if (window.fbq) {
        fbq('track', eventName, data);
    }
}

// ==================== SCROLL ANIMATIONS ====================
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.benefit-card, .infographic-item').forEach(el => {
        observer.observe(el);
    });
}

// ==================== STICKY CART BUTTON ====================
function setupStickyCart() {
    const stickyCartBtn = document.getElementById('stickyCart');
    
    stickyCartBtn.addEventListener('click', () => {
        alert(`You have ${cart.items.reduce((sum, item) => sum + item.quantity, 0)} items in your cart.`);
    });
}

// ==================== NAVBAR BEHAVIOR ====================
function setupNavBar() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            navbar.style.boxShadow = 'none';
        } else {
            navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
        }
        
        lastScroll = currentScroll;
    });
}

// ==================== PERFORMANCE MONITORING ====================
function setupPerformanceMonitoring() {
    if ('PerformanceObserver' in window) {
        const perfObserver = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                console.log('Performance:', entry.name, entry.duration);
            }
        });
        
        perfObserver.observe({ entryTypes: ['navigation', 'resource'] });
    }
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderBestSellers();
    renderTestimonials();
    
    setupFilters();
    setupFAQ();
    setupMobileMenu();
    setupNewsletter();
    setupContactForm();
    setupExitIntent();
    setupLazyImages();
    setupScrollAnimations();
    setupStickyCart();
    setupNavBar();
    setupPerformanceMonitoring();
    
    trackEvent('page_view', {
        page_title: document.title,
        page_path: window.location.pathname
    });
    
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    document.body.appendChild(script);
    
    console.log('ZunoFoods website initialized successfully!');
});

// ==================== RAZORPAY INTEGRATION ====================
function initiatePayment(amount) {
    const options = {
        key: 'YOUR_RAZORPAY_KEY_ID',
        amount: amount * 100,
        currency: 'INR',
        name: 'ZunoFoods',
        description: 'Premium Millet Snacks',
        image: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Ccircle cx=%2750%27 cy=%2750%27 r=%2745%27 fill=%27%236B8E23%27/%3E%3Ctext x=%2750%27 y=%2760%27 font-size=%2750%27 font-weight=%27bold%27 fill=%27white%27 text-anchor=%27middle%27 font-family=%27Arial%27%3EZ%3C/text%3E%3C/svg%3E',
        handler: function(response) {
            console.log('Payment successful:', response);
            cart.showNotification('✓ Payment successful! Order confirmed.');
            trackEvent('purchase', {
                transaction_id: response.razorpay_payment_id,
                value: amount,
                currency: 'INR'
            });
        },
        prefill: {
            name: '',
            email: '',
            contact: ''
        },
        theme: {
            color: '#6B8E23'
        }
    };
    
    if (window.Razorpay) {
        const razorpay = new Razorpay(options);
        razorpay.open();
    }
}

// ==================== SEARCH FUNCTIONALITY ====================
document.getElementById('searchBtn')?.addEventListener('click', () => {
    const searchTerm = prompt('Search for products:');
    if (searchTerm) {
        const results = products.filter(p => 
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        console.log('Search results:', results);
        alert(`Found ${results.length} products matching "${searchTerm}"`);
    }
});

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchBtn').click();
    }
});

// Export for external use
window.zunofoodsCart = cart;
window.trackEvent = trackEvent;
window.initiatePayment = initiatePayment;