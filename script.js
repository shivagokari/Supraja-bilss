// Data - Total 6 Products
const products = [
    {
        id: 1,
        name: "Chocolate Chip Cookies",
        price: 249,
        image: "images/product_cookies_1777115612844.png",
        desc: "Classic homemade chocolate chip cookies baked to perfection."
    },
    {
        id: 2,
        name: "Mixed Fruit Pickle",
        price: 199,
        image: "images/product_pickle_1777115625970.png",
        desc: "Traditional Indian mixed fruit pickle made with authentic spices."
    },
    {
        id: 3,
        name: "Creamy Peanut Butter",
        price: 299,
        image: "images/product_peanut_butter_1777115678021.png",
        desc: "100% natural, creamy and delicious peanut butter."
    },
    {
        id: 4,
        name: "Spiced Mango Chutney",
        price: 189,
        image: "images/product_chutney_1777115696445.png",
        desc: "A delightful balance of sweet and spicy, crafted using raw mangoes."
    },
    {
        id: 5,
        name: "Healthy Millet Biscuits",
        price: 149,
        image: "images/product_millet_1777115711615.png",
        desc: "Guilt-free, crunchy millet biscuits packed with fiber."
    },
    {
        id: 6,
        name: "Authentic Garlic Pickle",
        price: 219,
        image: "images/product_garlic_pickle_1777116336996.png",
        desc: "Spicy and tangy garlic pickle, made with cold-pressed mustard oil."
    }
];

// Cart State from Local Storage
let cart = JSON.parse(localStorage.getItem('supraja_cart')) || [];

// DOM Elements
const allProductsContainer = document.getElementById('all-products');
const cartOverlay = document.getElementById('cart-overlay');
const checkoutOverlay = document.getElementById('checkout-overlay');
const thankYouOverlay = document.getElementById('thank-you-overlay');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const checkoutFinalPrice = document.getElementById('checkout-final-price');
const checkoutBtn = document.getElementById('checkout-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Render Products if container exists (products.html)
    if (allProductsContainer) {
        renderProducts(products, allProductsContainer);
    }
    
    // Update Cart UI initially
    updateCartUI();
});

// Render Products
function renderProducts(productsToRender, container) {
    container.innerHTML = '';
    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card glass-panel';
        card.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-price-row">
                    <span class="price">₹${product.price}</span>
                    <button class="add-to-cart-btn-full" onclick="addToCart(${product.id})" title="Add to Cart">
                        Add to Cart <i class="fa-solid fa-cart-plus" style="margin-left: 5px;"></i>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Navigation Functions
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Sticky Header
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Cart Logic
function saveCart() {
    localStorage.setItem('supraja_cart', JSON.stringify(cart));
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    
    // Automatically open the cart so they can proceed easily
    cartOverlay.classList.add('active');
    
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => cartIcon.style.transform = 'scale(1)', 200);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function changeQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function toggleCart() {
    cartOverlay.classList.toggle('active');
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div style="text-align: center; color: var(--text-light); margin-top: 50px;">Your cart is empty.</div>';
        if (checkoutBtn) checkoutBtn.disabled = true;
    } else {
        if (checkoutBtn) checkoutBtn.disabled = false;
        cartItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title" style="color: white;">${item.name}</div>
                    <div class="cart-item-price">₹${item.price}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                        <span style="color: white;">${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotalPrice) cartTotalPrice.innerText = '₹' + total;
    if (checkoutFinalPrice) checkoutFinalPrice.innerText = '₹' + total;
}

// Checkout Logic
function proceedToCheckout() {
    cartOverlay.classList.remove('active');
    checkoutOverlay.classList.add('active');
}

function closeCheckout() {
    checkoutOverlay.classList.remove('active');
}

function closeThankYou() {
    thankYouOverlay.classList.remove('active');
}

// Form Submissions
const checkoutForm = document.getElementById('checkout-form');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Calculate total for invoice
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const orderNo = '#ORD-' + Math.floor(100000 + Math.random() * 900000);
        
        // Populate Invoice
        const invoiceOrderNo = document.getElementById('invoice-order-no');
        const invoiceTotal = document.getElementById('invoice-total');
        if (invoiceOrderNo) invoiceOrderNo.innerText = orderNo;
        if (invoiceTotal) invoiceTotal.innerText = '₹' + total;

        // Clear Cart
        cart = [];
        saveCart();
        updateCartUI();
        
        // Hide checkout and show thank you (Invoice)
        closeCheckout();
        thankYouOverlay.classList.add('active');
        e.target.reset();

        // Fire Confetti from Middle
        if (typeof confetti !== 'undefined') {
            confetti({
                particleCount: 200,
                spread: 100,
                origin: { x: 0.5, y: 0.5 },
                zIndex: 3000,
                colors: ['#3b82f6', '#8b5cf6', '#ffffff', '#f59e0b']
            });
        }
    });
}

function downloadInvoice() {
    window.print();
}

const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your message has been sent successfully.');
        e.target.reset();
    });
}

// Fake Live Ordering Logic
const liveOrderToast = document.getElementById('live-order-toast');
const liveOrderText = document.getElementById('live-order-text');

const fakeNames = ["Rahul", "Priya", "Amit", "Sneha", "Vikram", "Ananya", "Karan", "Neha", "Rohan", "Pooja"];
const fakeLocations = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Pune", "Chennai", "Kolkata", "Ahmedabad", "Jaipur"];

function showFakeOrder() {
    if (!liveOrderToast || !liveOrderText) return;
    
    const randomName = fakeNames[Math.floor(Math.random() * fakeNames.length)];
    const randomLocation = fakeLocations[Math.floor(Math.random() * fakeLocations.length)];
    const randomProduct = products[Math.floor(Math.random() * products.length)].name;
    
    liveOrderText.innerHTML = `<strong>${randomName}</strong> from ${randomLocation} just ordered <br><span style="color:#60a5fa">${randomProduct}</span>`;
    
    liveOrderToast.classList.add('show');
    
    setTimeout(() => {
        liveOrderToast.classList.remove('show');
    }, 4000);
}

if (liveOrderToast) {
    // Show first order after 3 seconds
    setTimeout(showFakeOrder, 3000);
    // Then show every 12 seconds
    setInterval(showFakeOrder, 12000);
}
