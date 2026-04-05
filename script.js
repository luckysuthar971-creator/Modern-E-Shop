// Sample products data with real images from Unsplash
const products = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, image: 'https://rukminim2.flixcart.com/image/360/432/xif0q/headphone/5/j/8/-original-imahgzhfxhquvu9h.jpeg?q=90&crop=false' },
    { id: 2, name: 'Smart Watch', price: 199.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&fit=crop' },
    { id: 3, name: 'Bluetooth Speaker', price: 79.99, image: 'https://www.sencor.com/getmedia/6770caad-d0be-4d0d-b5f0-01bbc4c1c555/35059169.jpg.aspx?width=2100&height=2100&ext=.jpg' },
    { id: 4, name: 'Phone Case', price: 19.99, image: 'https://t4.ftcdn.net/jpg/03/68/09/49/360_F_368094934_RLbGLbrs68hPicpZd1vg7rn9njFgZRCr.jpg' },
    { id: 5, name: 'Laptop Stand', price: 49.99, image: 'https://deq64r0ss2hgl.cloudfront.net/images/product/laptop-stand-96949611553662.jpg' },
    { id: 6, name: 'Mouse Pad', price: 15.99, image: 'https://m.media-amazon.com/images/I/71suxkI-o4L.jpg' }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Load products on page load
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartCount();
    setupEventListeners();
});

// Load products into grid
function loadProducts() {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>High quality product for everyday use.</p>
                <div class="price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Setup event listeners
function setupEventListeners() {
    // Cart button
    document.getElementById('cart-btn').addEventListener('click', toggleCart);
    
    // Close cart
    document.querySelector('.close').addEventListener('click', toggleCart);
    
    // Close cart on outside click
    document.getElementById('cart-modal').addEventListener('click', function(e) {
        if (e.target === this) toggleCart();
    });
    
    // Checkout
    document.getElementById('checkout-btn').addEventListener('click', checkout);
    
    // Delegate add to cart buttons (dynamic)
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId);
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
            <span>${item.name}</span>
            <div class="quantity-controls">
                <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                <span>$${ (item.price * item.quantity).toFixed(2) }</span>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalEl.textContent = total.toFixed(2);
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

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Checkout
function checkout() {
    if (cart.length === 0) return;
    
    alert(`Thank you for your purchase! Total: $${document.getElementById('cart-total').textContent}`);
    cart = [];
    saveCart();
    updateCartDisplay();
    updateCartCount();
    toggleCart();
}

