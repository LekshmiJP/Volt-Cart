const navbarHTML = `
    <nav class="navbar" style="background: var(--bg-white); border-bottom: 1px solid var(--border-light); box-shadow: var(--shadow-sm);">
        <div class="container">
            <div class="nav-top" style="display: flex; align-items: center; justify-content: space-between; padding: 1.2rem 0;">
                <a href="index.html" class="logo" style="display: flex; align-items: center; gap: 0.5rem;">
                    <i class="fas fa-bolt" style="color: var(--primary-blue); font-size: 1.8rem;"></i>
                    <span style="color: var(--primary-blue); font-weight: 800; font-size: 1.8rem; letter-spacing: -1px;">Volt Cart</span>
                </a>

                <div class="search-bar" style="flex: 1; max-width: 600px; margin: 0 3rem; display: flex; background: var(--bg-main); border: 1px solid var(--border-light); border-radius: 0.5rem; overflow: hidden; height: 48px;">
                    <input type="text" placeholder="Search for products, brands and more..." style="flex: 1; background: transparent; border: none; padding: 0 1.5rem; outline: none; color: var(--text-main);">
                    <button class="btn btn-primary" style="height: 100%; border-radius: 0; width: 100px; padding: 0;"><i class="fas fa-search"></i></button>
                </div>

                <div class="nav-actions" style="display: flex; align-items: center; gap: 2rem;">
                    <a href="login.html" class="action-item" style="display: flex; flex-direction: column; align-items: center; gap: 2px; color: var(--text-muted); cursor: pointer; text-decoration: none;">
                        <i class="fas fa-user-circle" style="font-size: 1.4rem;"></i>
                        <span style="font-size: 0.75rem; font-weight: 600;">Login</span>
                    </a>
                    <a href="cart.html" class="action-item cart-icon" style="display: flex; flex-direction: column; align-items: center; gap: 2px; color: var(--text-main); position: relative;">
                        <i class="fas fa-shopping-cart" style="font-size: 1.4rem;"></i>
                        <span class="cart-count" style="position: absolute; top: -5px; right: -5px; background: var(--primary-blue); color: white; width: 18px; height: 18px; border-radius: 50%; font-size: 0.7rem; display: flex; align-items: center; justify-content: center; font-weight: 700;">0</span>
                        <span style="font-size: 0.75rem; font-weight: 600;">Cart</span>
                    </a>
                    <div class="action-item theme-toggle" onclick="toggleTheme()" style="display: flex; flex-direction: column; align-items: center; gap: 2px; color: var(--text-muted); cursor: pointer;">
                        <i class="fas fa-moon" style="font-size: 1.2rem;"></i>
                        <span style="font-size: 0.75rem; font-weight: 600;">Theme</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="nav-bottom" style="background: var(--bg-white); border-top: 1px solid var(--border-light); border-bottom: 1px solid var(--border-light);">
            <div class="container">
                <div class="nav-links" style="display: flex; align-items: center; gap: 2.5rem; padding: 0.8rem 0;">
                    <button class="category-toggle" style="display: flex; align-items: center; gap: 0.6rem; font-weight: 700; color: var(--text-main); font-size: 0.9rem;">
                        <i class="fas fa-bars" style="color: var(--primary-blue);"></i> Shop All Categories
                    </button>
                    <a href="brands.html" class="nav-link" style="font-size: 0.9rem; font-weight: 500; color: var(--text-main);">Brands</a>
                    <a href="new-arrivals.html" class="nav-link" style="font-size: 0.9rem; font-weight: 500; color: var(--text-main);">New Arrivals</a>
                    <a href="best-sellers.html" class="nav-link" style="font-size: 0.9rem; font-weight: 500; color: var(--text-main);">Best Sellers</a>
                    <a href="services.html" class="nav-link" style="font-size: 0.9rem; font-weight: 500; color: var(--text-main);">Services</a>
                    <a href="open-box.html" class="nav-link" style="font-size: 0.9rem; font-weight: 500; color: var(--text-main);">Open Box Deals</a>
                    <a href="gifting.html" class="nav-link" style="font-size: 0.9rem; font-weight: 500; color: var(--text-main);">Gifting</a>
                </div>
            </div>
        </div>

        <!-- Mega Menu Dropdown -->
        <div class="mega-menu" style="position: absolute; top: 100%; left: 0; width: 100%; background: var(--bg-white); border-bottom: 1px solid var(--border-light); box-shadow: var(--shadow-lg); z-index: 1000; height: 0; overflow: hidden; visibility: hidden; transition: all 0.3s ease;">
            <div class="container">
                <div class="mega-menu-content" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 3rem; padding: 3rem 0;">
                    <div class="mega-col">
                        <h4 style="margin-bottom: 1.5rem; color: var(--primary-blue); font-weight: 700;">Mobiles & Tablets</h4>
                        <ul style="display: flex; flex-direction: column; gap: 0.8rem; color: var(--text-muted); font-size: 0.9rem;">
                            <li><a href="products.html?category=Mobiles">Smartphones</a></li>
                            <li><a href="products.html?category=Mobiles">Tablets</a></li>
                            <li><a href="products.html?category=Mobiles">Refurbished Phones</a></li>
                            <li><a href="products.html?category=Accessories">Power Banks</a></li>
                        </ul>
                    </div>
                    <div class="mega-col">
                        <h4 style="margin-bottom: 1.5rem; color: var(--primary-blue); font-weight: 700;">Laptops & Computing</h4>
                        <ul style="display: flex; flex-direction: column; gap: 0.8rem; color: var(--text-muted); font-size: 0.9rem;">
                            <li><a href="products.html?category=Laptops">MacBooks</a></li>
                            <li><a href="products.html?category=Laptops">Gaming Laptops</a></li>
                            <li><a href="products.html?category=Laptops">Business Laptops</a></li>
                            <li><a href="products.html?category=Accessories">Monitors</a></li>
                        </ul>
                    </div>
                    <div class="mega-col">
                        <h4 style="margin-bottom: 1.5rem; color: var(--primary-blue); font-weight: 700;">TVs & Entertainment</h4>
                        <ul style="display: flex; flex-direction: column; gap: 0.8rem; color: var(--text-muted); font-size: 0.9rem;">
                            <li><a href="products.html?category=TVs">OLED TVs</a></li>
                            <li><a href="products.html?category=TVs">QLED TVs</a></li>
                            <li><a href="products.html?category=Accessories">Soundbars</a></li>
                            <li><a href="products.html?category=TVs">Home Theatre</a></li>
                        </ul>
                    </div>
                    <div class="mega-col">
                        <h4 style="margin-bottom: 1.5rem; color: var(--primary-blue); font-weight: 700;">Audio & Wearables</h4>
                        <ul style="display: flex; flex-direction: column; gap: 0.8rem; color: var(--text-muted); font-size: 0.9rem;">
                            <li><a href="products.html?category=Accessories">Headphones</a></li>
                            <li><a href="products.html?category=Accessories">Smartwatches</a></li>
                            <li><a href="products.html?category=Accessories">Speakers</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </nav>
`;

const footerHTML = `
    <footer class="footer section-padding" style="background: var(--bg-white); border-top: 1px solid var(--border-light);">
        <div class="container">
            <div class="footer-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 4rem;">
                <div class="footer-col">
                    <a href="index.html" class="logo" style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem;">
                        <i class="fas fa-bolt" style="color: var(--primary-blue); font-size: 1.5rem;"></i>
                        <span style="color: var(--primary-blue); font-weight: 800; font-size: 1.5rem; letter-spacing: -1px;">Volt Cart</span>
                    </a>
                    <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.8;">The UAE's premier destination for high-end electronics. Experience premium quality and exceptional service.</p>
                </div>
                <div class="footer-col">
                    <h4 style="margin-bottom: 1.5rem; color: var(--text-main); font-weight: 700;">Volt Services</h4>
                    <ul style="display: flex; flex-direction: column; gap: 0.8rem; color: var(--text-muted); font-size: 0.9rem;">
                        <li><a href="services.html">Volt Serve</a></li>
                        <li><a href="services.html">Smart Home Setup</a></li>
                        <li><a href="open-box.html">Open Box Deals</a></li>
                        <li><a href="gifting.html">Volt Gifting</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4 style="margin-bottom: 1.5rem; color: var(--text-main); font-weight: 700;">Quick Links</h4>
                    <ul style="display: flex; flex-direction: column; gap: 0.8rem; color: var(--text-muted); font-size: 0.9rem;">
                        <li><a href="products.html">All Products</a></li>
                        <li><a href="brands.html">Top Brands</a></li>
                        <li><a href="new-arrivals.html">New Arrivals</a></li>
                        <li><a href="best-sellers.html">Best Sellers</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4 style="margin-bottom: 1.5rem; color: var(--text-main); font-weight: 700;">Join the Fleet</h4>
                    <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1.5rem;">Get exclusive tech deals delivered to your inbox.</p>
                    <div style="display: flex; gap: 0.5rem; background: var(--bg-main); padding: 0.3rem; border-radius: 0.5rem; border: 1px solid var(--border-light);">
                        <input type="email" placeholder="Email Address" style="flex: 1; background: transparent; border: none; padding: 0.5rem 1rem; outline: none; font-size: 0.9rem;">
                        <button class="btn btn-primary" style="padding: 0 1.2rem; font-size: 0.8rem; border-radius: 0.3rem;">Subscribe</button>
                    </div>
                </div>
            </div>
            <div style="margin-top: 5rem; padding-top: 2rem; border-top: 1px solid var(--border-light); text-align: center; color: var(--text-muted); font-size: 0.85rem;">
                <p>&copy; 2024 Volt Cart UAE. All rights reserved.</p>
            </div>
        </div>
    </footer>
`;

document.addEventListener('DOMContentLoaded', () => {
    const navPlaceholder = document.getElementById('navbar-placeholder');
    const footPlaceholder = document.getElementById('footer-placeholder');

    if (navPlaceholder) navPlaceholder.innerHTML = navbarHTML;
    if (footPlaceholder) footPlaceholder.innerHTML = footerHTML;

    // Re-initialize scripts that depend on the navbar
    const categoryBtn = document.querySelector('.category-toggle');
    const megaMenu = document.querySelector('.mega-menu');

    if (categoryBtn && megaMenu) {
        categoryBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (megaMenu.style.height === '400px') {
                megaMenu.style.height = '0';
                megaMenu.style.visibility = 'hidden';
            } else {
                megaMenu.style.height = '400px';
                megaMenu.style.visibility = 'visible';
            }
        });

        document.addEventListener('click', (e) => {
            if (!megaMenu.contains(e.target) && !categoryBtn.contains(e.target)) {
                megaMenu.style.height = '0';
                megaMenu.style.visibility = 'hidden';
            }
        });
    }

    // Set initial theme icon
    const themeIcon = document.querySelector('.theme-toggle i');
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    if (themeIcon) {
        themeIcon.className = currentTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }

    updateCartCount();
});
