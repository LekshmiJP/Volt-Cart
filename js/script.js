// Global State
let cart = JSON.parse(localStorage.getItem('volt_cart')) || [];
let theme = localStorage.getItem('volt_theme') || 'light';

// Initialize Theme
document.documentElement.setAttribute('data-theme', theme);

// Update Cart Count UI
function updateCartCount() {
    const cartCounts = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCounts.forEach(count => {
        count.textContent = totalItems;
        count.style.display = totalItems > 0 ? 'flex' : 'none';
    });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('volt_cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`${product.name} added to cart!`);
}

// Toast System
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast animate-fadeIn';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// Toggle Theme
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('volt_theme', newTheme);
    
    // Update theme icon in navbar
    const themeIcon = document.querySelector('.theme-toggle i');
    if (themeIcon) {
        themeIcon.className = newTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// Initialize Global Logic on Page Load
document.addEventListener('DOMContentLoaded', () => {
    // Countdown Timer logic for Deals section
    const countdown = () => {
        const countDate = new Date();
        countDate.setHours(24, 0, 0, 0); // End of today
        const now = new Date().getTime();
        const gap = countDate - now;

        const second = 1000;
        const minute = second * 60;
        const hour = minute * 60;

        const textHour = Math.floor(gap / hour);
        const textMinute = Math.floor((gap % hour) / minute);
        const textSecond = Math.floor((gap % minute) / second);

        if (document.getElementById('hour')) {
            document.getElementById('hour').innerText = textHour.toString().padStart(2, '0');
            document.getElementById('minute').innerText = textMinute.toString().padStart(2, '0');
            document.getElementById('second').innerText = textSecond.toString().padStart(2, '0');
        }
    };

    setInterval(countdown, 1000);
    updateCartCount();
});

// Utility: Format Price into AED
function formatPrice(price) {
    return new Intl.NumberFormat('en-AE', {
        style: 'currency',
        currency: 'AED',
        minimumFractionDigits: 0
    }).format(price);
}
