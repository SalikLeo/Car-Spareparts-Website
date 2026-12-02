import React from 'react';
import { useApp } from '../context/AppContext';
import { formatMoney } from '../utils/formatters';
import {
  X,
  ShieldCheck,
  Check,
  AlertTriangle,
  Truck,
  Wrench,
  Star,
  Building,
  FileText,
  Heart,
  Scale
} from 'lucide-react';

export const PartDetailModal: React.FC = () => {
  const {
    marketRegion,
    selectedPartForModal,
    setSelectedPartForModal,
    addToCart,
    garageVehicle,
    checkPartCompatibility,
    wishlistIds,
    toggleWishlist,
    compareIds,
    toggleCompare
  } = useApp();

  if (!selectedPartForModal) return null;

  const part = selectedPartForModal;
  const compatibility = checkPartCompatibility(part, garageVehicle);
  const isSaved = wishlistIds.includes(part.id);
  const isComparing = compareIds.includes(part.id);

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 overflow-y-auto bg-carbon-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div className="relative bg-white rounded-2xl max-w-3xl w-full border border-carbon-300 shadow-modal overflow-hidden text-carbon-900 my-8">
        {/* Header Bar */}
        <div className="bg-carbon-900 text-white px-6 py-4 flex items-center justify-between border-b border-carbon-800">
          <div className="flex items-center gap-2.5">
            <span className="text-xs bg-brand-600 px-2.5 py-0.5 rounded font-bold uppercase tracking-wide">
              Part Details & Fitment
            </span>
            <span className="text-xs text-carbon-400 tabular-nums">
              SKU: {part.sku}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedPartForModal(null)}
            className="p-1 rounded-lg text-carbon-400 hover:text-white hover:bg-carbon-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 max-h-[78vh] overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="bg-[#F4F6F8] rounded-xl overflow-hidden border border-carbon-200 aspect-[4/3] flex items-center justify-center">
              <img
                src={part.image}
                alt={part.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider bg-carbon-100 text-carbon-800 px-2 py-0.5 rounded border border-carbon-200">
                    {part.partManufacturer}
                  </span>
                  <span className="text-xs text-carbon-500 tabular-nums">
                    OEM {part.oemNumber}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(part.id)}
                    className={`p-1.5 rounded-lg border text-xs ${
                      isSaved ? 'bg-rose-50 border-rose-200 text-rose-600' : 'border-carbon-200 text-carbon-500'
                    }`}
                    title="Save Part"
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCompare(part.id)}
                    className={`p-1.5 rounded-lg border text-xs ${
                      isComparing ? 'bg-brand-50 border-brand-200 text-brand-600' : 'border-carbon-200 text-carbon-500'
                    }`}
                    title="Compare Part"
                  >
                    <Scale className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="text-xl font-bold text-carbon-900 leading-snug">
                {part.title}
              </h3>

              <div className="flex items-center gap-3 text-xs">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-bold text-carbon-800 tabular-nums">{part.rating}</span>
                  <span className="text-carbon-400">({part.reviewCount} reviews)</span>
                </div>
                <span className="text-carbon-300">|</span>
                <span className="text-emerald-700 font-semibold">{part.warrantyMonths / 12}-Year Warranty</span>
              </div>

              <div className="p-3.5 rounded-xl bg-carbon-50 border border-carbon-200 flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-carbon-500 font-medium">Direct Price</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-carbon-950 tabular-nums">
                      {formatMoney(part.price, marketRegion)}
                    </span>
                    {part.originalPrice && (
                      <span className="text-xs text-carbon-400 line-through tabular-nums">
                        {formatMoney(part.originalPrice, marketRegion)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs px-2.5 py-1 rounded-md font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {part.stock > 0 ? `In Stock (${part.stock})` : 'Out of Stock'}
                  </span>
                  <div className="text-[11px] text-carbon-500 mt-1">
                    {part.shipsInDays === 1 ? 'Next-day dispatch' : `Ships in ${part.shipsInDays} days`}
                  </div>
                </div>
              </div>

              <div
                className={`p-3 rounded-lg border text-xs flex items-start gap-2.5 ${
                  garageVehicle
                    ? compatibility.fits
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-amber-50 border-amber-300 text-amber-900'
                    : 'bg-carbon-100 border-carbon-300 text-carbon-700'
                }`}
              >
                {garageVehicle ? (
                  compatibility.fits ? (
                    <>
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>Guaranteed Fit</strong>
                        <p className="mt-0.5 text-[11px]">{compatibility.reason}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>Check Vehicle Match</strong>
                        <p className="mt-0.5 text-[11px]">{compatibility.reason}</p>
                      </div>
                    </>
                  )
                ) : (
                  <>
                    <Wrench className="w-4 h-4 text-carbon-500 shrink-0 mt-0.5" />
                    <div>
                      <strong>No Car Selected</strong>
                      <p className="mt-0.5 text-[11px]">
                        Pick your vehicle at the top of the page to verify exact fitment.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-carbon-500 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              Overview & Highlights
            </h4>
            <p className="text-sm text-carbon-700 leading-relaxed">
              {part.shortDescription}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
              {part.features.map((feat, idx) => (
                <li key={idx} className="text-xs text-carbon-600 flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-carbon-500 mb-2">
              Specifications
            </h4>
            <div className="bg-carbon-50 border border-carbon-200 rounded-xl overflow-hidden text-xs">
              <table className="w-full text-left">
                <tbody>
                  {Object.entries(part.specifications).map(([key, val], idx) => (
                    <tr key={key} className={idx % 2 === 0 ? 'bg-white' : 'bg-carbon-50'}>
                      <td className="px-4 py-2.5 font-medium text-carbon-600 border-r border-carbon-200 w-1/2">
                        {key}
                      </td>
                      <td className="px-4 py-2.5 text-carbon-900 font-semibold w-1/2">
                        {val}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-white border-t border-carbon-200">
                    <td className="px-4 py-2.5 font-medium text-carbon-600 border-r border-carbon-200">
                      Weight
                    </td>
                    <td className="px-4 py-2.5 text-carbon-900 font-semibold tabular-nums">
                      {part.weightKg} kg
                    </td>
                  </tr>
                  <tr className="bg-carbon-50 border-t border-carbon-200">
                    <td className="px-4 py-2.5 font-medium text-carbon-600 border-r border-carbon-200">
                      Authorized Depot
                    </td>
                    <td className="px-4 py-2.5 text-carbon-900 font-semibold flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-carbon-500" />
                      {part.supplierName}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-carbon-500 mb-2">
              Fits These Vehicles
            </h4>
            <div className="border border-carbon-200 rounded-xl overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-carbon-100 text-carbon-600 border-b border-carbon-200">
                  <tr>
                    <th className="px-3.5 py-2">Make</th>
                    <th className="px-3.5 py-2">Model</th>
                    <th className="px-3.5 py-2">Years</th>
                    <th className="px-3.5 py-2">Engine / Trim</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-carbon-200 text-xs">
                  {part.compatibleVehicles.map((cv, i) => (
                    <tr key={i} className="hover:bg-carbon-50">
                      <td className="px-3.5 py-2 font-bold text-carbon-900">{cv.make}</td>
                      <td className="px-3.5 py-2 text-carbon-700">{cv.model}</td>
                      <td className="px-3.5 py-2 text-carbon-600 tabular-nums">{cv.years}</td>
                      <td className="px-3.5 py-2 text-carbon-500">{cv.engine || 'All Engines'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-carbon-100 px-6 py-4 border-t border-carbon-200 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-carbon-600 font-medium">
            <Truck className="w-4 h-4 text-brand-600" />
            <span>Tracked {marketRegion === 'UK' ? 'UK & International' : 'US & International'} Delivery</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedPartForModal(null)}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-carbon-700 hover:bg-carbon-200 transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                addToCart(part, 1);
                setSelectedPartForModal(null);
              }}
              disabled={part.stock <= 0}
              className={`px-5 py-2 rounded-lg text-xs font-bold text-white transition-colors shadow-subtle tabular-nums ${
                part.stock > 0
                  ? 'bg-brand-600 hover:bg-brand-500 active:scale-95'
                  : 'bg-carbon-400 cursor-not-allowed'
              }`}
            >
              Add to {marketRegion === 'UK' ? 'Basket' : 'Cart'} ({formatMoney(part.price, marketRegion)})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
