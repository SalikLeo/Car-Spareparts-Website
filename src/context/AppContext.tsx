import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  CarBrand,
  SparePart,
  Order,
  OrderItem,
  CommissionSettings,
  GarageVehicle,
  FilterState,
  CartItem
} from '../types';
import {
  INITIAL_BRANDS,
  INITIAL_PARTS,
  INITIAL_ORDERS,
  INITIAL_COMMISSION_SETTINGS
} from '../data/initialData';

interface AppContextType {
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

  // Checkout Modal
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;

  // Part Detail Modal
  selectedPartForModal: SparePart | null;
  setSelectedPartForModal: (part: SparePart | null) => void;

  // Garage Vehicle Selection
  garageVehicle: GarageVehicle | null;
  setGarageVehicle: (vehicle: GarageVehicle | null) => void;
  checkPartCompatibility: (part: SparePart, vehicle: GarageVehicle | null) => {
    fits: boolean;
    reason: string;
  };

  // Filters & Search
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;

  // Quick Action
  selectBrandQuickFilter: (brandSlug: string) => void;
  selectCategoryQuickFilter: (categoryName: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize from LocalStorage or fallbacks
  const [brands, setBrands] = useState<CarBrand[]>(() => {
    const saved = localStorage.getItem('apex_brands');
    return saved ? JSON.parse(saved) : INITIAL_BRANDS;
  });

  const [parts, setParts] = useState<SparePart[]>(() => {
    const saved = localStorage.getItem('apex_parts_v2');
    return saved ? JSON.parse(saved) : INITIAL_PARTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('apex_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [commissionSettings, setCommissionSettings] = useState<CommissionSettings>(() => {
    const saved = localStorage.getItem('apex_commission_settings');
    return saved ? JSON.parse(saved) : INITIAL_COMMISSION_SETTINGS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('apex_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [garageVehicle, setGarageVehicleState] = useState<GarageVehicle | null>(() => {
    const saved = localStorage.getItem('apex_garage_vehicle');
    return saved ? JSON.parse(saved) : null;
  });

  // Initialize route from current URL path (/admin, /admin/brands, etc.)
  const initialRoute = React.useMemo(() => {
    if (typeof window === 'undefined') return { mode: 'store' as const, tab: 'overview' as const };
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    const search = window.location.search.toLowerCase();

    const isAdmin = path.includes('/admin') || hash.includes('admin') || search.includes('admin');
    if (!isAdmin) return { mode: 'store' as const, tab: 'overview' as const };

    let tab: 'overview' | 'brands' | 'inventory' | 'orders' | 'commission' = 'overview';
    if (path.includes('/brands') || hash.includes('brand') || search.includes('brand')) tab = 'brands';
    else if (path.includes('/inventory') || hash.includes('inventory') || search.includes('inventory')) tab = 'inventory';
    else if (path.includes('/orders') || hash.includes('order') || search.includes('order')) tab = 'orders';
    else if (path.includes('/commission') || hash.includes('commission') || search.includes('commission') || path.includes('/settings')) tab = 'commission';

    // If loaded via ?admin=true or hash, clean up address bar to /admin seamlessly
    if ((search.includes('admin') || hash.includes('admin')) && window.history.replaceState) {
      const cleanUrl = tab === 'overview' ? '/admin' : `/admin/${tab}`;
      window.history.replaceState({ mode: 'admin', tab }, '', cleanUrl);
    }

    return { mode: 'admin' as const, tab };
  }, []);

  // UI state
  const [viewMode, setViewModeState] = useState<'store' | 'admin'>(initialRoute.mode);
  const [adminTab, setAdminTabState] = useState<'overview' | 'brands' | 'inventory' | 'orders' | 'commission'>(initialRoute.tab);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedPartForModal, setSelectedPartForModal] = useState<SparePart | null>(null);

  // Synchronize URL with viewMode & adminTab
  const setViewMode = (mode: 'store' | 'admin') => {
    setViewModeState(mode);
    if (typeof window !== 'undefined') {
      const targetUrl = mode === 'admin' ? (adminTab === 'overview' ? '/admin' : `/admin/${adminTab}`) : '/';
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({ mode, tab: adminTab }, '', targetUrl);
      }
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

  // Listen to popstate (browser back/forward button)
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
    localStorage.setItem('apex_brands', JSON.stringify(brands));
  }, [brands]);

  useEffect(() => {
    localStorage.setItem('apex_parts_v2', JSON.stringify(parts));
  }, [parts]);

  useEffect(() => {
    localStorage.setItem('apex_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('apex_commission_settings', JSON.stringify(commissionSettings));
  }, [commissionSettings]);

  useEffect(() => {
    localStorage.setItem('apex_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (garageVehicle) {
      localStorage.setItem('apex_garage_vehicle', JSON.stringify(garageVehicle));
    } else {
      localStorage.removeItem('apex_garage_vehicle');
    }
  }, [garageVehicle]);

  const setGarageVehicle = (vehicle: GarageVehicle | null) => {
    setGarageVehicleState(vehicle);
    if (vehicle) {
      // automatically match make in filter
      setFilterState(prev => ({
        ...prev,
        make: vehicle.make.toLowerCase()
      }));
    }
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
  };

  const updateStock = (id: string, delta: number) => {
    setParts(prev => prev.map(p => {
      if (p.id === id) {
        const newStock = Math.max(0, p.stock + delta);
        return { ...p, stock: newStock };
      }
      return p;
    }));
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
            ? { ...item, quantity: item.quantity + quantity }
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
      prev.map(item => (item.part.id === partId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.part.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Compatibility checker
  const checkPartCompatibility = (part: SparePart, vehicle: GarageVehicle | null): { fits: boolean; reason: string } => {
    if (!vehicle) {
      return { fits: true, reason: 'Select vehicle to confirm exact fitment' };
    }

    const matchingVehicle = part.compatibleVehicles.find(cv => {
      const makeMatches = cv.make.toLowerCase() === vehicle.make.toLowerCase();
      const modelMatches = cv.model.toLowerCase() === vehicle.model.toLowerCase();
      
      let yearMatches = false;
      if (cv.years.includes('-')) {
        const parts = cv.years.split('-').map(s => parseInt(s.trim()));
        const startYear = parts[0];
        const endYear = parts[1] || 2099;
        yearMatches = vehicle.year >= startYear && vehicle.year <= endYear;
      } else {
        yearMatches = cv.years.includes(vehicle.year.toString());
      }

      return makeMatches && modelMatches && yearMatches;
    });

    if (matchingVehicle) {
      return {
        fits: true,
        reason: `Guaranteed 100% Fit for your ${vehicle.year} ${vehicle.make} ${vehicle.model}`
      };
    } else {
      return {
        fits: false,
        reason: `Does NOT match your selected ${vehicle.year} ${vehicle.make} ${vehicle.model}`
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
    const tax = Number((subtotal * 0.0825).toFixed(2));
    const shipping = subtotal > 150 ? 0 : 15.00;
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
      carInfo: garageVehicle ? `${garageVehicle.year} ${garageVehicle.make} ${garageVehicle.model}` : 'Generic Vehicle',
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

    // Deduct stock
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
        isCheckoutOpen,
        setIsCheckoutOpen,
        selectedPartForModal,
        setSelectedPartForModal,
        garageVehicle,
        setGarageVehicle,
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
