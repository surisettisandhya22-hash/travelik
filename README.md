# TRAVELIK — Every Window Opens a New Adventure

A modern, cinematic, responsive travel agency web application built strictly with **HTML5, CSS3, Bootstrap 5, JavaScript (ES6+), and React.js**—featuring custom CSS3 choreography, `IntersectionObserver` scroll reveals, `requestAnimationFrame` motion, SVG animations, and an interactive HTML5 Canvas 3D Earth globe without external animation or UI libraries.

## Key Features

- **4-Page Architecture:** Seamless page transitions between **Home**, **Trips**, **About**, and **Contact** synced with URL hash routing and dynamic browser titles.
- **Upcoming Trips Countdown Strip:** Compact light-orange card directly below the navbar featuring the **Manali Trip** (`December 20, 2026`) with a live second-by-second countdown and instant WhatsApp booking.
- **Global WhatsApp Integration:** Fixed bottom-right `#25D366` WhatsApp button across every page plus context-aware pre-filled enquiry summaries (`https://wa.me/919999999999`).
- **Signature 3D Interactive Earth Globe:** Built from scratch on HTML5 Canvas with 3D spherical rotation, drag momentum, atmospheric rim glow, orbiting particles, glowing destination beacons, elevated great-circle flight arcs, animated airplanes, and interactive quick-popups.
- **Aircraft & Scenic Train Window Portal:** Toggle between First Class Aircraft and Panoramic Alpine Train views with an interactive blind-shade slider and destination horizon switcher.
- **Smart Search, Multi-Facet Filters & Currency Switcher:** Hero autocomplete search, Trips page region/duration/budget/sort filters, and live **USD `$` / INR `₹` / EUR `€`** conversion persisted in `localStorage`.
- **Editorial Motion & Accessibility:** Branded session preloader, word-by-word masked hero reveal, passing jetliner contrail, sticky 3-chapter storytelling, horizontal filmstrip photo gallery with keyboard-accessible lightbox, 3D tilt cards, magnetic CTAs, desktop precision cursor, FAQ accordion, and full `prefers-reduced-motion` support.

## Project Structure

```text
src/
├── components/   # Reusable UI, 3D Globe, Window Portal, Gallery, Modals, Navbar, Footer
├── data/         # Destinations, tour packages, world geography coordinates, FAQs, offers
├── hooks/        # IntersectionObserver scroll reveals, animated counters, 3D tilt & magnetic hooks
├── pages/        # HomePage, TripsPage, AboutPage, ContactPage
├── styles/       # Custom CSS3 design system and keyframe choreography
└── utils/        # Currency formatting utilities
```

## Available Scripts

```bash
npm start   # Run development server on http://localhost:3000
npm test    # Run Jest & React Testing Library test suite
npm run build # Build optimized production bundle into build/
```
