/**
 * SÖL / SAGE STUDIO - PRODUCT DETAIL PAGE (PDP) LOGIC
 */

document.addEventListener('DOMContentLoaded', () => {
  // Current Selected Variant State
  const currentProduct = {
    id: 'prod-1',
    name: 'The Structured Oversized Trench',
    price: 285,
    color: 'Sage Olive',
    size: 'M',
    qty: 1,
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80'
  };

  // Thumbnail Gallery Switcher
  const mainImage = document.getElementById('pdp-main-img');
  const thumbs = document.querySelectorAll('.pdp-thumb');

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const newSrc = thumb.getAttribute('data-img-src');
      if (mainImage && newSrc) {
        mainImage.style.opacity = '0';
        setTimeout(() => {
          mainImage.src = newSrc;
          mainImage.style.opacity = '1';
        }, 150);
      }
    });
  });

  // Color Swatch Selection
  const colorSwatches = document.querySelectorAll('.pdp-color-swatch');
  const colorLabel = document.getElementById('selected-color-name');

  colorSwatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      colorSwatches.forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');
      const colorName = swatch.getAttribute('data-color-name');
      currentProduct.color = colorName;
      if (colorLabel) colorLabel.textContent = colorName;

      // Optional swatch image swap
      const swatchImg = swatch.getAttribute('data-swatch-img');
      if (swatchImg && mainImage) {
        mainImage.src = swatchImg;
      }
    });
  });

  // Size Button Selection
  const sizeButtons = document.querySelectorAll('.pdp-size-buttons .size-btn');
  const sizeLabel = document.getElementById('selected-size-name');

  sizeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('disabled')) return;
      sizeButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const sizeVal = btn.getAttribute('data-size');
      currentProduct.size = sizeVal;
      if (sizeLabel) sizeLabel.textContent = sizeVal;
    });
  });

  // Quantity Stepper
  const qtyInput = document.getElementById('pdp-qty-input');
  const qtyMinus = document.getElementById('pdp-qty-minus');
  const qtyPlus = document.getElementById('pdp-qty-plus');

  if (qtyMinus && qtyPlus && qtyInput) {
    qtyMinus.addEventListener('click', () => {
      let val = parseInt(qtyInput.value, 10) || 1;
      if (val > 1) {
        val -= 1;
        qtyInput.value = val;
        currentProduct.qty = val;
      }
    });

    qtyPlus.addEventListener('click', () => {
      let val = parseInt(qtyInput.value, 10) || 1;
      if (val < 10) {
        val += 1;
        qtyInput.value = val;
        currentProduct.qty = val;
      }
    });

    qtyInput.addEventListener('change', () => {
      let val = parseInt(qtyInput.value, 10) || 1;
      if (val < 1) val = 1;
      if (val > 10) val = 10;
      qtyInput.value = val;
      currentProduct.qty = val;
    });
  }

  // Add to Bag Button
  const addToBagBtn = document.getElementById('pdp-add-to-bag');
  if (addToBagBtn) {
    addToBagBtn.addEventListener('click', () => {
      CartState.addItem({
        id: currentProduct.id,
        name: currentProduct.name,
        price: currentProduct.price,
        color: currentProduct.color,
        size: currentProduct.size,
        qty: currentProduct.qty,
        image: currentProduct.image
      });
    });
  }

  // PDP Wishlist Toggle
  const pdpWishlistBtn = document.getElementById('pdp-wishlist-toggle');
  if (pdpWishlistBtn) {
    if (WishlistState.has(currentProduct.id)) {
      pdpWishlistBtn.classList.add('active');
    }
    pdpWishlistBtn.addEventListener('click', () => {
      WishlistState.toggle(currentProduct.id, currentProduct.name);
      pdpWishlistBtn.classList.toggle('active', WishlistState.has(currentProduct.id));
    });
  }

  // Product Detail Accordions
  document.querySelectorAll('.accordion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.accordion-item');
      const content = item.querySelector('.accordion-content');
      const isOpen = item.classList.contains('active');

      // Close other accordions in the group
      item.closest('.accordion-wrapper')?.querySelectorAll('.accordion-item').forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
          const otherContent = other.querySelector('.accordion-content');
          if (otherContent) otherContent.style.maxHeight = null;
        }
      });

      if (isOpen) {
        item.classList.remove('active');
        content.style.maxHeight = null;
      } else {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // Open first accordion by default
  const firstAccordion = document.querySelector('.accordion-item');
  if (firstAccordion) {
    firstAccordion.classList.add('active');
    const firstContent = firstAccordion.querySelector('.accordion-content');
    if (firstContent) firstContent.style.maxHeight = firstContent.scrollHeight + 'px';
  }

  // Reviews Modal / Write Review form
  const writeReviewBtn = document.getElementById('write-review-btn');
  const reviewModal = document.getElementById('review-modal');
  const reviewModalClose = document.getElementById('review-modal-close');
  const reviewForm = document.getElementById('review-form');

  if (writeReviewBtn && reviewModal) {
    writeReviewBtn.addEventListener('click', () => {
      reviewModal.classList.add('active');
      document.getElementById('drawer-overlay')?.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
    reviewModalClose?.addEventListener('click', () => {
      reviewModal.classList.remove('active');
      document.getElementById('drawer-overlay')?.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      reviewModal.classList.remove('active');
      document.getElementById('drawer-overlay')?.classList.remove('active');
      document.body.style.overflow = '';
      showToast('Thank you for sharing your feedback!');
      reviewForm.reset();
    });
  }
});
