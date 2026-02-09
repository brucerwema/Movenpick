// ================================
// MÖVENPICK - ENHANCED INTERACTIVE SCRIPT v2.0
// Performance Optimized with Advanced Features
// ================================

document.addEventListener("DOMContentLoaded", () => {
    // Initialize all features
    initSlideshow();
    initMenuNavigation();
    initDarkMode();
    initAuth();
    initCart();
    initModals();
    initMenuFilters();
    initLiveSearch();
    initScrollAnimations();
    initParallaxEffect();
    initLazyLoading();
    initTooltips();
    initImageGallery();
    initFormValidation();
    initRatingSystem();
    initCounterAnimation();
    initTypewriterEffect();
    initStickyHeader();
    initBackToTop();
    initReadingProgress();
    initPriceRangeSlider();
    initShareButtons();
    initCopyToClipboard();
    initAutoSave();
    initKeyboardShortcuts();
    initImagePreloader();
    initServiceWorker();
    initPerformanceOptimization();
    initNotificationSystem();
    initWishlist();
    initComparison();
    initQuickView();
    initAjaxPagination();
    initInfiniteScroll();
    initVoiceSearch();
    initPWAInstall();
});

// ================================
// IMAGE PRELOADER & OPTIMIZATION
// ================================
function initImagePreloader() {
    // Preload critical hero images
    const heroImages = ['hero1.jpg', 'hero2.jpg', 'hero3.jpg', 'hero4.jpg'];
    const preloadPromises = [];
    
    heroImages.forEach((src, index) => {
        const link = document.createElement('link');
        link.rel = index === 0 ? 'preload' : 'prefetch';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
        
        // Create actual image object for better caching
        const img = new Image();
        const promise = new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
        });
        img.src = src;
        preloadPromises.push(promise);
    });
    
    // Show loading indicator
    Promise.all(preloadPromises).then(() => {
        document.body.classList.add('images-loaded');
    });
    
    // Convert images to WebP if supported
    if (supportsWebP()) {
        convertImagesToWebP();
    }
}

function supportsWebP() {
    const elem = document.createElement('canvas');
    if (elem.getContext && elem.getContext('2d')) {
        return elem.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    }
    return false;
}

function convertImagesToWebP() {
    const images = document.querySelectorAll('img[src$=".jpg"], img[src$=".png"]');
    images.forEach(img => {
        const webpSrc = img.src.replace(/\.(jpg|png)$/, '.webp');
        // Check if WebP version exists
        fetch(webpSrc, { method: 'HEAD' })
            .then(response => {
                if (response.ok) {
                    img.src = webpSrc;
                }
            })
            .catch(() => {
                // WebP not available, keep original
            });
    });
}

// ================================
// ENHANCED LAZY LOADING WITH INTERSECTION OBSERVER
// ================================
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src], img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                
                if (img.dataset.src) {
                    // Show loading placeholder
                    img.classList.add('loading');
                    
                    // Load the image
                    const tempImage = new Image();
                    tempImage.onload = () => {
                        img.src = img.dataset.src;
                        img.classList.remove('loading');
                        img.classList.add('loaded');
                        delete img.dataset.src;
                    };
                    tempImage.onerror = () => {
                        img.classList.remove('loading');
                        img.classList.add('error');
                        img.alt = 'Image failed to load';
                    };
                    tempImage.src = img.dataset.src;
                }
                
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px' // Start loading 50px before entering viewport
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ================================
// HERO SLIDESHOW WITH PRELOADING
// ================================
let currentSlide = 0;
let slideInterval;
let slides = [];

function initSlideshow() {
    slides = document.querySelectorAll('[data-slide]');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('[data-slide-prev]');
    const nextBtn = document.querySelector('[data-slide-next]');
    
    if (slides.length === 0) return;
    
    let touchStartX = 0;
    let touchEndX = 0;
    let isTransitioning = false;
    
    function showSlide(index, direction = 'next') {
        if (isTransitioning) return;
        isTransitioning = true;
        
        const currentSlideEl = slides[currentSlide];
        const nextSlideEl = slides[index];
        
        // Remove all state classes
        slides.forEach(slide => {
            slide.classList.remove('active', 'slide-out-left', 'slide-out-right', 'slide-in-left', 'slide-in-right');
        });
        
        // Animate transition
        if (direction === 'next') {
            currentSlideEl.classList.add('slide-out-left');
            nextSlideEl.classList.add('slide-in-right', 'active');
        } else {
            currentSlideEl.classList.add('slide-out-right');
            nextSlideEl.classList.add('slide-in-left', 'active');
        }
        
        // Update indicators
        indicators.forEach((ind, i) => {
            ind.classList.toggle('active', i === index);
        });
        
        currentSlide = index;
        
        // Preload next slide image
        const nextIndex = (index + 1) % slides.length;
        preloadSlideImage(nextIndex);
        
        setTimeout(() => {
            isTransitioning = false;
        }, 600);
    }
    
    function preloadSlideImage(index) {
        const slide = slides[index];
        const bgImage = slide.style.backgroundImage;
        if (bgImage) {
            const url = bgImage.match(/url\(['"]?([^'"]+)['"]?\)/);
            if (url && url[1]) {
                const img = new Image();
                img.src = url[1];
            }
        }
    }
    
    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next, 'next');
    }
    
    function prevSlide() {
        const prev = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prev, 'prev');
    }
    
    function startAutoPlay() {
        stopAutoPlay();
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    function stopAutoPlay() {
        if (slideInterval) clearInterval(slideInterval);
    }
    
    // Navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            stopAutoPlay();
            prevSlide();
            startAutoPlay();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            stopAutoPlay();
            nextSlide();
            startAutoPlay();
        });
    }
    
    // Indicators
    indicators.forEach((ind, index) => {
        ind.addEventListener('click', () => {
            stopAutoPlay();
            const direction = index > currentSlide ? 'next' : 'prev';
            showSlide(index, direction);
            startAutoPlay();
        });
    });
    
    // Touch/Swipe support
    const slideshow = document.querySelector('[data-slideshow]');
    if (slideshow) {
        slideshow.addEventListener('mouseenter', stopAutoPlay);
        slideshow.addEventListener('mouseleave', startAutoPlay);
        
        slideshow.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            stopAutoPlay();
        }, { passive: true });
        
        slideshow.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
            startAutoPlay();
        }, { passive: true });
    }
    
    function handleSwipe() {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) {
            nextSlide();
        } else if (touchEndX > touchStartX + swipeThreshold) {
            prevSlide();
        }
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            stopAutoPlay();
            prevSlide();
            startAutoPlay();
        }
        if (e.key === 'ArrowRight') {
            stopAutoPlay();
            nextSlide();
            startAutoPlay();
        }
    });
    
    // Pause on visibility change
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopAutoPlay();
        } else {
            startAutoPlay();
        }
    });
    
    // Preload first few slides
    for (let i = 0; i < Math.min(3, slides.length); i++) {
        preloadSlideImage(i);
    }
    
    startAutoPlay();
}

// ================================
// MENU NAVIGATION
// ================================
function initMenuNavigation() {
    const menuSelect = document.getElementById('menuSelect');
    if (!menuSelect) return;
    
    menuSelect.addEventListener('change', (e) => {
        const target = e.target.value;
        if (target) {
            const element = document.querySelector(target);
            if (element) {
                const headerOffset = 80;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Add highlight animation
                element.classList.add('highlight-section');
                setTimeout(() => element.classList.remove('highlight-section'), 2000);
            }
            setTimeout(() => menuSelect.value = '', 300);
        }
    });
}

// ================================
// DARK MODE
// ================================
function initDarkMode() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;
    
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedMode = localStorage.getItem('darkMode');
    
    if (savedMode === 'true' || (savedMode === null && prefersDark)) {
        document.body.classList.add('dark-mode');
        toggle.checked = true;
    }
    
    toggle.addEventListener('change', () => {
        document.body.classList.add('theme-transitioning');
        
        if (toggle.checked) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('darkMode', 'true');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('darkMode', 'false');
        }
        
        setTimeout(() => {
            document.body.classList.remove('theme-transitioning');
        }, 300);
    });
    
    // Listen for system preference changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (localStorage.getItem('darkMode') === null) {
            if (e.matches) {
                document.body.classList.add('dark-mode');
                toggle.checked = true;
            } else {
                document.body.classList.remove('dark-mode');
                toggle.checked = false;
            }
        }
    });
}

// ================================
// ENHANCED CART SYSTEM
// ================================
function initCart() {
    updateCartCount();
    attachCartListeners();
    initCartPreview();
}

function attachCartListeners() {
    const addToCartButtons = document.querySelectorAll('[data-add-cart]');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const menuItem = this.closest('[data-item-name]');
            if (!menuItem) {
                console.error('Menu item not found');
                return;
            }
            
            const itemName = menuItem.dataset.itemName;
            const itemPrice = parseInt(menuItem.dataset.itemPrice);
            
            if (!itemName || !itemPrice) {
                console.error('Invalid item data');
                return;
            }
            
            // Add button animation
            this.classList.add('adding');
            this.disabled = true;
            
            // Add to cart
            addToCart(itemName, itemPrice);
            
            // Show success feedback
            showCartNotification(itemName);
            
            // Reset button after animation
            setTimeout(() => {
                this.classList.remove('adding');
                this.disabled = false;
            }, 600);
        });
    });
}

function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1,
            addedAt: Date.now()
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    animateCartBadge();
    
    // Trigger custom event
    window.dispatchEvent(new CustomEvent('cartUpdated', {
        detail: { cart: cart }
    }));
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const badge = document.getElementById('cartCount');
    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }
}

function animateCartBadge() {
    const badge = document.getElementById('cartCount');
    if (badge) {
        badge.classList.add('bounce');
        setTimeout(() => badge.classList.remove('bounce'), 500);
    }
}

function showCartNotification(itemName) {
    // Remove existing notification
    const existing = document.querySelector('.cart-notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span><strong>${itemName}</strong> added to cart</span>
            <a href="cart.html" class="btn-view-cart">View Cart</a>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.4s ease-out, slideOutRight 0.4s ease-out 2.6s;
        display: flex;
        align-items: center;
        gap: 1rem;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function initCartPreview() {
    const cartButton = document.querySelector('.btn-cart');
    if (!cartButton) return;
    
    let previewTimeout;
    
    cartButton.addEventListener('mouseenter', () => {
        previewTimeout = setTimeout(() => {
            showCartPreview();
        }, 500);
    });
    
    cartButton.addEventListener('mouseleave', () => {
        clearTimeout(previewTimeout);
        hideCartPreview();
    });
}

function showCartPreview() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) return;
    
    // Remove existing preview
    const existing = document.querySelector('.cart-preview');
    if (existing) existing.remove();
    
    const preview = document.createElement('div');
    preview.className = 'cart-preview';
    
    let total = 0;
    let itemsHTML = '';
    
    cart.slice(0, 3).forEach(item => {
        total += item.price * item.quantity;
        itemsHTML += `
            <div class="preview-item">
                <span class="item-name">${item.name}</span>
                <span class="item-quantity">x${item.quantity}</span>
                <span class="item-price">${formatPrice(item.price * item.quantity)}</span>
            </div>
        `;
    });
    
    if (cart.length > 3) {
        itemsHTML += `<p class="more-items">+${cart.length - 3} more items</p>`;
    }
    
    preview.innerHTML = `
        <div class="preview-header">
            <h4>Shopping Cart</h4>
            <span class="cart-total">${formatPrice(total)}</span>
        </div>
        <div class="preview-items">${itemsHTML}</div>
        <a href="cart.html" class="btn btn-solid btn-view-full-cart">View Full Cart</a>
    `;
    
    preview.style.cssText = `
        position: absolute;
        top: 100%;
        right: 0;
        margin-top: 10px;
        background: white;
        border: 2px solid #d4af37;
        border-radius: 8px;
        padding: 1rem;
        min-width: 300px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: fadeInDown 0.3s ease-out;
    `;
    
    const cartButton = document.querySelector('.btn-cart');
    cartButton.style.position = 'relative';
    cartButton.appendChild(preview);
    
    // Keep preview open when hovering over it
    preview.addEventListener('mouseenter', () => {
        preview.style.display = 'block';
    });
    
    preview.addEventListener('mouseleave', () => {
        hideCartPreview();
    });
}

function hideCartPreview() {
    const preview = document.querySelector('.cart-preview');
    if (preview) {
        preview.style.animation = 'fadeOutUp 0.3s ease-out';
        setTimeout(() => preview.remove(), 300);
    }
}

// ================================
// AUTHENTICATION
// ================================
function initAuth() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const loginButton = document.getElementById('loginButton');
    const accountButton = document.getElementById('accountButton');
    
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
        loginButton.style.display = 'none';
        accountButton.style.display = 'inline-flex';
        document.getElementById('userName').textContent = user.name;
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Simple validation (in real app, this would be backend)
            if (email && password) {
                const user = { name: email.split('@')[0], email: email };
                localStorage.setItem('user', JSON.stringify(user));
                
                showNotification('Login successful!', 'success');
                setTimeout(() => window.location.reload(), 1000);
            } else {
                showNotification('Please fill in all fields', 'error');
            }
        });
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const confirm = document.getElementById('signup-confirm').value;
            
            if (password !== confirm) {
                showNotification('Passwords do not match', 'error');
                return;
            }
            
            if (name && email && password) {
                const user = { name: name, email: email };
                localStorage.setItem('user', JSON.stringify(user));
                
                showNotification('Account created successfully!', 'success');
                setTimeout(() => window.location.reload(), 1000);
            } else {
                showNotification('Please fill in all fields', 'error');
            }
        });
    }
}

// Logout function
window.logout = function() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('user');
        showNotification('Logged out successfully', 'success');
        setTimeout(() => window.location.reload(), 1000);
    }
};

// ================================
// MODALS
// ================================
function initModals() {
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            window.location.hash = '';
        }
    });
    
    // Close button
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.hash = '';
        });
    });
    
    // ESC key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = document.querySelector('.modal:target');
            if (modal) {
                window.location.hash = '';
            }
        }
    });
}

// ================================
// MENU FILTERS
// ================================
function initMenuFilters() {
    const filterButtons = document.querySelectorAll('[data-filter]');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter menu items
            const menuItems = document.querySelectorAll('.menu-item');
            menuItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.4s ease-out';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ================================
// LIVE SEARCH
// ================================
function initLiveSearch() {
    const searchInput = document.getElementById('menuSearch');
    if (!searchInput) return;
    
    let searchTimeout;
    
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        
        const query = e.target.value.toLowerCase().trim();
        
        // Add search indicator
        if (query) {
            searchInput.classList.add('searching');
        } else {
            searchInput.classList.remove('searching');
        }
        
        searchTimeout = setTimeout(() => {
            performSearch(query);
            searchInput.classList.remove('searching');
        }, 300);
    });
    
    // Clear search button
    const clearBtn = document.createElement('button');
    clearBtn.className = 'clear-search';
    clearBtn.innerHTML = '<i class="fas fa-times"></i>';
    clearBtn.style.display = 'none';
    clearBtn.onclick = () => {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
        searchInput.focus();
    };
    
    searchInput.parentNode.style.position = 'relative';
    searchInput.parentNode.appendChild(clearBtn);
    
    searchInput.addEventListener('input', () => {
        clearBtn.style.display = searchInput.value ? 'block' : 'none';
    });
}

function performSearch(query) {
    const menuItems = document.querySelectorAll('.menu-item');
    let foundCount = 0;
    
    menuItems.forEach(item => {
        const itemName = item.dataset.itemName?.toLowerCase() || '';
        const itemDesc = item.querySelector('.item-description')?.textContent.toLowerCase() || '';
        
        if (itemName.includes(query) || itemDesc.includes(query) || query === '') {
            item.style.display = 'block';
            item.style.animation = 'fadeIn 0.3s ease-out';
            foundCount++;
        } else {
            item.style.display = 'none';
        }
    });
    
    // Show no results message
    showSearchResults(query, foundCount);
}

function showSearchResults(query, count) {
    let resultMsg = document.getElementById('searchResults');
    
    if (!resultMsg) {
        resultMsg = document.createElement('div');
        resultMsg.id = 'searchResults';
        resultMsg.style.cssText = `
            text-align: center;
            padding: 2rem;
            font-size: 1.1rem;
            color: #666;
        `;
        document.querySelector('main').insertBefore(resultMsg, document.querySelector('main').firstChild);
    }
    
    if (query && count === 0) {
        resultMsg.innerHTML = `
            <i class="fas fa-search" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i>
            <p>No results found for "<strong>${query}</strong>"</p>
            <p style="font-size: 0.9rem;">Try different keywords or browse our menu below</p>
        `;
        resultMsg.style.display = 'block';
    } else if (query && count > 0) {
        resultMsg.innerHTML = `
            <p>Found <strong>${count}</strong> ${count === 1 ? 'item' : 'items'} for "<strong>${query}</strong>"</p>
        `;
        resultMsg.style.display = 'block';
    } else {
        resultMsg.style.display = 'none';
    }
}

// ================================
// SCROLL ANIMATIONS
// ================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.menu-section, .menu-item, .feature-card, .testimonial-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 50); // Stagger animation
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// ================================
// PARALLAX EFFECT
// ================================
function initParallaxEffect() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    if (parallaxElements.length === 0) return;
    
    window.addEventListener('scroll', throttle(() => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(el => {
            const speed = el.dataset.parallax || 0.5;
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    }, 16)); // ~60fps
}

// ================================
// TOOLTIPS
// ================================
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(el => {
        el.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = el.dataset.tooltip;
            
            tooltip.style.cssText = `
                position: absolute;
                background: rgba(0,0,0,0.9);
                color: white;
                padding: 0.5rem 1rem;
                border-radius: 4px;
                font-size: 0.875rem;
                white-space: nowrap;
                z-index: 10000;
                pointer-events: none;
                animation: fadeIn 0.2s ease-out;
            `;
            
            document.body.appendChild(tooltip);
            
            const rect = el.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + window.scrollY + 'px';
            
            el.addEventListener('mouseleave', () => {
                tooltip.remove();
            }, { once: true });
        });
    });
}

// ================================
// IMAGE GALLERY (Lightbox)
// ================================
function initImageGallery() {
    const galleryImages = document.querySelectorAll('[data-gallery]');
    
    galleryImages.forEach((img, index) => {
        img.style.cursor = 'pointer';
        
        img.addEventListener('click', () => {
            openLightbox(galleryImages, index);
        });
    });
}

function openLightbox(images, startIndex) {
    let currentIndex = startIndex;
    
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <button class="lightbox-close"><i class="fas fa-times"></i></button>
        <button class="lightbox-prev"><i class="fas fa-chevron-left"></i></button>
        <button class="lightbox-next"><i class="fas fa-chevron-right"></i></button>
        <img src="${images[currentIndex].src}" alt="">
        <div class="lightbox-counter">${currentIndex + 1} / ${images.length}</div>
    `;
    
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
    `;
    
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';
    
    const img = lightbox.querySelector('img');
    const counter = lightbox.querySelector('.lightbox-counter');
    
    function showImage(index) {
        currentIndex = index;
        img.src = images[index].src;
        counter.textContent = `${index + 1} / ${images.length}`;
    }
    
    lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
        lightbox.remove();
        document.body.style.overflow = '';
    });
    
    lightbox.querySelector('.lightbox-prev').addEventListener('click', () => {
        showImage((currentIndex - 1 + images.length) % images.length);
    });
    
    lightbox.querySelector('.lightbox-next').addEventListener('click', () => {
        showImage((currentIndex + 1) % images.length);
    });
    
    // Keyboard navigation
    const handleKeydown = (e) => {
        if (e.key === 'Escape') {
            lightbox.remove();
            document.body.style.overflow = '';
            document.removeEventListener('keydown', handleKeydown);
        } else if (e.key === 'ArrowLeft') {
            showImage((currentIndex - 1 + images.length) % images.length);
        } else if (e.key === 'ArrowRight') {
            showImage((currentIndex + 1) % images.length);
        }
    };
    
    document.addEventListener('keydown', handleKeydown);
}

// ================================
// FORM VALIDATION
// ================================
function initFormValidation() {
    const forms = document.querySelectorAll('form[data-validate]');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
            
            inputs.forEach(input => {
                if (!validateInput(input)) {
                    isValid = false;
                }
            });
            
            if (isValid) {
                form.submit();
            }
        });
        
        // Real-time validation
        form.querySelectorAll('input, textarea, select').forEach(input => {
            input.addEventListener('blur', () => validateInput(input));
            input.addEventListener('input', () => {
                if (input.classList.contains('invalid')) {
                    validateInput(input);
                }
            });
        });
    });
}

function validateInput(input) {
    const value = input.value.trim();
    let isValid = true;
    let message = '';
    
    // Remove previous error
    const existingError = input.nextElementSibling;
    if (existingError && existingError.classList.contains('error-message')) {
        existingError.remove();
    }
    input.classList.remove('invalid', 'valid');
    
    // Check if required
    if (input.hasAttribute('required') && !value) {
        isValid = false;
        message = 'This field is required';
    }
    
    // Email validation
    if (input.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            message = 'Please enter a valid email address';
        }
    }
    
    // Phone validation
    if (input.type === 'tel' && value) {
        const phoneRegex = /^\+?[0-9]{10,}$/;
        if (!phoneRegex.test(value.replace(/\s/g, ''))) {
            isValid = false;
            message = 'Please enter a valid phone number';
        }
    }
    
    // Min length
    if (input.hasAttribute('minlength') && value) {
        const minLength = parseInt(input.getAttribute('minlength'));
        if (value.length < minLength) {
            isValid = false;
            message = `Minimum ${minLength} characters required`;
        }
    }
    
    // Show error or success
    if (!isValid) {
        input.classList.add('invalid');
        const error = document.createElement('div');
        error.className = 'error-message';
        error.textContent = message;
        error.style.cssText = 'color: #dc3545; font-size: 0.875rem; margin-top: 0.25rem;';
        input.parentNode.insertBefore(error, input.nextSibling);
    } else if (value) {
        input.classList.add('valid');
    }
    
    return isValid;
}

// ================================
// RATING SYSTEM
// ================================
function initRatingSystem() {
    const ratingContainers = document.querySelectorAll('[data-rating]');
    
    ratingContainers.forEach(container => {
        const stars = container.querySelectorAll('.star');
        let currentRating = 0;
        
        stars.forEach((star, index) => {
            star.addEventListener('mouseenter', () => {
                highlightStars(stars, index + 1);
            });
            
            star.addEventListener('click', () => {
                currentRating = index + 1;
                container.dataset.rating = currentRating;
                showNotification(`Rated ${currentRating} stars`, 'success');
            });
        });
        
        container.addEventListener('mouseleave', () => {
            highlightStars(stars, currentRating);
        });
    });
}

function highlightStars(stars, count) {
    stars.forEach((star, index) => {
        if (index < count) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

// ================================
// COUNTER ANIMATION
// ================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-counter]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.dataset.counter);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ================================
// TYPEWRITER EFFECT
// ================================
function initTypewriterEffect() {
    const typewriters = document.querySelectorAll('[data-typewriter]');
    
    typewriters.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        element.style.borderRight = '2px solid #d4af37';
        
        let index = 0;
        const timer = setInterval(() => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
            } else {
                clearInterval(timer);
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 500);
            }
        }, 100);
    });
}

// ================================
// STICKY HEADER
// ================================
function initStickyHeader() {
    const header = document.querySelector('.main-header');
    if (!header) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
            
            if (currentScroll > lastScroll) {
                header.classList.add('hidden');
            } else {
                header.classList.remove('hidden');
            }
        } else {
            header.classList.remove('scrolled', 'hidden');
        }
        
        lastScroll = currentScroll;
    });
}

// ================================
// BACK TO TOP BUTTON
// ================================
function initBackToTop() {
    const button = document.createElement('button');
    button.className = 'back-to-top';
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #d4af37 0%, #b8941f 100%);
        color: #000;
        border: none;
        border-radius: 50%;
        font-size: 1.2rem;
        cursor: pointer;
        display: none;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(212, 175, 55, 0.4);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.display = 'flex';
            button.style.alignItems = 'center';
            button.style.justifyContent = 'center';
        } else {
            button.style.display = 'none';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-5px) scale(1.1)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0) scale(1)';
    });
}

// ================================
// READING PROGRESS BAR
// ================================
function initReadingProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0;
        height: 4px;
        background: linear-gradient(90deg, #d4af37 0%, #b8941f 100%);
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.pageYOffset;
        const progress = (scrolled / documentHeight) * 100;
        
        progressBar.style.width = progress + '%';
    });
}

// ================================
// PRICE RANGE SLIDER
// ================================
function initPriceRangeSlider() {
    const slider = document.querySelector('[data-price-slider]');
    if (!slider) return;
    
    const minInput = slider.querySelector('[data-min]');
    const maxInput = slider.querySelector('[data-max]');
    const track = slider.querySelector('.slider-track');
    
    function updateSlider() {
        const min = parseInt(minInput.value);
        const max = parseInt(maxInput.value);
        
        const minPercent = (min / minInput.max) * 100;
        const maxPercent = (max / maxInput.max) * 100;
        
        track.style.left = minPercent + '%';
        track.style.width = (maxPercent - minPercent) + '%';
        
        // Filter menu items by price
        filterByPrice(min, max);
    }
    
    minInput.addEventListener('input', updateSlider);
    maxInput.addEventListener('input', updateSlider);
    
    updateSlider();
}

function filterByPrice(min, max) {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        const price = parseInt(item.dataset.itemPrice);
        
        if (price >= min && price <= max) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// ================================
// SHARE BUTTONS
// ================================
function initShareButtons() {
    const shareButtons = document.querySelectorAll('[data-share]');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            const platform = button.dataset.share;
            const url = encodeURIComponent(window.location.href);
            const title = encodeURIComponent(document.title);
            
            let shareUrl = '';
            
            switch(platform) {
                case 'facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                    break;
                case 'twitter':
                    shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
                    break;
                case 'whatsapp':
                    shareUrl = `https://wa.me/?text=${title}%20${url}`;
                    break;
                case 'linkedin':
                    shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
                    break;
                case 'email':
                    shareUrl = `mailto:?subject=${title}&body=${url}`;
                    break;
            }
            
            if (shareUrl) {
                if (platform === 'email') {
                    window.location.href = shareUrl;
                } else {
                    window.open(shareUrl, '_blank', 'width=600,height=400');
                }
            }
        });
    });
    
    // Native share if available
    if (navigator.share) {
        const nativeShareButton = document.querySelector('[data-native-share]');
        if (nativeShareButton) {
            nativeShareButton.addEventListener('click', async () => {
                try {
                    await navigator.share({
                        title: document.title,
                        text: 'Check out this amazing restaurant!',
                        url: window.location.href
                    });
                } catch (err) {
                    console.log('Share cancelled or failed');
                }
            });
        }
    }
}

// ================================
// COPY TO CLIPBOARD
// ================================
function initCopyToClipboard() {
    const copyButtons = document.querySelectorAll('[data-copy]');
    
    copyButtons.forEach(button => {
        button.addEventListener('click', async () => {
            const textToCopy = button.dataset.copy;
            
            try {
                await navigator.clipboard.writeText(textToCopy);
                showNotification('Copied to clipboard!', 'success');
                
                button.classList.add('copied');
                const originalText = button.innerHTML;
                button.innerHTML = '<i class="fas fa-check"></i> Copied!';
                
                setTimeout(() => {
                    button.classList.remove('copied');
                    button.innerHTML = originalText;
                }, 2000);
            } catch (err) {
                // Fallback for older browsers
                const textarea = document.createElement('textarea');
                textarea.value = textToCopy;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                
                showNotification('Copied to clipboard!', 'success');
            }
        });
    });
}

// ================================
// AUTO-SAVE FORMS
// ================================
function initAutoSave() {
    const autoSaveForms = document.querySelectorAll('[data-autosave]');
    
    autoSaveForms.forEach(form => {
        const formId = form.id || 'form-' + Date.now();
        
        // Load saved data
        const savedData = localStorage.getItem(`autosave-${formId}`);
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                Object.keys(data).forEach(name => {
                    const input = form.querySelector(`[name="${name}"]`);
                    if (input) input.value = data[name];
                });
            } catch (e) {
                console.error('Error loading autosaved data:', e);
            }
        }
        
        // Save on input
        form.addEventListener('input', debounce(() => {
            const formData = new FormData(form);
            const data = {};
            
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }
            
            localStorage.setItem(`autosave-${formId}`, JSON.stringify(data));
            showAutoSaveIndicator();
        }, 1000));
        
        // Clear on submit
        form.addEventListener('submit', () => {
            localStorage.removeItem(`autosave-${formId}`);
        });
    });
}

function showAutoSaveIndicator() {
    let indicator = document.getElementById('autosave-indicator');
    
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.id = 'autosave-indicator';
        indicator.innerHTML = '<i class="fas fa-check"></i> Draft saved';
        indicator.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 20px;
            background: #28a745;
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 4px;
            font-size: 0.875rem;
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: 9999;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        `;
        document.body.appendChild(indicator);
    }
    
    indicator.style.opacity = '1';
    
    setTimeout(() => {
        indicator.style.opacity = '0';
    }, 2000);
}

// ================================
// KEYBOARD SHORTCUTS
// ================================
function initKeyboardShortcuts() {
    const shortcuts = {
        'k': () => {
            const searchInput = document.getElementById('menuSearch');
            if (searchInput) searchInput.focus();
        },
        '/': (e) => {
            e.preventDefault();
            showKeyboardShortcutsHelp();
        },
        'Escape': () => {
            const searchInput = document.getElementById('menuSearch');
            if (searchInput && document.activeElement === searchInput) {
                searchInput.value = '';
                searchInput.dispatchEvent(new Event('input'));
                searchInput.blur();
            }
            
            // Close modals
            const modal = document.querySelector('.modal:target');
            if (modal) {
                window.location.hash = '';
            }
        }
    };
    
    document.addEventListener('keydown', (e) => {
        const key = e.key;
        
        // Check for Ctrl/Cmd combinations
        if ((e.ctrlKey || e.metaKey) && shortcuts[key]) {
            e.preventDefault();
            shortcuts[key](e);
        } else if (!e.ctrlKey && !e.metaKey && shortcuts[key] && !isTyping()) {
            shortcuts[key](e);
        }
    });
}

function isTyping() {
    const activeEl = document.activeElement;
    return activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA');
}

function showKeyboardShortcutsHelp() {
    const existing = document.querySelector('.shortcuts-help');
    if (existing) {
        existing.remove();
        return;
    }
    
    const helpModal = document.createElement('div');
    helpModal.className = 'shortcuts-help';
    helpModal.innerHTML = `
        <div class="shortcuts-content" style="
            background: white;
            padding: 2rem;
            border-radius: 12px;
            max-width: 500px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
        ">
            <h3 style="margin-bottom: 1.5rem; color: #d4af37;">⌨️ Keyboard Shortcuts</h3>
            <ul style="list-style: none; padding: 0;">
                <li style="padding: 0.75rem 0; border-bottom: 1px solid #eee;">
                    <kbd style="background: #f5f5f5; padding: 0.25rem 0.5rem; border-radius: 4px; font-family: monospace;">Ctrl</kbd> + 
                    <kbd style="background: #f5f5f5; padding: 0.25rem 0.5rem; border-radius: 4px; font-family: monospace;">K</kbd>
                    <span style="float: right; color: #666;">Focus search</span>
                </li>
                <li style="padding: 0.75rem 0; border-bottom: 1px solid #eee;">
                    <kbd style="background: #f5f5f5; padding: 0.25rem 0.5rem; border-radius: 4px; font-family: monospace;">Ctrl</kbd> + 
                    <kbd style="background: #f5f5f5; padding: 0.25rem 0.5rem; border-radius: 4px; font-family: monospace;">/</kbd>
                    <span style="float: right; color: #666;">Show this help</span>
                </li>
                <li style="padding: 0.75rem 0; border-bottom: 1px solid #eee;">
                    <kbd style="background: #f5f5f5; padding: 0.25rem 0.5rem; border-radius: 4px; font-family: monospace;">Esc</kbd>
                    <span style="float: right; color: #666;">Close modals / Clear search</span>
                </li>
                <li style="padding: 0.75rem 0;">
                    <kbd style="background: #f5f5f5; padding: 0.25rem 0.5rem; border-radius: 4px; font-family: monospace;">←</kbd>
                    <kbd style="background: #f5f5f5; padding: 0.25rem 0.5rem; border-radius: 4px; font-family: monospace;">→</kbd>
                    <span style="float: right; color: #666;">Navigate slideshow</span>
                </li>
            </ul>
            <button class="close-help" style="
                margin-top: 1.5rem;
                width: 100%;
                padding: 0.75rem;
                background: #d4af37;
                color: #000;
                border: none;
                border-radius: 6px;
                font-weight: 600;
                cursor: pointer;
            ">Close</button>
        </div>
    `;
    
    helpModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
    `;
    
    document.body.appendChild(helpModal);
    
    helpModal.addEventListener('click', (e) => {
        if (e.target === helpModal || e.target.classList.contains('close-help')) {
            helpModal.remove();
        }
    });
}

// ================================
// SERVICE WORKER FOR PWA
// ================================
function initServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').then(registration => {
            console.log('Service Worker registered:', registration);
        }).catch(error => {
            console.log('Service Worker registration failed:', error);
        });
    }
}

// ================================
// PERFORMANCE OPTIMIZATION
// ================================
function initPerformanceOptimization() {
    // Request idle callback for non-critical tasks
    if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
            // Prefetch next pages
            prefetchPages();
            
            // Preconnect to external domains
            preconnectDomains();
        });
    }
    
    // Resource hints
    const resourceHints = [
        { rel: 'dns-prefetch', href: '//cdnjs.cloudflare.com' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true }
    ];
    
    resourceHints.forEach(hint => {
        const link = document.createElement('link');
        link.rel = hint.rel;
        link.href = hint.href;
        if (hint.crossorigin) link.crossOrigin = '';
        document.head.appendChild(link);
    });
}

function prefetchPages() {
    const pages = ['cart.html', 'about.html'];
    
    pages.forEach(page => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = page;
        document.head.appendChild(link);
    });
}

function preconnectDomains() {
    const domains = [
        'https://www.google.com',
        'https://maps.googleapis.com'
    ];
    
    domains.forEach(domain => {
        const link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = domain;
        document.head.appendChild(link);
    });
}

// ================================
// NOTIFICATION SYSTEM
// ================================
function initNotificationSystem() {
    // Create notification container
    const container = document.createElement('div');
    container.id = 'notification-container';
    container.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 10px;
    `;
    document.body.appendChild(container);
}

function showNotification(message, type = 'info') {
    const container = document.getElementById('notification-container');
    if (!container) return;
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        warning: '#ffc107',
        info: '#17a2b8'
    };
    
    notification.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    notification.style.cssText = `
        background: ${colors[type]};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 1rem;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        animation: slideInRight 0.3s ease-out;
        min-width: 300px;
        max-width: 400px;
    `;
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0;
        margin-left: auto;
        opacity: 0.8;
        font-size: 1.2rem;
    `;
    
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    });
    
    container.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// ================================
// WISHLIST FUNCTIONALITY
// ================================
function initWishlist() {
    const wishlistButtons = document.querySelectorAll('[data-wishlist]');
    
    wishlistButtons.forEach(button => {
        // Check if already in wishlist
        const itemName = button.dataset.wishlist;
        const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        
        if (wishlist.includes(itemName)) {
            button.classList.add('in-wishlist');
            button.innerHTML = '<i class="fas fa-heart"></i>';
        }
        
        button.addEventListener('click', (e) => {
            e.preventDefault();
            toggleWishlist(itemName, button);
        });
    });
}

function toggleWishlist(itemName, button) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    if (wishlist.includes(itemName)) {
        wishlist = wishlist.filter(item => item !== itemName);
        button.classList.remove('in-wishlist');
        button.innerHTML = '<i class="far fa-heart"></i>';
        showNotification('Removed from wishlist', 'info');
    } else {
        wishlist.push(itemName);
        button.classList.add('in-wishlist');
        button.innerHTML = '<i class="fas fa-heart"></i>';
        showNotification('Added to wishlist!', 'success');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// ================================
// COMPARISON FEATURE
// ================================
function initComparison() {
    const compareButtons = document.querySelectorAll('[data-compare]');
    
    compareButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            const itemName = button.dataset.compare;
            const itemPrice = button.closest('[data-item-price]').dataset.itemPrice;
            
            addToComparison({ name: itemName, price: parseInt(itemPrice) });
        });
    });
}

function addToComparison(item) {
    let comparison = JSON.parse(localStorage.getItem('comparison')) || [];
    
    if (comparison.length >= 3) {
        showNotification('Maximum 3 items can be compared', 'warning');
        return;
    }
    
    if (comparison.find(i => i.name === item.name)) {
        showNotification('Item already in comparison', 'info');
        return;
    }
    
    comparison.push(item);
    localStorage.setItem('comparison', JSON.stringify(comparison));
    showNotification(`${item.name} added to comparison`, 'success');
    
    updateComparisonBadge();
}

function updateComparisonBadge() {
    const comparison = JSON.parse(localStorage.getItem('comparison')) || [];
    const badge = document.getElementById('comparisonCount');
    
    if (badge) {
        badge.textContent = comparison.length;
        badge.style.display = comparison.length > 0 ? 'flex' : 'none';
    }
}

// ================================
// QUICK VIEW MODAL
// ================================
function initQuickView() {
    const quickViewButtons = document.querySelectorAll('[data-quick-view]');
    
    quickViewButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            const menuItem = button.closest('[data-item-name]');
            const itemName = menuItem.dataset.itemName;
            const itemPrice = menuItem.dataset.itemPrice;
            const itemDesc = menuItem.querySelector('.item-description').textContent;
            
            showQuickView({ name: itemName, price: parseInt(itemPrice), description: itemDesc });
        });
    });
}

function showQuickView(item) {
    const modal = document.createElement('div');
    modal.className = 'quick-view-modal';
    modal.innerHTML = `
        <div class="quick-view-content">
            <button class="close-quick-view"><i class="fas fa-times"></i></button>
            <div class="quick-view-image">
                <i class="fas fa-utensils" style="font-size: 4rem; color: #d4af37;"></i>
            </div>
            <h2>${item.name}</h2>
            <p class="price">${formatPrice(item.price)}</p>
            <p class="description">${item.description}</p>
            <div class="quick-view-actions">
                <button class="btn btn-solid" onclick="addToCart('${item.name}', ${item.price})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="btn btn-outline" onclick="this.closest('.quick-view-modal').remove()">
                    Close
                </button>
            </div>
        </div>
    `;
    
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
            document.body.style.overflow = '';
        }
    });
    
    modal.querySelector('.close-quick-view').addEventListener('click', () => {
        modal.remove();
        document.body.style.overflow = '';
    });
}

// ================================
// AJAX PAGINATION
// ================================
function initAjaxPagination() {
    const paginationLinks = document.querySelectorAll('[data-page]');
    
    paginationLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const page = link.dataset.page;
            loadPage(page);
        });
    });
}

function loadPage(page) {
    // Show loading indicator
    showNotification('Loading...', 'info');
    
    // Simulate AJAX request
    setTimeout(() => {
        showNotification('Page loaded!', 'success');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);
}

// ================================
// INFINITE SCROLL
// ================================
function initInfiniteScroll() {
    const sentinel = document.querySelector('[data-infinite-scroll]');
    if (!sentinel) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                loadMoreItems();
            }
        });
    }, {
        rootMargin: '100px'
    });
    
    observer.observe(sentinel);
}

function loadMoreItems() {
    // Simulate loading more items
    showNotification('Loading more items...', 'info');
}

// ================================
// VOICE SEARCH
// ================================
function initVoiceSearch() {
    const voiceButton = document.querySelector('[data-voice-search]');
    if (!voiceButton) return;
    
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        voiceButton.style.display = 'none';
        return;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    
    voiceButton.addEventListener('click', () => {
        recognition.start();
        voiceButton.classList.add('listening');
        showNotification('Listening...', 'info');
    });
    
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const searchInput = document.getElementById('menuSearch');
        
        if (searchInput) {
            searchInput.value = transcript;
            searchInput.dispatchEvent(new Event('input'));
        }
        
        voiceButton.classList.remove('listening');
        showNotification(`Searching for: ${transcript}`, 'success');
    };
    
    recognition.onerror = () => {
        voiceButton.classList.remove('listening');
        showNotification('Voice search failed', 'error');
    };
    
    recognition.onend = () => {
        voiceButton.classList.remove('listening');
    };
}

// ================================
// PWA INSTALL PROMPT
// ================================
function initPWAInstall() {
    let deferredPrompt;
    
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        
        // Show install button
        showInstallPrompt();
    });
    
    function showInstallPrompt() {
        const installButton = document.createElement('button');
        installButton.className = 'install-app';
        installButton.innerHTML = '<i class="fas fa-download"></i> Install App';
        installButton.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #d4af37;
            color: #000;
            border: none;
            padding: 1rem 2rem;
            border-radius: 50px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(212, 175, 55, 0.4);
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            animation: bounceIn 0.5s ease-out;
        `;
        
        document.body.appendChild(installButton);
        
        installButton.addEventListener('click', async () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                const { outcome } = await deferredPrompt.userChoice;
                
                if (outcome === 'accepted') {
                    showNotification('App installed successfully!', 'success');
                }
                
                deferredPrompt = null;
                installButton.remove();
            }
        });
        
        // Auto-hide after 10 seconds
        setTimeout(() => {
            installButton.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => installButton.remove(), 300);
        }, 10000);
    }
}

// ================================
// UTILITY FUNCTIONS
// ================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

function formatPrice(price) {
    return parseInt(price).toLocaleString() + ' RWF';
}

// Make functions globally available
window.formatPrice = formatPrice;
window.addToCart = addToCart;
window.showNotification = showNotification;

// ================================
// CSS ANIMATIONS
// ================================
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
    
    @keyframes bounceIn {
        0% {
            opacity: 0;
            transform: translateX(-50%) scale(0.3);
        }
        50% {
            opacity: 1;
            transform: translateX(-50%) scale(1.05);
        }
        100% {
            transform: translateX(-50%) scale(1);
        }
    }
    
    @keyframes fadeInDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeOutUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
    
    .cart-count.bounce {
        animation: bounce 0.5s ease-out;
    }
    
    @keyframes bounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.3); }
    }
    
    .btn-add-cart.adding {
        animation: pulse 0.6s ease-out;
    }
    
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(0.95); }
    }
    
    .highlight-section {
        animation: highlight 2s ease-out;
    }
    
    @keyframes highlight {
        0%, 100% { background: transparent; }
        50% { background: rgba(212, 175, 55, 0.1); }
    }
    
    img.loading {
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: loading 1.5s infinite;
    }
    
    @keyframes loading {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
    }
    
    img.loaded {
        animation: fadeIn 0.3s ease-out;
    }
    
    .animate-on-scroll {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .animate-on-scroll.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// ================================
// PERFORMANCE LOGGING
// ================================
if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            console.log(`⚡ Performance: ${entry.name} - ${entry.duration.toFixed(2)}ms`);
        }
    });
    observer.observe({ entryTypes: ['measure', 'navigation'] });
}

console.log('🎉 Mövenpick Interactive Features v2.0 - Loaded Successfully!');
console.log('✨ All performance optimizations active');
console.log('🚀 Enhanced cart functionality ready');
console.log('📸 Image preloading and lazy loading enabled');



//i dont know what i am doing


// ================================================================
// MÖVENPICK - COMPREHENSIVE ANIMATION CONTROLLER
// Handles all animations: CSS, Scroll, Timeline, Physics, SVG, 3D
// ================================================================

class AnimationController {
    constructor() {
        this.observers = [];
        this.animations = new Map();
        this.particles = [];
        this.init();
    }

    init() {
        this.initBasicAnimations();
        this.initScrollAnimations();
        this.initHoverAnimations();
        this.initParallax();
        this.initProgressBars();
        this.initCounters();
        this.initTypewriter();
        this.initParticles();
        this.initSVGAnimations();
        this.init3DEffects();
        this.initPhysicsAnimations();
        this.initTimelineAnimations();
        this.initLoadingAnimations();
        this.initGSAPAnimations();
        this.initCanvasAnimations();
        
        console.log('🎨 Animation Controller Initialized');
    }

    // ================================================================
    // 1. BASIC ANIMATIONS
    // ================================================================
    
    initBasicAnimations() {
        // Fade in elements on load
        document.querySelectorAll('[data-animate="fade-in"]').forEach((el, index) => {
            el.style.opacity = '0';
            setTimeout(() => {
                el.style.animation = 'fadeIn 0.6s ease-out forwards';
                el.style.animationDelay = `${index * 0.1}s`;
            }, 100);
        });

        // Slide animations
        document.querySelectorAll('[data-animate="slide-up"]').forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            setTimeout(() => {
                el.style.transition = 'all 0.6s ease-out';
                el.style.transitionDelay = `${index * 0.1}s`;
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 100);
        });

        // Zoom animations
        document.querySelectorAll('[data-animate="zoom"]').forEach((el, index) => {
            el.style.animation = `zoomIn 0.6s ease-out ${index * 0.1}s both`;
        });

        // Rotate animations
        document.querySelectorAll('[data-animate="rotate"]').forEach(el => {
            el.style.animation = 'rotateIn 1s ease-out both';
        });

        // Bounce animations
        document.querySelectorAll('[data-animate="bounce"]').forEach(el => {
            el.style.animation = 'bounceIn 1s ease-out both';
        });
    }

    // ================================================================
    // 2. SCROLL ANIMATIONS (AOS-like)
    // ================================================================
    
    initScrollAnimations() {
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const animation = entry.target.dataset.scrollAnimation || 'fadeInUp';
                    const delay = entry.target.dataset.scrollDelay || 0;
                    const duration = entry.target.dataset.scrollDuration || 600;
                    
                    setTimeout(() => {
                        entry.target.style.animation = `${animation} ${duration}ms ease-out both`;
                        entry.target.classList.add('animated');
                    }, delay);
                    
                    // Optionally unobserve after animation
                    if (!entry.target.dataset.scrollRepeat) {
                        scrollObserver.unobserve(entry.target);
                    }
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        });

        // Observe all scroll-animated elements
        document.querySelectorAll('[data-scroll-animation]').forEach(el => {
            scrollObserver.observe(el);
        });

        this.observers.push(scrollObserver);
    }

    // ================================================================
    // 3. PARALLAX SCROLLING
    // ================================================================
    
    initParallax() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        if (parallaxElements.length === 0) return;

        const handleScroll = () => {
            const scrolled = window.pageYOffset;

            parallaxElements.forEach(el => {
                const speed = parseFloat(el.dataset.parallax) || 0.5;
                const direction = el.dataset.parallaxDirection || 'up';
                const yPos = scrolled * speed;

                switch(direction) {
                    case 'up':
                        el.style.transform = `translateY(-${yPos}px)`;
                        break;
                    case 'down':
                        el.style.transform = `translateY(${yPos}px)`;
                        break;
                    case 'left':
                        el.style.transform = `translateX(-${yPos}px)`;
                        break;
                    case 'right':
                        el.style.transform = `translateX(${yPos}px)`;
                        break;
                    case 'scale':
                        const scale = 1 + (scrolled / 1000) * speed;
                        el.style.transform = `scale(${scale})`;
                        break;
                }
            });
        };

        window.addEventListener('scroll', this.throttle(handleScroll, 16));
    }

    // ================================================================
    // 4. PROGRESS BARS
    // ================================================================
    
    initProgressBars() {
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const targetWidth = bar.dataset.progress || '100';
                    const duration = bar.dataset.duration || 2000;
                    
                    bar.style.transition = `width ${duration}ms ease-out`;
                    bar.style.width = '0%';
                    
                    setTimeout(() => {
                        bar.style.width = targetWidth + '%';
                    }, 100);
                    
                    progressObserver.unobserve(bar);
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('[data-progress]').forEach(bar => {
            progressObserver.observe(bar);
        });

        this.observers.push(progressObserver);
    }

    // ================================================================
    // 5. COUNTER ANIMATIONS
    // ================================================================
    
    initCounters() {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('[data-counter]').forEach(counter => {
            counterObserver.observe(counter);
        });

        this.observers.push(counterObserver);
    }

    animateCounter(element) {
        const target = parseInt(element.dataset.counter);
        const duration = parseInt(element.dataset.counterDuration) || 2000;
        const prefix = element.dataset.counterPrefix || '';
        const suffix = element.dataset.counterSuffix || '';
        const decimals = parseInt(element.dataset.counterDecimals) || 0;
        
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            
            if (current >= target) {
                element.textContent = prefix + target.toFixed(decimals) + suffix;
            } else {
                element.textContent = prefix + Math.floor(current).toFixed(decimals) + suffix;
                requestAnimationFrame(updateCounter);
            }
        };

        updateCounter();
    }

    // ================================================================
    // 6. TYPEWRITER EFFECT
    // ================================================================
    
    initTypewriter() {
        document.querySelectorAll('[data-typewriter]').forEach(el => {
            const text = el.dataset.typewriter || el.textContent;
            const speed = parseInt(el.dataset.typewriterSpeed) || 100;
            const delay = parseInt(el.dataset.typewriterDelay) || 0;
            
            el.textContent = '';
            
            setTimeout(() => {
                this.typeWriter(el, text, 0, speed);
            }, delay);
        });
    }

    typeWriter(element, text, index, speed) {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            setTimeout(() => {
                this.typeWriter(element, text, index + 1, speed);
            }, speed);
        } else {
            // Add blinking cursor
            element.style.borderRight = '2px solid #d4af37';
            element.style.paddingRight = '5px';
            
            // Remove cursor after delay
            setTimeout(() => {
                element.style.borderRight = 'none';
            }, 1000);
        }
    }

    // ================================================================
    // 7. PARTICLE SYSTEM
    // ================================================================
    
    initParticles() {
        const particleContainers = document.querySelectorAll('[data-particles]');
        
        particleContainers.forEach(container => {
            const count = parseInt(container.dataset.particleCount) || 50;
            const type = container.dataset.particleType || 'circle';
            
            this.createParticles(container, count, type);
        });
    }

    createParticles(container, count, type) {
        container.style.position = 'relative';
        container.style.overflow = 'hidden';

        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const size = Math.random() * 5 + 2;
            const startX = Math.random() * 100;
            const delay = Math.random() * 5;
            const duration = Math.random() * 10 + 10;
            
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: rgba(212, 175, 55, ${Math.random() * 0.5 + 0.3});
                border-radius: ${type === 'circle' ? '50%' : '0'};
                left: ${startX}%;
                bottom: -10px;
                animation: particle-rise ${duration}s linear ${delay}s infinite;
                pointer-events: none;
            `;
            
            container.appendChild(particle);
            this.particles.push(particle);
        }
    }

    // ================================================================
    // 8. SVG LINE DRAWING ANIMATIONS
    // ================================================================
    
    initSVGAnimations() {
        const svgObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const svg = entry.target;
                    const paths = svg.querySelectorAll('path, circle, rect, line');
                    
                    paths.forEach((path, index) => {
                        const length = path.getTotalLength ? path.getTotalLength() : 0;
                        
                        if (length) {
                            path.style.strokeDasharray = length;
                            path.style.strokeDashoffset = length;
                            path.style.animation = `drawLine 2s ease-out ${index * 0.2}s forwards`;
                        }
                    });
                    
                    svgObserver.unobserve(svg);
                }
            });
        }, { threshold: 0.3 });

        document.querySelectorAll('[data-svg-animate]').forEach(svg => {
            svgObserver.observe(svg);
        });

        this.observers.push(svgObserver);
    }

    // ================================================================
    // 9. 3D TRANSFORM EFFECTS
    // ================================================================
    
    init3DEffects() {
        document.querySelectorAll('[data-3d-tilt]').forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
            });
            
            el.addEventListener('mouseleave', () => {
                el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            });
            
            el.style.transition = 'transform 0.1s ease-out';
        });

        // Flip cards
        document.querySelectorAll('[data-flip-card]').forEach(card => {
            card.addEventListener('click', () => {
                card.classList.toggle('flipped');
                const inner = card.querySelector('.flip-card-inner');
                if (inner) {
                    inner.style.transform = card.classList.contains('flipped') 
                        ? 'rotateY(180deg)' 
                        : 'rotateY(0)';
                }
            });
        });
    }

    // ================================================================
    // 10. PHYSICS-BASED ANIMATIONS
    // ================================================================
    
    initPhysicsAnimations() {
        // Elastic bounce effect
        document.querySelectorAll('[data-physics="bounce"]').forEach(el => {
            el.addEventListener('click', () => {
                el.style.animation = 'none';
                setTimeout(() => {
                    el.style.animation = 'bounce 1s ease-out';
                }, 10);
            });
        });

        // Rubber band effect
        document.querySelectorAll('[data-physics="rubber"]').forEach(el => {
            el.addEventListener('mouseenter', () => {
                el.style.animation = 'rubberBand 1s ease-out';
            });
            el.addEventListener('animationend', () => {
                el.style.animation = '';
            });
        });

        // Jello effect
        document.querySelectorAll('[data-physics="jello"]').forEach(el => {
            el.addEventListener('mouseenter', () => {
                el.style.animation = 'jello 1s ease-out';
            });
        });

        // Swing effect
        document.querySelectorAll('[data-physics="swing"]').forEach(el => {
            el.addEventListener('click', () => {
                el.style.transformOrigin = 'top center';
                el.style.animation = 'swing 1s ease-out';
            });
        });
    }

    // ================================================================
    // 11. TIMELINE ANIMATIONS
    // ================================================================
    
    initTimelineAnimations() {
        document.querySelectorAll('[data-timeline]').forEach(timeline => {
            const items = timeline.querySelectorAll('[data-timeline-item]');
            
            items.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateX(-50px)';
                
                setTimeout(() => {
                    item.style.transition = 'all 0.6s ease-out';
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, index * 300);
            });
        });
    }

    // ================================================================
    // 12. LOADING ANIMATIONS
    // ================================================================
    
    initLoadingAnimations() {
        // Spinner
        document.querySelectorAll('[data-loading="spinner"]').forEach(el => {
            el.style.animation = 'spinner 1s linear infinite';
        });

        // Dots
        document.querySelectorAll('[data-loading="dots"]').forEach(el => {
            const dots = el.querySelectorAll('.dot');
            dots.forEach((dot, index) => {
                dot.style.animation = `dots 1.4s infinite ${index * 0.2}s`;
            });
        });

        // Progress bar
        document.querySelectorAll('[data-loading="progress"]').forEach(bar => {
            bar.style.animation = 'progress 2s ease-out forwards';
        });

        // Shimmer effect
        document.querySelectorAll('[data-loading="shimmer"]').forEach(el => {
            el.style.background = 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)';
            el.style.backgroundSize = '200% 100%';
            el.style.animation = 'shimmer 2s infinite';
        });
    }

    // ================================================================
    // 13. GSAP-LIKE ANIMATIONS (Without Library)
    // ================================================================
    
    initGSAPAnimations() {
        // Stagger animation
        document.querySelectorAll('[data-stagger]').forEach(container => {
            const items = container.children;
            const stagger = parseFloat(container.dataset.stagger) || 0.1;
            
            Array.from(items).forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    item.style.transition = 'all 0.6s ease-out';
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, index * stagger * 1000);
            });
        });

        // Morph animation
        document.querySelectorAll('[data-morph]').forEach(el => {
            const shapes = el.dataset.morph.split(',');
            let currentShape = 0;
            
            setInterval(() => {
                currentShape = (currentShape + 1) % shapes.length;
                el.style.borderRadius = shapes[currentShape];
            }, 2000);
        });
    }

    // ================================================================
    // 14. CANVAS ANIMATIONS
    // ================================================================
    
    initCanvasAnimations() {
        document.querySelectorAll('[data-canvas-animation]').forEach(canvas => {
            const ctx = canvas.getContext('2d');
            const type = canvas.dataset.canvasAnimation;
            
            switch(type) {
                case 'particles':
                    this.canvasParticles(canvas, ctx);
                    break;
                case 'waves':
                    this.canvasWaves(canvas, ctx);
                    break;
                case 'confetti':
                    this.canvasConfetti(canvas, ctx);
                    break;
            }
        });
    }

    canvasParticles(canvas, ctx) {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        const particles = [];
        const particleCount = 100;
        
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                radius: Math.random() * 3 + 1
            });
        }
        
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
                
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(212, 175, 55, 0.5)';
                ctx.fill();
            });
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }

    canvasWaves(canvas, ctx) {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        let offset = 0;
        
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            ctx.beginPath();
            ctx.moveTo(0, canvas.height / 2);
            
            for (let x = 0; x < canvas.width; x++) {
                const y = canvas.height / 2 + Math.sin((x + offset) * 0.02) * 30;
                ctx.lineTo(x, y);
            }
            
            ctx.strokeStyle = '#d4af37';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            offset += 2;
            requestAnimationFrame(animate);
        };
        
        animate();
    }

    canvasConfetti(canvas, ctx) {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        const confetti = [];
        const colors = ['#d4af37', '#8B1538', '#b8941f', '#6d0f2a'];
        
        for (let i = 0; i < 50; i++) {
            confetti.push({
                x: Math.random() * canvas.width,
                y: -10,
                vx: (Math.random() - 0.5) * 4,
                vy: Math.random() * 3 + 2,
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 10,
                color: colors[Math.floor(Math.random() * colors.length)],
                width: Math.random() * 10 + 5,
                height: Math.random() * 15 + 10
            });
        }
        
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            confetti.forEach((c, index) => {
                c.y += c.vy;
                c.x += c.vx;
                c.rotation += c.rotationSpeed;
                c.vy += 0.1; // gravity
                
                if (c.y > canvas.height) {
                    confetti[index] = {
                        x: Math.random() * canvas.width,
                        y: -10,
                        vx: (Math.random() - 0.5) * 4,
                        vy: Math.random() * 3 + 2,
                        rotation: Math.random() * 360,
                        rotationSpeed: (Math.random() - 0.5) * 10,
                        color: colors[Math.floor(Math.random() * colors.length)],
                        width: Math.random() * 10 + 5,
                        height: Math.random() * 15 + 10
                    };
                }
                
                ctx.save();
                ctx.translate(c.x, c.y);
                ctx.rotate(c.rotation * Math.PI / 180);
                ctx.fillStyle = c.color;
                ctx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height);
                ctx.restore();
            });
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }

    // ================================================================
    // 15. HOVER ANIMATIONS
    // ================================================================
    
    initHoverAnimations() {
        // Add ripple effect to buttons
        document.querySelectorAll('[data-ripple]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const ripple = document.createElement('span');
                ripple.className = 'ripple-effect';
                
                const rect = btn.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.6);
                    top: ${y}px;
                    left: ${x}px;
                    transform: scale(0);
                    animation: ripple 0.6s ease-out;
                    pointer-events: none;
                `;
                
                btn.style.position = 'relative';
                btn.style.overflow = 'hidden';
                btn.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            });
        });

        // Add magnetic effect
        document.querySelectorAll('[data-magnetic]').forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                const strength = parseFloat(el.dataset.magnetic) || 0.3;
                
                el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
            });
            
            el.addEventListener('mouseleave', () => {
                el.style.transform = 'translate(0, 0)';
            });
            
            el.style.transition = 'transform 0.3s ease-out';
        });
    }

    // ================================================================
    // UTILITY FUNCTIONS
    // ================================================================
    
    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Add CSS animation
    addAnimation(element, animationName, duration = 600, delay = 0) {
        return new Promise((resolve) => {
            element.style.animation = `${animationName} ${duration}ms ease-out ${delay}ms both`;
            
            setTimeout(() => {
                resolve();
            }, duration + delay);
        });
    }

    // Remove animation
    removeAnimation(element) {
        element.style.animation = '';
    }

    // Chain animations
    async chainAnimations(element, animations) {
        for (const anim of animations) {
            await this.addAnimation(element, anim.name, anim.duration, anim.delay);
        }
    }

    // Cleanup
    destroy() {
        this.observers.forEach(observer => observer.disconnect());
        this.particles.forEach(particle => particle.remove());
        this.animations.clear();
    }
}

// ================================================================
// ADDITIONAL ANIMATION HELPERS
// ================================================================

// Confetti celebration
function celebrateWithConfetti() {
    const count = 100;
    const colors = ['#d4af37', '#8B1538', '#b8941f', '#6d0f2a', '#FFD700'];
    
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 15 + 10}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}vw;
            top: -20px;
            animation: confetti ${Math.random() * 3 + 2}s linear forwards;
            z-index: 10000;
            pointer-events: none;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
}

// Text reveal animation
function revealText(element, duration = 2000) {
    const text = element.textContent;
    element.textContent = '';
    element.style.overflow = 'hidden';
    element.style.whiteSpace = 'nowrap';
    element.style.borderRight = '2px solid #d4af37';
    
    let index = 0;
    const interval = duration / text.length;
    
    const timer = setInterval(() => {
        if (index < text.length) {
            element.textContent += text[index];
            index++;
        } else {
            clearInterval(timer);
            setTimeout(() => {
                element.style.borderRight = 'none';
            }, 500);
        }
    }, interval);
}

// Shake element for attention
function shakeElement(element) {
    element.style.animation = 'shake 0.5s ease-out';
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

// Highlight element
function highlightElement(element, duration = 2000) {
    element.style.animation = `highlight ${duration}ms ease-out`;
    setTimeout(() => {
        element.style.animation = '';
    }, duration);
}

// Add ripple animation CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ================================================================
// INITIALIZE ANIMATION CONTROLLER
// ================================================================

let animationController;

document.addEventListener('DOMContentLoaded', () => {
    animationController = new AnimationController();
    
    // Make functions globally available
    window.celebrateWithConfetti = celebrateWithConfetti;
    window.revealText = revealText;
    window.shakeElement = shakeElement;
    window.highlightElement = highlightElement;
    window.animationController = animationController;
    
    console.log('✨ All animations loaded and ready!');
});

// ================================================================
// EXPORT FOR MODULE USE
// ================================================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnimationController;
}
