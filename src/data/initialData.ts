import type { CarBrand, SparePart, Order, CommissionSettings } from '../types';

export const INITIAL_BRANDS: CarBrand[] = [
  {
    id: 'toyota',
    name: 'Toyota',
    slug: 'toyota',
    country: 'Japan',
    logo: '/parts/brake-pads.jpg',
    founded: 1937,
    featured: true,
    active: true,
    models: ['Camry', 'Corolla', 'RAV4', 'Land Cruiser', 'Highlander', 'Supra', 'Tacoma', 'Yaris'],
    description: 'Genuine OEM and Tier-1 replacement parts for all Toyota sedans, hybrids, SUVs, and trucks.',
    tier: 'Popular',
  },
  {
    id: 'honda',
    name: 'Honda',
    slug: 'honda',
    country: 'Japan',
    logo: '/parts/brake-rotor.jpg',
    founded: 1948,
    featured: true,
    active: true,
    models: ['Civic', 'Accord', 'CR-V', 'HR-V', 'Pilot', 'Jazz / Fit', 'S2000', 'Odyssey'],
    description: 'Factory-spec engine, braking, and suspension components for Honda petrol and hybrid models.',
    tier: 'Popular',
  },
  {
    id: 'mercedes',
    name: 'Mercedes-Benz',
    slug: 'mercedes',
    country: 'Germany',
    logo: '/parts/shock-absorber.jpg',
    founded: 1926,
    featured: true,
    active: true,
    models: ['C-Class', 'E-Class', 'S-Class', 'A-Class', 'GLC', 'GLE', 'G-Class', 'AMG GT'],
    description: 'German OEM and approved aftermarket parts for C-Class, E-Class, SUV, and AMG vehicles.',
    tier: 'Luxury',
  },
  {
    id: 'bmw',
    name: 'BMW',
    slug: 'bmw',
    country: 'Germany',
    logo: '/parts/engine-parts.jpg',
    founded: 1916,
    featured: true,
    active: true,
    models: ['3 Series', '5 Series', '7 Series', '1 Series', 'M3', 'M5', 'X3', 'X5'],
    description: 'Precision cooling, drivetrain, suspension, and brake components for BMW F- and G-chassis.',
    tier: 'Luxury',
  },
  {
    id: 'audi',
    name: 'Audi',
    slug: 'audi',
    country: 'Germany',
    logo: '/parts/ignition-coils.jpg',
    founded: 1909,
    featured: true,
    active: true,
    models: ['A3', 'A4', 'A6', 'A8', 'Q5', 'Q7', 'RS6', 'S4'],
    description: 'OEM TFSI, TDI, and quattro replacement parts backed by a 2-year fitment guarantee.',
    tier: 'Luxury',
  },
  {
    id: 'porsche',
    name: 'Porsche',
    slug: 'porsche',
    country: 'Germany',
    logo: '/parts/brake-rotor.jpg',
    founded: 1931,
    featured: true,
    active: true,
    models: ['911', 'Cayman', 'Boxster', 'Panamera', 'Cayenne', 'Macan', 'Taycan'],
    description: 'Track-tested OEM and motorsport braking, service, and chassis parts for Porsche models.',
    tier: 'Performance',
  },
  {
    id: 'nissan',
    name: 'Nissan',
    slug: 'nissan',
    country: 'Japan',
    logo: '/parts/ignition-coils.jpg',
    founded: 1933,
    featured: true,
    active: true,
    models: ['Qashqai', 'Altima', 'Sentra', 'GT-R', '370Z', 'X-Trail', 'Patrol', 'Pathfinder'],
    description: 'Direct-fit sensors, cooling units, and service kits for Nissan cars, crossovers, and 4x4s.',
    tier: 'Popular',
  },
  {
    id: 'ford',
    name: 'Ford',
    slug: 'ford',
    country: 'USA / UK',
    logo: '/parts/engine-parts.jpg',
    founded: 1903,
    featured: true,
    active: true,
    models: ['F-150', 'Mustang', 'Focus', 'Fiesta', 'Explorer', 'Ranger', 'Bronco', 'Puma'],
    description: 'Motorcraft OEM and European Ford components for US trucks and UK hatchbacks.',
    tier: 'Popular',
  },
  {
    id: 'hyundai',
    name: 'Hyundai',
    slug: 'hyundai',
    country: 'South Korea',
    logo: '/parts/filter-kit.jpg',
    founded: 1967,
    featured: false,
    active: true,
    models: ['Elantra', 'Sonata', 'Tucson', 'Santa Fe', 'i20', 'i30', 'Ioniq 5'],
    description: 'Factory-grade filters, brake kits, and service items for Hyundai petrol, hybrid, and EV lines.',
    tier: 'Popular',
  },
  {
    id: 'lexus',
    name: 'Lexus',
    slug: 'lexus',
    country: 'Japan',
    logo: '/parts/shock-absorber.jpg',
    founded: 1989,
    featured: false,
    active: true,
    models: ['IS350', 'ES350', 'RX350', 'NX300', 'GX460', 'LX600', 'LC500'],
    description: 'Quiet-ride OEM dampers, ceramic brakes, and hybrid maintenance parts for Lexus vehicles.',
    tier: 'Luxury',
  },
  {
    id: 'volkswagen',
    name: 'Volkswagen',
    slug: 'volkswagen',
    country: 'Germany',
    logo: '/parts/filter-kit.jpg',
    founded: 1937,
    featured: false,
    active: true,
    models: ['Golf', 'Golf GTI', 'Polo', 'Passat', 'Tiguan', 'Jetta', 'Touareg'],
    description: 'VW Group genuine and OE parts for Golf, Polo, Passat, and Tiguan TSI/TDI platforms.',
    tier: 'Popular',
  },
  {
    id: 'subaru',
    name: 'Subaru',
    slug: 'subaru',
    country: 'Japan',
    logo: '/parts/engine-parts.jpg',
    founded: 1953,
    featured: false,
    active: true,
    models: ['WRX STI', 'Forester', 'Outback', 'Impreza', 'BRZ', 'Crosstrek'],
    description: 'Boxer engine timing kits, AWD hubs, and braking hardware engineered for Subaru vehicles.',
    tier: 'Popular',
  },
];

export const INITIAL_PARTS: SparePart[] = [
  // TOYOTA
  {
    id: 'part-ty-01',
    title: 'Front Ceramic Brake Pads',
    brandId: 'toyota',
    brandName: 'Toyota',
    partManufacturer: 'Akebono',
    oemNumber: '04465-33470',
    sku: 'AKB-1210',
    category: 'Brakes & Rotors',
    condition: 'Genuine OEM',
    price: 68.50,
    originalPrice: 85.00,
    stock: 42,
    rating: 4.9,
    reviewCount: 128,
    image: '/parts/brake-pads.jpg',
    shortDescription: 'Low-dust ceramic front brake pads with pre-fitted anti-squeal shims for quiet daily stopping.',
    features: [
      'Low-dust ceramic compound keeps alloy wheels clean',
      'Pre-installed stainless steel backing shims',
      'Direct factory fit with zero caliper modifications',
      'Acoustic wear indicator included'
    ],
    specifications: {
      'Material': 'Ceramic',
      'Axle Position': 'Front (Left & Right)',
      'Pad Thickness': '17.2 mm',
      'Wear Sensor': 'Included',
      'Origin': 'Japan'
    },
    compatibleVehicles: [
      { make: 'Toyota', model: 'Camry', years: '2018 - 2025', engine: '2.5L / 3.5L / Hybrid' },
      { make: 'Toyota', model: 'RAV4', years: '2019 - 2025', engine: '2.5L / Hybrid' },
      { make: 'Toyota', model: 'Highlander', years: '2020 - 2025', engine: '3.5L V6' },
      { make: 'Lexus', model: 'ES350', years: '2019 - 2025', engine: '3.5L V6' }
    ],
    weightKg: 2.1,
    warrantyMonths: 24,
    supplierName: 'Nagoya OEM Distribution',
    shipsInDays: 1,
    isPopular: true
  },
  {
    id: 'part-ty-02',
    title: 'Ignition Coil Pack (Set of 4)',
    brandId: 'toyota',
    brandName: 'Toyota',
    partManufacturer: 'Denso',
    oemNumber: '90919-02258',
    sku: 'DNS-4912',
    category: 'Electrical & Ignition',
    condition: 'Genuine OEM',
    price: 164.00,
    originalPrice: 198.00,
    stock: 18,
    rating: 5.0,
    reviewCount: 94,
    image: '/parts/ignition-coils.jpg',
    shortDescription: 'Matched set of 4 direct ignition coils for smooth idle, crisp throttle response, and clean fuel burn.',
    features: [
      'Factory OE Denso specification for Toyota 4-cylinder engines',
      'Heat-resistant epoxy housing prevents misfires',
      'Plug-and-play 4-pin waterproof connector',
      'Includes 4 coils to replace the full bank at once'
    ],
    specifications: {
      'Pack Quantity': '4 Coils',
      'Connector': '4-Pin Sealed',
      'Peak Output': '35,000 V',
      'Origin': 'Japan'
    },
    compatibleVehicles: [
      { make: 'Toyota', model: 'Corolla', years: '2014 - 2024', engine: '1.8L / 2.0L' },
      { make: 'Toyota', model: 'Yaris', years: '2016 - 2023', engine: '1.5L' },
      { make: 'Toyota', model: 'Camry', years: '2015 - 2021', engine: '2.5L' }
    ],
    weightKg: 1.4,
    warrantyMonths: 36,
    supplierName: 'Nagoya OEM Distribution',
    shipsInDays: 1,
    isPopular: true
  },
  {
    id: 'part-ty-03',
    title: 'Water Pump & Thermostat Kit',
    brandId: 'toyota',
    brandName: 'Toyota',
    partManufacturer: 'Aisin',
    oemNumber: '16100-39466',
    sku: 'ASN-802',
    category: 'Cooling & Heating',
    condition: 'OE Replacement',
    price: 129.00,
    originalPrice: 155.00,
    stock: 14,
    rating: 4.8,
    reviewCount: 47,
    image: '/parts/engine-parts.jpg',
    shortDescription: 'Die-cast aluminum coolant pump with factory gasket and matched thermostat for reliable engine cooling.',
    features: [
      'Cast aluminum housing resists corrosion',
      'Ceramic mechanical seal prevents coolant leaks',
      'Includes multi-layer steel gasket',
      'Thermostat calibrated to 82°C'
    ],
    specifications: {
      'Housing': 'Die-Cast Aluminum',
      'Gasket Included': 'Yes (MLS)',
      'Drive Type': 'Serpentine Belt',
      'Opening Temp': '82°C'
    },
    compatibleVehicles: [
      { make: 'Toyota', model: 'Land Cruiser', years: '2008 - 2021', engine: '5.7L V8' },
      { make: 'Toyota', model: 'Tacoma', years: '2016 - 2024', engine: '3.5L V6' },
      { make: 'Lexus', model: 'LX600', years: '2015 - 2022', engine: '5.7L V8' }
    ],
    weightKg: 3.8,
    warrantyMonths: 24,
    supplierName: 'Pacific OEM Depot',
    shipsInDays: 2
  },

  // HONDA
  {
    id: 'part-hn-01',
    title: 'Front Vented Brake Rotors (Pair)',
    brandId: 'honda',
    brandName: 'Honda',
    partManufacturer: 'Brembo',
    oemNumber: '45251-T2F-A01',
    sku: 'BRM-7611',
    category: 'Brakes & Rotors',
    condition: 'OE Replacement',
    price: 138.00,
    originalPrice: 169.00,
    stock: 26,
    rating: 4.9,
    reviewCount: 88,
    image: '/parts/brake-rotor.jpg',
    shortDescription: 'Rust-resistant UV-coated front brake discs engineered for smooth braking and fast heat cooling.',
    features: [
      'Protective UV anti-rust finish on hub and vanes',
      'High-carbon iron reduces brake noise and vibration',
      'Internal cooling vents prevent brake fade',
      'Sold as a matched axle pair (Left & Right)'
    ],
    specifications: {
      'Disc Type': 'Vented High-Carbon',
      'Diameter': '293 mm',
      'Stud Pattern': '5 x 114.3 mm',
      'Min Thickness': '23.0 mm'
    },
    compatibleVehicles: [
      { make: 'Honda', model: 'Civic', years: '2016 - 2025', engine: '1.5L Turbo / 2.0L' },
      { make: 'Honda', model: 'Accord', years: '2013 - 2024', engine: '1.5L / 2.4L' },
      { make: 'Honda', model: 'CR-V', years: '2017 - 2025', engine: '1.5L Turbo / Hybrid' }
    ],
    weightKg: 14.2,
    warrantyMonths: 24,
    supplierName: 'Tokyo Auto Logistics',
    shipsInDays: 1,
    isPopular: true
  },
  {
    id: 'part-hn-02',
    title: 'Iridium Spark Plugs (Set of 4)',
    brandId: 'honda',
    brandName: 'Honda',
    partManufacturer: 'NGK',
    oemNumber: '12290-59B-003',
    sku: 'NGK-8840',
    category: 'Electrical & Ignition',
    condition: 'Genuine OEM',
    price: 54.00,
    originalPrice: 66.00,
    stock: 65,
    rating: 5.0,
    reviewCount: 210,
    image: '/parts/ignition-coils.jpg',
    shortDescription: 'Pre-gapped fine-wire iridium spark plugs delivering cleaner cold starts and up to 100k mile service life.',
    features: [
      'Laser-welded 0.6 mm iridium center tip',
      'Pre-gapped at 0.75 mm for immediate install',
      'Improves fuel economy and cold-start reliability',
      'Anti-corrosion trivalent thread plating'
    ],
    specifications: {
      'Set Size': '4 Spark Plugs',
      'Electrode': 'Iridium / Platinum',
      'Thread Size': '12 mm',
      'Gap': '0.75 mm Pre-Gapped'
    },
    compatibleVehicles: [
      { make: 'Honda', model: 'Civic', years: '2017 - 2025', engine: '1.5L Turbo / 2.0L' },
      { make: 'Honda', model: 'Accord', years: '2018 - 2024', engine: '2.0L Turbo' },
      { make: 'Honda', model: 'CR-V', years: '2018 - 2025', engine: '1.5L Turbo' }
    ],
    weightKg: 0.3,
    warrantyMonths: 36,
    supplierName: 'Tokyo Auto Logistics',
    shipsInDays: 1,
    isPopular: true
  },

  // MERCEDES-BENZ
  {
    id: 'part-mb-01',
    title: 'Front Shock Absorber',
    brandId: 'mercedes',
    brandName: 'Mercedes-Benz',
    partManufacturer: 'Bilstein',
    oemNumber: '205-320-03-30',
    sku: 'BIL-7514',
    category: 'Suspension & Steering',
    condition: 'OE Replacement',
    price: 219.00,
    originalPrice: 265.00,
    stock: 12,
    rating: 4.9,
    reviewCount: 62,
    image: '/parts/shock-absorber.jpg',
    shortDescription: 'Gas-pressurized front damper built to restore factory ride comfort and crisp highway stability.',
    features: [
      'Matches factory Stuttgart damping valving',
      'Chrome-plated piston rod resists stone chips',
      'Consistent ride control under heavy loads',
      'Fits left or right front corner'
    ],
    specifications: {
      'Type': 'Gas Monotube Damper',
      'Position': 'Front Left / Right',
      'Compressed Length': '380 mm',
      'Extended Length': '540 mm'
    },
    compatibleVehicles: [
      { make: 'Mercedes-Benz', model: 'C-Class', years: '2015 - 2022', engine: 'W205 C200 / C300' },
      { make: 'Mercedes-Benz', model: 'E-Class', years: '2017 - 2024', engine: 'W213 E300 / E450' },
      { make: 'Mercedes-Benz', model: 'GLC', years: '2016 - 2023', engine: 'X253 2.0L' }
    ],
    weightKg: 5.6,
    warrantyMonths: 36,
    supplierName: 'Stuttgart Euro Depot',
    shipsInDays: 1,
    isPopular: true
  },
  {
    id: 'part-mb-02',
    title: 'Cabin Air Filter (Activated Carbon)',
    brandId: 'mercedes',
    brandName: 'Mercedes-Benz',
    partManufacturer: 'Mann-Filter',
    oemNumber: '166-830-02-18',
    sku: 'MAN-26023',
    category: 'Filters & Service',
    condition: 'Genuine OEM',
    price: 46.50,
    originalPrice: 58.00,
    stock: 31,
    rating: 4.9,
    reviewCount: 79,
    image: '/parts/filter-kit.jpg',
    shortDescription: 'Multi-layer activated charcoal cabin filter that traps fine dust, exhaust fumes, and seasonal pollen.',
    features: [
      'Activated carbon neutralizes road odors and NOx',
      'Blocks 99% of fine dust and pollen particles',
      'Anti-allergen layer reduces AC odor build-up',
      'Direct 10-minute glovebox install'
    ],
    specifications: {
      'Media': 'Activated Charcoal + HEPA Pleat',
      'Dimensions': '260 x 245 x 40 mm',
      'Standard': 'DIN ISO 11155'
    },
    compatibleVehicles: [
      { make: 'Mercedes-Benz', model: 'GLE', years: '2016 - 2024', engine: 'All Engines' },
      { make: 'Mercedes-Benz', model: 'S-Class', years: '2014 - 2022', engine: 'W222 All' },
      { make: 'Mercedes-Benz', model: 'GLC', years: '2016 - 2023', engine: 'All Trims' }
    ],
    weightKg: 0.6,
    warrantyMonths: 12,
    supplierName: 'Stuttgart Euro Depot',
    shipsInDays: 1
  },
  {
    id: 'part-mb-03',
    title: 'Rear Drilled Brake Rotor',
    brandId: 'mercedes',
    brandName: 'Mercedes-Benz',
    partManufacturer: 'Zimmermann',
    oemNumber: '000-423-05-12',
    sku: 'ZIM-3340',
    category: 'Brakes & Rotors',
    condition: 'Performance',
    price: 129.50,
    originalPrice: 158.00,
    stock: 9,
    rating: 5.0,
    reviewCount: 38,
    image: '/parts/brake-rotor.jpg',
    shortDescription: 'Cross-drilled coated rear disc rotor for fast wet-weather braking and reduced fade.',
    features: [
      'Anti-corrosion silver hub coating',
      'Cross-drilled holes clear rain and brake gas fast',
      'ECE R90 road-approved in US & UK',
      'Balanced to stop pedal judder'
    ],
    specifications: {
      'Diameter': '330 mm',
      'Thickness': '22 mm',
      'Pattern': 'Cross-Drilled Vented',
      'Bolt Pattern': '5 x 112 mm'
    },
    compatibleVehicles: [
      { make: 'Mercedes-Benz', model: 'C-Class', years: '2016 - 2023', engine: 'AMG C43 / C63' },
      { make: 'Mercedes-Benz', model: 'E-Class', years: '2017 - 2024', engine: 'E43 / E53' }
    ],
    weightKg: 8.9,
    warrantyMonths: 24,
    supplierName: 'Stuttgart Euro Depot',
    shipsInDays: 1
  },

  // BMW
  {
    id: 'part-bmw-01',
    title: 'Aluminum Oil Cooler & Filter Housing',
    brandId: 'bmw',
    brandName: 'BMW',
    partManufacturer: 'Mahle',
    oemNumber: '11428583895',
    sku: 'MHL-B58-01',
    category: 'Cooling & Heating',
    condition: 'Genuine OEM',
    price: 295.00,
    originalPrice: 365.00,
    stock: 8,
    rating: 4.9,
    reviewCount: 51,
    image: '/parts/engine-parts.jpg',
    shortDescription: 'Upgraded full-aluminum oil filter housing and cooler replacing cracking plastic factory units on B48/B58 engines.',
    features: [
      'Solid cast aluminum prevents permanent oil leaks',
      'Includes Viton seals and genuine oil filter element',
      'Direct fit for BMW B48 2.0L and B58 3.0L engines',
      'Pressure tested up to 15 bar'
    ],
    specifications: {
      'Material': 'CNC Cast Aluminum',
      'Engines': 'BMW B48 / B58 Turbo',
      'Seals Included': 'Viton High-Temp Kit',
      'Origin': 'Germany'
    },
    compatibleVehicles: [
      { make: 'BMW', model: '3 Series', years: '2016 - 2025', engine: '330i / 340i / M340i' },
      { make: 'BMW', model: '5 Series', years: '2017 - 2024', engine: '530i / 540i' },
      { make: 'BMW', model: 'X3', years: '2018 - 2025', engine: '30i / M40i' },
      { make: 'Toyota', model: 'Supra', years: '2020 - 2025', engine: '3.0L B58' }
    ],
    weightKg: 4.2,
    warrantyMonths: 36,
    supplierName: 'Munich Bavarian Hub',
    shipsInDays: 1,
    isPopular: true
  },
  {
    id: 'part-bmw-02',
    title: 'Direct Fuel Injector',
    brandId: 'bmw',
    brandName: 'BMW',
    partManufacturer: 'Bosch',
    oemNumber: '13647597870',
    sku: 'BSH-500109',
    category: 'Engine Parts',
    condition: 'Genuine OEM',
    price: 112.00,
    originalPrice: 139.00,
    stock: 22,
    rating: 4.8,
    reviewCount: 39,
    image: '/parts/engine-parts.jpg',
    shortDescription: 'High-pressure Bosch fuel injector built for BMW turbocharged engines to cure rough idle and misfires.',
    features: [
      'Multi-hole laser nozzle for crisp fuel atomization',
      'Pre-fitted Teflon combustion chamber seal',
      'Flow-matched to factory ECU parameters',
      'Solves cold-start stumble and rich fault codes'
    ],
    specifications: {
      'Pressure': '50 - 200 Bar',
      'Connector': '2-Pin Sealed',
      'Resistance': '1.2 Ohms'
    },
    compatibleVehicles: [
      { make: 'BMW', model: '3 Series', years: '2012 - 2019', engine: 'F30 328i / 335i' },
      { make: 'BMW', model: 'M3', years: '2015 - 2020', engine: 'F80 S55' },
      { make: 'BMW', model: '5 Series', years: '2011 - 2018', engine: 'F10 528i / 535i' }
    ],
    weightKg: 0.4,
    warrantyMonths: 24,
    supplierName: 'Munich Bavarian Hub',
    shipsInDays: 1
  },
  {
    id: 'part-bmw-03',
    title: 'Front Control Arm Kit (Pair)',
    brandId: 'bmw',
    brandName: 'BMW',
    partManufacturer: 'Lemforder',
    oemNumber: '31126852991',
    sku: 'LMF-36912',
    category: 'Suspension & Steering',
    condition: 'OE Replacement',
    price: 185.00,
    originalPrice: 225.00,
    stock: 16,
    rating: 4.9,
    reviewCount: 44,
    image: '/parts/shock-absorber.jpg',
    shortDescription: 'Forged aluminum front lower wishbone arms with pressed hydro-bushings to remove steering shimmy.',
    features: [
      'Forged aluminum saves unsprung wheel weight',
      'Pre-pressed rubber hydro-bushings and ball joints',
      'Includes new self-locking flange nuts',
      'Restores tight steering feel and alignment'
    ],
    specifications: {
      'Material': 'Forged Aluminum',
      'Position': 'Front Lower (Left & Right)',
      'Hardware': 'Locking Nuts Included'
    },
    compatibleVehicles: [
      { make: 'BMW', model: '3 Series', years: '2012 - 2020', engine: 'F30 / F31' },
      { make: 'BMW', model: '1 Series', years: '2012 - 2019', engine: 'F20 / F21' }
    ],
    weightKg: 4.8,
    warrantyMonths: 24,
    supplierName: 'Munich Bavarian Hub',
    shipsInDays: 1
  },

  // AUDI
  {
    id: 'part-au-01',
    title: 'Serpentine Belt & Tensioner Kit',
    brandId: 'audi',
    brandName: 'Audi',
    partManufacturer: 'Continental',
    oemNumber: '06K-903-133-A',
    sku: 'CNT-1070',
    category: 'Engine Parts',
    condition: 'OE Replacement',
    price: 84.00,
    originalPrice: 105.00,
    stock: 19,
    rating: 4.9,
    reviewCount: 42,
    image: '/parts/engine-parts.jpg',
    shortDescription: 'Complete drive belt and spring tensioner kit stopping engine bay squeal on 2.0 TFSI engines.',
    features: [
      'Quiet EPDM ribbed drive belt',
      'Automatic spring-loaded tensioner assembly',
      'Includes replacement mounting bolts',
      'Direct match for Audi & VW EA888 engines'
    ],
    specifications: {
      'Belt Size': '6PK 1070 mm',
      'Material': 'EPDM Rubber',
      'Contents': 'Belt + Tensioner + Bolts'
    },
    compatibleVehicles: [
      { make: 'Audi', model: 'A4', years: '2017 - 2025', engine: 'B9 2.0 TFSI' },
      { make: 'Audi', model: 'A6', years: '2019 - 2025', engine: 'C8 2.0 TFSI' },
      { make: 'Audi', model: 'Q5', years: '2018 - 2025', engine: '2.0 TFSI Quattro' },
      { make: 'Volkswagen', model: 'Golf GTI', years: '2015 - 2024', engine: '2.0 TSI' }
    ],
    weightKg: 1.8,
    warrantyMonths: 24,
    supplierName: 'Ingolstadt Spares UK/US',
    shipsInDays: 1
  },
  {
    id: 'part-au-02',
    title: 'Front Oxygen (O2) Sensor',
    brandId: 'audi',
    brandName: 'Audi',
    partManufacturer: 'Bosch',
    oemNumber: '8K0-906-262-C',
    sku: 'BSH-17045',
    category: 'Electrical & Ignition',
    condition: 'Genuine OEM',
    price: 96.00,
    originalPrice: 124.00,
    stock: 21,
    rating: 4.8,
    reviewCount: 33,
    image: '/parts/ignition-coils.jpg',
    shortDescription: 'Wideband pre-cat lambda sensor restoring fuel efficiency and clearing Check Engine emission codes.',
    features: [
      'Laser-welded stainless sensor shield',
      'Factory plug harness — no wire splicing needed',
      'Fast warm-up heater element',
      'Anti-seize pre-applied on threads'
    ],
    specifications: {
      'Position': 'Upstream (Pre-Catalytic)',
      'Wire Length': '620 mm',
      'Pins': '5-Pin Wideband'
    },
    compatibleVehicles: [
      { make: 'Audi', model: 'A3', years: '2015 - 2023', engine: '1.8 / 2.0 TFSI' },
      { make: 'Audi', model: 'A4', years: '2016 - 2024', engine: '2.0 TFSI' },
      { make: 'Audi', model: 'Q5', years: '2017 - 2024', engine: '2.0 TFSI' }
    ],
    weightKg: 0.35,
    warrantyMonths: 24,
    supplierName: 'Ingolstadt Spares UK/US',
    shipsInDays: 1
  },

  // PORSCHE
  {
    id: 'part-po-01',
    title: 'Front Brake Caliper Pin Kit',
    brandId: 'porsche',
    brandName: 'Porsche',
    partManufacturer: 'Porsche Genuine',
    oemNumber: '991-352-959-00',
    sku: 'POR-991-PK',
    category: 'Brakes & Rotors',
    condition: 'Performance',
    price: 195.00,
    originalPrice: 245.00,
    stock: 7,
    rating: 5.0,
    reviewCount: 19,
    image: '/parts/brake-pads.jpg',
    shortDescription: 'High-heat titanium guide pins and spring clips for Porsche 6-piston front brake calipers.',
    features: [
      'Heat-treated pins prevent seizing under track use',
      'Anti-rattle stainless tension springs',
      'Services both front left and right calipers',
      'Approved for road and circuit driving'
    ],
    specifications: {
      'Fitment': '6-Piston Front Calipers',
      'Material': 'Titanium-Coated Alloy',
      'Axle': 'Front Pair'
    },
    compatibleVehicles: [
      { make: 'Porsche', model: '911', years: '2012 - 2025', engine: '991 / 992 Carrera / GT3' },
      { make: 'Porsche', model: 'Cayman', years: '2014 - 2025', engine: '981 / 718 GTS / GT4' },
      { make: 'Porsche', model: 'Panamera', years: '2017 - 2024', engine: 'GTS / Turbo' }
    ],
    weightKg: 0.9,
    warrantyMonths: 36,
    supplierName: 'Zuffenhausen Direct',
    shipsInDays: 1,
    isPopular: true
  },

  // FORD
  {
    id: 'part-fd-01',
    title: 'Electronic Throttle Body',
    brandId: 'ford',
    brandName: 'Ford',
    partManufacturer: 'Motorcraft',
    oemNumber: 'BL3Z-9E926-B',
    sku: 'MTR-926B',
    category: 'Engine Parts',
    condition: 'Genuine OEM',
    price: 165.00,
    originalPrice: 205.00,
    stock: 15,
    rating: 4.8,
    reviewCount: 56,
    image: '/parts/engine-parts.jpg',
    shortDescription: 'Genuine Motorcraft throttle body assembly resolving rough idle, hesitation, and limp-mode errors.',
    features: [
      'Includes integrated position sensors',
      'New rubber intake gasket in box',
      'Direct bolt-on with 6-pin factory plug',
      'Factory calibrated for smooth idle'
    ],
    specifications: {
      'Bore Size': '70 mm',
      'Housing': 'Cast Aluminum',
      'Gasket': 'Included'
    },
    compatibleVehicles: [
      { make: 'Ford', model: 'F-150', years: '2015 - 2024', engine: '2.7L / 3.5L EcoBoost' },
      { make: 'Ford', model: 'Mustang', years: '2015 - 2024', engine: '2.3L EcoBoost / 5.0L' },
      { make: 'Ford', model: 'Explorer', years: '2016 - 2024', engine: '3.0L / 3.5L' }
    ],
    weightKg: 2.3,
    warrantyMonths: 24,
    supplierName: 'Detroit Powertrain Hub',
    shipsInDays: 1
  },
  {
    id: 'part-fd-02',
    title: 'Front Brake Pad & Disc Kit',
    brandId: 'ford',
    brandName: 'Ford',
    partManufacturer: 'Brembo',
    oemNumber: 'F1FZ-1125-A',
    sku: 'BRM-FD-402',
    category: 'Brakes & Rotors',
    condition: 'OE Replacement',
    price: 154.00,
    originalPrice: 189.00,
    stock: 23,
    rating: 4.9,
    reviewCount: 67,
    image: '/parts/brake-rotor.jpg',
    shortDescription: 'Complete front brake refresh bundle with 2 coated vented discs and 4 quiet ceramic brake pads.',
    features: [
      'Everything needed for a full front axle brake job',
      'Coated discs resist UK winter road salt',
      'Low-dust pads for cleaner alloy rims',
      'Caliper bracket bolts included'
    ],
    specifications: {
      'Disc Diameter': '300 mm',
      'Pad Type': 'Ceramic',
      'Box Contents': '2 Rotors + 4 Pads'
    },
    compatibleVehicles: [
      { make: 'Ford', model: 'Focus', years: '2012 - 2023', engine: '1.0L / 1.5L / 2.0L' },
      { make: 'Ford', model: 'Fiesta', years: '2014 - 2023', engine: 'ST / 1.0 EcoBoost' },
      { make: 'Ford', model: 'Puma', years: '2020 - 2025', engine: '1.0 Hybrid' }
    ],
    weightKg: 15.6,
    warrantyMonths: 24,
    supplierName: 'Detroit & Dagenham Depot',
    shipsInDays: 1,
    isPopular: true
  },

  // NISSAN
  {
    id: 'part-ns-01',
    title: 'Mass Air Flow (MAF) Sensor',
    brandId: 'nissan',
    brandName: 'Nissan',
    partManufacturer: 'Hitachi',
    oemNumber: '22680-7S00A',
    sku: 'HTC-0104',
    category: 'Electrical & Ignition',
    condition: 'Genuine OEM',
    price: 89.00,
    originalPrice: 115.00,
    stock: 28,
    rating: 4.9,
    reviewCount: 82,
    image: '/parts/ignition-coils.jpg',
    shortDescription: 'Genuine Hitachi hot-wire intake airflow sensor for crisp throttle response and accurate fuel trim.',
    features: [
      'Exact OEM supplier part — no generic aftermarket faults',
      'Sealing O-ring pre-installed',
      'Fixes P0101 check engine light and stalling',
      '5-minute two-bolt installation'
    ],
    specifications: {
      'Connector': '5-Pin',
      'Mount': '2-Bolt Flange',
      'Operating Range': '-40°C to +125°C'
    },
    compatibleVehicles: [
      { make: 'Nissan', model: '370Z', years: '2009 - 2022', engine: '3.7L V6' },
      { make: 'Nissan', model: 'GT-R', years: '2009 - 2024', engine: '3.8L V6' },
      { make: 'Nissan', model: 'Altima', years: '2013 - 2023', engine: '2.5L / 3.5L' },
      { make: 'Nissan', model: 'Qashqai', years: '2014 - 2023', engine: '1.6L / 2.0L' }
    ],
    weightKg: 0.25,
    warrantyMonths: 36,
    supplierName: 'Yokohama Parts Network',
    shipsInDays: 1,
    isPopular: true
  },

  // HYUNDAI
  {
    id: 'part-hy-01',
    title: 'Engine & Cabin Service Filter Kit',
    brandId: 'hyundai',
    brandName: 'Hyundai',
    partManufacturer: 'Hyundai Genuine',
    oemNumber: '28113-L1000',
    sku: 'HYU-SVC-01',
    category: 'Filters & Service',
    condition: 'Genuine OEM',
    price: 49.00,
    originalPrice: 64.00,
    stock: 38,
    rating: 4.8,
    reviewCount: 54,
    image: '/parts/filter-kit.jpg',
    shortDescription: 'Annual 3-in-1 service bundle containing genuine engine oil filter, intake air filter, and cabin filter.',
    features: [
      'Full annual service filter pack in one box',
      'Genuine Hyundai/Kia sealing gaskets included',
      'Protects GDI & hybrid engines from wear',
      'Saves 20% over buying filters separately'
    ],
    specifications: {
      'Includes': 'Oil + Air + Cabin Filters',
      'Drain Plug Washer': 'Included',
      'Service Interval': '10,000 Miles / 12 Months'
    },
    compatibleVehicles: [
      { make: 'Hyundai', model: 'Tucson', years: '2021 - 2025', engine: '1.6L Hybrid / 2.5L' },
      { make: 'Hyundai', model: 'Elantra', years: '2021 - 2025', engine: '2.0L / Hybrid' },
      { make: 'Hyundai', model: 'Sonata', years: '2020 - 2025', engine: '2.5L / 1.6T' }
    ],
    weightKg: 1.1,
    warrantyMonths: 12,
    supplierName: 'Seoul Motor Depot',
    shipsInDays: 1
  },

  // LEXUS
  {
    id: 'part-lx-01',
    title: 'Rear Shock Absorbers (Pair)',
    brandId: 'lexus',
    brandName: 'Lexus',
    partManufacturer: 'KYB',
    oemNumber: '48530-80745',
    sku: 'KYB-34921',
    category: 'Suspension & Steering',
    condition: 'OE Replacement',
    price: 158.00,
    originalPrice: 195.00,
    stock: 19,
    rating: 4.9,
    reviewCount: 41,
    image: '/parts/shock-absorber.jpg',
    shortDescription: 'Matched left and right rear gas dampers engineered to preserve Lexus whisper-quiet ride comfort.',
    features: [
      'KYB factory OE valving calibration',
      'Stops rear-end bounce over speed bumps',
      'Nitrogen-charged twin-tube construction',
      'Includes top mounting nuts and bushings'
    ],
    specifications: {
      'Quantity': 'Rear Pair (2 Shocks)',
      'Design': 'Nitrogen Gas Twin-Tube',
      'Origin': 'Japan'
    },
    compatibleVehicles: [
      { make: 'Lexus', model: 'RX350', years: '2016 - 2024', engine: '3.5L V6 / Hybrid' },
      { make: 'Lexus', model: 'IS350', years: '2014 - 2024', engine: '3.5L V6' },
      { make: 'Lexus', model: 'NX300', years: '2015 - 2022', engine: '2.0L Turbo' }
    ],
    weightKg: 6.2,
    warrantyMonths: 24,
    supplierName: 'Nagoya OEM Distribution',
    shipsInDays: 1
  },

  // VOLKSWAGEN
  {
    id: 'part-vw-01',
    title: 'DSG Automatic Gearbox Service Kit',
    brandId: 'volkswagen',
    brandName: 'Volkswagen',
    partManufacturer: 'Febi Bilstein',
    oemNumber: '02E-398-051',
    sku: 'FEB-DSG-6L',
    category: 'Transmission',
    condition: 'OE Replacement',
    price: 136.00,
    originalPrice: 168.00,
    stock: 17,
    rating: 4.9,
    reviewCount: 73,
    image: '/parts/filter-kit.jpg',
    shortDescription: 'Complete 40,000-mile DSG gearbox maintenance kit with 6 liters of synthetic fluid, cartridge filter, and seal.',
    features: [
      '6L German dual-clutch transmission fluid',
      'OE cartridge filter and housing O-ring',
      'Includes copper drain & level plug washers',
      'Keeps DSG gearshifts crisp and smooth'
    ],
    specifications: {
      'Fluid Volume': '6 Liters',
      'Gearbox Code': 'DQ250 / 6-Speed DSG',
      'Filter Included': 'Yes'
    },
    compatibleVehicles: [
      { make: 'Volkswagen', model: 'Golf GTI', years: '2010 - 2023', engine: '2.0 TSI DSG' },
      { make: 'Volkswagen', model: 'Passat', years: '2012 - 2023', engine: '2.0 TDI / TSI' },
      { make: 'Volkswagen', model: 'Tiguan', years: '2015 - 2024', engine: '2.0 TSI / TDI' }
    ],
    weightKg: 6.8,
    warrantyMonths: 24,
    supplierName: 'Wolfsburg Auto Depot',
    shipsInDays: 1,
    isPopular: true
  },
  {
    id: 'part-vw-02',
    title: 'LED Headlight Unit (Driver Side)',
    brandId: 'volkswagen',
    brandName: 'Volkswagen',
    partManufacturer: 'Hella',
    oemNumber: '5G1-941-081-E',
    sku: 'HEL-1EL011',
    category: 'Body & Lighting',
    condition: 'Genuine OEM',
    price: 385.00,
    originalPrice: 460.00,
    stock: 6,
    rating: 4.9,
    reviewCount: 24,
    image: '/parts/ignition-coils.jpg',
    shortDescription: 'Complete factory Hella LED headlamp housing with integrated daytime running light strip.',
    features: [
      'Crystal-clear UV-coated polycarbonate lens',
      'Plug-and-play multi-pin vehicle harness',
      'DOT (US) & ECE (UK/EU) road-legal beam options',
      'Sealed moisture-proof rear cap'
    ],
    specifications: {
      'Lighting Tech': 'Full LED Projector + DRL',
      'Side': 'Driver Side',
      'Approval': 'ECE / DOT Certified'
    },
    compatibleVehicles: [
      { make: 'Volkswagen', model: 'Golf', years: '2017 - 2021', engine: 'Mk7.5 All Models' },
      { make: 'Volkswagen', model: 'Golf GTI', years: '2017 - 2021', engine: 'Mk7.5' }
    ],
    weightKg: 4.5,
    warrantyMonths: 24,
    supplierName: 'Wolfsburg Auto Depot',
    shipsInDays: 2
  },

  // SUBARU
  {
    id: 'part-sb-01',
    title: 'Timing Belt & Water Pump Kit',
    brandId: 'subaru',
    brandName: 'Subaru',
    partManufacturer: 'Aisin',
    oemNumber: '13028-AA240',
    sku: 'ASN-TKF004',
    category: 'Engine Parts',
    condition: 'OE Replacement',
    price: 248.00,
    originalPrice: 299.00,
    stock: 11,
    rating: 5.0,
    reviewCount: 91,
    image: '/parts/engine-parts.jpg',
    shortDescription: 'Complete Boxer engine timing overhaul kit with reinforced belt, Japanese Koyo idlers, tensioner, and water pump.',
    features: [
      'Genuine Mitsuboshi toothed timing belt',
      'NSK & Koyo Japanese idler bearings',
      'Cast aluminum Aisin water pump with gasket',
      'Recommended every 100k miles'
    ],
    specifications: {
      'Engine Fit': '2.5L EJ25 / Turbo',
      'Components': 'Belt, 4 Pulleys, Pump, Gasket',
      'Origin': 'Japan'
    },
    compatibleVehicles: [
      { make: 'Subaru', model: 'WRX STI', years: '2008 - 2021', engine: '2.5L Turbo EJ257' },
      { make: 'Subaru', model: 'Forester', years: '2009 - 2018', engine: '2.5L EJ25' },
      { make: 'Subaru', model: 'Outback', years: '2010 - 2018', engine: '2.5L' }
    ],
    weightKg: 5.4,
    warrantyMonths: 36,
    supplierName: 'Tokyo Auto Logistics',
    shipsInDays: 1
  }
];

export const INITIAL_COMMISSION_SETTINGS: CommissionSettings = {
  globalRatePercent: 5.0,
  flatFeePerOrder: 0.0,
  payoutThreshold: 250.0,
  payoutSchedule: 'Bi-Weekly',
  categoryRates: {
    'Brakes & Rotors': 5.0,
    'Engine Parts': 5.5,
    'Suspension & Steering': 5.0,
    'Electrical & Ignition': 4.5,
    'Cooling & Heating': 5.0,
    'Filters & Service': 4.0,
    'Transmission': 6.0,
    'Body & Lighting': 5.0
  },
  enableCategoryOverrides: false
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    orderNumber: 'APX-2026-9041',
    customerName: 'Marcus Vance',
    customerEmail: 'm.vance@vancemotors.com',
    customerPhone: '+1 (512) 234-8901',
    shippingAddress: '742 Congress Ave, Suite 400, Austin, TX 78701, USA',
    carInfo: '2021 Toyota Camry 2.5L',
    items: [
      {
        partId: 'part-ty-01',
        partTitle: 'Front Ceramic Brake Pads',
        oemNumber: '04465-33470',
        brandName: 'Toyota',
        quantity: 2,
        unitPrice: 68.50,
        totalPrice: 137.00,
        commissionRate: 0.05,
        commissionAmount: 6.85,
        supplierPayout: 130.15
      }
    ],
    subtotal: 137.00,
    tax: 11.30,
    shipping: 0.00,
    totalAmount: 148.30,
    totalCommission: 6.85,
    totalSupplierPayout: 130.15,
    commissionRateApplied: 0.05,
    status: 'Delivered',
    paymentMethod: 'Credit Card',
    createdAt: '2026-11-27T10:15:00Z'
  },
  {
    id: 'ord-1002',
    orderNumber: 'APX-2026-9042',
    customerName: 'Oliver Bennett',
    customerEmail: 'oliver@bennettgarage.co.uk',
    customerPhone: '+44 20 7946 0192',
    shippingAddress: '48 High Holborn, London WC1V 6JS, United Kingdom',
    carInfo: '2020 BMW 3 Series (M340i)',
    items: [
      {
        partId: 'part-bmw-01',
        partTitle: 'Aluminum Oil Cooler & Filter Housing',
        oemNumber: '11428583895',
        brandName: 'BMW',
        quantity: 1,
        unitPrice: 295.00,
        totalPrice: 295.00,
        commissionRate: 0.05,
        commissionAmount: 14.75,
        supplierPayout: 280.25
      }
    ],
    subtotal: 295.00,
    tax: 24.34,
    shipping: 0.00,
    totalAmount: 319.34,
    totalCommission: 14.75,
    totalSupplierPayout: 280.25,
    commissionRateApplied: 0.05,
    status: 'Dispatched',
    paymentMethod: 'Credit Card',
    createdAt: '2026-11-29T14:40:00Z'
  },
  {
    id: 'ord-1003',
    orderNumber: 'APX-2026-9043',
    customerName: 'Dr. Evelyn Sterling',
    customerEmail: 'evelyn@pacifictrackclub.org',
    customerPhone: '+1 (415) 890-4412',
    shippingAddress: '1000 Presidio Blvd, San Francisco, CA 94129, USA',
    carInfo: '2019 Porsche 911 Carrera S',
    items: [
      {
        partId: 'part-po-01',
        partTitle: 'Front Brake Caliper Pin Kit',
        oemNumber: '991-352-959-00',
        brandName: 'Porsche',
        quantity: 2,
        unitPrice: 195.00,
        totalPrice: 390.00,
        commissionRate: 0.05,
        commissionAmount: 19.50,
        supplierPayout: 370.50
      }
    ],
    subtotal: 390.00,
    tax: 32.18,
    shipping: 0.00,
    totalAmount: 422.18,
    totalCommission: 19.50,
    totalSupplierPayout: 370.50,
    commissionRateApplied: 0.05,
    status: 'Confirmed',
    paymentMethod: 'Credit Card',
    createdAt: '2026-12-01T08:20:00Z'
  }
];
