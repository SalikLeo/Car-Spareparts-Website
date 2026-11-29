# APEX PARTS HUB — Multi-Brand Automotive Spare Parts & OEM Exchange

[![React](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff.svg)](https://vitejs.dev/)

A centralized multi-brand automotive spare parts platform and dealer exchange. Designed as a universal hub uniting original equipment manufacturer (OEM) and Tier-1 certified parts across all major automobile companies (**Toyota, Honda, Mercedes-Benz, BMW, Audi, Porsche, Nissan, Ford, Hyundai, Lexus, Volkswagen, Subaru**).

Built according to the craft, human-made UI standards of [unslop](https://github.com/heydamir/unslop) and the design intelligence guidelines of [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill).

---

## 🌟 Key Features

### 1. Unified Multi-Brand Automotive Hub
- **Universal Make Directory**: Comprehensive catalog uniting all major global automobile manufacturers in one place so users never have to search multiple fragmented websites.
- **Central Vehicle Specification Engine ("The Garage")**:
  - Filter by **Year $\rightarrow$ Make $\rightarrow$ Model $\rightarrow$ Engine/Trim** or direct **17-character VIN decoder**.
  - **100% Guaranteed Fitment Verification**: Real-time compatibility checks against each part's engineering specifications.
  - **"Show ONLY 100% Guaranteed Fits"** sidebar toggle for zero-guesswork shopping.

### 2. Administrative Control Center & Platform Monetization
- **Configurable Commission Engine**:
  - Set global platform take rate (e.g. **5%**, **8%**, **10%**, or custom percentage).
  - **Live Interactive Commission Simulator**: Instant calculation preview for gross sales, platform fee, and supplier payouts.
  - Optional category-specific commission overrides (e.g. Engine 6%, Brakes 5%, Transmission 6%).
  - Payout threshold rules and automated settlement schedules.
- **Automobile Companies Manager**: Add new makes (e.g., Mazda, Volvo, Chevrolet), edit origin countries, manage supported models, toggle storefront visibility, or remove.
- **Parts Inventory Manager**: Full catalog search, OEM cross-reference editing, price management, and inline stock counters (`+` / `-`).
- **Orders & Commission Ledger**: Transaction audit log detailing buyer info, matched vehicle, gross total, applied commission %, platform revenue captured, supplier payout, and fulfillment status.

### 3. Precision Engineering Storefront & Checkout
- **Component Systems Navigation**: Direct filtering for Brakes & Rotors, Engine & Drivetrain, Suspension & Steering, Ignition & Electrical, Cooling & AC, Filters, Transmission, and Body/Lights.
- **Factory Specification Sheets**: Detailed modal with technical tolerances, friction material, torque specs, OEM interchange codes, and vehicle application tables.
- **Slide-Over Cart & Express Checkout**:
  - Dynamic free shipping meter ($150 threshold).
  - Multi-method checkout (Credit/Debit, Commercial Wire, Cash on Delivery).
  - Automatic platform commission recording into local storage and admin ledger.

---

## 🎨 Design System & Aesthetics

- **Non-AI Slop**: No generic purple/violet gradients, no bloated blurred drop-shadows, and no cartoonish icons.
- **Industrial Precision Palette**:
  - Carbon slate background (`#090D16`)
  - Crisp light work surface (`#F8FAFC` & `#FFFFFF`)
  - Precision Racing Orange (`#EA580C`) and Emerald (`#059669`) status indicators
- **Dual Typography**:
  - **Inter** for clean readability across UI controls and labels.
  - **JetBrains Mono** for OEM part numbers, SKUs, tolerances, and financial ledger figures.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/SalikLeo/Car-Spareparts-Website.git

# Navigate into the project directory
cd Car-Spareparts-Website

# Install dependencies
npm install

# Start the local development server
npm run dev
```

Visit `http://localhost:5173/` in your browser.

### Building for Production

```bash
npm run build
```

The production-ready assets will be generated in the `dist/` directory.

---

## 📂 Project Architecture

```
├── src/
│   ├── components/
│   │   ├── admin/
│   │   │   ├── AdminBrands.tsx        # Automobile companies management
│   │   │   ├── AdminInventory.tsx     # Spare parts catalog & stock manager
│   │   │   ├── AdminLayout.tsx        # Admin navigation & tab switcher
│   │   │   ├── AdminOrders.tsx        # Transaction & commission ledger
│   │   │   ├── AdminOverview.tsx      # Financial dashboard & GMV metrics
│   │   │   └── AdminSettings.tsx      # Commission rate manager & live calculator
│   │   ├── BrandGrid.tsx              # Clickable multi-brand directory
│   │   ├── CartDrawer.tsx             # Slide-over cart with freight meter
│   │   ├── CatalogSection.tsx         # Faceted filters & parts grid
│   │   ├── CheckoutModal.tsx          # Order placement with commission calculation
│   │   ├── Footer.tsx                 # Guarantees & manufacturer index
│   │   ├── Navbar.tsx                 # Header with search, garage dropdown & admin switch
│   │   ├── PartCard.tsx               # High-density OEM part card
│   │   ├── PartDetailModal.tsx        # Factory specification sheet modal
│   │   └── VehicleMatcher.tsx         # Year/Make/Model matcher & VIN decoder
│   ├── context/
│   │   └── AppContext.tsx             # State & persistent localStorage layer
│   ├── data/
│   │   └── initialData.ts             # Realistic OEM parts, brands & initial orders
│   ├── types/
│   │   └── index.ts                   # TypeScript interfaces
│   ├── App.tsx                        # Main application root
│   ├── index.css                      # Tailwind base & precision scrollbars
│   └── main.tsx
├── tailwind.config.js                 # Precision design tokens
└── package.json
```

---

## 📄 License

This project is licensed under the MIT License.
