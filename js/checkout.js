/**
 * SÖL / SAGE STUDIO - 4-STEP CHECKOUT ENGINE
 * 
 * NOTE FOR PORTFOLIO / CODE REVIEW:
 * This is a simulated front-end checkout flow for demo purposes.
 * No real credit card or payment data is processed, charged, or transmitted.
 */

const CheckoutEngine = {
  currentStep: 1,
  shippingData: {},
  orderId: null,

  init() {
    this.bindEvents();
    this.checkUserSession();
    this.renderStep(1);
    this.updateSummary();
  },

  checkUserSession() {
    try {
      const sessionData = localStorage.getItem('sage_studio_session');
      if (sessionData) {
        const session = JSON.parse(sessionData);
        if (session.email) {
          const emailInput = document.getElementById('ship-email');
          if (emailInput) emailInput.value = session.email;
        }
        if (session.name) {
          const parts = session.name.split(' ');
          const first = parts[0] || '';
          const last = parts.slice(1).join(' ') || '';
          const fnInput = document.getElementById('ship-fname');
          const lnInput = document.getElementById('ship-lname');
          if (fnInput) fnInput.value = first;
          if (lnInput) lnInput.value = last;
        }
      }
    } catch(e) {}
  },

  bindEvents() {
    // Step 1 -> Step 2
    document.getElementById('btn-step1-continue')?.addEventListener('click', () => {
      if (CartState.items.length === 0) {
        showToast('Your shopping bag is empty.');
        return;
      }
      this.goToStep(2);
    });

    // Step 2 -> Step 1
    document.getElementById('btn-step2-back')?.addEventListener('click', () => {
      this.goToStep(1);
    });

    // Step 2 -> Step 3
    document.getElementById('btn-step2-continue')?.addEventListener('click', () => {
      if (this.validateShippingForm()) {
        this.goToStep(3);
      }
    });

    // Step 3 -> Step 2
    document.getElementById('btn-step3-back')?.addEventListener('click', () => {
      this.goToStep(2);
    });

    // Step 3 -> Place Order (Step 4)
    document.getElementById('btn-place-order')?.addEventListener('click', () => {
      if (this.validatePaymentForm()) {
        this.completeOrder();
      }
    });

    // Payment Tab Switching
    document.querySelectorAll('.payment-tab-btn').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.payment-tab-btn').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const method = tab.getAttribute('data-payment-method');
        const cardBox = document.getElementById('card-inputs-box');
        const altBox = document.getElementById('alt-payment-box');
        
        if (method === 'card') {
          if (cardBox) cardBox.style.display = 'flex';
          if (altBox) altBox.style.display = 'none';
        } else {
          if (cardBox) cardBox.style.display = 'none';
          if (altBox) {
            altBox.style.display = 'block';
            altBox.innerHTML = `
              <div style="padding: 24px; text-align: center; background: var(--color-cream); border: 1px solid var(--color-border);">
                <p style="font-weight: 700; margin-bottom: 6px;">Demo ${method.toUpperCase()} Authorization</p>
                <p class="text-muted text-sm">Click "Place Order" below to simulate express authorization without credentials.</p>
              </div>
            `;
          }
        }
      });
    });

    // Format Card Number with Spaces
    const cardInput = document.getElementById('pay-card-num');
    if (cardInput) {
      cardInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '').substring(0, 16);
        val = val.replace(/(\d{4})(?=\d)/g, '$1 ');
        e.target.value = val;
      });
    }

    // Format Expiry MM/YY
    const expInput = document.getElementById('pay-card-exp');
    if (expInput) {
      expInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '').substring(0, 4);
        if (val.length >= 2) {
          val = val.substring(0, 2) + '/' + val.substring(2);
        }
        e.target.value = val;
      });
    }

    // Clear Form Errors
    document.querySelectorAll('.checkout-form input, .checkout-form select').forEach(field => {
      field.addEventListener('input', () => {
        field.classList.remove('error');
        field.closest('.form-group')?.classList.remove('has-error');
      });
    });
  },

  goToStep(stepNum) {
    this.currentStep = stepNum;
    this.renderStep(stepNum);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  renderStep(stepNum) {
    // Update Step Indicators
    for (let i = 1; i <= 4; i++) {
      const el = document.getElementById(`step-indicator-${i}`);
      const panel = document.getElementById(`checkout-panel-step${i}`);
      if (el) {
        el.classList.remove('active', 'completed');
        if (i === stepNum) el.classList.add('active');
        else if (i < stepNum) el.classList.add('completed');
      }
      if (panel) {
        panel.classList.toggle('active', i === stepNum);
      }
    }

    if (stepNum === 1) {
      this.renderBagStep();
    }
  },

  renderBagStep() {
    const list = document.getElementById('checkout-bag-list');
    const emptyState = document.getElementById('checkout-bag-empty');
    const continueBtn = document.getElementById('btn-step1-continue');

    if (!list) return;

    if (CartState.items.length === 0) {
      list.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      if (continueBtn) {
        continueBtn.disabled = true;
        continueBtn.style.opacity = '0.5';
      }
    } else {
      if (emptyState) emptyState.style.display = 'none';
      if (continueBtn) {
        continueBtn.disabled = false;
        continueBtn.style.opacity = '1';
      }

      list.innerHTML = CartState.items.map((item, idx) => `
        <div class="checkout-bag-item">
          <img src="${item.image}" alt="${item.name}" class="checkout-bag-img">
          <div>
            <h4 style="font-size: 0.95rem; font-weight: 600;">${item.name}</h4>
            <div class="checkout-bag-meta">${item.color} / Size ${item.size}</div>
            <div style="font-weight: 700; margin-top: 4px;">$${item.price}</div>
          </div>
          <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 8px;">
            <div class="cart-qty-control">
              <button class="qty-btn" onclick="CheckoutEngine.updateItemQty(${idx}, ${item.qty - 1})">−</button>
              <span class="qty-input">${item.qty}</span>
              <button class="qty-btn" onclick="CheckoutEngine.updateItemQty(${idx}, ${item.qty + 1})">+</button>
            </div>
            <button class="cart-item-remove" onclick="CheckoutEngine.removeItem(${idx})" aria-label="Remove item">
              Remove
            </button>
          </div>
        </div>
      `).join('');
    }

    this.updateSummary();
  },

  updateItemQty(index, newQty) {
    CartState.updateQty(index, newQty);
    this.renderBagStep();
  },

  removeItem(index) {
    CartState.removeItem(index);
    this.renderBagStep();
  },

  validateShippingForm() {
    let isValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const fields = [
      { id: 'ship-fname', validate: v => !!v.trim() },
      { id: 'ship-lname', validate: v => !!v.trim() },
      { id: 'ship-email', validate: v => emailRegex.test(v.trim()) },
      { id: 'ship-address', validate: v => !!v.trim() },
      { id: 'ship-city', validate: v => !!v.trim() },
      { id: 'ship-zip', validate: v => !!v.trim() },
      { id: 'ship-country', validate: v => !!v.trim() }
    ];

    fields.forEach(f => {
      const el = document.getElementById(f.id);
      if (el) {
        const group = el.closest('.form-group');
        if (!f.validate(el.value)) {
          el.classList.add('error');
          group?.classList.add('has-error');
          isValid = false;
        } else {
          el.classList.remove('error');
          group?.classList.remove('has-error');
        }
      }
    });

    if (isValid) {
      this.shippingData = {
        name: `${document.getElementById('ship-fname').value.trim()} ${document.getElementById('ship-lname').value.trim()}`,
        email: document.getElementById('ship-email').value.trim(),
        address: document.getElementById('ship-address').value.trim(),
        city: document.getElementById('ship-city').value.trim(),
        zip: document.getElementById('ship-zip').value.trim()
      };
    }

    return isValid;
  },

  validatePaymentForm() {
    const activeTab = document.querySelector('.payment-tab-btn.active');
    const method = activeTab ? activeTab.getAttribute('data-payment-method') : 'card';

    if (method !== 'card') return true;

    let isValid = true;
    const nameInput = document.getElementById('pay-card-name');
    const numInput = document.getElementById('pay-card-num');
    const expInput = document.getElementById('pay-card-exp');
    const cvcInput = document.getElementById('pay-card-cvc');

    if (!nameInput.value.trim()) {
      nameInput.classList.add('error');
      nameInput.closest('.form-group')?.classList.add('has-error');
      isValid = false;
    }

    if (numInput.value.replace(/\s/g, '').length < 15) {
      numInput.classList.add('error');
      numInput.closest('.form-group')?.classList.add('has-error');
      isValid = false;
    }

    if (expInput.value.length < 5) {
      expInput.classList.add('error');
      expInput.closest('.form-group')?.classList.add('has-error');
      isValid = false;
    }

    if (cvcInput.value.length < 3) {
      cvcInput.classList.add('error');
      cvcInput.closest('.form-group')?.classList.add('has-error');
      isValid = false;
    }

    return isValid;
  },

  updateSummary() {
    const miniList = document.getElementById('summary-mini-items');
    const subtotalEl = document.getElementById('summary-subtotal');
    const shippingEl = document.getElementById('summary-shipping');
    const taxEl = document.getElementById('summary-tax');
    const totalEl = document.getElementById('summary-total');

    const subtotal = CartState.getTotal();
    const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 15;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    if (miniList) {
      miniList.innerHTML = CartState.items.map(item => `
        <div class="summary-mini-item">
          <span>${item.qty}x ${item.name} (${item.size})</span>
          <span style="font-weight: 600;">$${item.price * item.qty}</span>
        </div>
      `).join('');
    }

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
  },

  completeOrder() {
    // Generate Random Demo Order ID
    this.orderId = 'SOL-' + Math.floor(100000 + Math.random() * 900000);

    const emailDisplay = document.getElementById('confirm-email-display');
    const orderIdDisplay = document.getElementById('confirm-order-id');

    if (emailDisplay) emailDisplay.textContent = this.shippingData.email || 'your email';
    if (orderIdDisplay) orderIdDisplay.textContent = this.orderId;

    // Transition to step 4
    this.goToStep(4);

    // Clear cart
    CartState.items = [];
    CartState.save();
    this.updateSummary();

    showToast(`Order ${this.orderId} successfully placed!`);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  CheckoutEngine.init();
});
