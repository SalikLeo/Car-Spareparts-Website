# APEX PARTS — Car Spare Parts & OEM Spares Hub (US & UK)

[![React](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![Lenis](https://img.shields.io/badge/Lenis-Smooth%20Scroll-000000.svg)](https://github.com/darkroomengineering/lenis)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88ce02.svg)](https://github.com/greensock/gsap)

A launch-ready US & UK multi-brand car spare parts marketplace and dealer exchange. Unites genuine OEM and trusted OE replacement parts across **Toyota, Honda, Mercedes-Benz, BMW, Audi, Porsche, Nissan, Ford, Hyundai, Lexus, Volkswagen, and Subaru** in one clean storefront, paired with an Admin Control Center and configurable platform commission engine.

---

## Key Features

### 1. US & UK Dual-Market Experience
- **Region Switcher (`US` / `UK`) with Unified USD (`$`) Pricing**: All prices stay consistently in **USD (`$`)** across the storefront and Admin Portal, while switching between US (VIN/Plate, ZIP, Sales Tax) and UK (UK Reg Plate VRM, Postcode, VAT) lookup and delivery modes.
- **Vehicle Lookup & UK Reg Plate (VRM) / US VIN Finder**:
  - Match by **Year → Make → Model → Engine**.
  - Match by **UK Number Plate (VRM)** in UK mode or **VIN / License Plate** in US mode with instant 1-click sample lookups.
- **Saved Multi-Car Garage**: Switch between saved family or workshop vehicles in one click.

### 2. Storefront & Shopping Experience
- **Simple, Scannable Part Naming**: Clean, consumer-friendly product names (*Front Ceramic Brake Pads*, *Ignition Coil Pack (Set of 4)*, *Front Shock Absorber*, *Cabin Air Filter*) paired with local studio product photography (`/public/parts/*.jpg`).
- **Side-by-Side Part Comparison**: Compare up to 3 parts side-by-side across price, OEM number, grade, warranty, and ratings.
- **Saved Parts (Wishlist) & Live Order Tracking**: Bookmark parts for later and track any order across a 4-stage delivery timeline (`Confirmed` → `Picked & Packed` → `Dispatched` → `Delivered`).
- **Lenis + GSAP Motion Layer**: Synchronized smooth wheel scrolling (`lenis/react` driven via `gsap.ticker`) and restrained ScrollTrigger entrance choreography.

### 3. Admin Portal (`/admin`) & Commission Engine
- **Dedicated Routes**: Direct access at `/admin`, `/admin/brands`, `/admin/inventory`, `/admin/orders`, and `/admin/commission` (with Apache `.htaccess`, Netlify `_redirects`, `vercel.json`, and `/admin/index.html` fallback).
- **Configurable Platform Commission**:
  - Global rate setting (default **5%**, customizable via presets, slider, or direct input) + optional category overrides.
  - **Live Commission Simulator** previewing customer price, retained commission, and supplier payout.
- **Revenue Analytics & CSV Export**: Brand revenue breakdown chart, KPI overview, car brand management, stock adjustments, and one-click CSV ledger export.

---

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:5173/` for the storefront and `http://localhost:5173/admin` for the Admin Portal.
