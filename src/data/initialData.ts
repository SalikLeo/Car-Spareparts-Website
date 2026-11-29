import type { CarBrand, SparePart, Order, CommissionSettings } from '../types';

export const INITIAL_BRANDS: CarBrand[] = [
  {
    id: 'toyota',
    name: 'Toyota',
    slug: 'toyota',
    country: 'Japan',
    logo: 'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?auto=format&fit=crop&w=120&h=120&q=80',
    founded: 1937,
    featured: true,
    active: true,
    models: ['Camry', 'Corolla', 'RAV4', 'Land Cruiser', 'Highlander', 'Supra', 'Tacoma', 'Yaris'],
    description: 'Renowned global automotive manufacturer engineered for extreme longevity, precision tolerances, and world-class reliability.',
    tier: 'Mass Market',
  },
  {
    id: 'honda',
    name: 'Honda',
    slug: 'honda',
    country: 'Japan',
    logo: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=120&h=120&q=80',
    founded: 1948,
    featured: true,
    active: true,
    models: ['Civic', 'Accord', 'CR-V', 'HR-V', 'Pilot', 'Fit', 'S2000', 'Odyssey'],
    description: 'Pioneers in high-revving VTEC internal combustion engines, durable transmissions, and lightweight chassis architecture.',
    tier: 'Mass Market',
  },
  {
    id: 'mercedes',
    name: 'Mercedes-Benz',
    slug: 'mercedes',
    country: 'Germany',
    logo: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=120&h=120&q=80',
    founded: 1926,
    featured: true,
    active: true,
    models: ['C-Class', 'E-Class', 'S-Class', 'G-Class', 'GLC', 'GLE', 'AMG GT', 'A-Class'],
    description: 'German benchmark of prestige, supreme engineering, cutting-edge telemetry, and opulent precision components.',
    tier: 'Premium / Luxury',
  },
  {
    id: 'bmw',
    name: 'BMW',
    slug: 'bmw',
    country: 'Germany',
    logo: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=120&h=120&q=80',
    founded: 1916,
    featured: true,
    active: true,
    models: ['3 Series', '5 Series', '7 Series', 'M3', 'M5', 'X3', 'X5', 'Z4'],
    description: 'The Ultimate Driving Machine, recognized for 50/50 chassis balance, silky inline-six engines, and dynamic steering feel.',
    tier: 'Premium / Luxury',
  },
  {
    id: 'audi',
    name: 'Audi',
    slug: 'audi',
    country: 'Germany',
    logo: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=120&h=120&q=80',
    founded: 1909,
    featured: true,
    active: true,
    models: ['A4', 'A6', 'A8', 'Q5', 'Q7', 'RS6', 'R8', 'S4'],
    description: 'Vorsprung durch Technik. Legendary quattro permanent all-wheel drive, TFSI turbocharged performance, and laser-precise assembly.',
    tier: 'Premium / Luxury',
  },
  {
    id: 'porsche',
    name: 'Porsche',
    slug: 'porsche',
    country: 'Germany',
    logo: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=120&h=120&q=80',
    founded: 1931,
    featured: true,
    active: true,
    models: ['911', 'Cayman', 'Boxster', 'Panamera', 'Cayenne', 'Macan', 'Taycan'],
    description: 'Stuttgart benchmark for high-stress endurance racing components, boxer engines, and instantaneous braking response.',
    tier: 'Performance & Sports',
  },
  {
    id: 'nissan',
    name: 'Nissan',
    slug: 'nissan',
    country: 'Japan',
    logo: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=120&h=120&q=80',
    founded: 1933,
    featured: true,
    active: true,
    models: ['GT-R', '370Z', 'Altima', 'Sentra', 'Patrol', 'X-Trail', 'Pathfinder'],
    description: 'Japanese automotive powerhouse celebrated for the Godzilla GT-R heritage, rugged Patrol 4x4 platforms, and dependable V6 engines.',
    tier: 'Mass Market',
  },
  {
    id: 'ford',
    name: 'Ford',
    slug: 'ford',
    country: 'United States',
    logo: 'https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=120&h=120&q=80',
    founded: 1903,
    featured: true,
    active: true,
    models: ['Mustang', 'F-150', 'Explorer', 'Focus ST', 'Ranger', 'Bronco', 'Edge'],
    description: 'American automotive heritage defined by EcoBoost twin-turbo performance, heavy-duty truck drivelines, and iconic pony car dynamics.',
    tier: 'Mass Market',
  },
  {
    id: 'hyundai',
    name: 'Hyundai',
    slug: 'hyundai',
    country: 'South Korea',
    logo: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=120&h=120&q=80',
    founded: 1967,
    featured: false,
    active: true,
    models: ['Elantra', 'Sonata', 'Tucson', 'Santa Fe', 'Ioniq 5', 'i30 N', 'Palisade'],
    description: 'Rapidly innovating Korean manufacturer combining smart electronics, direct-injection powertrains, and high-value reliability.',
    tier: 'Mass Market',
  },
  {
    id: 'lexus',
    name: 'Lexus',
    slug: 'lexus',
    country: 'Japan',
    logo: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=120&h=120&q=80',
    founded: 1989,
    featured: false,
    active: true,
    models: ['IS350', 'ES350', 'RX350', 'GX460', 'LX600', 'LC500', 'LS500'],
    description: 'The pinnacle of Japanese luxury and whisper-quiet V6/V8 powertrains with unmatched long-term mechanical resilience.',
    tier: 'Premium / Luxury',
  },
  {
    id: 'volkswagen',
    name: 'Volkswagen',
    slug: 'volkswagen',
    country: 'Germany',
    logo: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=120&h=120&q=80',
    founded: 1937,
    featured: false,
    active: true,
    models: ['Golf GTI', 'Passat', 'Tiguan', 'Jetta', 'Touareg', 'Arteon'],
    description: 'German precision engineering bringing refined MQB platform dynamics and EA888 turbocharged efficiency to worldwide drivers.',
    tier: 'Mass Market',
  },
  {
    id: 'subaru',
    name: 'Subaru',
    slug: 'subaru',
    country: 'Japan',
    logo: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=120&h=120&q=80',
    founded: 1953,
    featured: false,
    active: true,
    models: ['WRX STI', 'Forester', 'Outback', 'Impreza', 'BRZ', 'Crosstrek'],
    description: 'Horizontal-opposed Boxer engines paired with legendary Symmetrical All-Wheel Drive for unmatched traction in extreme climates.',
    tier: 'Mass Market',
  }
];

export const INITIAL_PARTS: SparePart[] = [
  // TOYOTA PARTS
  {
    id: 'part-ty-01',
    title: 'Akebono ProACT Ultra-Premium Ceramic Front Brake Pads',
    brandId: 'toyota',
    brandName: 'Toyota',
    partManufacturer: 'Akebono OEM',
    oemNumber: '04465-33470',
    sku: 'AKB-ACT-1210',
    category: 'Brakes & Rotors',
    condition: 'Genuine OEM',
    price: 68.50,
    originalPrice: 85.00,
    stock: 42,
    rating: 4.9,
    reviewCount: 128,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'Original equipment ceramic formulation engineered to eliminate brake dust, squeal, and pedal vibration on modern Toyotas.',
    features: [
      'NVH (Noise, Vibration, Harshness) calibrated friction formulation',
      'Ultra-low copper environmental compliance',
      'Pre-installed stainless steel multi-layer shims',
      'Direct factory drop-in replacement with no caliper modification'
    ],
    specifications: {
      'Friction Material': 'Advanced Ceramic Compound',
      'Placement': 'Front Axle (Left & Right)',
      'Wear Sensor': 'Acoustic Clip Included',
      'Thickness': '17.2 mm',
      'Country of Origin': 'Japan'
    },
    compatibleVehicles: [
      { make: 'Toyota', model: 'Camry', years: '2018 - 2024', engine: '2.5L I4 / 3.5L V6' },
      { make: 'Toyota', model: 'RAV4', years: '2019 - 2024', engine: '2.5L I4' },
      { make: 'Toyota', model: 'Highlander', years: '2020 - 2024', engine: '3.5L V6' },
      { make: 'Lexus', model: 'ES350', years: '2019 - 2024', engine: '3.5L V6' }
    ],
    weightKg: 2.1,
    warrantyMonths: 24,
    supplierName: 'Nagoya OEM Distribution Ltd.',
    shipsInDays: 1,
    isPopular: true
  },
  {
    id: 'part-ty-02',
    title: 'Denso Direct Ignition Coil Pack (Quad Pack)',
    brandId: 'toyota',
    brandName: 'Toyota',
    partManufacturer: 'Denso Japan',
    oemNumber: '90919-02258',
    sku: 'DNS-IC-4912',
    category: 'Ignition & Electrical',
    condition: 'Genuine OEM',
    price: 189.00,
    originalPrice: 220.00,
    stock: 18,
    rating: 5.0,
    reviewCount: 94,
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'High-energy magnetic output coils ensuring complete fuel burn, smoother idle, and maximum thermal tolerance.',
    features: [
      'Silicon steel core for instantaneous spark propagation',
      'Internal ignition driver eliminates external module requirements',
      'Epoxy-potted housing resistant to extreme thermal cycling',
      'Restores factory fuel economy and throttle snap response'
    ],
    specifications: {
      'Primary Resistance': '0.75 Ohms',
      'Secondary Voltage': '35,000 Volts Peak',
      'Terminal Type': 'Blade 4-Pin Sealed',
      'Quantity': 'Pack of 4 Coils',
      'Country of Origin': 'Japan'
    },
    compatibleVehicles: [
      { make: 'Toyota', model: 'Corolla', years: '2014 - 2023', engine: '1.8L 2ZR-FE' },
      { make: 'Toyota', model: 'Yaris', years: '2016 - 2022', engine: '1.5L' },
      { make: 'Toyota', model: 'Camry', years: '2015 - 2020', engine: '2.5L 2AR-FE' }
    ],
    weightKg: 1.4,
    warrantyMonths: 36,
    supplierName: 'Nagoya OEM Distribution Ltd.',
    shipsInDays: 1,
    isPopular: true
  },
  {
    id: 'part-ty-03',
    title: 'Aisin Water Pump & Thermostat Assembly',
    brandId: 'toyota',
    brandName: 'Toyota',
    partManufacturer: 'Aisin Seiki',
    oemNumber: '16100-39466',
    sku: 'ASN-WPK-802',
    category: 'Cooling & AC',
    condition: 'OEM Tier-1 Certified',
    price: 134.90,
    originalPrice: 155.00,
    stock: 14,
    rating: 4.8,
    reviewCount: 47,
    image: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'Die-cast aluminum coolant pump with carbon ceramic mechanical shaft seals for zero-leak reliability under high pressure.',
    features: [
      'Precision machined impeller provides optimum volumetric flow',
      'Heavy-duty sealed unitized bearings sustain high belt tension',
      'Factory-mated MLS gasket included in packaging',
      'Thermostat calibrated to exact factory 82°C open temperature'
    ],
    specifications: {
      'Housing Material': 'High-Density Die-Cast Aluminum',
      'Drive Type': 'Serpentine Belt Driven',
      'Impeller Material': 'Stamped Stainless Steel',
      'Gasket Included': 'Multi-Layer Steel (MLS)'
    },
    compatibleVehicles: [
      { make: 'Toyota', model: 'Land Cruiser', years: '2008 - 2021', engine: '5.7L 3UR-FE V8' },
      { make: 'Toyota', model: 'Tacoma', years: '2016 - 2023', engine: '3.5L 2GR-FKS V6' },
      { make: 'Lexus', model: 'LX600', years: '2015 - 2021', engine: '5.7L V8' }
    ],
    weightKg: 3.8,
    warrantyMonths: 24,
    supplierName: 'Apex Pacific Distribution',
    shipsInDays: 2
  },

  // HONDA PARTS
  {
    id: 'part-hn-01',
    title: 'Brembo Premium UV Coated Front Vented Brake Rotors (Pair)',
    brandId: 'honda',
    brandName: 'Honda',
    partManufacturer: 'Brembo',
    oemNumber: '45251-T2F-A01',
    sku: 'BRM-09A76111',
    category: 'Brakes & Rotors',
    condition: 'OEM Tier-1 Certified',
    price: 148.00,
    originalPrice: 175.00,
    stock: 26,
    rating: 4.9,
    reviewCount: 88,
    image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'High-carbon cast iron rotors with proprietary UV coating shielding against rust and corrosion on rotor hats and cooling vanes.',
    features: [
      'Pillar venting technology improves thermal dissipation by 40%',
      'Anti-corrosion UV eco-shield coating resists road brine and salt',
      'Precision ground disc faces ensure zero runout and no pedal chatter',
      'Integrated wear indicators simplify inspection'
    ],
    specifications: {
      'Rotor Type': 'Internally Vented High-Carbon Disc',
      'Diameter': '293 mm',
      'Centering Diameter': '64.1 mm',
      'Bolt Hole Circle': '5 x 114.3 mm',
      'Min Thickness': '23.0 mm'
    },
    compatibleVehicles: [
      { make: 'Honda', model: 'Civic', years: '2016 - 2023', engine: '1.5L Turbo / 2.0L' },
      { make: 'Honda', model: 'Accord', years: '2013 - 2022', engine: '2.4L / 1.5L Turbo' },
      { make: 'Honda', model: 'CR-V', years: '2017 - 2023', engine: '1.5L Turbo' }
    ],
    weightKg: 14.2,
    warrantyMonths: 24,
    supplierName: 'Tokyo Precision Logistics',
    shipsInDays: 1,
    isPopular: true
  },
  {
    id: 'part-hn-02',
    title: 'NGK Laser Iridium Spark Plugs (Set of 4)',
    brandId: 'honda',
    brandName: 'Honda',
    partManufacturer: 'NGK Spark Plugs',
    oemNumber: '12290-59B-003',
    sku: 'NGK-ILZKAR8H8S',
    category: 'Ignition & Electrical',
    condition: 'Genuine OEM',
    price: 54.20,
    originalPrice: 65.00,
    stock: 65,
    rating: 5.0,
    reviewCount: 210,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'Laser-welded 0.6mm iridium center electrode and platinum ground pad for sustained 100,000-mile ignition efficiency.',
    features: [
      'Trivalent metal plating provides superior anti-corrosion properties',
      'Corrugated ribs prevent flashover in high boost environments',
      'Pure alumina silicate ceramic insulator delivers exceptional dielectric strength',
      'Triple gasket seal prevents combustion gas blow-by'
    ],
    specifications: {
      'Center Electrode': '0.6 mm Fine-Wire Iridium',
      'Ground Electrode': 'Platinum Disc Inlaid',
      'Thread Size': '12 mm',
      'Hex Size': '14 mm Bi-Hex',
      'Gap Setting': '0.75 mm Pre-Gapped'
    },
    compatibleVehicles: [
      { make: 'Honda', model: 'Civic', years: '2017 - 2024', engine: '1.5L Turbo / 2.0L Type R' },
      { make: 'Honda', model: 'Accord', years: '2018 - 2023', engine: '2.0L Turbo K20C4' },
      { make: 'Honda', model: 'CR-V', years: '2018 - 2024', engine: '1.5L Turbo' }
    ],
    weightKg: 0.3,
    warrantyMonths: 36,
    supplierName: 'Tokyo Precision Logistics',
    shipsInDays: 1,
    isPopular: true
  },

  // MERCEDES-BENZ PARTS
  {
    id: 'part-mb-01',
    title: 'Bilstein B4 OE Replacement Front Shock Absorber Strut',
    brandId: 'mercedes',
    brandName: 'Mercedes-Benz',
    partManufacturer: 'Bilstein Germany',
    oemNumber: '205-320-03-30',
    sku: 'BIL-22-247514',
    category: 'Suspension & Steering',
    condition: 'OEM Tier-1 Certified',
    price: 245.00,
    originalPrice: 290.00,
    stock: 12,
    rating: 4.9,
    reviewCount: 62,
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'German gas-pressure monotube damper engineered to restore the signature Mercedes-Benz float-free poise and highway composure.',
    features: [
      'Original factory valve damping profile matching Stuttgart specifications',
      'Micro-cellular chrome-plated piston rod resistant to rock pecking',
      'Seamless cold-drawn steel tube for tight hydraulic tolerances',
      'Constant damping force under severe thermal oscillation'
    ],
    specifications: {
      'Internal Design': 'High Pressure Monotube Gas',
      'Position': 'Front Left / Right',
      'Mount Type': 'Top Pin / Bottom Fork',
      'Compressed Length': '380 mm',
      'Extended Length': '540 mm'
    },
    compatibleVehicles: [
      { make: 'Mercedes-Benz', model: 'C-Class', years: '2015 - 2021', engine: 'W205 C300 / C43' },
      { make: 'Mercedes-Benz', model: 'E-Class', years: '2017 - 2023', engine: 'W213 E300 / E450' },
      { make: 'Mercedes-Benz', model: 'GLC', years: '2016 - 2022', engine: 'X253 2.0L Turbo' }
    ],
    weightKg: 5.6,
    warrantyMonths: 36,
    supplierName: 'Stuttgart Euro Auto Logistics',
    shipsInDays: 1,
    isPopular: true
  },
  {
    id: 'part-mb-02',
    title: 'Mann-Filter Pro-Air & Bio-Functional Cabin Filter Kit',
    brandId: 'mercedes',
    brandName: 'Mercedes-Benz',
    partManufacturer: 'Mann-Filter',
    oemNumber: '166-830-02-18',
    sku: 'MAN-FP26023',
    category: 'Filters & Maintenance',
    condition: 'Genuine OEM',
    price: 52.80,
    originalPrice: 65.00,
    stock: 31,
    rating: 4.9,
    reviewCount: 79,
    image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'Tri-layer biofunctional filtration with activated charcoal absorbing hazardous NOx gases, diesel soot, and 99.9% of airborne allergens.',
    features: [
      'Polyphenol natural bio-coating prevents fungal and mold growth in evaporator',
      'High-grade virgin coconut activated carbon neutralizes toxic odors',
      'High dust-holding capacity guarantees steady HVAC airflow',
      'Certified DIN ISO 11155 interior air compliance'
    ],
    specifications: {
      'Filter Type': 'Biofunctional Activated Carbon Pollen Filter',
      'Filtration Level': 'PM 2.5 Micro-Particle',
      'Length': '260 mm',
      'Width': '245 mm',
      'Height': '40 mm'
    },
    compatibleVehicles: [
      { make: 'Mercedes-Benz', model: 'GLE', years: '2016 - 2023', engine: 'W166 / V167 All' },
      { make: 'Mercedes-Benz', model: 'S-Class', years: '2014 - 2021', engine: 'W222 S550 / S560' },
      { make: 'Mercedes-Benz', model: 'GLC', years: '2016 - 2022', engine: 'All Trims' }
    ],
    weightKg: 0.6,
    warrantyMonths: 12,
    supplierName: 'Stuttgart Euro Auto Logistics',
    shipsInDays: 1
  },
  {
    id: 'part-mb-03',
    title: 'Zimmermann Coat-Z Cross-Drilled Sport Brake Rotor (Rear)',
    brandId: 'mercedes',
    brandName: 'Mercedes-Benz',
    partManufacturer: 'Otto Zimmermann',
    oemNumber: '000-423-05-12',
    sku: 'ZIM-400.3340.52',
    category: 'Brakes & Rotors',
    condition: 'High-Performance',
    price: 138.50,
    originalPrice: 165.00,
    stock: 9,
    rating: 5.0,
    reviewCount: 38,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'Precision cross-drilled rotor delivering rapid wet-weather water expulsion, reduced brake fade, and an aggressive AMG aesthetic.',
    features: [
      'Coat Z anti-corrosion layer on hat and inner cooling vanes',
      'Direct ventilation pattern tested on Nürburgring circuits',
      'Optimized thermal balance prevents rotor warping during repeated stops',
      'Fully road-legal with German TÜV and ABE approval certifications'
    ],
    specifications: {
      'Diameter': '330 mm',
      'Thickness': '22 mm',
      'Pattern': 'Cross-Drilled Vented',
      'Bolt Pattern': '5 x 112 mm'
    },
    compatibleVehicles: [
      { make: 'Mercedes-Benz', model: 'C-Class', years: '2016 - 2022', engine: 'AMG C43 / C63' },
      { make: 'Mercedes-Benz', model: 'E-Class', years: '2017 - 2023', engine: 'E43 / E53 AMG' }
    ],
    weightKg: 8.9,
    warrantyMonths: 24,
    supplierName: 'Stuttgart Euro Auto Logistics',
    shipsInDays: 1
  },

  // BMW PARTS
  {
    id: 'part-bmw-01',
    title: 'Mahle Motorsport All-Aluminum Engine Oil Cooler & Housing Kit',
    brandId: 'bmw',
    brandName: 'BMW',
    partManufacturer: 'Mahle Original',
    oemNumber: '11428583895',
    sku: 'MHL-OC-B58-01',
    category: 'Cooling & AC',
    condition: 'Genuine OEM',
    price: 320.00,
    originalPrice: 385.00,
    stock: 8,
    rating: 4.9,
    reviewCount: 51,
    image: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'Reinforced oil filter housing and heat exchanger assembly replacing fragile early plastic units on B58 and B48 turbo engines.',
    features: [
      'Eliminates notorious oil-to-coolant internal cross-contamination',
      'Heavy-wall billet aluminum casing withstands 15 bar operating spikes',
      'Includes Viton high-temperature O-rings and oil filter cartridge',
      'OEM precision port alignments guarantee leak-free block mounting'
    ],
    specifications: {
      'Material': 'Cast & CNC Finished Aircraft Aluminum',
      'Fitment Engine': 'BMW B48 2.0L / B58 3.0L Turbo',
      'Coolant Port': 'Quick-Connect Barb OEM Spec',
      'Country': 'Germany'
    },
    compatibleVehicles: [
      { make: 'BMW', model: '3 Series', years: '2016 - 2024', engine: '330i / 340i / M340i' },
      { make: 'BMW', model: '5 Series', years: '2017 - 2023', engine: '530i / 540i' },
      { make: 'BMW', model: 'X3', years: '2018 - 2024', engine: 'xDrive30i / M40i' },
      { make: 'Toyota', model: 'Supra', years: '2020 - 2024', engine: '3.0L B58' }
    ],
    weightKg: 4.2,
    warrantyMonths: 36,
    supplierName: 'Munich Bavarian Spares Hub',
    shipsInDays: 2,
    isPopular: true
  },
  {
    id: 'part-bmw-02',
    title: 'Bosch High-Pressure Direct Injection Fuel Injector',
    brandId: 'bmw',
    brandName: 'BMW',
    partManufacturer: 'Bosch Automotive',
    oemNumber: '13647597870',
    sku: 'BSH-0261500109',
    category: 'Engine & Drivetrain',
    condition: 'Genuine OEM',
    price: 119.00,
    originalPrice: 145.00,
    stock: 22,
    rating: 4.8,
    reviewCount: 39,
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'Piezoelectric high-pressure fuel injector capable of multiple micro-bursts per combustion stroke at 200 bar rail pressure.',
    features: [
      'Micro-hole laser-drilled spray nozzle for ultra-fine atomization',
      'Calibrated compensation codes engraved on injector body',
      'Teflon combustion chamber seal pre-installed with protective cap',
      'Instant throttle response across full RPM band'
    ],
    specifications: {
      'Operating Pressure': '50 - 200 Bar (2,900 PSI)',
      'Actuator Type': 'High-Speed Solenoid',
      'Coil Resistance': '1.2 Ohms',
      'Connector': '2-Pin Automotive Sealed'
    },
    compatibleVehicles: [
      { make: 'BMW', model: '3 Series', years: '2012 - 2018', engine: 'F30 328i / 335i' },
      { make: 'BMW', model: 'M3', years: '2015 - 2020', engine: 'F80 S55 Twin Turbo' },
      { make: 'BMW', model: '5 Series', years: '2011 - 2017', engine: 'F10 528i / 535i' }
    ],
    weightKg: 0.4,
    warrantyMonths: 24,
    supplierName: 'Munich Bavarian Spares Hub',
    shipsInDays: 1
  },

  // AUDI & PORSCHE PARTS
  {
    id: 'part-au-01',
    title: 'Continental ContiTech Serpentine Belt & Hydraulic Tensioner Kit',
    brandId: 'audi',
    brandName: 'Audi',
    partManufacturer: 'Continental ContiTech',
    oemNumber: '06K-903-133-A',
    sku: 'CNT-AD-6PK1070',
    category: 'Engine & Drivetrain',
    condition: 'OEM Tier-1 Certified',
    price: 88.00,
    originalPrice: 105.00,
    stock: 19,
    rating: 4.9,
    reviewCount: 42,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'Heavy-duty EPDM multi-rib belt paired with automatic hydraulic damping tensioner for Audi 2.0 TFSI EA888 engines.',
    features: [
      'Aramid tensile cord core prevents stretching under rapid acceleration',
      'Silent ribbed fleece damping layer eradicates chirping and whining',
      'Hydraulic damper prevents accessory vibration transfer to crankshaft',
      'Complete set with new grade 10.9 mounting fasteners'
    ],
    specifications: {
      'Belt Profile': '6PK 1070 mm',
      'Material': 'EPDM Synthetic Elastomer',
      'Tensioner Type': 'Spring-Loaded Hydraulic Damper',
      'Pulleys Included': 'Tensioner Pulley + Idler'
    },
    compatibleVehicles: [
      { make: 'Audi', model: 'A4', years: '2017 - 2024', engine: 'B9 2.0 TFSI' },
      { make: 'Audi', model: 'A6', years: '2019 - 2024', engine: 'C8 2.0 TFSI / 3.0 TFSI' },
      { make: 'Audi', model: 'Q5', years: '2018 - 2024', engine: '2.0 TFSI Quattro' },
      { make: 'Volkswagen', model: 'Golf GTI', years: '2015 - 2023', engine: '2.0 TSI Mk7 / Mk8' }
    ],
    weightKg: 1.8,
    warrantyMonths: 24,
    supplierName: 'Ingolstadt Precision Auto Spares',
    shipsInDays: 1
  },
  {
    id: 'part-po-01',
    title: 'Porsche Carbon-Ceramic Matrix (PCCB) Caliper Hardware & Pin Kit',
    brandId: 'porsche',
    brandName: 'Porsche',
    partManufacturer: 'Porsche Motorsport OEM',
    oemNumber: '991-352-959-00',
    sku: 'POR-PCCB-HD911',
    category: 'Brakes & Rotors',
    condition: 'High-Performance',
    price: 215.00,
    originalPrice: 260.00,
    stock: 7,
    rating: 5.0,
    reviewCount: 19,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'Genuine titanium-coated guide pins, anti-rattle spring clips, and ceramic thermal barrier shims for 6-piston monobloc calipers.',
    features: [
      'Titanium nitride (TiN) coated pins resist galling under 800°C brake disc heat',
      'High-tensile spring steel leaf springs prevent pad drag on carbon rotors',
      'Factory homologated for 911 GT3 and Carrera S track usage',
      'Pre-treated with dry graphite lubricant'
    ],
    specifications: {
      'Caliper Compatibility': 'Front 6-Piston Monobloc Yellow / Red',
      'Hardware Material': 'Heat-Treated Inconel & Titanium Alloy',
      'Quantity': 'Full Axle (Left & Right)',
      'Homologation': 'FIA / OEM Stuttgart'
    },
    compatibleVehicles: [
      { make: 'Porsche', model: '911', years: '2012 - 2024', engine: '991 / 992 Carrera, S, GTS, GT3' },
      { make: 'Porsche', model: 'Cayman', years: '2014 - 2024', engine: '981 / 718 GT4 & GTS' },
      { make: 'Porsche', model: 'Panamera', years: '2017 - 2023', engine: 'Turbo / GTS' }
    ],
    weightKg: 0.9,
    warrantyMonths: 36,
    supplierName: 'Zuffenhausen Performance Exchange',
    shipsInDays: 1,
    isPopular: true
  },

  // FORD & NISSAN PARTS
  {
    id: 'part-fd-01',
    title: 'Motorcraft Heavy-Duty Electronic Throttle Body Assembly',
    brandId: 'ford',
    brandName: 'Ford',
    partManufacturer: 'Motorcraft OEM',
    oemNumber: 'BL3Z-9E926-B',
    sku: 'MTR-TB-F150EB',
    category: 'Engine & Drivetrain',
    condition: 'Genuine OEM',
    price: 172.00,
    originalPrice: 210.00,
    stock: 15,
    rating: 4.8,
    reviewCount: 56,
    image: 'https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'Drive-by-wire electronic throttle body with integrated throttle position sensors calibrated for Ford EcoBoost twin-turbo platforms.',
    features: [
      'Dual non-contact magnetic hall sensors prevent wiper resistance degradation',
      'Precision butterfly valve CNC machined for airtight idle seal',
      'Direct OE bolt-on eliminates surge and limp-mode fault codes',
      'Includes new Viton throttle body to intake plenum gasket'
    ],
    specifications: {
      'Bore Diameter': '70 mm High-Flow',
      'Motor Drive': '12V DC High Torque Stepper',
      'Housing': 'Cast Aluminum Natural Finish',
      'Connector': '6-Pin Ford Sealed'
    },
    compatibleVehicles: [
      { make: 'Ford', model: 'F-150', years: '2015 - 2023', engine: '2.7L / 3.5L EcoBoost' },
      { make: 'Ford', model: 'Mustang', years: '2015 - 2023', engine: '2.3L EcoBoost / 5.0L GT' },
      { make: 'Ford', model: 'Explorer', years: '2016 - 2023', engine: '3.0L / 3.5L EcoBoost' }
    ],
    weightKg: 2.3,
    warrantyMonths: 24,
    supplierName: 'Detroit Powertrain Direct',
    shipsInDays: 1
  },
  {
    id: 'part-ns-01',
    title: 'Hitachi Tier-1 High-Flow Mass Air Flow (MAF) Sensor',
    brandId: 'nissan',
    brandName: 'Nissan',
    partManufacturer: 'Hitachi Astemo',
    oemNumber: '22680-7S00A',
    sku: 'HTC-MAF-0104',
    category: 'Ignition & Electrical',
    condition: 'Genuine OEM',
    price: 94.00,
    originalPrice: 120.00,
    stock: 28,
    rating: 4.9,
    reviewCount: 82,
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=600&h=450&q=80',
    shortDescription: 'Hot-wire electronic airflow meter delivering micro-second analog frequency feedback to Nissan ECU for optimal air-fuel ratio.',
    features: [
      'Platinum hot-film element resistant to oil vapor contamination',
      'Bypass air channel prevents dust impingement on sensing wire',
      'Direct factory drop-in with factory 5-pin harness latch',
      'Eliminates hesitation, rough idle, and P0101 trouble codes'
    ],
    specifications: {
      'Measurement Type': 'Hot-Film Frequency Signal',
      'Operating Temp': '-40°C to +125°C',
      'Intake Tube Mount': '2-Bolt Flange with O-Ring',
      'Connector': '5-Pin Gold Plated'
    },
    compatibleVehicles: [
      { make: 'Nissan', model: '370Z', years: '2009 - 2021', engine: '3.7L VQ37VHR V6' },
      { make: 'Nissan', model: 'GT-R', years: '2009 - 2024', engine: '3.8L VR38DETT V6' },
      { make: 'Nissan', model: 'Altima', years: '2013 - 2022', engine: '2.5L / 3.5L' },
      { make: 'Nissan', model: 'Patrol', years: '2010 - 2023', engine: '5.6L VK56 V8' }
    ],
    weightKg: 0.25,
    warrantyMonths: 36,
    supplierName: 'Yokohama Spares Syndicate',
    shipsInDays: 1,
    isPopular: true
  }
];

export const INITIAL_COMMISSION_SETTINGS: CommissionSettings = {
  globalRatePercent: 5.0, // 5% platform commission
  flatFeePerOrder: 0.0,
  payoutThreshold: 250.0,
  payoutSchedule: 'Bi-Weekly',
  categoryRates: {
    'Brakes & Rotors': 5.0,
    'Engine & Drivetrain': 5.5,
    'Suspension & Steering': 5.0,
    'Ignition & Electrical': 4.5,
    'Cooling & AC': 5.0,
    'Filters & Maintenance': 4.0,
    'Transmission': 6.0,
    'Body, Lights & Mirrors': 5.0
  },
  enableCategoryOverrides: false
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    orderNumber: 'APX-2026-9041',
    customerName: 'Marcus Vance',
    customerEmail: 'm.vance@vancemotors.com',
    customerPhone: '+1 (555) 234-8901',
    shippingAddress: '742 Evergreen Terrace, Suite 400, Austin, TX 78701',
    carInfo: '2021 Toyota Camry 2.5L',
    items: [
      {
        partId: 'part-ty-01',
        partTitle: 'Akebono ProACT Ultra-Premium Ceramic Front Brake Pads',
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
    shipping: 12.00,
    totalAmount: 160.30,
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
    customerName: 'Alexander Bauer',
    customerEmail: 'bauer.alex@munichworks.de',
    customerPhone: '+49 89 4521 880',
    shippingAddress: 'Konrad-Zuse-Platz 8, 81829 Munich, Germany',
    carInfo: '2020 BMW M340i xDrive B58',
    items: [
      {
        partId: 'part-bmw-01',
        partTitle: 'Mahle Motorsport All-Aluminum Engine Oil Cooler & Housing Kit',
        oemNumber: '11428583895',
        brandName: 'BMW',
        quantity: 1,
        unitPrice: 320.00,
        totalPrice: 320.00,
        commissionRate: 0.05,
        commissionAmount: 16.00,
        supplierPayout: 304.00
      }
    ],
    subtotal: 320.00,
    tax: 26.40,
    shipping: 18.00,
    totalAmount: 364.40,
    totalCommission: 16.00,
    totalSupplierPayout: 304.00,
    status: 'Dispatched',
    paymentMethod: 'Credit Card',
    commissionRateApplied: 0.05,
    createdAt: '2026-11-28T14:40:00Z'
  },
  {
    id: 'ord-1003',
    orderNumber: 'APX-2026-9043',
    customerName: 'Dr. Evelyn Sterling',
    customerEmail: 'evelyn.sterling@porscheclub.org',
    customerPhone: '+1 (415) 890-4412',
    shippingAddress: '1000 Presidio Blvd, San Francisco, CA 94129',
    carInfo: '2018 Porsche 911 GT3 (991.2)',
    items: [
      {
        partId: 'part-po-01',
        partTitle: 'Porsche Carbon-Ceramic Matrix (PCCB) Caliper Hardware & Pin Kit',
        oemNumber: '991-352-959-00',
        brandName: 'Porsche',
        quantity: 2,
        unitPrice: 215.00,
        totalPrice: 430.00,
        commissionRate: 0.05,
        commissionAmount: 21.50,
        supplierPayout: 408.50
      }
    ],
    subtotal: 430.00,
    tax: 35.48,
    shipping: 20.00,
    totalAmount: 485.48,
    totalCommission: 21.50,
    totalSupplierPayout: 408.50,
    status: 'Confirmed',
    paymentMethod: 'Credit Card',
    commissionRateApplied: 0.05,
    createdAt: '2026-11-29T08:20:00Z'
  }
];
