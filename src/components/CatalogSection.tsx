import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { PartCard } from './PartCard';
import { formatMoney, convertPrice } from '../utils/formatters';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Filter,
  SlidersHorizontal,
  RotateCcw,
  ShieldCheck,
  Disc,
  Cog,
  Wrench,
  Zap,
  Thermometer,
  Layers,
  Fuel,
  CarFront,
  X
} from 'lucide-react';
import type { PartCategory } from '../types';

gsap.registerPlugin(ScrollTrigger);

export const CatalogSection: React.FC = () => {
  const {
    marketRegion,
    parts,
    brands,
    filterState,
    setFilterState,
    resetFilters,
    garageVehicle,
    checkPartCompatibility,
    selectCategoryQuickFilter
  } = useApp();

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [onlyGuaranteedFits, setOnlyGuaranteedFits] = useState(true);
  const gridRef = useRef<HTMLDivElement>(null);

  const categories: { label: PartCategory; icon: React.ReactNode }[] = [
    { label: 'Brakes & Rotors', icon: <Disc className="w-4 h-4" /> },
    { label: 'Engine Parts', icon: <Cog className="w-4 h-4" /> },
    { label: 'Suspension & Steering', icon: <Wrench className="w-4 h-4" /> },
    { label: 'Electrical & Ignition', icon: <Zap className="w-4 h-4" /> },
    { label: 'Cooling & Heating', icon: <Thermometer className="w-4 h-4" /> },
    { label: 'Filters & Service', icon: <Layers className="w-4 h-4" /> },
    { label: 'Transmission', icon: <Fuel className="w-4 h-4" /> },
    { label: 'Body & Lighting', icon: <CarFront className="w-4 h-4" /> }
  ];

  // Filtering logic
  const filteredParts = parts.filter(part => {
    if (filterState.searchQuery) {
      const q = filterState.searchQuery.toLowerCase();
      const matchTitle = part.title.toLowerCase().includes(q);
      const matchOem = part.oemNumber.toLowerCase().includes(q);
      const matchSku = part.sku.toLowerCase().includes(q);
      const matchBrand = part.brandName.toLowerCase().includes(q);
      const matchMfr = part.partManufacturer.toLowerCase().includes(q);
      const matchVehicles = part.compatibleVehicles.some(
        cv => cv.make.toLowerCase().includes(q) || cv.model.toLowerCase().includes(q)
      );
      if (!matchTitle && !matchOem && !matchSku && !matchBrand && !matchMfr && !matchVehicles) {
        return false;
      }
    }

    if (filterState.make) {
      const brandMatch =
        part.brandId.toLowerCase() === filterState.make.toLowerCase() ||
        part.brandName.toLowerCase() === filterState.make.toLowerCase();
      const vehicleMatch = part.compatibleVehicles.some(
        cv => cv.make.toLowerCase() === filterState.make.toLowerCase()
      );
      if (!brandMatch && !vehicleMatch) return false;
    }

    if (filterState.category && part.category !== filterState.category) {
      return false;
    }

    if (filterState.condition && part.condition !== filterState.condition) {
      return false;
    }

    if (filterState.inStockOnly && part.stock <= 0) {
      return false;
    }

    if (part.price < filterState.minPrice || part.price > filterState.maxPrice) {
      return false;
    }

    if (garageVehicle && onlyGuaranteedFits) {
      const comp = checkPartCompatibility(part, garageVehicle);
      if (!comp.fits) return false;
    }

    return true;
  });

  const sortedParts = [...filteredParts].sort((a, b) => {
    if (filterState.sortBy === 'price-asc') return a.price - b.price;
    if (filterState.sortBy === 'price-desc') return b.price - a.price;
    if (filterState.sortBy === 'rating') return b.rating - a.rating;
    if (filterState.sortBy === 'stock') return b.stock - a.stock;
    return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
  });

  useGSAP(
    () => {
      if (!gridRef.current) return;
      const cards = gridRef.current.querySelectorAll('.part-card');
      if (cards.length === 0) return;

      gsap.fromTo(
        cards,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.035,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        }
      );
    },
    { scope: gridRef, dependencies: [filterState.make, filterState.category, filterState.sortBy, onlyGuaranteedFits] }
  );

  return (
    <section id="catalog-section" className="py-10 bg-carbon-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-carbon-500">
              Shop by Category
            </span>
            {filterState.category && (
              <button
                type="button"
                onClick={() => selectCategoryQuickFilter('')}
                className="text-xs font-semibold text-brand-600 hover:text-brand-700"
              >
                Show All Categories
              </button>
            )}
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              type="button"
              onClick={() => selectCategoryQuickFilter('')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all flex items-center gap-2 ${
                !filterState.category
                  ? 'bg-carbon-900 text-white border-carbon-900 shadow-subtle'
                  : 'bg-white text-carbon-700 border-carbon-300 hover:border-carbon-400'
              }`}
            >
              All Parts
            </button>
            {categories.map(cat => {
              const active = filterState.category === cat.label;
              return (
                <button
                  type="button"
                  key={cat.label}
                  onClick={() => selectCategoryQuickFilter(cat.label)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all flex items-center gap-2 ${
                    active
                      ? 'bg-brand-600 text-white border-brand-600 shadow-subtle'
                      : 'bg-white text-carbon-700 border-carbon-300 hover:border-carbon-400'
                  }`}
                >
                  <span className={active ? 'text-white' : 'text-carbon-500'}>
                    {cat.icon}
                  </span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block bg-white p-5 rounded-2xl border border-carbon-200 shadow-card sticky top-24 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-carbon-200">
              <div className="flex items-center gap-2 font-bold text-sm text-carbon-900">
                <SlidersHorizontal className="w-4 h-4 text-brand-600" />
                <span>Filter Parts</span>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs text-carbon-500 hover:text-carbon-800 flex items-center gap-1 font-medium"
                title="Reset all filters"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Make */}
            <div>
              <label className="block text-xs font-bold text-carbon-700 mb-2">
                Car Brand
              </label>
              <select
                value={filterState.make}
                onChange={e => setFilterState(prev => ({ ...prev, make: e.target.value }))}
                className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-carbon-50"
              >
                <option value="">All Car Brands</option>
                {brands.filter(b => b.active).map(b => (
                  <option key={b.id} value={b.slug}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Part Grade */}
            <div>
              <label className="block text-xs font-bold text-carbon-700 mb-2">
                Part Grade
              </label>
              <select
                value={filterState.condition}
                onChange={e => setFilterState(prev => ({ ...prev, condition: e.target.value }))}
                className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-carbon-50"
              >
                <option value="">All Grades</option>
                <option value="Genuine OEM">Genuine OEM</option>
                <option value="OE Replacement">OE Replacement</option>
                <option value="Performance">Performance</option>
                <option value="Remanufactured">Remanufactured</option>
              </select>
            </div>

            {/* Max Price */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold text-carbon-700">Max Price</span>
                <span className="font-bold text-brand-600 tabular-nums">
                  {filterState.maxPrice >= 1000
                    ? 'Any'
                    : formatMoney(filterState.maxPrice, marketRegion)}
                </span>
              </div>
              <input
                type="range"
                min={30}
                max={1000}
                step={10}
                value={filterState.maxPrice}
                onChange={e => setFilterState(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                className="w-full accent-brand-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-carbon-400 mt-1 tabular-nums">
                <span>{marketRegion === 'UK' ? '£25' : '$30'}</span>
                <span>{marketRegion === 'UK' ? '£200' : '$250'}</span>
                <span>{marketRegion === 'UK' ? `£${convertPrice(500, 'UK')}+` : '$500+'}</span>
              </div>
            </div>

            {/* In Stock */}
            <div className="pt-2 border-t border-carbon-200">
              <label className="flex items-center gap-2.5 cursor-pointer text-xs font-medium text-carbon-800">
                <input
                  type="checkbox"
                  checked={filterState.inStockOnly}
                  onChange={e => setFilterState(prev => ({ ...prev, inStockOnly: e.target.checked }))}
                  className="rounded text-brand-600 focus:ring-brand-500 w-4 h-4 border-carbon-300"
                />
                <span>In Stock Only</span>
              </label>
            </div>

            {/* Garage Status */}
            {garageVehicle && (
              <div className="p-3.5 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-900 space-y-2">
                <div className="flex items-center justify-between font-bold">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Active Car</span>
                  </span>
                  <span className="text-[10px] bg-emerald-200 text-emerald-900 px-1.5 py-0.5 rounded font-bold uppercase">
                    Linked
                  </span>
                </div>
                <p className="text-[11px] text-emerald-800 leading-snug">
                  Fitment verified for <strong>{garageVehicle.year} {garageVehicle.make} {garageVehicle.model}</strong>.
                </p>
                <label className="flex items-center gap-2 cursor-pointer pt-1.5 border-t border-emerald-200 text-[11px] text-emerald-950 font-bold">
                  <input
                    type="checkbox"
                    checked={onlyGuaranteedFits}
                    onChange={e => setOnlyGuaranteedFits(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5"
                  />
                  <span>Show ONLY Guaranteed Fits</span>
                </label>
              </div>
            )}
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-3 space-y-5">
            <div className="bg-white p-4 rounded-2xl border border-carbon-200 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden p-2 rounded-lg bg-carbon-100 text-carbon-700 border border-carbon-300 flex items-center gap-1.5 font-medium"
                >
                  <Filter className="w-3.5 h-3.5" />
                  <span>Filters</span>
                </button>
                <span className="text-carbon-800 font-bold tabular-nums">
                  {sortedParts.length} {sortedParts.length === 1 ? 'part' : 'parts'} available
                </span>
                {filterState.make && (
                  <span className="bg-carbon-100 px-2.5 py-1 rounded-md text-carbon-700 border border-carbon-200 flex items-center gap-1.5 capitalize font-medium">
                    {filterState.make}
                    <button
                      type="button"
                      onClick={() => setFilterState(prev => ({ ...prev, make: '' }))}
                      className="text-carbon-400 hover:text-carbon-700"
                    >
                      &times;
                    </button>
                  </span>
                )}
                {filterState.category && (
                  <span className="bg-carbon-100 px-2.5 py-1 rounded-md text-carbon-700 border border-carbon-200 flex items-center gap-1.5 font-medium">
                    {filterState.category}
                    <button
                      type="button"
                      onClick={() => setFilterState(prev => ({ ...prev, category: '' }))}
                      className="text-carbon-400 hover:text-carbon-700"
                    >
                      &times;
                    </button>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-carbon-500 font-medium">Sort by:</span>
                <select
                  value={filterState.sortBy}
                  onChange={e => setFilterState(prev => ({ ...prev, sortBy: e.target.value as any }))}
                  className="bg-carbon-50 border border-carbon-300 text-carbon-800 text-xs rounded-lg px-2.5 py-1.5 focus:border-brand-500 focus:outline-none font-medium"
                >
                  <option value="featured">Most Popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="stock">Most In Stock</option>
                </select>
              </div>
            </div>

            {sortedParts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-carbon-200 p-12 text-center shadow-card">
                <Wrench className="w-12 h-12 text-carbon-300 mx-auto mb-3 stroke-[1.2]" />
                <h3 className="text-base font-bold text-carbon-900">
                  No parts match those filters
                </h3>
                <p className="text-xs text-carbon-500 max-w-md mx-auto mt-1">
                  Try clearing your brand or category filters, unchecking "Show ONLY Guaranteed Fits", or searching by OEM number.
                </p>
                <div className="mt-4 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="px-4 py-2 bg-brand-600 text-white rounded-lg text-xs font-semibold hover:bg-brand-500 transition-colors"
                  >
                    Reset Filters
                  </button>
                  {garageVehicle && onlyGuaranteedFits && (
                    <button
                      type="button"
                      onClick={() => setOnlyGuaranteedFits(false)}
                      className="px-4 py-2 bg-carbon-100 text-carbon-800 rounded-lg text-xs font-semibold hover:bg-carbon-200 transition-colors"
                    >
                      Show All Compatible Parts
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {sortedParts.map(part => (
                  <PartCard key={part.id} part={part} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFilterOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-carbon-950/70 backdrop-blur-xs flex justify-end"
        >
          <div className="w-full max-w-xs bg-white h-full p-5 flex flex-col justify-between text-carbon-900 overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-carbon-200">
                <span className="font-bold text-sm">Filter Parts</span>
                <button type="button" onClick={() => setMobileFilterOpen(false)} className="p-1">
                  <X className="w-5 h-5 text-carbon-500" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-carbon-700 mb-1.5">
                  Car Brand
                </label>
                <select
                  value={filterState.make}
                  onChange={e => setFilterState(prev => ({ ...prev, make: e.target.value }))}
                  className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 bg-carbon-50"
                >
                  <option value="">All Brands</option>
                  {brands.map(b => (
                    <option key={b.id} value={b.slug}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-carbon-700 mb-1.5">
                  Category
                </label>
                <select
                  value={filterState.category}
                  onChange={e => setFilterState(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 bg-carbon-50"
                >
                  <option value="">All Categories</option>
                  {categories.map(c => (
                    <option key={c.label} value={c.label}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-bold text-carbon-700">Max Price:</span>
                  <span className="text-brand-600 font-bold tabular-nums">
                    {filterState.maxPrice >= 1000
                      ? 'Any'
                      : formatMoney(filterState.maxPrice, marketRegion)}
                  </span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={1000}
                  step={10}
                  value={filterState.maxPrice}
                  onChange={e => setFilterState(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                  className="w-full accent-brand-600"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs font-medium text-carbon-800">
                  <input
                    type="checkbox"
                    checked={filterState.inStockOnly}
                    onChange={e => setFilterState(prev => ({ ...prev, inStockOnly: e.target.checked }))}
                    className="rounded text-brand-600 w-4 h-4"
                  />
                  <span>In Stock Only</span>
                </label>
              </div>
            </div>

            <div className="pt-4 border-t border-carbon-200 flex gap-2">
              <button
                type="button"
                onClick={resetFilters}
                className="flex-1 py-2.5 rounded-lg bg-carbon-100 text-carbon-700 text-xs font-semibold"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2.5 rounded-lg bg-brand-600 text-white text-xs font-bold"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
