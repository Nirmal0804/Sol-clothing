# SÖL STUDIO — Editorial Women's E-Commerce Apparel

[![License: MIT](https://img.shields.io/badge/License-MIT-577C5B.svg)](LICENSE)
[![Status: Deploy-Ready](https://img.shields.io/badge/Status-Deploy--Ready-263829.svg)]()
[![Stack: Vanilla HTML/CSS/JS](https://img.shields.io/badge/Stack-Vanilla%20HTML%20%7C%20CSS%20%7C%20JS-9EBCA0.svg)]()

> A minimal, high-end 5-page e-commerce website with interactive client-side authentication and a 4-step checkout flow, designed for a sustainable women's clothing atelier. Blends editorial fashion typography with clean streetwear-retail architecture in a signature tonal sage palette.

---

## 🌿 Brand & Design System

- **Palette Hierarchy:** Bespoke 5-shade sage green tonal system (`#F3F7F2`, `#E2ECE0`, `#9EBCA0`, `#577C5B`, `#223224`) paired with warm cream background (`#FAF8F5`), near-black typography (`#111411`), and terracotta copper accent (`#C46243`).
- **Typography:** Bold uppercase display headings (`Syne`) with tight letter-spacing paired with modern body text (`Plus Jakarta Sans`).
- **Motion & Tickers:** Seamless infinite `@keyframes` marquee dividers with smooth hover pause.
- **Visuals:** High-impact editorial photography with dual-image hover flips and smooth transitions.

---

## 📑 Included Pages & Flow

| Page | File | Description |
| :--- | :--- | :--- |
| **Home** | [`index.html`](index.html) | Editorial split hero, category tiles, new arrivals, brand narrative split, style stories journal, Instagram community strip, VIP newsletter banner. |
| **Shop / Collection** | [`shop.html`](shop.html) | Multi-facet live filtering (Category, Size, Price slider, Fiber/Fabric), dynamic sorting, active filter tags, responsive catalog grid. |
| **Product Detail** | [`product.html`](product.html) | Multi-angle image gallery with thumbnail switcher & zoom, live color swatches, size buttons, accordions, verified customer reviews & review submission. |
| **About Us** | [`about.html`](about.html) | Alternating brand narrative, 3 pillar cards (Regenerative Sourcing, Fair Wage, Circular Lifecycle), sustainability metrics, atelier photo gallery. |
| **Contact & Concierge** | [`contact.html`](contact.html) | Validated inquiry form, flagship boutique info, custom-styled map embed, categorized FAQ accordion. |
| **Atelier Account / Auth** | [`auth.html`](auth.html) | Tabbed Sign In / Create Account forms with validation, duplicate email prevention, and logged-in account dashboard. |
| **Interactive Checkout** | [`checkout.html`](checkout.html) | 4-step checkout flow (Bag Review → Shipping → Payment → Order Confirmation) with sticky order summary calculations. |
| **Custom 404** | [`404.html`](404.html) | Styled fallback error page matching the site navigation. |

---

## ⚡ Key Front-End Features

1. **Persistent Cart & Wishlist:** Real-time state synchronization across all pages via browser `localStorage` (`CartState` and `WishlistState`).
2. **Slide-Out Cart Drawer:** Interactive bag drawer with dynamic free shipping progress bar calculation ($150 threshold), quantity steppers, item removal, and instant checkout routing.
3. **Interactive 4-Step Checkout:** 
   - **Step 1:** Bag review synchronized with cart; empty-state guard.
   - **Step 2:** Shipping address form with live required-field & email validation.
   - **Step 3:** Payment method selector (Credit Card with formatted inputs, PayPal demo, Apple Pay demo).
   - **Step 4:** Order confirmation screen with randomly generated Order ID and cart clearing.
4. **Client-Side Auth Simulation:** Demo registration and login stored locally (`sage_studio_session`), with dynamic header reflection (`Hi, [Name]`).
5. **Interactive Modals:** Search modal with trending tags, precision Size Guide modal with measurement table, and Customer Review submission modal.
6. **Zero Dependencies / Framework-Free:** Built with semantic HTML5, Vanilla CSS3 (Custom Properties & Grid/Flexbox), and modular ES6 JavaScript.

---

## 💡 Note for Portfolio Reviewers / Recruiters

> **Demonstration Architecture Notice:**
> This repository is a **front-end portfolio showcase project**. Authentication and checkout processes are implemented as client-side simulations using browser `localStorage` to showcase end-to-end user experience, state management, form validation, and responsive design without requiring a live backend or payment processor.

---

## 🚀 Deployment (Zero Build Step)

This static repository is 100% ready for deployment on any static hosting platform:

### Deploying to GitHub Pages
1. Push to the `main` branch.
2. Go to **Repository Settings** → **Pages**.
3. Under **Build and deployment** → **Source**, select **Deploy from a branch**.
4. Set branch to `main` and folder to `/(root)`.
5. Click **Save** — the live site will be generated in seconds.

### Deploying to Vercel / Netlify
- Import the repository directly. No build command or output directory is required (`root: ./`).

---

## 📁 Repository Structure

```
├── assets/
│   └── favicon.svg         # Bespoke sage-toned brand favicon
├── css/
│   ├── style.css           # Global tokens, header, footer, drawers, marquee
│   ├── home.css            # Home page layouts
│   ├── shop.css            # Shop filter sidebar & grid
│   ├── product.css         # Product detail gallery & reviews
│   ├── about.css           # Editorial story & sustainability cards
│   ├── contact.css         # Contact form & FAQ accordions
│   ├── auth.css            # Auth tabs & account profile view
│   └── checkout.css        # 4-step checkout & order summary sidebar
├── js/
│   ├── main.js             # Cart state, Wishlist, Drawers, Toast & Header scroll
│   ├── shop.js             # Product catalog dataset & dynamic filter/sort engine
│   ├── product.js          # PDP gallery switcher, variant selection & accordions
│   ├── contact.js          # Form validation & FAQ accordion
│   ├── auth.js             # Client-side demo registration, login & session
│   └── checkout.js         # 4-step checkout wizard & calculation engine
├── index.html              # Home Page
├── shop.html               # Shop & Collection Listing
├── product.html            # Product Detail Page (PDP)
├── about.html              # About Us & Brand Story
├── contact.html            # Contact & FAQ Page
├── auth.html               # Sign In / Sign Up & Account Dashboard
├── checkout.html           # 4-Step Checkout Flow
├── 404.html                # Custom 404 Page
└── README.md               # Documentation & Showcase Guide
```

---

© 2026 SÖL STUDIO. Designed & Built for Portfolio Showcase.
