import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Wrench,
  Search,
  ShoppingCart,
  ShieldCheck,
  LayoutDashboard,
  Store,
  ChevronDown,
  Car,
  X,
  Menu,
  Percent
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    viewMode,
    setViewMode,
    cartCount,
    setIsCartOpen,
    garageVehicle,
    setGarageVehicle,
    filterState,
    setFilterState,
    commissionSettings,
    brands
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [garageDropdownOpen, setGarageDropdownOpen] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilterState(prev => ({
      ...prev,
      searchQuery: e.target.value
    }));
  };

  return (
    <header className="sticky top-0 z-40 bg-carbon-900 border-b border-carbon-800 text-carbon-100 shadow-elevated">
      {/* Top micro-bar: Trust & Commission Transparency info */}
      <div className="bg-carbon-950/80 px-4 py-1.5 text-xs border-b border-carbon-800/60 hidden md:flex items-center justify-between font-mono">
        <div className="flex items-center space-x-6 text-carbon-400">
          <span className="flex items-center gap-1.5 text-carbon-300">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            GLOBAL OEM & TIER-1 MULTI-BRAND EXCHANGE
          </span>
          <span className="text-carbon-500">|</span>
          <span>CERTIFIED DIRECT FITMENT GUARANTEE</span>
          <span className="text-carbon-500">|</span>
          <span className="text-carbon-400">48-HR EXPRESS FREIGHT TO 64 COUNTRIES</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-carbon-400 flex items-center gap-1">
            <Percent className="w-3 h-3 text-brand-500" />
            Platform Fee: <span className="text-brand-400 font-semibold">{commissionSettings.globalRatePercent}%</span> (Fair Dealer Rate)
          </span>
          <span className="text-carbon-600">|</span>
          <button
            onClick={() => setViewMode(viewMode === 'store' ? 'admin' : 'store')}
            className="text-xs text-brand-400 hover:text-brand-300 font-sans font-medium transition-colors flex items-center gap-1"
          >
            {viewMode === 'store' ? (
              <>
                <LayoutDashboard className="w-3 h-3" />
                Admin Portal Switch
              </>
            ) : (
              <>
                <Store className="w-3 h-3" />
                Return to Storefront
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div
              onClick={() => {
                setViewMode('store');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer flex items-center gap-2.5 group"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white shadow-subtle border border-brand-400/30 group-hover:scale-105 transition-transform">
                <Wrench className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg tracking-wider text-white font-mono">
                    APEX<span className="text-brand-500">PARTS</span>
                  </span>
                  <span className="text-[10px] bg-carbon-800 text-carbon-300 px-1.5 py-0.5 rounded uppercase tracking-wider font-mono border border-carbon-700">
                    HUB
                  </span>
                </div>
                <p className="text-[11px] text-carbon-400 tracking-tight leading-none hidden sm:block">
                  Universal Multi-Make Automotive Exchange
                </p>
              </div>
            </div>
          </div>

          {/* Quick Vehicle Matcher Badge / Dropdown */}
          <div className="relative hidden lg:block">
            <button
              onClick={() => setGarageDropdownOpen(!garageDropdownOpen)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                garageVehicle
                  ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
                  : 'bg-carbon-800/80 border-carbon-700 text-carbon-200 hover:border-carbon-600'
              }`}
            >
              <Car className={`w-4 h-4 ${garageVehicle ? 'text-emerald-400' : 'text-brand-500'}`} />
              <div className="text-left">
                <div className="text-[10px] text-carbon-400 uppercase tracking-wider leading-none">
                  {garageVehicle ? 'Active Vehicle' : 'My Garage'}
                </div>
                <div className="font-semibold text-xs truncate max-w-[170px]">
                  {garageVehicle
                    ? `${garageVehicle.year} ${garageVehicle.make} ${garageVehicle.model}`
                    : 'Select Your Vehicle'}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-carbon-400 ml-1" />
            </button>

            {/* Garage dropdown overlay */}
            {garageDropdownOpen && (
              <div className="absolute left-0 mt-2 w-72 bg-carbon-900 border border-carbon-700 rounded-xl shadow-modal p-4 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between pb-2 border-b border-carbon-800">
                  <span className="text-xs font-semibold uppercase tracking-wider text-carbon-300">
                    Selected Vehicle
                  </span>
                  {garageVehicle && (
                    <button
                      onClick={() => {
                        setGarageVehicle(null);
                        setGarageDropdownOpen(false);
                      }}
                      className="text-[11px] text-ruby-400 hover:text-ruby-300 flex items-center gap-1"
                    >
                      <X className="w-3 h-3" /> Clear
                    </button>
                  )}
                </div>

                {garageVehicle ? (
                  <div className="mt-3 bg-carbon-800/80 p-3 rounded-lg border border-carbon-700">
                    <div className="text-sm font-bold text-white">
                      {garageVehicle.year} {garageVehicle.make} {garageVehicle.model}
                    </div>
                    <div className="text-xs text-carbon-400 mt-0.5">
                      {garageVehicle.engine || 'Standard Powertrain'}
                    </div>
                    <div className="mt-2.5 flex items-center gap-1.5 text-xs text-emerald-400">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      100% Fitment filter enabled
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 text-xs text-carbon-400">
                    No vehicle currently selected. Use the Vehicle Matcher below to guarantee compatibility with your car.
                  </div>
                )}

                <div className="mt-3 pt-3 border-t border-carbon-800">
                  <button
                    onClick={() => {
                      setGarageDropdownOpen(false);
                      const el = document.getElementById('vehicle-matcher-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-2 bg-brand-600 hover:bg-brand-500 text-white rounded text-xs font-semibold transition-colors"
                  >
                    {garageVehicle ? 'Change Vehicle' : 'Configure Vehicle Now'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <input
                type="text"
                placeholder="Search by Part Name, OEM # (e.g. 04465-33470), SKU..."
                value={filterState.searchQuery}
                onChange={handleSearchChange}
                className="w-full bg-carbon-800/90 text-sm text-white placeholder-carbon-400 pl-9 pr-8 py-2 rounded-lg border border-carbon-700 focus:border-brand-500 focus:bg-carbon-850 focus:outline-none transition-colors"
              />
              <Search className="w-4 h-4 text-carbon-400 absolute left-3 top-2.5 pointer-events-none" />
              {filterState.searchQuery && (
                <button
                  onClick={() => setFilterState(prev => ({ ...prev, searchQuery: '' }))}
                  className="absolute right-2.5 top-2.5 text-carbon-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Admin Switch Button */}
            <button
              onClick={() => setViewMode(viewMode === 'store' ? 'admin' : 'store')}
              className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                viewMode === 'admin'
                  ? 'bg-brand-600 border-brand-500 text-white'
                  : 'bg-carbon-800 border-carbon-700 text-carbon-200 hover:bg-carbon-750 hover:text-white'
              }`}
            >
              {viewMode === 'admin' ? (
                <>
                  <Store className="w-3.5 h-3.5" />
                  <span>Store View</span>
                </>
              ) : (
                <>
                  <LayoutDashboard className="w-3.5 h-3.5 text-brand-400" />
                  <span>Admin Panel</span>
                </>
              )}
            </button>

            {/* Shopping Cart button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-lg bg-carbon-800 hover:bg-carbon-700 border border-carbon-700 text-carbon-100 transition-colors"
              title="Open Shopping Cart"
            >
              <ShoppingCart className="w-4 h-4 text-brand-400" />
              <span className="text-xs font-semibold hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-brand-500 text-white text-[11px] font-bold flex items-center justify-center font-mono animate-in zoom-in">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-carbon-800 text-carbon-300 hover:text-white md:hidden"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="pb-3 md:hidden">
          <div className="relative">
            <input
              type="text"
              placeholder="Search part name, OEM #..."
              value={filterState.searchQuery}
              onChange={handleSearchChange}
              className="w-full bg-carbon-800 text-sm text-white placeholder-carbon-400 pl-9 pr-8 py-2 rounded-lg border border-carbon-700 focus:border-brand-500 focus:outline-none"
            />
            <Search className="w-4 h-4 text-carbon-400 absolute left-3 top-2.5 pointer-events-none" />
            {filterState.searchQuery && (
              <button
                onClick={() => setFilterState(prev => ({ ...prev, searchQuery: '' }))}
                className="absolute right-2.5 top-2.5 text-carbon-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-carbon-900 border-b border-carbon-800 px-4 pt-2 pb-5 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-carbon-800">
            <span className="text-xs font-mono text-carbon-400">NAVIGATION & MODE</span>
            <button
              onClick={() => {
                setViewMode(viewMode === 'store' ? 'admin' : 'store');
                setMobileMenuOpen(false);
              }}
              className="text-xs bg-brand-600 text-white px-2.5 py-1 rounded font-medium flex items-center gap-1.5"
            >
              {viewMode === 'store' ? (
                <>
                  <LayoutDashboard className="w-3 h-3" /> Go to Admin Panel
                </>
              ) : (
                <>
                  <Store className="w-3 h-3" /> Go to Storefront
                </>
              )}
            </button>
          </div>

          <div>
            <div className="text-xs text-carbon-400 mb-1.5">Selected Vehicle:</div>
            {garageVehicle ? (
              <div className="bg-carbon-800 p-2.5 rounded-lg flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-emerald-400">
                    {garageVehicle.year} {garageVehicle.make} {garageVehicle.model}
                  </div>
                  <div className="text-[11px] text-carbon-400">{garageVehicle.engine}</div>
                </div>
                <button
                  onClick={() => setGarageVehicle(null)}
                  className="text-xs text-ruby-400 p-1"
                >
                  Clear
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  const el = document.getElementById('vehicle-matcher-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-2 bg-carbon-800 hover:bg-carbon-750 text-carbon-200 text-xs rounded border border-carbon-700"
              >
                + Select Vehicle to Check Fitment
              </button>
            )}
          </div>

          <div className="pt-2">
            <div className="text-xs text-carbon-400 mb-2 font-mono">QUICK MAKES FILTER:</div>
            <div className="grid grid-cols-3 gap-2">
              {brands.slice(0, 6).map(brand => (
                <button
                  key={brand.id}
                  onClick={() => {
                    setFilterState(prev => ({ ...prev, make: brand.slug }));
                    setMobileMenuOpen(false);
                  }}
                  className={`text-xs py-1.5 px-2 rounded text-center border font-medium ${
                    filterState.make === brand.slug
                      ? 'bg-brand-600 text-white border-brand-500'
                      : 'bg-carbon-800 text-carbon-300 border-carbon-700'
                  }`}
                >
                  {brand.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
