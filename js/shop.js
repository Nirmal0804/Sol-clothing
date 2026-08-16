/**
 * SÖL / SAGE STUDIO - SHOP CATALOG & FILTER ENGINE
 */

const PRODUCTS = [
  {
    id: 'prod-1',
    name: 'The Structured Oversized Trench',
    category: 'Outerwear',
    price: 285,
    originalPrice: null,
    badge: 'Bestseller',
    badgeType: 'badge-new',
    colors: [
      { name: 'Sage Olive', hex: '#5D7A60' },
      { name: 'Deep Forest', hex: '#263829' },
      { name: 'Sand', hex: '#EAE6DD' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    material: 'Organic Cotton & Tencel',
    imgPrimary: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80',
    imgSecondary: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    isNew: true,
    isSale: false,
    popularity: 98
  },
  {
    id: 'prod-2',
    name: 'Satin Drape Maxi Slip Dress',
    category: 'Dresses',
    price: 195,
    originalPrice: 240,
    badge: 'Sale · 20% Off',
    badgeType: 'badge-sale',
    colors: [
      { name: 'Soft Sage', hex: '#9EBCA0' },
      { name: 'Cream', hex: '#FAF8F5' },
      { name: 'Noir', hex: '#111411' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    material: 'Silk Charmeuse',
    imgPrimary: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80',
    imgSecondary: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
    isNew: false,
    isSale: true,
    popularity: 92
  },
  {
    id: 'prod-3',
    name: 'Relaxed Ribbed Knit Polo',
    category: 'Tops',
    price: 135,
    originalPrice: null,
    badge: 'Organic',
    badgeType: 'badge-organic',
    colors: [
      { name: 'Light Sage', hex: '#C5D8C3' },
      { name: 'Oatmeal', hex: '#F3F1EB' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    material: 'Organic Merino & Linen',
    imgPrimary: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    imgSecondary: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80',
    isNew: true,
    isSale: false,
    popularity: 88
  },
  {
    id: 'prod-4',
    name: 'Tailored Wide-Leg Pleated Trouser',
    category: 'Bottoms',
    price: 210,
    originalPrice: null,
    badge: 'Editor Pick',
    badgeType: 'badge-new',
    colors: [
      { name: 'Olive Drab', hex: '#446347' },
      { name: 'Sage Tint', hex: '#EEF3ED' },
      { name: 'Charcoal', hex: '#2B302B' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    material: 'Virgin Wool Blend',
    imgPrimary: 'https://images.unsplash.com/photo-1508427953056-b00b8d78ebf5?auto=format&fit=crop&w=800&q=80',
    imgSecondary: 'https://images.unsplash.com/photo-1550614000-4895a10e1bfd?auto=format&fit=crop&w=800&q=80',
    isNew: true,
    isSale: false,
    popularity: 95
  },
  {
    id: 'prod-5',
    name: 'Cropped Sculpted Wool Blazer',
    category: 'Outerwear',
    price: 320,
    originalPrice: null,
    badge: 'Limited Run',
    badgeType: 'badge-new',
    colors: [
      { name: 'Dark Sage', hex: '#334A36' },
      { name: 'Ecru', hex: '#FAF8F5' }
    ],
    sizes: ['S', 'M', 'L'],
    material: '100% Regenerative Wool',
    imgPrimary: 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?auto=format&fit=crop&w=800&q=80',
    imgSecondary: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=800&q=80',
    isNew: true,
    isSale: false,
    popularity: 94
  },
  {
    id: 'prod-6',
    name: 'Asymmetric Linen Wrap Shirt',
    category: 'Tops',
    price: 160,
    originalPrice: 190,
    badge: 'Sale',
    badgeType: 'badge-sale',
    colors: [
      { name: 'Muted Sage', hex: '#7A9F7D' },
      { name: 'Raw White', hex: '#FFFFFF' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    material: 'French Flax Linen',
    imgPrimary: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
    imgSecondary: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80',
    isNew: false,
    isSale: true,
    popularity: 81
  },
  {
    id: 'prod-7',
    name: 'Fine Gauge Cashmere Crew',
    category: 'Tops',
    price: 245,
    originalPrice: null,
    badge: 'Signature',
    badgeType: 'badge-organic',
    colors: [
      { name: 'Forest Green', hex: '#223224' },
      { name: 'Pale Moss', hex: '#D8E2D7' },
      { name: 'Heather Stone', hex: '#DDD8D0' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    material: 'Grade-A Mongolian Cashmere',
    imgPrimary: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    imgSecondary: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    isNew: true,
    isSale: false,
    popularity: 97
  },
  {
    id: 'prod-8',
    name: 'Minimalist Minimalist Leather Hobo',
    category: 'Accessories',
    price: 295,
    originalPrice: null,
    badge: 'Artisanal',
    badgeType: 'badge-new',
    colors: [
      { name: 'Olive Tannin', hex: '#446347' },
      { name: 'Black', hex: '#111411' }
    ],
    sizes: ['One Size'],
    material: 'Vegetable-Tanned Calfskin',
    imgPrimary: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
    imgSecondary: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
    isNew: true,
    isSale: false,
    popularity: 90
  },
  {
    id: 'prod-9',
    name: 'Bias-Cut Silk Midi Skirt',
    category: 'Bottoms',
    price: 180,
    originalPrice: 220,
    badge: 'Sale',
    badgeType: 'badge-sale',
    colors: [
      { name: 'Sage Glaze', hex: '#9EBCA0' },
      { name: 'Champagne', hex: '#F3EFE6' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    material: '100% Mulberry Silk',
    imgPrimary: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80',
    imgSecondary: 'https://images.unsplash.com/photo-1508427953056-b00b8d78ebf5?auto=format&fit=crop&w=800&q=80',
    isNew: false,
    isSale: true,
    popularity: 84
  },
  {
    id: 'prod-10',
    name: 'Architectural Column Column Dress',
    category: 'Dresses',
    price: 260,
    originalPrice: null,
    badge: 'Runway',
    badgeType: 'badge-new',
    colors: [
      { name: 'Forest Noir', hex: '#1C291E' },
      { name: 'Clay Sage', hex: '#879D89' }
    ],
    sizes: ['S', 'M', 'L'],
    material: 'Structured Heavy Crepe',
    imgPrimary: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=800&q=80',
    imgSecondary: 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?auto=format&fit=crop&w=800&q=80',
    isNew: true,
    isSale: false,
    popularity: 89
  },
  {
    id: 'prod-11',
    name: 'Chunky Wool Beanie & Scarf Set',
    category: 'Accessories',
    price: 95,
    originalPrice: null,
    badge: 'Essential',
    badgeType: 'badge-organic',
    colors: [
      { name: 'Light Sage', hex: '#C5D8C3' },
      { name: 'Oat', hex: '#EAE6DD' }
    ],
    sizes: ['One Size'],
    material: 'Recycled Cashmere Blend',
    imgPrimary: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80',
    imgSecondary: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=800&q=80',
    isNew: false,
    isSale: false,
    popularity: 76
  },
  {
    id: 'prod-12',
    name: 'Cocoon Wool Car Coat in Moss',
    category: 'Outerwear',
    price: 380,
    originalPrice: 440,
    badge: 'Sale · Limited',
    badgeType: 'badge-sale',
    colors: [
      { name: 'Deep Olive', hex: '#263829' },
      { name: 'Oatmeal', hex: '#FAF8F5' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    material: 'Double-Faced Wool',
    imgPrimary: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80',
    imgSecondary: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80',
    isNew: true,
    isSale: true,
    popularity: 99
  }
];

// Active Filters State
const filterState = {
  categories: [],
  sizes: [],
  colors: [],
  materials: [],
  maxPrice: 450,
  sortBy: 'featured',
  searchQuery: ''
};

// Render Product Card HTML
function createProductCardHTML(p) {
  const isWishlisted = WishlistState.has(p.id);
  const colorDots = p.colors.map((c, i) => `
    <span class="swatch-dot ${i === 0 ? 'active' : ''}" style="background-color: ${c.hex};" title="${c.name}"></span>
  `).join('');

  return `
    <div class="product-card" data-category="${p.category}" data-price="${p.price}">
      <div class="product-image-wrap">
        <a href="product.html">
          <img src="${p.imgPrimary}" alt="${p.name}" class="product-img-primary" loading="lazy">
          <img src="${p.imgSecondary}" alt="${p.name}" class="product-img-secondary" loading="lazy">
        </a>
        <div class="product-badges">
          ${p.badge ? `<span class="badge ${p.badgeType}">${p.badge}</span>` : ''}
        </div>
        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" 
                data-wishlist-id="${p.id}" 
                onclick="WishlistState.toggle('${p.id}', '${p.name.replace(/'/g, "\\'")}')" 
                aria-label="Save to Wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <button class="product-quick-add" onclick="CartState.addItem({
          id: '${p.id}',
          name: '${p.name.replace(/'/g, "\\'")}',
          price: ${p.price},
          color: '${p.colors[0].name}',
          size: '${p.sizes[0]}',
          qty: 1,
          image: '${p.imgPrimary}'
        })">
          Quick Add to Bag +
        </button>
      </div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3 class="product-title"><a href="product.html">${p.name}</a></h3>
        <div class="product-price-row">
          <span class="price-current">$${p.price}</span>
          ${p.originalPrice ? `<span class="price-original">$${p.originalPrice}</span>` : ''}
        </div>
        <div class="product-swatches">
          ${colorDots}
        </div>
      </div>
    </div>
  `;
}

// Filter and Sort Engine
function applyFiltersAndSort() {
  const container = document.getElementById('shop-product-grid');
  const countLabel = document.getElementById('product-count-label');
  const activeChipsContainer = document.getElementById('active-filters-row');

  if (!container) return;

  let filtered = PRODUCTS.filter(p => {
    // Category match
    if (filterState.categories.length > 0 && !filterState.categories.includes(p.category)) {
      return false;
    }
    // Size match
    if (filterState.sizes.length > 0 && !p.sizes.some(s => filterState.sizes.includes(s))) {
      return false;
    }
    // Price match
    if (p.price > filterState.maxPrice) {
      return false;
    }
    // Material match
    if (filterState.materials.length > 0 && !filterState.materials.some(m => p.material.toLowerCase().includes(m.toLowerCase()))) {
      return false;
    }
    // Search query match
    if (filterState.searchQuery) {
      const q = filterState.searchQuery.toLowerCase();
      const match = p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.material.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  // Sort
  if (filterState.sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (filterState.sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (filterState.sortBy === 'newest') {
    filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  } else if (filterState.sortBy === 'popular') {
    filtered.sort((a, b) => b.popularity - a.popularity);
  }

  // Update Count
  if (countLabel) {
    countLabel.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} Styles`;
  }

  // Render Grid
  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 64px 20px;">
        <h3 style="font-size: 1.5rem; margin-bottom: 12px;">No styles match your active filters</h3>
        <p style="color: var(--color-muted); margin-bottom: 24px;">Try clearing some filters or searching for another keyword.</p>
        <button class="btn btn-primary" onclick="clearAllFilters()">Reset All Filters</button>
      </div>
    `;
  } else {
    container.innerHTML = filtered.map(createProductCardHTML).join('');
  }

  // Render Active Filter Chips
  if (activeChipsContainer) {
    const chips = [];
    filterState.categories.forEach(c => chips.push({ label: c, type: 'category', value: c }));
    filterState.sizes.forEach(s => chips.push({ label: `Size: ${s}`, type: 'size', value: s }));
    filterState.materials.forEach(m => chips.push({ label: m, type: 'material', value: m }));
    if (filterState.maxPrice < 450) {
      chips.push({ label: `Up to $${filterState.maxPrice}`, type: 'price', value: filterState.maxPrice });
    }
    if (filterState.searchQuery) {
      chips.push({ label: `Search: "${filterState.searchQuery}"`, type: 'search', value: filterState.searchQuery });
    }

    if (chips.length > 0) {
      activeChipsContainer.innerHTML = chips.map(chip => `
        <span class="filter-chip">
          ${chip.label}
          <span class="filter-chip-remove" onclick="removeFilterChip('${chip.type}', '${chip.value}')">×</span>
        </span>
      `).join('') + `<button class="clear-filters-btn" onclick="clearAllFilters()" style="margin-left: 8px;">Clear All</button>`;
      activeChipsContainer.style.display = 'flex';
    } else {
      activeChipsContainer.innerHTML = '';
      activeChipsContainer.style.display = 'none';
    }
  }
}

function removeFilterChip(type, value) {
  if (type === 'category') {
    filterState.categories = filterState.categories.filter(c => c !== value);
    const cb = document.querySelector(`input[data-filter-category="${value}"]`);
    if (cb) cb.checked = false;
  } else if (type === 'size') {
    filterState.sizes = filterState.sizes.filter(s => s !== value);
    document.querySelectorAll(`.size-pill[data-size="${value}"]`).forEach(p => p.classList.remove('active'));
  } else if (type === 'material') {
    filterState.materials = filterState.materials.filter(m => m !== value);
    const cb = document.querySelector(`input[data-filter-material="${value}"]`);
    if (cb) cb.checked = false;
  } else if (type === 'price') {
    filterState.maxPrice = 450;
    const slider = document.getElementById('price-slider');
    const valLabel = document.getElementById('price-slider-value');
    if (slider) slider.value = 450;
    if (valLabel) valLabel.textContent = '$450';
  } else if (type === 'search') {
    filterState.searchQuery = '';
  }
  applyFiltersAndSort();
}

function clearAllFilters() {
  filterState.categories = [];
  filterState.sizes = [];
  filterState.materials = [];
  filterState.maxPrice = 450;
  filterState.searchQuery = '';

  document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
  document.querySelectorAll('.size-pill').forEach(p => p.classList.remove('active'));

  const slider = document.getElementById('price-slider');
  const valLabel = document.getElementById('price-slider-value');
  if (slider) slider.value = 450;
  if (valLabel) valLabel.textContent = '$450';

  applyFiltersAndSort();
}

// Initial Shop Page Bindings
document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('shop-product-grid')) return;

  // Read URL query params (e.g. ?category=Outerwear or ?search=linen)
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get('category');
  const searchParam = params.get('search');

  if (catParam) {
    filterState.categories.push(catParam);
    const cb = document.querySelector(`input[data-filter-category="${catParam}"]`);
    if (cb) cb.checked = true;
  }

  if (searchParam) {
    filterState.searchQuery = searchParam;
  }

  // Bind Category Checkboxes
  document.querySelectorAll('input[data-filter-category]').forEach(cb => {
    cb.addEventListener('change', (e) => {
      const cat = e.target.getAttribute('data-filter-category');
      if (e.target.checked) {
        if (!filterState.categories.includes(cat)) filterState.categories.push(cat);
      } else {
        filterState.categories = filterState.categories.filter(c => c !== cat);
      }
      applyFiltersAndSort();
    });
  });

  // Bind Size Pills
  document.querySelectorAll('.size-pill[data-size]').forEach(pill => {
    pill.addEventListener('click', () => {
      const s = pill.getAttribute('data-size');
      pill.classList.toggle('active');
      if (pill.classList.contains('active')) {
        if (!filterState.sizes.includes(s)) filterState.sizes.push(s);
      } else {
        filterState.sizes = filterState.sizes.filter(item => item !== s);
      }
      applyFiltersAndSort();
    });
  });

  // Bind Material Checkboxes
  document.querySelectorAll('input[data-filter-material]').forEach(cb => {
    cb.addEventListener('change', (e) => {
      const mat = e.target.getAttribute('data-filter-material');
      if (e.target.checked) {
        if (!filterState.materials.includes(mat)) filterState.materials.push(mat);
      } else {
        filterState.materials = filterState.materials.filter(m => m !== mat);
      }
      applyFiltersAndSort();
    });
  });

  // Bind Price Range Slider
  const priceSlider = document.getElementById('price-slider');
  const priceSliderVal = document.getElementById('price-slider-value');
  if (priceSlider) {
    priceSlider.addEventListener('input', (e) => {
      filterState.maxPrice = parseInt(e.target.value, 10);
      if (priceSliderVal) priceSliderVal.textContent = `$${filterState.maxPrice}`;
      applyFiltersAndSort();
    });
  }

  // Bind Sort Dropdown
  const sortSelect = document.getElementById('shop-sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      filterState.sortBy = e.target.value;
      applyFiltersAndSort();
    });
  }

  // Mobile Filter Drawer Toggle
  const mobileFilterBtn = document.getElementById('mobile-filter-trigger');
  const mobileFilterDrawer = document.getElementById('mobile-filter-drawer');
  const mobileFilterClose = document.getElementById('mobile-filter-close');

  if (mobileFilterBtn && mobileFilterDrawer) {
    mobileFilterBtn.addEventListener('click', () => {
      mobileFilterDrawer.classList.add('active');
      document.getElementById('drawer-overlay')?.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
    mobileFilterClose?.addEventListener('click', () => {
      mobileFilterDrawer.classList.remove('active');
      document.getElementById('drawer-overlay')?.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // Initial render
  applyFiltersAndSort();
});
