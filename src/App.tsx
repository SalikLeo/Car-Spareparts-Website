import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { VehicleMatcher } from './components/VehicleMatcher';
import { BrandGrid } from './components/BrandGrid';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { PartDetailModal } from './components/PartDetailModal';
import { AdminLayout } from './components/admin/AdminLayout';

const MainContent: React.FC = () => {
  const { viewMode } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-carbon-50 text-carbon-900 font-sans selection:bg-brand-500 selection:text-white">
      <Navbar />

      {viewMode === 'store' ? (
        <main className="flex-1">
          <VehicleMatcher />
          <BrandGrid />
          <CatalogSection />
        </main>
      ) : (
        <main className="flex-1">
          <AdminLayout />
        </main>
      )}

      {viewMode === 'store' && <Footer />}

      {/* Global Modals & Drawers */}
      <CartDrawer />
      <CheckoutModal />
      <PartDetailModal />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;
