/**
 * SÖL / SAGE STUDIO - GLOBAL APP LOGIC
 * Cart state, Wishlist, Drawers, Modals, Header Scroll, Toast notifications & Auth synchronization
 */

// Global Storage Keys
const STORAGE_CART_KEY = 'sage_studio_cart';
const STORAGE_WISHLIST_KEY = 'sage_studio_wishlist';
const STORAGE_AUTH_SESSION_KEY = 'sage_studio_session';

// Free shipping threshold
const FREE_SHIPPING_THRESHOLD = 150;

// Cart State Manager
const CartState = {
  items: [],

  init() {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      this.items = saved ? JSON.parse(saved) : [
        {
          id: 'prod-1',
          name: 'The Structured Oversized Trench',
          price: 285,
          color: 'Sage Olive',
          size: 'M',
          qty: 1,
          image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80'
        }
      ];
    } catch (e) {
      this.items = [];
    }
    this.updateUI();
  },

  save() {
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(this.items));
    this.updateUI();
  },

  addItem(product) {
    const existingIndex = this.items.findIndex(
      item => item.id === product.id && item.color === product.color && item.size === product.size
    );

    if (existingIndex > -1) {
      this.items[existingIndex].qty += product.qty || 1;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        color: product.color || 'Sage',
        size: product.size || 'M',
        qty: product.qty || 1,
        image: product.image
      });
    }

    this.save();
    showToast(`Added "${product.name}" to your bag.`);
    openCartDrawer();
  },

  updateQty(index, newQty) {
    if (newQty <= 0) {
      this.removeItem(index);
    } else {
      this.items[index].qty = newQty;
      this.save();
    }
  },

  removeItem(index) {
    const removed = this.items[index];
    this.items.splice(index, 1);
    this.save();
    if (removed) {
      showToast(`Removed "${removed.name}" from bag.`);
    }
  },

  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  },

  getCount() {
    return this.items.reduce((sum, item) => sum + item.qty, 0);
  },

  updateUI() {
    // Update badge count
    const badges = document.querySelectorAll('.cart-count-badge');
    const totalCount = this.getCount();
    badges.forEach(b => {
      b.textContent = totalCount;
      b.style.display = totalCount > 0 ? 'flex' : 'none';
    });

    // Update Drawer list
    const cartList = document.getElementById('cart-drawer-items');
    const cartFooter = document.getElementById('cart-drawer-footer');
    const meterFill = document.getElementById('shipping-meter-fill');
    const meterText = document.getElementById('shipping-meter-text');
    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');

    if (!cartList) return;

    const total = this.getTotal();

    // Free shipping meter
    if (meterFill && meterText) {
      const remaining = FREE_SHIPPING_THRESHOLD - total;
      if (remaining <= 0) {
        meterFill.style.width = '100%';
        meterText.innerHTML = `✨ <strong>You qualify for Complimentary Shipping!</strong>`;
      } else {
        const pct = Math.min(100, (total / FREE_SHIPPING_THRESHOLD) * 100);
        meterFill.style.width = `${pct}%`;
        meterText.innerHTML = `Add <strong>$${remaining.toFixed(2)}</strong> more for Complimentary Shipping`;
      }
    }

    if (this.items.length === 0) {
      cartList.innerHTML = `
        <div class="cart-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <p style="font-weight: 600; margin-bottom: 8px;">Your shopping bag is empty</p>
          <p style="font-size: 0.8rem; margin-bottom: 16px;">Discover curated new arrivals crafted in tonal sage.</p>
          <a href="shop.html" class="btn btn-sage btn-sm" onclick="closeCartDrawer()">Explore Collection</a>
        </div>
      `;
      if (cartFooter) cartFooter.style.display = 'none';
    } else {
      if (cartFooter) cartFooter.style.display = 'flex';
      cartList.innerHTML = this.items.map((item, idx) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-info">
            <a href="product.html" class="cart-item-title">${item.name}</a>
            <div class="cart-item-meta">${item.color} / Size ${item.size}</div>
            <div class="cart-item-price">$${item.price}</div>
            <div class="cart-qty-control">
              <button class="qty-btn" onclick="CartState.updateQty(${idx}, ${item.qty - 1})">−</button>
              <span class="qty-input">${item.qty}</span>
              <button class="qty-btn" onclick="CartState.updateQty(${idx}, ${item.qty + 1})">+</button>
            </div>
          </div>
          <button class="cart-item-remove" onclick="CartState.removeItem(${idx})" aria-label="Remove item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      `).join('');

      if (subtotalEl) subtotalEl.textContent = `$${total.toFixed(2)}`;
      if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
    }
  }
};

// Wishlist Manager
const WishlistState = {
  items: ['prod-1', 'prod-3'],

  init() {
    try {
      const saved = localStorage.getItem(STORAGE_WISHLIST_KEY);
      if (saved) this.items = JSON.parse(saved);
    } catch(e) {}
    this.updateUI();
  },

  toggle(productId, productName) {
    const idx = this.items.indexOf(productId);
    if (idx > -1) {
      this.items.splice(idx, 1);
      showToast(`Removed from wishlist.`);
    } else {
      this.items.push(productId);
      showToast(`Saved "${productName || 'Item'}" to wishlist.`);
    }
    localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(this.items));
    this.updateUI();
  },

  has(productId) {
    return this.items.includes(productId);
  },

  updateUI() {
    const badge = document.getElementById('wishlist-count-badge');
    if (badge) {
      badge.textContent = this.items.length;
      badge.style.display = this.items.length > 0 ? 'flex' : 'none';
    }
    document.querySelectorAll('[data-wishlist-id]').forEach(btn => {
      const id = btn.getAttribute('data-wishlist-id');
      if (this.has(id)) {
        btn.classList.add('active');
        btn.querySelector('svg')?.setAttribute('fill', 'currentColor');
      } else {
        btn.classList.remove('active');
        btn.querySelector('svg')?.setAttribute('fill', 'none');
      }
    });
  }
};

// User Session Header Reflection
function updateHeaderAuthState() {
  const topBarLink = document.getElementById('top-bar-auth-link');
  const mobileAuthLink = document.getElementById('mobile-auth-link');
  const headerAccountBtn = document.getElementById('header-account-btn');

  try {
    const sessionData = localStorage.getItem(STORAGE_AUTH_SESSION_KEY);
    if (sessionData) {
      const session = JSON.parse(sessionData);
      const firstName = session.name ? session.name.split(' ')[0] : 'Member';
      
      if (topBarLink) {
        topBarLink.textContent = `Hi, ${firstName} (Account)`;
        topBarLink.href = 'auth.html';
      }
      if (mobileAuthLink) {
        mobileAuthLink.textContent = `👤 Hi, ${firstName} (Account)`;
      }
      if (headerAccountBtn) {
        headerAccountBtn.style.color = 'var(--color-sage-600)';
      }
    } else {
      if (topBarLink) {
        topBarLink.textContent = 'Join Atelier / Sign In';
        topBarLink.href = 'auth.html';
      }
      if (mobileAuthLink) {
        mobileAuthLink.textContent = '👤 My Account';
      }
      if (headerAccountBtn) {
        headerAccountBtn.style.color = '';
      }
    }
  } catch(e) {}
}

// Toast Notifications
function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Drawer Controls
function openCartDrawer() {
  document.getElementById('cart-drawer')?.classList.add('active');
  document.getElementById('drawer-overlay')?.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  document.getElementById('cart-drawer')?.classList.remove('active');
  document.getElementById('drawer-overlay')?.classList.remove('active');
  document.body.style.overflow = '';
}

function openMobileNav() {
  document.getElementById('mobile-nav-drawer')?.classList.add('active');
  document.getElementById('drawer-overlay')?.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
  document.getElementById('mobile-nav-drawer')?.classList.remove('active');
  document.getElementById('drawer-overlay')?.classList.remove('active');
  document.body.style.overflow = '';
}

function openSearchModal() {
  const modal = document.getElementById('search-modal');
  const overlay = document.getElementById('drawer-overlay');
  modal?.classList.add('active');
  overlay?.classList.add('active');
  document.getElementById('site-search-input')?.focus();
  document.body.style.overflow = 'hidden';
}

function closeSearchModal() {
  document.getElementById('search-modal')?.classList.remove('active');
  document.getElementById('drawer-overlay')?.classList.remove('active');
  document.body.style.overflow = '';
}

function openSizeGuideModal() {
  document.getElementById('size-guide-modal')?.classList.add('active');
  document.getElementById('drawer-overlay')?.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSizeGuideModal() {
  document.getElementById('size-guide-modal')?.classList.remove('active');
  document.getElementById('drawer-overlay')?.classList.remove('active');
  document.body.style.overflow = '';
}

// DOM Ready initialization
document.addEventListener('DOMContentLoaded', () => {
  CartState.init();
  WishlistState.init();
  updateHeaderAuthState();

  // Sticky header scroll behavior
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // Overlay click to close drawers
  document.getElementById('drawer-overlay')?.addEventListener('click', () => {
    closeCartDrawer();
    closeMobileNav();
    closeSearchModal();
    closeSizeGuideModal();
  });

  // Search shortcuts tag clicks
  document.querySelectorAll('.search-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      const q = tag.textContent.trim();
      window.location.href = `shop.html?search=${encodeURIComponent(q)}`;
    });
  });

  // Search input enter trigger
  const searchInput = document.getElementById('site-search-input');
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const q = searchInput.value.trim();
        if (q) {
          window.location.href = `shop.html?search=${encodeURIComponent(q)}`;
        }
      }
    });
  }

  // Footer mobile accordions
  document.querySelectorAll('.footer-col.accordion-col .footer-heading').forEach(head => {
    head.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        head.parentElement.classList.toggle('open');
      }
    });
  });

  // Newsletter form submissions
  document.querySelectorAll('.newsletter-form, .newsletter-form-wide, .footer-newsletter-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value) {
        showToast(`Thank you! You've joined the SÖL VIP Atelier.`);
        input.value = '';
      }
    });
  });
});
