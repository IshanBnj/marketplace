// --- Extensive Mock Data ---
const products = [
    {
        id: 1,
        name: "Professional Mirrorless Camera",
        price: 1299.00,
        description: "Capture stunning photos and 4K video with this advanced mirrorless camera. Features a 24.2MP sensor, lightning-fast autofocus, and robust weather sealing. Perfect for both landscape and studio photography.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80"
    },
    {
        id: 2,
        name: "Ergonomic Office Chair",
        price: 349.50,
        description: "Designed for long hours of comfortable work. Includes adjustable lumbar support, 4D armrests, and a breathable mesh back. Say goodbye to back pain during those long coding sessions.",
        image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=600&q=80"
    },
    {
        id: 3,
        name: "Noise-Canceling Wireless Headphones",
        price: 249.99,
        description: "Immerse yourself in your music with industry-leading active noise cancellation. Enjoy up to 30 hours of battery life, plush ear cushions, and crystal-clear call quality.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80"
    }
];

let cart = [];
let isLoggedIn = false;

// --- Navigation Logic ---
function navigate(viewId) {
    if (!isLoggedIn && viewId !== 'login') {
        alert("Please login first.");
        return;
    }

    const views = document.querySelectorAll('.view');
    views.forEach(view => view.classList.remove('active'));

    document.getElementById(`${viewId}-view`).classList.add('active');
    window.scrollTo(0, 0);
}

// --- Render Top-Down Product List ---
function renderProducts() {
    const list = document.getElementById('product-list');
    list.innerHTML = '';

    products.forEach(product => {
        const row = document.createElement('div');
        row.className = 'product-row';
        row.onclick = () => viewProduct(product.id);
        
        row.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="desc-preview">${product.description.substring(0, 90)}...</p>
                <div class="price">$${product.price.toFixed(2)}</div>
            </div>
        `;
        list.appendChild(row);
    });
}

// --- Interactive Product Details View ---
function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    const detailsContainer = document.getElementById('details-content');
    
    detailsContainer.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="details-info">
            <h2>${product.name}</h2>
            <span class="price">$${product.price.toFixed(2)}</span>
            <p>${product.description}</p>
            <button class="action-btn primary" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `;
    
    navigate('details');
}

// --- Cart Logic ---
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartUI();
    alert(`${product.name} added to cart!`);
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItemsDiv = document.getElementById('cart-items');
    let total = 0;

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-state">Your cart is currently empty.</p>';
    } else {
        cartItemsDiv.innerHTML = '';
        cart.forEach((item) => {
            total += item.price;
            cartItemsDiv.innerHTML += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-details">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
            `;
        });
    }
    
    document.getElementById('cart-total').innerText = total.toFixed(2);
}

// --- Checkout & Payment Logic ---
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty. Add some products first!");
        return;
    }
    
    // Calculate total for checkout page
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('checkout-total-display').innerText = total.toFixed(2);
    
    navigate('checkout');
}

function processPayment() {
    alert("Payment Successful! Thank you for shopping at Product Mania.");
    
    // Empty the cart after successful payment
    cart = [];
    updateCartUI();
    
    // Redirect home
    navigate('home');
}

// --- Form & Auth Handlers ---
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    isLoggedIn = true;
    document.getElementById('main-nav').style.display = 'block';
    renderProducts();
    navigate('home');
});

function logout() {
    isLoggedIn = false;
    cart = [];
    updateCartUI();
    document.getElementById('main-nav').style.display = 'none';
    navigate('login');
}

// --- Sell Form Logic (Updated to handle local image preview) ---
document.getElementById('sell-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nameInput = document.getElementById('item-name').value;
    const priceInput = parseFloat(document.getElementById('item-price').value);
    const descInput = document.getElementById('item-desc').value;
    const fileInput = document.getElementById('item-image');
    
    let imageUrl = "";

    // If an image was uploaded, create a temporary local URL for it
    if(fileInput.files.length > 0) {
        imageUrl = URL.createObjectURL(fileInput.files[0]);
    }
    
    // Create the new product object
    const newProduct = {
        id: products.length + 1, // Simple ID generator
        name: nameInput,
        price: priceInput,
        description: descInput,
        image: imageUrl
    };
    
    // Add to the top of our products array
    products.unshift(newProduct);
    
    // Re-render the product list so it appears immediately
    renderProducts();
    
    alert(`Your product "${nameInput}" has been listed successfully!`);
    
    // Clear the form and go to home page
    this.reset();
    navigate('home');
});