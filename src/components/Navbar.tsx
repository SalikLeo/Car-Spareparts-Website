import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatMoney, getFreeShippingThresholdUsd } from '../utils/formatters';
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
  Heart,
  PackageSearch,
  Trash2,
  Check
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    marketRegion,
    setMarketRegion,
    viewMode,
    setViewMode,
    cartCount,
    cartTotal,
    setIsCartOpen,
    wishlistIds,
    setIsWishlistOpen,
    setIsTrackOrderOpen,
    garageVehicle,
    setGarageVehicle,
    savedVehicles,
    removeSavedVehicle,
    filterState,
    setFilterState,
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

  const freeThreshold = getFreeShippingThresholdUsd(marketRegion);

  return (
    <header className="sticky top-0 z-40 bg-carbon-900 border-b border-carbon-800 text-carbon-100 shadow-elevated">
      {/* Top US / UK Trust & Market Bar */}
      <div className="bg-carbon-950 px-4 py-1.5 text-[11px] border-b border-carbon-800/80 hidden md:flex items-center justify-between font-sans">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between px-2 lg:px-4">
          <div className="flex items-center space-x-5 text-carbon-400">
            <span className="flex items-center gap-1.5 text-carbon-200 font-medium">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Free {marketRegion === 'UK' ? 'UK' : 'US'} Delivery Over {formatMoney(freeThreshold, marketRegion)}
            </span>
            <span className="text-carbon-700">|</span>
            <span>2-Year Parts Warranty</span>
            <span className="text-carbon-700">|</span>
            <span>365-Day Hassle-Free Returns</span>
          </div>

          <div className="flex items-center space-x-4">
            {/* Region Switcher (US / UK) - All prices in USD */}
            <div className="flex items-center bg-carbon-900 rounded-md p-0.5 border border-carbon-800">
              <button
                type="button"
                onClick={() => setMarketRegion('US')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                  marketRegion === 'US'
                    ? 'bg-brand-600 text-white'
                    : 'text-carbon-400 hover:text-white'
                }`}
              >
                US
              </button>
              <button
                type="button"
                onClick={() => setMarketRegion('UK')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                  marketRegion === 'UK'
                    ? 'bg-brand-600 text-white'
                    : 'text-carbon-400 hover:text-white'
                }`}
              >
                UK
              </button>
            </div>
            <span className="text-[11px] text-carbon-400 font-medium">USD ($)</span>

            <span className="text-carbon-700">|</span>

            <button
              type="button"
              onClick={() => setIsTrackOrderOpen(true)}
              className="text-carbon-300 hover:text-white transition-colors flex items-center gap-1 font-medium"
            >
              <PackageSearch className="w-3.5 h-3.5 text-brand-400" />
              <span>Track Order</span>
            </button>

            <span className="text-carbon-700">|</span>

            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'store' ? 'admin' : 'store')}
              className="text-brand-400 hover:text-brand-300 font-semibold transition-colors flex items-center gap-1"
            >
              {viewMode === 'store' ? (
                <>
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Admin Portal</span>
                </>
              ) : (
                <>
                  <Store className="w-3.5 h-3.5" />
                  <span>Back to Store</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3 lg:gap-5">
          {/* Brand Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              onClick={() => {
                setViewMode('store');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer flex items-center gap-2.5 group"
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white shadow-subtle border border-brand-400/30 group-hover:scale-105 transition-transform">
                <Wrench className="w-4.5 h-4.5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg tracking-tight text-white font-sans">
                    APEX<span className="text-brand-500">PARTS</span>
                  </span>
                  <span className="text-[10px] bg-carbon-800 text-carbon-300 px-1.5 py-0.5 rounded font-semibold uppercase tracking-wide border border-carbon-700">
                    {marketRegion}
                  </span>
                </div>
                <p className="text-[11px] text-carbon-400 leading-none hidden sm:block">
                  All Car Brands. One Parts Hub.
                </p>
              </div>
            </div>
          </div>

          {/* My Garage Quick Switcher */}
          <div className="relative hidden lg:block">
            <button
              type="button"
              onClick={() => setGarageDropdownOpen(!garageDropdownOpen)}
              className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                garageVehicle
                  ? 'bg-emerald-950/50 border-emerald-500/50 text-emerald-200'
                  : 'bg-carbon-800/90 border-carbon-700 text-carbon-200 hover:border-carbon-600'
              }`}
            >
              <Car className={`w-4 h-4 ${garageVehicle ? 'text-emerald-400' : 'text-brand-400'}`} />
              <div className="text-left">
                <div className="text-[10px] text-carbon-400 leading-none">
                  {garageVehicle ? 'Active Car' : 'My Garage'}
                </div>
                <div className="font-semibold text-xs truncate max-w-[165px] mt-0.5">
                  {garageVehicle
                    ? `${garageVehicle.year} ${garageVehicle.make} ${garageVehicle.model}`
                    : 'Choose Your Car'}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-carbon-400 ml-0.5" />
            </button>

            {garageDropdownOpen && (
              <div className="absolute left-0 mt-2 w-80 bg-carbon-900 border border-carbon-700 rounded-xl shadow-modal p-4 z-50">
                <div className="flex items-center justify-between pb-2.5 border-b border-carbon-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-carbon-300">
                    My Saved Garage ({savedVehicles.length})
                  </span>
                  {garageVehicle && (
                    <button
                      type="button"
                      onClick={() => {
                        setGarageVehicle(null);
                        setGarageDropdownOpen(false);
                      }}
                      className="text-[11px] text-rose-400 hover:text-rose-300 flex items-center gap-1"
                    >
                      <X className="w-3 h-3" /> Clear Filter
                    </button>
                  )}
                </div>

                {garageVehicle && (
                  <div className="mt-3 bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-500/40">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">
                        {garageVehicle.year} {garageVehicle.make} {garageVehicle.model}
                      </span>
                      <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" /> Active
                      </span>
                    </div>
                    {garageVehicle.engine && (
                      <div className="text-[11px] text-carbon-400 mt-0.5">{garageVehicle.engine}</div>
                    )}
                  </div>
                )}

                {savedVehicles.length > 0 && (
                  <div className="mt-3 space-y-1.5">
                    <div className="text-[11px] text-carbon-400 font-medium">Switch saved car:</div>
                    {savedVehicles.map(veh => {
                      const isCurrent =
                        garageVehicle &&
                        garageVehicle.year === veh.year &&
                        garageVehicle.make === veh.make &&
                        garageVehicle.model === veh.model;
                      return (
                        <div
                          key={veh.id || `${veh.year}-${veh.make}-${veh.model}`}
                          className={`flex items-center justify-between p-2 rounded-lg border text-xs transition-colors ${
                            isCurrent
                              ? 'bg-carbon-800 border-brand-500/60 text-white'
                              : 'bg-carbon-950/60 border-carbon-800 text-carbon-300 hover:border-carbon-700'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setGarageVehicle(veh);
                              setGarageDropdownOpen(false);
                            }}
                            className="flex-1 text-left flex items-center gap-2"
                          >
                            {isCurrent && <Check className="w-3.5 h-3.5 text-brand-400 shrink-0" />}
                            <span className="font-medium truncate">
                              {veh.year} {veh.make} {veh.model}
                            </span>
                          </button>
                          {veh.id && (
                            <button
                              type="button"
                              onClick={() => removeSavedVehicle(veh.id!)}
                              className="text-carbon-500 hover:text-rose-400 p-1"
                              title="Remove from garage"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="mt-3 pt-3 border-t border-carbon-800">
                  <button
                    type="button"
                    onClick={() => {
                      setGarageDropdownOpen(false);
                      setViewMode('store');
                      setTimeout(() => {
                        const el = document.getElementById('vehicle-matcher-section');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }, 80);
                    }}
                    className="w-full py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg text-xs font-semibold transition-colors"
                  >
                    + Add or Lookup Another Car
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
                placeholder="Search part name, car model, or OEM #..."
                value={filterState.searchQuery}
                onChange={handleSearchChange}
                className="w-full bg-carbon-800/90 text-sm text-white placeholder-carbon-400 pl-9 pr-8 py-2 rounded-lg border border-carbon-700 focus:border-brand-500 focus:bg-carbon-800 focus:outline-none transition-colors"
              />
              <Search className="w-4 h-4 text-carbon-400 absolute left-3 top-2.5 pointer-events-none" />
              {filterState.searchQuery && (
                <button
                  type="button"
                  onClick={() => setFilterState(prev => ({ ...prev, searchQuery: '' }))}
                  className="absolute right-2.5 top-2.5 text-carbon-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Admin Switch */}
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'store' ? 'admin' : 'store')}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                viewMode === 'admin'
                  ? 'bg-brand-600 border-brand-500 text-white'
                  : 'bg-carbon-800 border-carbon-700 text-carbon-200 hover:bg-carbon-700 hover:text-white'
              }`}
            >
              {viewMode === 'admin' ? (
                <>
                  <Store className="w-3.5 h-3.5" />
                  <span>Storefront</span>
                </>
              ) : (
                <>
                  <LayoutDashboard className="w-3.5 h-3.5 text-brand-400" />
                  <span>Admin</span>
                </>
              )}
            </button>

            {/* Saved Parts / Wishlist */}
            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              className="relative flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-carbon-800 hover:bg-carbon-700 border border-carbon-700 text-carbon-100 transition-colors"
              title="Saved Parts"
            >
              <Heart className={`w-4 h-4 ${wishlistIds.length > 0 ? 'text-rose-400 fill-rose-400' : 'text-carbon-300'}`} />
              {wishlistIds.length > 0 && (
                <span className="text-[11px] font-bold tabular-nums text-carbon-200">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            {/* Shopping Cart button */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white transition-colors shadow-subtle"
              title="Open Basket / Cart"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="text-xs font-bold hidden sm:inline tabular-nums">
                {cartCount > 0 ? formatMoney(cartTotal, marketRegion) : marketRegion === 'UK' ? 'Basket' : 'Cart'}
              </span>
              {cartCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-carbon-950 text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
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
              placeholder="Search part name, model, or OEM #..."
              value={filterState.searchQuery}
              onChange={handleSearchChange}
              className="w-full bg-carbon-800 text-sm text-white placeholder-carbon-400 pl-9 pr-8 py-2 rounded-lg border border-carbon-700 focus:border-brand-500 focus:outline-none"
            />
            <Search className="w-4 h-4 text-carbon-400 absolute left-3 top-2.5 pointer-events-none" />
            {filterState.searchQuery && (
              <button
                type="button"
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
        <div className="md:hidden bg-carbon-900 border-b border-carbon-800 px-4 pt-2 pb-5 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-carbon-800">
            <div className="flex items-center bg-carbon-950 rounded-md p-0.5 border border-carbon-800">
              <button
                type="button"
                onClick={() => setMarketRegion('US')}
                className={`px-2.5 py-1 rounded text-xs font-semibold ${
                  marketRegion === 'US' ? 'bg-brand-600 text-white' : 'text-carbon-400'
                }`}
              >
                US
              </button>
              <button
                type="button"
                onClick={() => setMarketRegion('UK')}
                className={`px-2.5 py-1 rounded text-xs font-semibold ${
                  marketRegion === 'UK' ? 'bg-brand-600 text-white' : 'text-carbon-400'
                }`}
              >
                UK
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsTrackOrderOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="text-xs bg-carbon-800 text-carbon-200 px-2.5 py-1.5 rounded font-medium"
              >
                Track Order
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode(viewMode === 'store' ? 'admin' : 'store');
                  setMobileMenuOpen(false);
                }}
                className="text-xs bg-brand-600 text-white px-2.5 py-1.5 rounded font-semibold"
              >
                {viewMode === 'store' ? 'Admin Panel' : 'Storefront'}
              </button>
            </div>
          </div>

          <div>
            <div className="text-xs text-carbon-400 mb-1.5">Active Car:</div>
            {garageVehicle ? (
              <div className="bg-carbon-800 p-2.5 rounded-lg flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-emerald-400">
                    {garageVehicle.year} {garageVehicle.make} {garageVehicle.model}
                  </div>
                  {garageVehicle.engine && (
                    <div className="text-[11px] text-carbon-400">{garageVehicle.engine}</div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setGarageVehicle(null)}
                  className="text-xs text-rose-400 p-1"
                >
                  Clear
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  const el = document.getElementById('vehicle-matcher-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-2 bg-carbon-800 text-carbon-200 text-xs rounded-lg border border-carbon-700 font-medium"
              >
                + Choose Your Car for Exact Fitment
              </button>
            )}
          </div>

          <div>
            <div className="text-xs text-carbon-400 mb-2 font-medium">Popular Makes:</div>
            <div className="grid grid-cols-3 gap-2">
              {brands.slice(0, 6).map(brand => (
                <button
                  type="button"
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
