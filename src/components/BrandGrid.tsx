import React from 'react';
import { useApp } from '../context/AppContext';
import { Building2, Check } from 'lucide-react';

export const BrandGrid: React.FC = () => {
  const { brands, parts, filterState, selectBrandQuickFilter } = useApp();

  const activeBrands = brands.filter(b => b.active);

  return (
    <section className="py-8 bg-carbon-900 border-b border-carbon-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-400">
              <Building2 className="w-3.5 h-3.5" />
              Unified OEM Manufacturer Directory
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">
              Browse Spare Parts by Automobile Company
            </h2>
          </div>
          <p className="text-xs text-carbon-400 font-mono">
            {activeBrands.length} ACTIVE MAKES SUPPORTED &bull; ZERO INTERNET HOPPING
          </p>
        </div>

        {/* Brand cards grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {activeBrands.map(brand => {
            const isSelected = filterState.make.toLowerCase() === brand.slug.toLowerCase();
            const brandPartsCount = parts.filter(
              p => p.brandId.toLowerCase() === brand.id.toLowerCase() ||
                   p.compatibleVehicles.some(cv => cv.make.toLowerCase() === brand.name.toLowerCase())
            ).length;

            return (
              <button
                key={brand.id}
                onClick={() => selectBrandQuickFilter(brand.slug)}
                className={`group relative text-left p-3.5 rounded-xl border transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-brand-950/70 border-brand-500 shadow-elevated ring-1 ring-brand-500'
                    : 'bg-carbon-950/80 border-carbon-800 hover:border-carbon-600 hover:bg-carbon-850'
                }`}
              >
                {/* Header: Logo badge + Country */}
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-carbon-800 border border-carbon-700/80 p-1 flex items-center justify-center">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="w-full h-full object-cover rounded"
                      loading="lazy"
                    />
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-carbon-800 text-carbon-400 border border-carbon-700">
                    {brand.country}
                  </span>
                </div>

                {/* Brand Name & Info */}
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className={`font-bold text-sm leading-tight transition-colors ${
                      isSelected ? 'text-brand-400' : 'text-white group-hover:text-brand-300'
                    }`}>
                      {brand.name}
                    </h3>
                    {isSelected && (
                      <span className="w-4 h-4 rounded-full bg-brand-500 text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-carbon-400 mt-1 font-mono">
                    {brandPartsCount} {brandPartsCount === 1 ? 'part' : 'parts'} listed
                  </div>
                </div>

                {/* Popular models micro list */}
                <div className="mt-2.5 pt-2 border-t border-carbon-800/80 text-[10px] text-carbon-500 truncate font-mono">
                  {brand.models.slice(0, 3).join(', ')}...
                </div>
              </button>
            );
          })}
        </div>

        {filterState.make && (
          <div className="mt-4 flex items-center justify-between text-xs font-mono text-carbon-400 bg-carbon-950/50 p-2.5 rounded-lg border border-carbon-800">
            <span>
              Filtering catalog exclusively for manufacturer: <strong className="text-brand-400 uppercase">{filterState.make}</strong>
            </span>
            <button
              onClick={() => selectBrandQuickFilter('')}
              className="text-xs text-carbon-300 hover:text-white underline underline-offset-2"
            >
              Show All Makes
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
