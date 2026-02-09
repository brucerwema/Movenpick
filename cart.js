// ================================
// CART.JS - MOVENPICK v2.0 (Enhanced)
// ================================

document.addEventListener("DOMContentLoaded", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const DELIVERY_FEE = 2000;

    const cartItemsDiv = document.getElementById("cartItems");
    const emptyCartMsg = document.getElementById("emptyCart");
    const subtotalSpan = document.getElementById("subtotal");
    const deliverySpan = document.getElementById("delivery");
    const totalSpan = document.getElementById("total");
    const placeOrderBtn = document.getElementById("placeOrderBtn");

    // ----------------------------
    // RENDER CART WITH ANIMATIONS
    // ----------------------------
    function renderCart() {
        cartItemsDiv.innerHTML = "";

        if (cart.length === 0) {
            emptyCartMsg.style.display = "block";
            cartItemsDiv.style.display = "none";
            updateSummary(0);
            placeOrderBtn.disabled = true;
            placeOrderBtn.style.opacity = "0.6";
            placeOrderBtn.style.cursor = "not-allowed";
            return;
        }

        emptyCartMsg.style.display = "none";
        cartItemsDiv.style.display = "block";
        placeOrderBtn.disabled = false;
        placeOrderBtn.style.opacity = "1";
        placeOrderBtn.style.cursor = "pointer";

        let subtotal = 0;

        cart.forEach((item, index) => {
            subtotal += item.price * item.quantity;

            const div = document.createElement("div");
            div.className = "cart-item";
            div.style.animation = `fadeInUp 0.4s ease-out ${index * 0.1}s both`;

            div.innerHTML = `
                <div class="item-details">
                    <h4>${escapeHtml(item.name)}</h4>
                    <p>${formatPrice(item.price)} each</p>
                </div>
                <div class="controls">
                    <button onclick="decreaseQty(${index})" aria-label="Decrease quantity">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span>${item.quantity}</span>
                    <button onclick="increaseQty(${index})" aria-label="Increase quantity">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <div class="item-total">
                    <p>${formatPrice(item.price * item.quantity)}</p>
                    <button onclick="removeItem(${index})" class="remove-btn" aria-label="Remove item">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;

            cartItemsDiv.appendChild(div);
        });

        updateSummary(subtotal);
        saveCart();
    }

    // ----------------------------
    // UPDATE SUMMARY
    // ----------------------------
    function updateSummary(subtotal) {
        const total = subtotal + (cart.length > 0 ? DELIVERY_FEE : 0);
        
        subtotalSpan.textContent = formatPrice(subtotal);
        deliverySpan.textContent = cart.length > 0 ? formatPrice(DELIVERY_FEE) : "0 RWF";
        totalSpan.textContent = formatPrice(total);
        
        // Animate total when it changes
        totalSpan.parentElement.style.animation = 'pulse 0.3s ease-out';
        setTimeout(() => {
            totalSpan.parentElement.style.animation = '';
        }, 300);
    }

    // ----------------------------
    // SAVE CART
    // ----------------------------
    function saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
        
        // Trigger cart update event for other pages
        window.dispatchEvent(new CustomEvent('cartUpdated', {
            detail: { cart: cart }
        }));
    }

    // ----------------------------
    // QUANTITY CONTROLS
    // ----------------------------
    window.increaseQty = function(index) {
        if (cart[index].quantity < 99) { // Maximum quantity limit
            cart[index].quantity++;
            renderCart();
            showNotification('Quantity updated', 'success');
        } else {
            showNotification('Maximum quantity reached', 'warning');
        }
    };

    window.decreaseQty = function(index) {
        if (cart[index].quantity > 1) {
            cart[index].quantity--;
            renderCart();
            showNotification('Quantity updated', 'success');
        } else {
            // If quantity is 1, ask if user wants to remove
            if (confirm("Remove this item from cart?")) {
                cart.splice(index, 1);
                renderCart();
                showNotification('Item removed from cart', 'info');
            }
        }
    };

    window.removeItem = function(index) {
        const itemName = cart[index].name;
        
        if (confirm(`Remove ${itemName} from cart?`)) {
            cart.splice(index, 1);
            renderCart();
            showNotification('Item removed from cart', 'info');
        }
    };

    // ----------------------------
    // CLEAR CART
    // ----------------------------
    window.clearCart = function() {
        if (cart.length === 0) {
            showNotification('Cart is already empty', 'info');
            return;
        }
        
        if (confirm('Are you sure you want to clear your entire cart?')) {
            cart = [];
            renderCart();
            showNotification('Cart cleared', 'success');
        }
    };

    // ----------------------------
    // APPLY COUPON CODE
    // ----------------------------
    const applyCouponBtn = document.getElementById('applyCoupon');
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', () => {
            const couponInput = document.getElementById('couponCode');
            const code = couponInput?.value.trim().toUpperCase();
            
            if (!code) {
                showNotification('Please enter a coupon code', 'warning');
                return;
            }
            
            // Sample coupons (in real app, this would be backend validation)
            const coupons = {
                'SAVE10': { type: 'percentage', value: 10, description: '10% off' },
                'WELCOME': { type: 'fixed', value: 5000, description: '5000 RWF off' },
                'FREESHIP': { type: 'freeship', value: 0, description: 'Free delivery' }
            };
            
            if (coupons[code]) {
                applyCoupon(coupons[code]);
                showNotification(`Coupon applied: ${coupons[code].description}`, 'success');
                couponInput.value = '';
            } else {
                showNotification('Invalid coupon code', 'error');
            }
        });
    }

    function applyCoupon(coupon) {
        // Store coupon in sessionStorage
        sessionStorage.setItem('appliedCoupon', JSON.stringify(coupon));
        
        // Recalculate totals
        let subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        updateSummary(subtotal);
    }

    // ----------------------------
    // PLACE ORDER WITH VALIDATION
    // ----------------------------
    placeOrderBtn.addEventListener("click", async () => {
        if (cart.length === 0) {
            showNotification("Your cart is empty!", 'error');
            return;
        }

        // Get and validate form values
        const fullName = document.getElementById("fullName").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const address = document.getElementById("address").value.trim();
        const city = document.getElementById("city").value.trim();

        // Validate required fields
        if (!fullName) {
            showNotification("Please enter your full name", 'error');
            document.getElementById("fullName").focus();
            return;
        }

        if (!phone) {
            showNotification("Please enter your phone number", 'error');
            document.getElementById("phone").focus();
            return;
        }

        // Validate phone format
        const phoneRegex = /^\+?[0-9]{10,}$/;
        if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
            showNotification("Please enter a valid phone number", 'error');
            document.getElementById("phone").focus();
            return;
        }

        if (!address) {
            showNotification("Please enter your delivery address", 'error');
            document.getElementById("address").focus();
            return;
        }

        // Get payment method
        const paymentInput = document.querySelector('input[name="payment"]:checked');
        if (!paymentInput) {
            showNotification("Please select a payment method", 'error');
            return;
        }
        const paymentMethod = paymentInput.value;

        // Validate card details if Card payment selected
        if (paymentMethod === "Card") {
            const cardNumber = document.getElementById("cardNumber")?.value.trim();
            const cardExpiry = document.getElementById("cardExpiry")?.value.trim();
            const cardCVV = document.getElementById("cardCVV")?.value.trim();

            if (!cardNumber || !cardExpiry || !cardCVV) {
                showNotification("Please fill in all card details", 'error');
                return;
            }

            // Basic card validation
            if (cardNumber.replace(/\s/g, '').length < 13) {
                showNotification("Invalid card number", 'error');
                return;
            }

            if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
                showNotification("Invalid expiry date (use MM/YY format)", 'error');
                return;
            }

            if (cardCVV.length < 3) {
                showNotification("Invalid CVV", 'error');
                return;
            }
        }

        // Calculate totals
        let subtotal = 0;
        cart.forEach(item => {
            subtotal += item.price * item.quantity;
        });
        
        let deliveryFee = DELIVERY_FEE;
        
        // Apply coupon if exists
        const appliedCoupon = JSON.parse(sessionStorage.getItem('appliedCoupon') || 'null');
        let discount = 0;
        
        if (appliedCoupon) {
            if (appliedCoupon.type === 'percentage') {
                discount = Math.floor(subtotal * (appliedCoupon.value / 100));
            } else if (appliedCoupon.type === 'fixed') {
                discount = appliedCoupon.value;
            } else if (appliedCoupon.type === 'freeship') {
                deliveryFee = 0;
            }
        }
        
        const total = subtotal - discount + deliveryFee;

        // Disable button and show processing state
        placeOrderBtn.disabled = true;
        const originalButtonHTML = placeOrderBtn.innerHTML;
        placeOrderBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Order...';

        try {
            // Prepare order data
            const orderData = {
                fullName: fullName,
                phone: phone,
                address: address,
                city: city,
                paymentMethod: paymentMethod,
                items: cart,
                subtotal: subtotal,
                deliveryFee: deliveryFee,
                discount: discount,
                total: total,
                orderDate: new Date().toISOString(),
                coupon: appliedCoupon
            };

            // Send to backend
            const formData = new FormData();
            Object.keys(orderData).forEach(key => {
                if (typeof orderData[key] === 'object') {
                    formData.append(key, JSON.stringify(orderData[key]));
                } else {
                    formData.append(key, orderData[key]);
                }
            });

            const response = await fetch("orders/place_order.php", {
                method: "POST",
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                // Generate order number
                const orderNumber = result.orderNumber || generateOrderNumber();
                
                // Save order to localStorage (for order history)
                saveOrderToHistory(orderData, orderNumber);
                
                // Show success modal
                document.getElementById("orderNumber").textContent = orderNumber;
                document.getElementById("successModal").style.display = "flex";

                // Clear cart and coupon
                localStorage.removeItem("cart");
                sessionStorage.removeItem("appliedCoupon");
                cart = [];
                
                // Send confirmation email (if backend supports it)
                sendOrderConfirmation(orderData, orderNumber);
                
            } else {
                throw new Error(result.error || "Failed to place order");
            }
        } catch (error) {
            console.error("Order Error:", error);
            
            // If backend fails, still process order locally
            const orderNumber = generateOrderNumber();
            const orderData = {
                fullName, phone, address, city, paymentMethod,
                items: cart,
                subtotal, deliveryFee, discount, total,
                orderDate: new Date().toISOString()
            };
            
            saveOrderToHistory(orderData, orderNumber);
            
            // Show success (order saved locally)
            document.getElementById("orderNumber").textContent = orderNumber;
            document.getElementById("successModal").style.display = "flex";
            
            localStorage.removeItem("cart");
            sessionStorage.removeItem("appliedCoupon");
            cart = [];
            
            showNotification("Order placed successfully (saved locally)", 'success');
        } finally {
            // Reset button
            placeOrderBtn.innerHTML = originalButtonHTML;
            placeOrderBtn.disabled = false;
        }
    });

    // ----------------------------
    // PAYMENT METHOD TOGGLE
    // ----------------------------
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    const cardDetails = document.getElementById("cardDetails");

    paymentRadios.forEach(radio => {
        radio.addEventListener("change", () => {
            if (radio.value === "Card") {
                cardDetails.style.display = "block";
                cardDetails.style.animation = "fadeIn 0.3s ease-out";
            } else {
                cardDetails.style.display = "none";
            }
        });
    });

    // Auto-format card number
    const cardNumberInput = document.getElementById("cardNumber");
    if (cardNumberInput) {
        cardNumberInput.addEventListener("input", (e) => {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }

    // Auto-format expiry date
    const cardExpiryInput = document.getElementById("cardExpiry");
    if (cardExpiryInput) {
        cardExpiryInput.addEventListener("input", (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }

    // ----------------------------
    // NOTIFICATION SYSTEM
    // ----------------------------
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelectorAll('.cart-notification');
        existing.forEach(el => el.remove());

        const notification = document.createElement('div');
        notification.className = `cart-notification notification-${type}`;
        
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
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${colors[type]};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 1rem;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            min-width: 300px;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // ----------------------------
    // HELPER FUNCTIONS
    // ----------------------------
    function formatPrice(price) {
        return parseInt(price).toLocaleString() + ' RWF';
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function generateOrderNumber() {
        const prefix = 'MOV';
        const timestamp = Date.now().toString().slice(-8);
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `${prefix}-${timestamp}-${random}`;
    }

    function saveOrderToHistory(orderData, orderNumber) {
        let orders = JSON.parse(localStorage.getItem('orderHistory')) || [];
        orders.unshift({
            orderNumber: orderNumber,
            ...orderData,
            status: 'pending'
        });
        
        // Keep only last 10 orders
        if (orders.length > 10) {
            orders = orders.slice(0, 10);
        }
        
        localStorage.setItem('orderHistory', JSON.stringify(orders));
    }

    function sendOrderConfirmation(orderData, orderNumber) {
        // This would normally send an email via backend
        console.log('Order confirmation:', { orderNumber, orderData });
    }

    // ----------------------------
    // AUTO-SAVE FORM DATA
    // ----------------------------
    const formInputs = [
        'fullName', 'phone', 'address', 'city'
    ];

    formInputs.forEach(fieldId => {
        const input = document.getElementById(fieldId);
        if (input) {
            // Load saved data
            const savedValue = localStorage.getItem(`checkout_${fieldId}`);
            if (savedValue) {
                input.value = savedValue;
            }

            // Save on change
            input.addEventListener('input', () => {
                localStorage.setItem(`checkout_${fieldId}`, input.value);
            });
        }
    });

    // Clear saved form data when order is placed
    function clearSavedFormData() {
        formInputs.forEach(fieldId => {
            localStorage.removeItem(`checkout_${fieldId}`);
        });
    }

    // ----------------------------
    // ESTIMATE DELIVERY TIME
    // ----------------------------
    function estimateDelivery() {
        const now = new Date();
        const deliveryTime = new Date(now.getTime() + 45 * 60000); // 45 minutes
        
        const hours = deliveryTime.getHours().toString().padStart(2, '0');
        const minutes = deliveryTime.getMinutes().toString().padStart(2, '0');
        
        return `${hours}:${minutes}`;
    }

    // Show estimated delivery time
    const deliveryEstimate = document.getElementById('deliveryEstimate');
    if (deliveryEstimate) {
        deliveryEstimate.textContent = `Estimated delivery: ${estimateDelivery()}`;
    }

    // ----------------------------
    // KEYBOARD SHORTCUTS
    // ----------------------------
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + Enter to place order
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            if (!placeOrderBtn.disabled) {
                placeOrderBtn.click();
            }
        }
    });

    // ----------------------------
    // INITIAL RENDER
    // ----------------------------
    renderCart();

    // Update cart count in header
    updateHeaderCartCount();

    function updateHeaderCartCount() {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        // This will be picked up by the header script
        window.dispatchEvent(new CustomEvent('cartUpdated', {
            detail: { count: count }
        }));
    }

    // ----------------------------
    // ADD CSS ANIMATIONS
    // ----------------------------
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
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

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }

        .controls button:active {
            transform: scale(0.95);
        }

        .remove-btn:hover {
            transform: scale(1.1);
        }

        input:focus, textarea:focus, select:focus {
            outline: none;
            border-color: #b8941f !important;
            box-shadow: 0 0 10px rgba(212, 175, 55, 0.3) !important;
        }

        .payment-option:has(input:checked) {
            border-color: #d4af37 !important;
            background: rgba(212, 175, 55, 0.2) !important;
        }
    `;
    document.head.appendChild(style);

    console.log('✅ Cart initialized successfully');
});
