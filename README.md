# Paradise Nursery

**Paradise Nursery** (*Where Green Meets Serenity*) is an interactive React and Redux Toolkit e-commerce storefront for browsing and purchasing curated indoor houseplants.

## Features

- **Landing Page (`src/App.jsx` & `src/AboutUs.jsx`)**: Full-viewport dark greenhouse hero with company overview, mission statement, and a **Get Started** call-to-action.
- **Categorized Plant Catalog (`src/ProductList.jsx`)**: Browse 18 unique houseplants across three categories (*Air Purifying Plants*, *Aromatic Fragrant Plants*, and *Low Maintenance Plants*) with thumbnails, descriptions, pricing, and stateful **Add to Cart** buttons that disable once added.
- **Redux Cart Management (`src/CartSlice.jsx` & `src/store.js`)**: Centralized Redux Toolkit slice implementing `addItem`, `removeItem`, and `updateQuantity` actions with live item counts in the shared navigation bar.
- **Shopping Cart View (`src/CartItem.jsx`)**: Displays total cart amount, per-plant subtotals, `+` / `-` quantity controls, item deletion, **Continue Shopping**, and a **Checkout** action with a `"Coming Soon"` status notice.

## Tech Stack

- React 19 + Vite 8
- Redux Toolkit (`@reduxjs/toolkit`) & React-Redux (`react-redux`)
- GitHub Pages deployment (`gh-pages`)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the local development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## GitHub Pages Deployment

- **Repository**: https://github.com/Qasimabbasi786/paradise-nursery
- **Live URL**: https://qasimabbasi786.github.io/paradise-nursery

`package.json` is configured with `"homepage": "https://qasimabbasi786.github.io/paradise-nursery"` and `vite.config.js` sets `base: '/paradise-nursery/'`. To build and publish the `dist/` bundle to the `gh-pages` branch, run:

```bash
npm run deploy
```

## Author

Muhammad Qasim
