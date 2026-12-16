# Yuvan's Andhra Kitchen

A React + Vite storefront for **Yuvan's Andhra Kitchen** (*"Traditional Taste. Homemade Love."*), showcasing homemade Andhra pickles, traditional podis, and Konaseema non-veg special pickles with weight-based pricing and WhatsApp order checkout.

## Tech Stack

- **Framework**: React 18 (`react`, `react-dom`)
- **Routing**: React Router v6 (`react-router-dom`)
- **Build Tool**: Vite 6 (`vite`, `@vitejs/plugin-react`)
- **Styling**: Tailwind CSS 3, PostCSS, Autoprefixer
- **Animations**: Framer Motion (`framer-motion`) and GSAP (`gsap` with `ScrollTrigger`)
- **Icons**: Lucide React (`lucide-react`)

## Features

- **Home Showcase (`/`)**: Cinematic intro, animated hero, rotating product showcase, curated catalog sections, GSAP scroll-triggered story section, trust highlights, and contact section.
- **Full Catalogue (`/catalog`)**: Filter by collection (`Traditional Pickles`, `Traditional Podis`, `Non-Veg Specials`), dietary preference (`Veg` / `Non-Veg`), and live search across product names, Telugu names, descriptions, and ingredients with URL query-parameter sync (`?category=...&q=...`).
- **Product Detail (`/product/:slug`)**: Multi-image gallery, weight variants (`250g`, `500g`, `1kg`) with INR pricing (`formatINR`), quantity controls, ingredients, pairing/storage notes, and related products.
- **Persistent Cart & Drawer**: Managed via `CartContext` and synced to `localStorage` (`yuvan_andhra_cart_v1`), automatically refreshing prices and images from `src/data/products.js`. Includes a slide-over cart drawer, toast notifications, and item search modal.
- **WhatsApp Checkout (`/cart`)**: Validates customer delivery details and generates a pre-filled `https://wa.me/...` order message via `buildWhatsAppOrderUrl`.
- **Reduced Motion Support**: Respects `prefers-reduced-motion` through `useMotionConfig` and CSS media queries.

## Project Structure

```text
pickles/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── public/
│   └── images/
│       ├── brand/
│       ├── gallery/
│       ├── nonveg/
│       ├── pickles/
│       ├── podis/
│       ├── hero-andhra-feast.jpg
│       └── our-story-kitchen.jpg
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── motion/
    │   │   ├── CinematicIntro.jsx
    │   │   ├── FloatingFoodImage.jsx
    │   │   ├── GoldOrbit.jsx
    │   │   ├── InfiniteMarquee.jsx
    │   │   ├── MagneticButton.jsx
    │   │   └── ScrollReveal.jsx
    │   ├── AnimatedHero.jsx
    │   ├── AnimatedProductCard.jsx
    │   ├── BrandLogo.jsx
    │   ├── CartDrawer.jsx
    │   ├── CartToast.jsx
    │   ├── CatalogSection.jsx
    │   ├── ContactSection.jsx
    │   ├── DietaryBadge.jsx
    │   ├── FloatingWhatsApp.jsx
    │   ├── Footer.jsx
    │   ├── OrnamentalDivider.jsx
    │   ├── ParallaxStory.jsx
    │   ├── PremiumNavbar.jsx
    │   ├── RotatingProductShowcase.jsx
    │   ├── SearchModal.jsx
    │   └── TrustSection.jsx
    ├── context/
    │   └── CartContext.jsx
    ├── data/
    │   └── products.js
    ├── hooks/
    │   └── useMotionConfig.js
    ├── pages/
    │   ├── CartPage.jsx
    │   ├── CatalogPage.jsx
    │   ├── HomePage.jsx
    │   └── ProductDetailPage.jsx
    └── utils/
        └── whatsapp.js
```

## Getting Started

### Prerequisites

- Node.js (with npm)

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Starts the Vite dev server (default: `http://localhost:5173/`).

> **Windows PowerShell note**: If running `npm` is blocked by PowerShell execution policy (`npm.ps1 cannot be loaded`), run `npm.cmd run dev` instead.

### Production Build & Preview

```bash
npm run build
npm run preview
```

`npm run build` outputs the production bundle to `dist/`.

## Customizing Products & Pricing

All brand details (`BRAND_INFO`), collections (`COLLECTIONS`), weight tiers (`WEIGHT_OPTIONS`), and the 29 catalogue items (`PRODUCTS` — 12 traditional pickles, 10 podis, and 7 non-veg specials) live in `src/data/products.js`. Update any product's `prices` object (`250g`, `500g`, `1kg`) or metadata directly there; product images are served from `public/images/`.
