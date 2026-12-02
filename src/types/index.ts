export type MarketRegion = 'US' | 'UK';

export type CarBrand = {
  id: string;
  name: string;
  slug: string;
  country: string;
  logo: string;
  founded: number;
  featured: boolean;
  active: boolean;
  models: string[];
  description: string;
  tier: 'Popular' | 'Luxury' | 'Performance';
};

export type CarModel = {
  id: string;
  brandId: string;
  name: string;
  years: number[];
  bodyType: 'Sedan' | 'SUV' | 'Coupe' | 'Truck' | 'Hatchback' | 'Wagon';
  engineOptions: string[];
};

export type PartCategory =
  | 'Brakes & Rotors'
  | 'Engine Parts'
  | 'Suspension & Steering'
  | 'Electrical & Ignition'
  | 'Cooling & Heating'
  | 'Filters & Service'
  | 'Transmission'
  | 'Body & Lighting';

export type PartCondition =
  | 'Genuine OEM'
  | 'OE Replacement'
  | 'Performance'
  | 'Remanufactured';

export type SparePart = {
  id: string;
  title: string;
  brandId: string;
  brandName: string;
  partManufacturer: string; // e.g. Brembo, Bosch, Denso, Aisin, Bilstein
  oemNumber: string;
  sku: string;
  category: PartCategory;
  condition: PartCondition;
  price: number; // Base price in USD
  originalPrice?: number;
  stock: number;
  rating: number;
  reviewCount: number;
  image: string;
  shortDescription: string;
  features: string[];
  specifications: Record<string, string>;
  compatibleVehicles: {
    make: string;
    model: string;
    years: string;
    engine?: string;
  }[];
  weightKg: number;
  warrantyMonths: number;
  supplierName: string;
  shipsInDays: number;
  isPopular?: boolean;
};

export type CartItem = {
  part: SparePart;
  quantity: number;
};

export type OrderItem = {
  partId: string;
  partTitle: string;
  oemNumber: string;
  brandName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  commissionRate: number; // e.g., 0.05
  commissionAmount: number;
  supplierPayout: number;
};

export type Order = {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  carInfo?: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  totalAmount: number;
  totalCommission: number;
  totalSupplierPayout: number;
  commissionRateApplied: number;
  status: 'Pending' | 'Confirmed' | 'Dispatched' | 'Delivered' | 'Cancelled';
  paymentMethod: 'Credit Card' | 'Wire Transfer' | 'Cash on Delivery';
  createdAt: string;
};

export type CommissionSettings = {
  globalRatePercent: number; // e.g. 5 means 5%
  flatFeePerOrder: number;
  payoutThreshold: number;
  payoutSchedule: 'Weekly' | 'Bi-Weekly' | 'Monthly';
  categoryRates: Partial<Record<PartCategory, number>>;
  enableCategoryOverrides: boolean;
};

export type GarageVehicle = {
  id?: string;
  make: string;
  model: string;
  year: number;
  engine?: string;
  regOrVin?: string;
};

export type FilterState = {
  searchQuery: string;
  make: string;
  category: string;
  condition: string;
  inStockOnly: boolean;
  minPrice: number;
  maxPrice: number;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'stock';
};
