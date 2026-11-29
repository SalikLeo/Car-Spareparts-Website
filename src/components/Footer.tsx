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

export const Footer: React.FC = () => {
  const { brands, selectBrandQuickFilter, setViewMode } = useApp();

  return (
    <footer className="bg-carbon-950 text-carbon-300 border-t border-carbon-800 text-xs font-sans">
      {/* Trust & Guarantee Banner */}
      <div className="border-b border-carbon-800/80 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-carbon-900 border border-carbon-800 text-brand-500 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">100% Fitment Guarantee</h4>
              <p className="text-carbon-400 text-xs mt-0.5">
                Exact factory VIN and OEM cross-reference matching prevents returns.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-carbon-900 border border-carbon-800 text-brand-500 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Direct Distribution Hub</h4>
              <p className="text-carbon-400 text-xs mt-0.5">
                Parts ship directly from vetted OEM depots in Germany, Japan, and the USA.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-carbon-900 border border-carbon-800 text-brand-500 shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">30-Day Hassle-Free Returns</h4>
              <p className="text-carbon-400 text-xs mt-0.5">
                Pre-printed return labels and instant automated refund authorization.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-carbon-900 border border-carbon-800 text-brand-500 shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Secure Dealer Escrow</h4>
              <p className="text-carbon-400 text-xs mt-0.5">
                Funds released to suppliers only after delivery verification.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand Bio */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white">
                <Wrench className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-base tracking-wider text-white font-mono">
                APEX<span className="text-brand-500">PARTS</span> HUB
              </span>
            </div>
            <p className="text-carbon-400 text-xs leading-relaxed max-w-sm">
              The centralized multi-brand automotive exchange uniting OEM and Tier-1 certified manufacturers. Designed so mechanics, dealerships, and car owners never have to search multiple fragmented websites.
            </p>
            <div className="flex items-center gap-4 text-xs font-mono text-carbon-400">
              <span className="flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-brand-500" /> 64 Countries
              </span>
              <span>&bull;</span>
              <span>ISO 9001:2015 Depots</span>
            </div>
          </div>

          {/* Quick Automobile Companies index */}
          <div>
            <h4 className="text-white font-mono font-bold uppercase tracking-wider text-xs mb-3">
              Automobile Companies
            </h4>
            <ul className="space-y-1.5 text-xs text-carbon-400">
              {brands.slice(0, 6).map(b => (
                <li key={b.id}>
                  <button
                    onClick={() => {
                      selectBrandQuickFilter(b.slug);
                      window.scrollTo({ top: 300, behavior: 'smooth' });
                    }}
                    className="hover:text-brand-400 transition-colors"
                  >
                    {b.name} Parts
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Luxury & Performance */}
          <div>
            <h4 className="text-white font-mono font-bold uppercase tracking-wider text-xs mb-3">
              Luxury & Performance
            </h4>
            <ul className="space-y-1.5 text-xs text-carbon-400">
              {brands.slice(6, 12).map(b => (
                <li key={b.id}>
                  <button
                    onClick={() => {
                      selectBrandQuickFilter(b.slug);
                      window.scrollTo({ top: 300, behavior: 'smooth' });
                    }}
                    className="hover:text-brand-400 transition-colors"
                  >
                    {b.name} Parts
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Admin & Operations */}
          <div>
            <h4 className="text-white font-mono font-bold uppercase tracking-wider text-xs mb-3">
              Platform & Dealer
            </h4>
            <ul className="space-y-1.5 text-xs text-carbon-400">
              <li>
                <button
                  onClick={() => {
                    setViewMode('admin');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-brand-400 hover:text-brand-300 font-medium"
                >
                  Admin Control Panel &rarr;
                </button>
              </li>
              <li>Supplier Enrollment</li>
              <li>Commission Structure Guide</li>
              <li>OEM Certification Standards</li>
              <li>API Integration Docs</li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & attribution */}
        <div className="mt-12 pt-6 border-t border-carbon-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-carbon-500 font-mono gap-3">
          <div>
            &copy; {new Date().getFullYear()} APEX PARTS HUB. All brand trademarks (Toyota, Honda, Mercedes-Benz, BMW, Porsche, Audi, Ford, Nissan) belong to their respective original equipment manufacturers.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-carbon-400">Unslop Certified UI</span>
            <span>&bull;</span>
            <span className="text-carbon-400">High Information Density</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
