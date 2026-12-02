import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { LenisProvider } from './components/LenisProvider';
import { Navbar } from './components/Navbar';
import { VehicleMatcher } from './components/VehicleMatcher';
import { BrandGrid } from './components/BrandGrid';
import { CatalogSection } from './components/CatalogSection';
import { OEMTrustBand } from './components/OEMTrustBand';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CompareBar, CompareModal } from './components/CompareModal';
import { CheckoutModal } from './components/CheckoutModal';
import { PartDetailModal } from './components/PartDetailModal';
import { TrackOrderModal } from './components/TrackOrderModal';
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
          <OEMTrustBand />
        </main>
      ) : (
        <main className="flex-1">
          <AdminLayout />
        </main>
      )}

      {viewMode === 'store' && <Footer />}

      {/* Interactive Drawers, Bars & Modals */}
      <CompareBar />
      <CompareModal />
      <CartDrawer />
      <WishlistDrawer />
      <CheckoutModal />
      <PartDetailModal />
      <TrackOrderModal />
    </div>
  );
};

export function App() {
  return (
    <LenisProvider>
      <AppProvider>
        <MainContent />
      </AppProvider>
    </LenisProvider>
  );
}

export default App;
