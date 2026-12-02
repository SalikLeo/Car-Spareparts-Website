import React from 'react';
import type { SparePart } from '../types';
import { useApp } from '../context/AppContext';
import { formatMoney } from '../utils/formatters';
import {
  ShieldCheck,
  AlertTriangle,
  Clock,
  Eye,
  ShoppingCart,
  Star,
  Heart,
  Scale
} from 'lucide-react';

interface PartCardProps {
  part: SparePart;
}

export const PartCard: React.FC<PartCardProps> = ({ part }) => {
  const {
    marketRegion,
    garageVehicle,
    checkPartCompatibility,
    addToCart,
    setSelectedPartForModal,
    wishlistIds,
    toggleWishlist,
    compareIds,
    toggleCompare
  } = useApp();

  const compatibility = checkPartCompatibility(part, garageVehicle);
  const isSaved = wishlistIds.includes(part.id);
  const isComparing = compareIds.includes(part.id);

  return (
    <div className="part-card group bg-white rounded-xl border border-carbon-200 hover:border-carbon-300 hover:shadow-elevated transition-all duration-200 flex flex-col justify-between overflow-hidden">
      {/* Top Studio Media & Status Header */}
      <div className="relative bg-carbon-50 p-4 border-b border-carbon-200/80">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
              part.condition === 'Genuine OEM'
                ? 'bg-carbon-900 text-white border-carbon-900'
                : part.condition === 'Performance'
                ? 'bg-brand-50 text-brand-700 border-brand-200'
                : 'bg-white text-carbon-700 border-carbon-300'
            }`}
          >
            {part.condition}
          </span>

          <div className="flex items-center gap-1.5">
            {part.stock > 0 ? (
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                {part.stock <= 5 ? `Only ${part.stock} Left` : 'In Stock'}
              </span>
            ) : (
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200">
                Out of Stock
              </span>
            )}

            <button
              type="button"
              onClick={() => toggleWishlist(part.id)}
              title={isSaved ? 'Remove from Saved Parts' : 'Save for Later'}
              className={`p-1 rounded-md border transition-colors ${
                isSaved
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'bg-white border-carbon-200 text-carbon-400 hover:text-rose-500'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Studio Part Photo */}
        <div
          onClick={() => setSelectedPartForModal(part)}
          className="cursor-pointer overflow-hidden rounded-lg aspect-[4/3] bg-[#F4F6F8] border border-carbon-200/70 flex items-center justify-center relative"
        >
          <img
            src={part.image}
            alt={part.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-carbon-900/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="bg-white text-carbon-900 text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-card">
              <Eye className="w-3.5 h-3.5" />
              View Details
            </span>
          </div>
        </div>

        {/* Vehicle Fitment Result Bar */}
        {garageVehicle && (
          <div
            className={`mt-2.5 text-[11px] px-2.5 py-1.5 rounded-md flex items-center gap-1.5 ${
              compatibility.fits
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold'
                : 'bg-amber-50 border border-amber-200 text-amber-800 font-medium'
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
                <span className="truncate">Check fitment for {garageVehicle.model}</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-carbon-500 mb-1">
            <span className="font-bold text-carbon-800">
              {part.partManufacturer}
            </span>
            <span className="bg-carbon-100 px-1.5 py-0.5 rounded text-carbon-600 border border-carbon-200 text-[11px] tabular-nums">
              OEM {part.oemNumber}
            </span>
          </div>

          <h4
            onClick={() => setSelectedPartForModal(part)}
            className="cursor-pointer text-sm font-bold text-carbon-900 hover:text-brand-600 transition-colors line-clamp-2 leading-snug"
          >
            {part.title}
          </h4>

          <div className="mt-2 flex flex-wrap gap-1 text-[11px] text-carbon-600">
            <span className="bg-carbon-100 px-2 py-0.5 rounded border border-carbon-200/80">
              {part.brandName}
            </span>
            <span className="bg-carbon-100 px-2 py-0.5 rounded border border-carbon-200/80">
              {part.category}
            </span>
          </div>

          <p className="mt-2 text-xs text-carbon-500 line-clamp-2 leading-relaxed">
            {part.shortDescription}
          </p>
        </div>

        {/* Rating, Dispatch & Compare Toggle */}
        <div className="mt-3 pt-2.5 border-t border-carbon-100 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="font-bold text-carbon-800 tabular-nums">{part.rating.toFixed(1)}</span>
            <span className="text-carbon-400 tabular-nums">({part.reviewCount})</span>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => toggleCompare(part.id)}
              className={`flex items-center gap-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                isComparing ? 'text-brand-600 font-semibold' : 'text-carbon-500 hover:text-carbon-800'
              }`}
              title="Compare up to 3 parts side-by-side"
            >
              <Scale className="w-3 h-3 shrink-0" />
              <span>{isComparing ? 'Comparing' : 'Compare'}</span>
            </button>
            <div className="flex items-center gap-1 text-carbon-500 text-[11px] whitespace-nowrap">
              <Clock className="w-3 h-3 text-carbon-400 shrink-0" />
              <span>{part.shipsInDays === 1 ? 'Next-Day' : `${part.shipsInDays}d Ship`}</span>
            </div>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="mt-3 pt-3 border-t border-carbon-200 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold text-carbon-900 tabular-nums">
                {formatMoney(part.price, marketRegion)}
              </span>
              {part.originalPrice && (
                <span className="text-xs text-carbon-400 line-through tabular-nums">
                  {formatMoney(part.originalPrice, marketRegion)}
                </span>
              )}
            </div>
            <div className="text-[10px] text-emerald-700 font-semibold">
              {part.warrantyMonths / 12}-Year Warranty
            </div>
          </div>

          <button
            type="button"
            onClick={() => addToCart(part, 1)}
            disabled={part.stock <= 0}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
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
