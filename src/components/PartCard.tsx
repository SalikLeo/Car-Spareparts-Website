import React from 'react';
import type { SparePart } from '../types';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  AlertTriangle,
  Clock,
  Eye,
  ShoppingCart,
  Star
} from 'lucide-react';

interface PartCardProps {
  part: SparePart;
}

export const PartCard: React.FC<PartCardProps> = ({ part }) => {
  const {
    garageVehicle,
    checkPartCompatibility,
    addToCart,
    setSelectedPartForModal
  } = useApp();

  const compatibility = checkPartCompatibility(part, garageVehicle);

  return (
    <div className="group bg-white rounded-xl border border-carbon-200 hover:border-carbon-400 hover:shadow-card transition-all flex flex-col justify-between overflow-hidden">
      {/* Top Media & Tags Header */}
      <div className="relative bg-carbon-100 p-4 border-b border-carbon-200">
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-2">
          {/* Condition Tag */}
          <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-carbon-800 text-carbon-100 tracking-wider">
            {part.condition}
          </span>

          {/* Stock Tag */}
          {part.stock > 0 ? (
            <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              {part.stock <= 5 ? `Low Stock (${part.stock})` : 'In Stock'}
            </span>
          ) : (
            <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-ruby-50 text-ruby-700 border border-ruby-200">
              Out of Stock
            </span>
          )}
        </div>

        {/* Product Image */}
        <div
          onClick={() => setSelectedPartForModal(part)}
          className="cursor-pointer overflow-hidden rounded-lg aspect-[4/3] bg-carbon-850 border border-carbon-200/80 flex items-center justify-center relative group-hover:scale-[1.02] transition-transform duration-300"
        >
          <img
            src={part.image}
            alt={part.title}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&h=450&q=80';
            }}
          />
          {/* Quickview overlay button */}
          <div className="absolute inset-0 bg-carbon-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <span className="bg-white/95 text-carbon-900 text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-subtle">
              <Eye className="w-3.5 h-3.5" />
              Technical Specs
            </span>
          </div>
        </div>

        {/* Vehicle Fitment Result Bar */}
        {garageVehicle && (
          <div
            className={`mt-2.5 text-[11px] p-1.5 rounded font-mono flex items-center gap-1.5 ${
              compatibility.fits
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-800 font-medium'
                : 'bg-amber-50 border border-amber-200 text-amber-800'
            }`}
          >
            {compatibility.fits ? (
              <>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="truncate">Fits your {garageVehicle.year} {garageVehicle.model}</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="truncate">May not match selected vehicle</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Manufacturer & OEM code */}
          <div className="flex items-center justify-between text-xs font-mono text-carbon-500 mb-1">
            <span className="font-semibold text-carbon-800 uppercase tracking-wider">
              {part.partManufacturer}
            </span>
            <span className="bg-carbon-100 px-1.5 py-0.5 rounded text-carbon-600 border border-carbon-200 text-[11px]">
              OEM #{part.oemNumber}
            </span>
          </div>

          {/* Title */}
          <h4
            onClick={() => setSelectedPartForModal(part)}
            className="cursor-pointer text-sm font-bold text-carbon-900 hover:text-brand-600 transition-colors line-clamp-2 leading-snug"
          >
            {part.title}
          </h4>

          {/* Category & Key Specification chips */}
          <div className="mt-2.5 flex flex-wrap gap-1 text-[11px] font-mono text-carbon-600">
            <span className="bg-carbon-100 px-2 py-0.5 rounded border border-carbon-200">
              {part.category}
            </span>
            <span className="bg-carbon-100 px-2 py-0.5 rounded border border-carbon-200">
              {part.brandName} Series
            </span>
          </div>

          {/* Short specification snippet */}
          <p className="mt-2 text-xs text-carbon-500 line-clamp-2">
            {part.shortDescription}
          </p>
        </div>

        {/* Rating & Ships in */}
        <div className="mt-3 pt-3 border-t border-carbon-100 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 text-amber-500 font-mono">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="font-bold text-carbon-800">{part.rating.toFixed(1)}</span>
            <span className="text-carbon-400">({part.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1 text-carbon-500 font-mono text-[11px]">
            <Clock className="w-3 h-3 text-carbon-400" />
            Ships in {part.shipsInDays}d
          </div>
        </div>

        {/* Pricing & Add to Cart Action */}
        <div className="mt-3 pt-3 border-t border-carbon-200 flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] text-carbon-400 uppercase tracking-wider font-mono">Direct Price</div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold font-mono text-carbon-900">
                ${part.price.toFixed(2)}
              </span>
              {part.originalPrice && (
                <span className="text-xs text-carbon-400 line-through font-mono">
                  ${part.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={() => addToCart(part, 1)}
            disabled={part.stock <= 0}
            className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              part.stock > 0
                ? 'bg-carbon-900 hover:bg-brand-600 text-white shadow-subtle active:scale-95'
                : 'bg-carbon-200 text-carbon-400 cursor-not-allowed'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
