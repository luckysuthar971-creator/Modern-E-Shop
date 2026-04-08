// Updated product catalog and enhanced cart experience
const currencySymbol = '₹';
const products = [
    { id: 1, name: 'Wireless Headphones', price: 7999, image: 'https://plus.unsplash.com/premium_photo-1679513691485-711d030f7e94?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fFdpcmVsZXNzJTIwSGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D', description: 'Premium sound with noise cancellation.' },
    { id: 2, name: 'Smart Watch', price: 12999, image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U21hcnQlMjBXYXRjaHxlbnwwfHwwfHx8MA%3D%3D', description: 'Track your activity and stay connected on the go.', badge: 'Top Seller' },
    { id: 3, name: 'Bluetooth Speaker', price: 5999, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ymx1ZXRvb3RoJTIwc3BlYWtlcnN8ZW58MHx8MHx8fDA%3D', description: 'Compact, powerful audio for any room.' },
    { id: 4, name: 'Phone Case', price: 799, image: 'https://images.unsplash.com/photo-1692780256774-198bc0a3bbf0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cGhvbmUlMjBjYXNlc3xlbnwwfHwwfHx8MA%3D%3D', description: 'Stylish protection for your handset.' },
    { id: 5, name: 'Laptop Stand', price: 2199, image: 'https://images.unsplash.com/photo-1629317480872-45e07211ffd4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fExhcHRvcCUyMFN0YW5kfGVufDB8fDB8fHww', description: 'Ergonomic support for better posture.', badge: 'New' },
    { id: 6, name: 'Mouse Pad', price: 499, image: 'https://images.unsplash.com/photo-1700451960095-c37c0b388624?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fE1vdXNlJTIwUGFkfGVufDB8fDB8fHww', description: 'Smooth and responsive surface for precision.' },
    { id: 7, name: 'Gaming Keyboard', price: 8999, image: 'https://images.unsplash.com/photo-1637243218672-d338945efdf7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8R2FtaW5nJTIwS2V5Ym9hcmR8ZW58MHx8MHx8fDA%3D', description: 'RGB mechanical keys with fast response.' },
    { id: 8, name: 'Portable Charger', price: 2499, image: 'https://images.unsplash.com/photo-1736516434209-51ece1006788?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UG9ydGFibGUlMjBDaGFyZ2VyfGVufDB8fDB8fHww', description: 'Charge devices quickly wherever you are.' },
    { id: 9, name: 'Fitness Tracker', price: 5499, image: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Rml0bmVzcyUyMFRyYWNrZXJ8ZW58MHx8MHx8fDA%3D', description: 'Monitor workouts, sleep, and health metrics.' },

];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Load products on page load
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartCount();
    updateCartDisplay();
    setupEventListeners();
});

// Load products into grid
function loadProducts() {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                ${product.badge ? `<span class="badge">${product.badge}</span>` : ''}
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="price">${currencySymbol}${product.price.toLocaleString()}</div>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Setup event listeners
function setupEventListeners() {
    document.getElementById('cart-btn').addEventListener('click', toggleCart);
    document.querySelector('.close').addEventListener('click', toggleCart);

    document.getElementById('cart-modal').addEventListener('click', function(e) {
        if (e.target === this) toggleCart();
    });

    document.getElementById('checkout-btn').addEventListener('click', checkout);

    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) {
            addToCart(parseInt(e.target.dataset.id, 10));
        }

        if (e.target.classList.contains('remove-item')) {
            removeFromCart(parseInt(e.target.dataset.id, 10));
        }
    });
}

// Toggle cart modal
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartDisplay();
    updateCartCount();
}

// Update cart display in modal
function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        totalEl.textContent = '0';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-thumb">
            <div class="item-details">
                <span>${item.name}</span>
                <small>${currencySymbol}${item.price.toLocaleString()} each</small>
            </div>
            <div class="item-actions">
                <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                <button class="remove-item" data-id="${item.id}">Remove</button>
                <span>${currencySymbol}${(item.price * item.quantity).toLocaleString()}</span>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalEl.textContent = total.toLocaleString();
}

// Update cart count badge
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

// Change quantity
function changeQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
        saveCart();
        updateCartDisplay();
        updateCartCount();
    }
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    updateCartCount();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Checkout
function checkout() {
    if (cart.length === 0) return;

    alert(`Thank you for your purchase! Total: ${currencySymbol}${document.getElementById('cart-total').textContent}`);
    cart = [];
    saveCart();
    updateCartDisplay();
    updateCartCount();
    toggleCart();
}
