import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  CarBrand,
  SparePart,
  Order,
  OrderItem,
  CommissionSettings,
  GarageVehicle,
  FilterState,
  CartItem,
  MarketRegion
} from '../types';
import {
  INITIAL_BRANDS,
  INITIAL_PARTS,
  INITIAL_ORDERS,
  INITIAL_COMMISSION_SETTINGS
} from '../data/initialData';
import { getFreeShippingThresholdUsd, getStandardShippingUsd } from '../utils/formatters';

interface AppContextType {
  // Region / Market (US or UK)
  marketRegion: MarketRegion;
  setMarketRegion: (region: MarketRegion) => void;

  // Navigation & View
  viewMode: 'store' | 'admin';
  setViewMode: (mode: 'store' | 'admin') => void;
  adminTab: 'overview' | 'brands' | 'inventory' | 'orders' | 'commission';
  setAdminTab: (tab: 'overview' | 'brands' | 'inventory' | 'orders' | 'commission') => void;

  // Data
  brands: CarBrand[];
  parts: SparePart[];
  orders: Order[];
  commissionSettings: CommissionSettings;

  // Brands Management (Admin)
  addBrand: (brand: Omit<CarBrand, 'id'>) => void;
  updateBrand: (id: string, brand: Partial<CarBrand>) => void;
  toggleBrandActive: (id: string) => void;
  deleteBrand: (id: string) => void;

  // Parts Management (Admin)
  addPart: (part: Omit<SparePart, 'id'>) => void;
  updatePart: (id: string, part: Partial<SparePart>) => void;
  deletePart: (id: string) => void;
  updateStock: (id: string, delta: number) => void;

  // Commission & Settings (Admin)
  updateCommissionSettings: (newSettings: Partial<CommissionSettings>) => void;
  calculateCommissionForAmount: (amount: number, category?: string) => {
    ratePercent: number;
    commissionAmount: number;
    supplierPayout: number;
  };

  // Orders & Checkout
  createOrder: (orderData: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    shippingAddress: string;
    paymentMethod: 'Credit Card' | 'Wire Transfer' | 'Cash on Delivery';
  }) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;

  // Cart
  cart: CartItem[];
  addToCart: (part: SparePart, quantity?: number) => void;
  removeFromCart: (partId: string) => void;
  updateCartQuantity: (partId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  cartTotal: number;
  cartCount: number;

  // Wishlist (Saved Parts)
  wishlistIds: string[];
  toggleWishlist: (partId: string) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;

  // Compare Parts (up to 3)
  compareIds: string[];
  toggleCompare: (partId: string) => void;
  clearCompare: () => void;
  isCompareOpen: boolean;
  setIsCompareOpen: (open: boolean) => void;

  // Modals
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isTrackOrderOpen: boolean;
  setIsTrackOrderOpen: (open: boolean) => void;
  selectedPartForModal: SparePart | null;
  setSelectedPartForModal: (part: SparePart | null) => void;

  // Garage Vehicle Selection (with Multi-Car Saved Garage)
  garageVehicle: GarageVehicle | null;
  setGarageVehicle: (vehicle: GarageVehicle | null) => void;
  savedVehicles: GarageVehicle[];
  removeSavedVehicle: (id: string) => void;
  checkPartCompatibility: (part: SparePart, vehicle: GarageVehicle | null) => {
    fits: boolean;
    reason: string;
  };

  // Filters & Search
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;

  // Quick Actions
  selectBrandQuickFilter: (brandSlug: string) => void;
  selectCategoryQuickFilter: (categoryName: string) => void;
}

function getInitialRoute(): {
  mode: 'store' | 'admin';
  tab: 'overview' | 'brands' | 'inventory' | 'orders' | 'commission';
} {
  if (typeof window === 'undefined') return { mode: 'store', tab: 'overview' };
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const search = window.location.search.toLowerCase();

  const isAdmin = path.includes('/admin') || hash.includes('admin') || search.includes('admin');
  if (!isAdmin) return { mode: 'store', tab: 'overview' };

  let tab: 'overview' | 'brands' | 'inventory' | 'orders' | 'commission' = 'overview';
  if (path.includes('/brands') || hash.includes('brand') || search.includes('brand')) tab = 'brands';
  else if (path.includes('/inventory') || hash.includes('inventory') || search.includes('inventory')) tab = 'inventory';
  else if (path.includes('/orders') || hash.includes('order') || search.includes('order')) tab = 'orders';
  else if (path.includes('/commission') || hash.includes('commission') || search.includes('commission') || path.includes('/settings')) tab = 'commission';

  if ((search.includes('admin') || hash.includes('admin')) && window.history.replaceState) {
    const cleanUrl = tab === 'overview' ? '/admin' : `/admin/${tab}`;
    window.history.replaceState({ mode: 'admin', tab }, '', cleanUrl);
  }

  return { mode: 'admin', tab };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [marketRegion, setMarketRegion] = useState<MarketRegion>(() => {
    const saved = localStorage.getItem('apex_region_v3');
    return saved === 'UK' ? 'UK' : 'US';
  });

  const [brands, setBrands] = useState<CarBrand[]>(() => {
    const saved = localStorage.getItem('apex_brands_v3');
    return saved ? JSON.parse(saved) : INITIAL_BRANDS;
  });

  const [parts, setParts] = useState<SparePart[]>(() => {
    const saved = localStorage.getItem('apex_parts_v3');
    return saved ? JSON.parse(saved) : INITIAL_PARTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('apex_orders_v3');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [commissionSettings, setCommissionSettings] = useState<CommissionSettings>(() => {
    const saved = localStorage.getItem('apex_commission_v3');
    return saved ? JSON.parse(saved) : INITIAL_COMMISSION_SETTINGS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('apex_cart_v3');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('apex_wishlist_v3');
    return saved ? JSON.parse(saved) : [];
  });

  const [compareIds, setCompareIds] = useState<string[]>([]);

  const [garageVehicle, setGarageVehicleState] = useState<GarageVehicle | null>(() => {
    const saved = localStorage.getItem('apex_garage_v3');
    return saved ? JSON.parse(saved) : null;
  });

  const [savedVehicles, setSavedVehicles] = useState<GarageVehicle[]>(() => {
    const saved = localStorage.getItem('apex_saved_vehicles_v3');
    return saved
      ? JSON.parse(saved)
      : [
          { id: 'veh-1', year: 2021, make: 'Toyota', model: 'Camry', engine: '2.5L Hybrid' },
          { id: 'veh-2', year: 2020, make: 'BMW', model: '3 Series', engine: '330i / M340i' }
        ];
  });

  // UI state
  const [viewMode, setViewModeState] = useState<'store' | 'admin'>(() => getInitialRoute().mode);
  const [adminTab, setAdminTabState] = useState<'overview' | 'brands' | 'inventory' | 'orders' | 'commission'>(
    () => getInitialRoute().tab
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackOrderOpen, setIsTrackOrderOpen] = useState(false);
  const [selectedPartForModal, setSelectedPartForModal] = useState<SparePart | null>(null);

  // Synchronize URL with viewMode & adminTab
  const setViewMode = (mode: 'store' | 'admin') => {
    setViewModeState(mode);
    if (typeof window !== 'undefined') {
      const targetUrl = mode === 'admin' ? (adminTab === 'overview' ? '/admin' : `/admin/${adminTab}`) : '/';
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({ mode, tab: adminTab }, '', targetUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const setAdminTab = (tab: 'overview' | 'brands' | 'inventory' | 'orders' | 'commission') => {
    setAdminTabState(tab);
    if (typeof window !== 'undefined' && viewMode === 'admin') {
      const targetUrl = tab === 'overview' ? '/admin' : `/admin/${tab}`;
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({ mode: 'admin', tab }, '', targetUrl);
      }
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      const search = window.location.search.toLowerCase();
      const isAdmin = path.includes('/admin') || hash.includes('admin') || search.includes('admin');

      if (isAdmin) {
        setViewModeState('admin');
        if (path.includes('/brands') || hash.includes('brand')) setAdminTabState('brands');
        else if (path.includes('/inventory') || hash.includes('inventory')) setAdminTabState('inventory');
        else if (path.includes('/orders') || hash.includes('order')) setAdminTabState('orders');
        else if (path.includes('/commission') || hash.includes('commission')) setAdminTabState('commission');
        else setAdminTabState('overview');
      } else {
        setViewModeState('store');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Filter State
  const initialFilterState: FilterState = {
    searchQuery: '',
    make: '',
    category: '',
    condition: '',
    inStockOnly: false,
    minPrice: 0,
    maxPrice: 1000,
    sortBy: 'featured'
  };

  const [filterState, setFilterState] = useState<FilterState>(initialFilterState);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('apex_region_v3', marketRegion);
  }, [marketRegion]);

  useEffect(() => {
    localStorage.setItem('apex_brands_v3', JSON.stringify(brands));
  }, [brands]);

  useEffect(() => {
    localStorage.setItem('apex_parts_v3', JSON.stringify(parts));
  }, [parts]);

  useEffect(() => {
    localStorage.setItem('apex_orders_v3', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('apex_commission_v3', JSON.stringify(commissionSettings));
  }, [commissionSettings]);

  useEffect(() => {
    localStorage.setItem('apex_cart_v3', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('apex_wishlist_v3', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    localStorage.setItem('apex_saved_vehicles_v3', JSON.stringify(savedVehicles));
  }, [savedVehicles]);

  useEffect(() => {
    if (garageVehicle) {
      localStorage.setItem('apex_garage_v3', JSON.stringify(garageVehicle));
    } else {
      localStorage.removeItem('apex_garage_v3');
    }
  }, [garageVehicle]);

  const setGarageVehicle = (vehicle: GarageVehicle | null) => {
    setGarageVehicleState(vehicle);
    if (vehicle) {
      const normalizedMake = vehicle.make.toLowerCase();
      const matchedBrand = brands.find(
        b => b.name.toLowerCase() === normalizedMake || b.slug.toLowerCase() === normalizedMake
      );
      setFilterState(prev => ({
        ...prev,
        make: matchedBrand ? matchedBrand.slug : normalizedMake
      }));
      // Also save to multi-car garage if not already present
      setSavedVehicles(prev => {
        const exists = prev.some(
          v =>
            v.year === vehicle.year &&
            v.make.toLowerCase() === vehicle.make.toLowerCase() &&
            v.model.toLowerCase() === vehicle.model.toLowerCase()
        );
        if (exists) return prev;
        return [{ ...vehicle, id: `veh-${Date.now()}` }, ...prev].slice(0, 5);
      });
    } else {
      setFilterState(prev => ({
        ...prev,
        make: ''
      }));
    }
  };

  const removeSavedVehicle = (id: string) => {
    setSavedVehicles(prev => prev.filter(v => v.id !== id));
  };

  // Brands management
  const addBrand = (brandData: Omit<CarBrand, 'id'>) => {
    const newId = brandData.slug || brandData.name.toLowerCase().replace(/\s+/g, '-');
    const newBrand: CarBrand = {
      ...brandData,
      id: newId
    };
    setBrands(prev => [newBrand, ...prev]);
  };

  const updateBrand = (id: string, updatedFields: Partial<CarBrand>) => {
    setBrands(prev => prev.map(b => (b.id === id ? { ...b, ...updatedFields } : b)));
  };

  const toggleBrandActive = (id: string) => {
    setBrands(prev => prev.map(b => (b.id === id ? { ...b, active: !b.active } : b)));
  };

  const deleteBrand = (id: string) => {
    setBrands(prev => prev.filter(b => b.id !== id));
  };

  // Parts management
  const addPart = (partData: Omit<SparePart, 'id'>) => {
    const newId = `part-${Date.now().toString(36)}`;
    const newPart: SparePart = {
      ...partData,
      id: newId
    };
    setParts(prev => [newPart, ...prev]);
  };

  const updatePart = (id: string, updatedFields: Partial<SparePart>) => {
    setParts(prev => prev.map(p => (p.id === id ? { ...p, ...updatedFields } : p)));
  };

  const deletePart = (id: string) => {
    setParts(prev => prev.filter(p => p.id !== id));
    removeFromCart(id);
    setWishlistIds(prev => prev.filter(w => w !== id));
    setCompareIds(prev => prev.filter(c => c !== id));
  };

  const updateStock = (id: string, delta: number) => {
    setParts(prev =>
      prev.map(p => {
        if (p.id === id) {
          const newStock = Math.max(0, p.stock + delta);
          return { ...p, stock: newStock };
        }
        return p;
      })
    );
  };

  // Commission calculation helper
  const calculateCommissionForAmount = (amount: number, category?: string) => {
    let ratePercent = commissionSettings.globalRatePercent;
    if (
      commissionSettings.enableCategoryOverrides &&
      category &&
      commissionSettings.categoryRates[category as keyof typeof commissionSettings.categoryRates] !== undefined
    ) {
      ratePercent = commissionSettings.categoryRates[category as keyof typeof commissionSettings.categoryRates]!;
    }
    const commissionAmount = Number(((amount * ratePercent) / 100).toFixed(2));
    const supplierPayout = Number((amount - commissionAmount).toFixed(2));
    return {
      ratePercent,
      commissionAmount,
      supplierPayout
    };
  };

  const updateCommissionSettings = (newSettings: Partial<CommissionSettings>) => {
    setCommissionSettings(prev => ({ ...prev, ...newSettings }));
  };

  // Cart operations
  const addToCart = (part: SparePart, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.part.id === part.id);
      if (existing) {
        return prev.map(item =>
          item.part.id === part.id
            ? { ...item, quantity: Math.min(part.stock, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { part, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (partId: string) => {
    setCart(prev => prev.filter(item => item.part.id !== partId));
  };

  const updateCartQuantity = (partId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(partId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.part.id === partId
          ? { ...item, quantity: Math.min(item.part.stock, quantity) }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.part.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Wishlist & Compare operations
  const toggleWishlist = (partId: string) => {
    setWishlistIds(prev =>
      prev.includes(partId) ? prev.filter(id => id !== partId) : [...prev, partId]
    );
  };

  const toggleCompare = (partId: string) => {
    setCompareIds(prev => {
      if (prev.includes(partId)) return prev.filter(id => id !== partId);
      if (prev.length >= 3) return [...prev.slice(1), partId];
      return [...prev, partId];
    });
  };

  const clearCompare = () => setCompareIds([]);

  // Compatibility checker
  const checkPartCompatibility = (part: SparePart, vehicle: GarageVehicle | null): { fits: boolean; reason: string } => {
    if (!vehicle) {
      return { fits: true, reason: 'Select your vehicle to check exact fitment' };
    }

    const matchingVehicle = part.compatibleVehicles.find(cv => {
      const makeMatches = cv.make.toLowerCase() === vehicle.make.toLowerCase();
      const modelMatches =
        cv.model.toLowerCase() === vehicle.model.toLowerCase() ||
        cv.model.toLowerCase().includes(vehicle.model.toLowerCase()) ||
        vehicle.model.toLowerCase().includes(cv.model.toLowerCase());

      let yearMatches = false;
      if (cv.years.includes('-')) {
        const yearParts = cv.years.split('-').map(s => parseInt(s.trim(), 10));
        const startYear = yearParts[0];
        const endYear = yearParts[1] || 2099;
        yearMatches = vehicle.year >= startYear && vehicle.year <= endYear;
      } else {
        yearMatches = cv.years.includes(vehicle.year.toString());
      }

      return makeMatches && modelMatches && yearMatches;
    });

    if (matchingVehicle) {
      return {
        fits: true,
        reason: `Guaranteed Fit for ${vehicle.year} ${vehicle.make} ${vehicle.model}`
      };
    } else {
      return {
        fits: false,
        reason: `Does not match ${vehicle.year} ${vehicle.make} ${vehicle.model}`
      };
    }
  };

  // Orders creation
  const createOrder = (orderData: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    shippingAddress: string;
    paymentMethod: 'Credit Card' | 'Wire Transfer' | 'Cash on Delivery';
  }): Order => {
    const subtotal = cartTotal;
    const taxRate = marketRegion === 'UK' ? 0.2 : 0.0825; // UK 20% VAT or US 8.25% sales tax
    const tax = Number((subtotal * taxRate).toFixed(2));
    const freeThreshold = getFreeShippingThresholdUsd(marketRegion);
    const shipping = subtotal >= freeThreshold ? 0 : getStandardShippingUsd(marketRegion);
    const totalAmount = Number((subtotal + tax + shipping).toFixed(2));

    const orderItems: OrderItem[] = cart.map(item => {
      const lineTotal = Number((item.part.price * item.quantity).toFixed(2));
      const calc = calculateCommissionForAmount(lineTotal, item.part.category);
      return {
        partId: item.part.id,
        partTitle: item.part.title,
        oemNumber: item.part.oemNumber,
        brandName: item.part.brandName,
        quantity: item.quantity,
        unitPrice: item.part.price,
        totalPrice: lineTotal,
        commissionRate: calc.ratePercent / 100,
        commissionAmount: calc.commissionAmount,
        supplierPayout: calc.supplierPayout
      };
    });

    const totalCommission = Number(
      orderItems.reduce((sum, item) => sum + item.commissionAmount, 0).toFixed(2)
    );
    const totalSupplierPayout = Number(
      orderItems.reduce((sum, item) => sum + item.supplierPayout, 0).toFixed(2)
    );

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: `APX-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: orderData.customerName,
      customerEmail: orderData.customerEmail,
      customerPhone: orderData.customerPhone,
      shippingAddress: orderData.shippingAddress,
      carInfo: garageVehicle
        ? `${garageVehicle.year} ${garageVehicle.make} ${garageVehicle.model}`
        : 'Universal / Multiple Makes',
      items: orderItems,
      subtotal,
      tax,
      shipping,
      totalAmount,
      totalCommission,
      totalSupplierPayout,
      commissionRateApplied: commissionSettings.globalRatePercent / 100,
      status: 'Confirmed',
      paymentMethod: orderData.paymentMethod,
      createdAt: new Date().toISOString()
    };

    cart.forEach(item => {
      updateStock(item.part.id, -item.quantity);
    });

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => (o.id === orderId ? { ...o, status } : o)));
  };

  const resetFilters = () => {
    setFilterState(initialFilterState);
  };

  const selectBrandQuickFilter = (brandSlug: string) => {
    setFilterState(prev => ({
      ...prev,
      make: prev.make === brandSlug ? '' : brandSlug
    }));
  };

  const selectCategoryQuickFilter = (categoryName: string) => {
    setFilterState(prev => ({
      ...prev,
      category: prev.category === categoryName ? '' : categoryName
    }));
  };

  return (
    <AppContext.Provider
      value={{
        marketRegion,
        setMarketRegion,
        viewMode,
        setViewMode,
        adminTab,
        setAdminTab,
        brands,
        parts,
        orders,
        commissionSettings,
        addBrand,
        updateBrand,
        toggleBrandActive,
        deleteBrand,
        addPart,
        updatePart,
        deletePart,
        updateStock,
        updateCommissionSettings,
        calculateCommissionForAmount,
        createOrder,
        updateOrderStatus,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        cartTotal,
        cartCount,
        wishlistIds,
        toggleWishlist,
        isWishlistOpen,
        setIsWishlistOpen,
        compareIds,
        toggleCompare,
        clearCompare,
        isCompareOpen,
        setIsCompareOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isTrackOrderOpen,
        setIsTrackOrderOpen,
        selectedPartForModal,
        setSelectedPartForModal,
        garageVehicle,
        setGarageVehicle,
        savedVehicles,
        removeSavedVehicle,
        checkPartCompatibility,
        filterState,
        setFilterState,
        resetFilters,
        selectBrandQuickFilter,
        selectCategoryQuickFilter
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
