import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { BrandMark } from './BrandMark';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Building2, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const BrandGrid: React.FC = () => {
  const { brands, parts, filterState, selectBrandQuickFilter } = useApp();
  const sectionRef = useRef<HTMLElement>(null);

  const activeBrands = brands.filter(b => b.active);

  useGSAP(
    () => {
      gsap.from('.brand-tile', {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.04,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-10 bg-[#E8ECF2] border-b border-carbon-300/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-600">
              <Building2 className="w-3.5 h-3.5" />
              <span>Shop by Car Brand</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-carbon-900 tracking-tight mt-1">
              All Major Manufacturers in One Hub
            </h2>
          </div>
          <p className="text-xs text-carbon-600">
            {activeBrands.length} Brands Ready &middot; Direct OEM & OE Supply
          </p>
        </div>

        {/* Brand cards grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-3.5">
          {activeBrands.map(brand => {
            const isSelected = filterState.make.toLowerCase() === brand.slug.toLowerCase();
            const brandPartsCount = parts.filter(
              p =>
                p.brandId.toLowerCase() === brand.id.toLowerCase() ||
                p.compatibleVehicles.some(cv => cv.make.toLowerCase() === brand.name.toLowerCase())
            ).length;

            return (
              <button
                type="button"
                key={brand.id}
                onClick={() => selectBrandQuickFilter(brand.slug)}
                className={`brand-tile group relative text-left p-3.5 rounded-xl border transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-brand-50/90 border-brand-500 shadow-elevated ring-1 ring-brand-500'
                    : 'bg-[#F5F7FA] border-carbon-300/90 hover:border-brand-400 hover:bg-[#FAFBFD] shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <BrandMark name={brand.name} active={isSelected} />
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-carbon-200/70 text-carbon-700 border border-carbon-300/80">
                    {brand.country}
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <h3
                      className={`font-bold text-sm leading-tight transition-colors ${
                        isSelected ? 'text-brand-700' : 'text-carbon-900 group-hover:text-brand-600'
                      }`}
                    >
                      {brand.name}
                    </h3>
                    {isSelected && (
                      <span className="w-4 h-4 rounded-full bg-brand-500 text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-carbon-600 mt-1 tabular-nums">
                    {brandPartsCount} {brandPartsCount === 1 ? 'part' : 'parts'} ready
                  </div>
                </div>

                <div className="mt-2.5 pt-2 border-t border-carbon-200/90 text-[10px] text-carbon-500 truncate">
                  {brand.models.slice(0, 3).join(', ')}
                </div>
              </button>
            );
          })}
        </div>

        {filterState.make && (
          <div className="mt-4 flex items-center justify-between text-xs text-carbon-700 bg-[#F5F7FA] p-2.5 rounded-lg border border-carbon-300">
            <span>
              Showing parts for <strong className="text-brand-600 capitalize">{filterState.make}</strong>
            </span>
            <button
              type="button"
              onClick={() => selectBrandQuickFilter('')}
              className="text-xs text-carbon-700 hover:text-carbon-900 underline underline-offset-2 font-medium"
            >
              Show All Brands
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
