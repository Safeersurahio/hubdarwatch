// Initialize AOS (Animate on Scroll)
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 800,
        offset: 100,
        once: true,
        easing: 'ease-out-cubic'
    });

    // Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenu.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Modal Control & Multi-step Workflow
    const modal = document.getElementById('order-modal');
    const closeBtns = document.querySelectorAll('.close-modal, .close-modal-btn');
    const steps = document.querySelectorAll('.modal-step');
    const checkoutBtn = document.getElementById('go-to-checkout');
    const backBtn = document.getElementById('back-to-success');
    const checkoutForm = document.getElementById('checkout-form');
    const cartBtn = document.querySelector('.cart-btn');

    function showStep(stepId) {
        steps.forEach(step => step.classList.remove('active'));
        document.getElementById(stepId).classList.add('active');
        
        if (stepId === 'checkout-view') {
            updateCartSummary();
        }
    }

    // Cart icon click listener
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            if (cartCount > 0) {
                modal.style.display = 'block';
                showStep('checkout-view');
            } else {
                alert("Your cart is empty. Please add a watch first!");
            }
        });
    }

    // Close modal resets state
    function closeModal() {
        modal.style.display = 'none';
        setTimeout(() => showStep('success-view'), 300);
    }

    closeBtns.forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Step Transitions
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => showStep('checkout-view'));
    }

    if (backBtn) {
        backBtn.addEventListener('click', () => showStep('success-view'));
    }

    // Form Submission
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect form data
            const formData = {
                name: document.getElementById('full-name').value,
                email: document.getElementById('email').value,
                address: document.getElementById('address').value,
                phone: document.getElementById('phone').value,
                payment: document.querySelector('input[name="payment"]:checked').value,
                items: cartItems
            };

            console.log("Order Placed:", formData);

            // Show final success step
            showStep('final-view');
            
            // Clear cart after order
            cartItems = [];
            cartCount = 0;
            document.querySelector('.cart-count').textContent = '0';
        });
    }
});

// Navigation scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '12px 0';
        navbar.style.backgroundColor = 'rgba(5, 5, 5, 0.95)';
    } else {
        navbar.style.padding = '20px 0';
        navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.8)';
    }
});

// Cart functionality
let cartCount = 0;
let cartItems = [];
const cartCountElement = document.querySelector('.cart-count');

function orderNow(productName, price) {
    cartCount++;
    cartCountElement.textContent = cartCount;
    
    // Add to items list
    cartItems.push({ name: productName, price: parseInt(price) });

    cartCountElement.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartCountElement.style.transform = 'scale(1)';
    }, 200);

    const modal = document.getElementById('order-modal');
    const orderDetails = document.getElementById('order-details');
    
    // Ensure we start at the success step
    const steps = document.querySelectorAll('.modal-step');
    steps.forEach(step => step.classList.remove('active'));
    document.getElementById('success-view').classList.add('active');

    orderDetails.innerHTML = `You have added <strong>${productName}</strong> to your cart.`;
    
    modal.style.display = 'block';
}

function updateCartSummary() {
    const summaryList = document.getElementById('cart-summary-list');
    const totalElement = document.getElementById('cart-total-price');
    
    summaryList.innerHTML = '';
    let total = 0;

    cartItems.forEach(item => {
        const row = document.createElement('div');
        row.className = 'cart-item-row';
        row.innerHTML = `
            <span>${item.name}</span>
            <span>Rs. ${item.price}</span>
        `;
        summaryList.appendChild(row);
        total += item.price;
    });

    totalElement.textContent = `Rs. ${total}`;
}

// Additional helper for smooth scroll performance
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
