import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Wrench,
  ShieldCheck,
  Truck,
  RotateCcw,
  Lock,
  Globe
} from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const {
    brands,
    selectBrandQuickFilter,
    setViewMode,
    setIsTrackOrderOpen,
    marketRegion,
    setMarketRegion
  } = useApp();

  return (
    <footer className="bg-carbon-950 text-carbon-300 border-t border-carbon-800 text-xs font-sans">
      {/* US / UK Service Promises */}
      <div className="border-b border-carbon-800/80 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-carbon-900 border border-carbon-800 text-brand-500 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">100% Fitment Guarantee</h4>
              <p className="text-carbon-400 text-xs mt-0.5">
                Match by car model, VIN, or UK reg plate with confidence.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-carbon-900 border border-carbon-800 text-brand-500 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Fast US & UK Dispatch</h4>
              <p className="text-carbon-400 text-xs mt-0.5">
                Same-day warehouse dispatch from regional depots in the US and UK.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-carbon-900 border border-carbon-800 text-brand-500 shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">365-Day Easy Returns</h4>
              <p className="text-carbon-400 text-xs mt-0.5">
                Unused parts can be returned within a full year for an instant refund.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-carbon-900 border border-carbon-800 text-brand-500 shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">2-Year Parts Warranty</h4>
              <p className="text-carbon-400 text-xs mt-0.5">
                Protected coverage on all OEM and replacement auto components.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white">
                <Wrench className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-base tracking-tight text-white">
                APEX<span className="text-brand-500">PARTS</span> HUB
              </span>
            </div>
            <p className="text-carbon-400 text-xs leading-relaxed max-w-sm">
              Your single online hub for Toyota, Honda, Mercedes-Benz, BMW, Audi, Ford, VW, and every major car brand. Built for everyday drivers and busy garages across the US and UK.
            </p>
            <div className="flex items-center gap-3 text-xs text-carbon-400">
              <span className="flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-brand-500" /> US & UK Warehouses
              </span>
              <span>&middot;</span>
              <button
                type="button"
                onClick={() => setMarketRegion(marketRegion === 'US' ? 'UK' : 'US')}
                className="text-brand-400 hover:text-brand-300 font-semibold"
              >
                Switch to {marketRegion === 'US' ? 'UK Hub' : 'US Hub'} (USD)
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-3">
              Popular Brands
            </h4>
            <ul className="space-y-1.5 text-xs text-carbon-400">
              {brands.slice(0, 6).map(b => (
                <li key={b.id}>
                  <button
                    type="button"
                    onClick={() => {
                      selectBrandQuickFilter(b.slug);
                      window.scrollTo({ top: 380, behavior: 'smooth' });
                    }}
                    className="hover:text-brand-400 transition-colors"
                  >
                    {b.name} Spare Parts
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-3">
              More Brands
            </h4>
            <ul className="space-y-1.5 text-xs text-carbon-400">
              {brands.slice(6, 12).map(b => (
                <li key={b.id}>
                  <button
                    type="button"
                    onClick={() => {
                      selectBrandQuickFilter(b.slug);
                      window.scrollTo({ top: 380, behavior: 'smooth' });
                    }}
                    className="hover:text-brand-400 transition-colors"
                  >
                    {b.name} Spare Parts
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-3">
              Customer & Admin
            </h4>
            <ul className="space-y-2 text-xs text-carbon-400">
              <li>
                <button
                  type="button"
                  onClick={() => setIsTrackOrderOpen(true)}
                  className="hover:text-white transition-colors"
                >
                  Track an Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setViewMode('admin')}
                  className="text-brand-400 hover:text-brand-300 font-semibold"
                >
                  Admin Control Panel &rarr;
                </button>
              </li>
              <li>Trade Accounts</li>
              <li>Fitment Guarantee</li>
              <li>Delivery & Returns</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-carbon-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-carbon-500 gap-3">
          <div>
            &copy; {CURRENT_YEAR} APEX PARTS HUB. All manufacturer names and OEM references are used for fitment identification purposes only.
          </div>
          <div className="flex items-center gap-3 text-carbon-400">
            <span>US Fulfillment: Austin, TX & Detroit, MI</span>
            <span>&middot;</span>
            <span>UK Fulfillment: Birmingham & London</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
