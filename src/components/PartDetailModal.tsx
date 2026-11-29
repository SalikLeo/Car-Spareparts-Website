import React from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  ShieldCheck,
  Check,
  AlertTriangle,
  Truck,
  Wrench,
  Star,
  Building,
  FileText
} from 'lucide-react';

export const PartDetailModal: React.FC = () => {
  const {
    selectedPartForModal,
    setSelectedPartForModal,
    addToCart,
    garageVehicle,
    checkPartCompatibility
  } = useApp();

  if (!selectedPartForModal) return null;

  const part = selectedPartForModal;
  const compatibility = checkPartCompatibility(part, garageVehicle);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-carbon-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in">
      <div className="relative bg-white rounded-2xl max-w-3xl w-full border border-carbon-300 shadow-modal overflow-hidden text-carbon-900 my-8">
        {/* Header Bar */}
        <div className="bg-carbon-900 text-white px-6 py-4 flex items-center justify-between border-b border-carbon-800">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs bg-brand-600 px-2 py-0.5 rounded uppercase tracking-wider font-semibold">
              OEM SPECIFICATION SHEET
            </span>
            <span className="font-mono text-xs text-carbon-400">
              SKU: {part.sku}
            </span>
          </div>
          <button
            onClick={() => setSelectedPartForModal(null)}
            className="p-1 rounded-lg text-carbon-400 hover:text-white hover:bg-carbon-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[80vh] overflow-y-auto space-y-6">
          {/* Top Hero: Image + Quick Meta */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="bg-carbon-100 rounded-xl overflow-hidden border border-carbon-200 aspect-[4/3] flex items-center justify-center">
              <img
                src={part.image}
                alt={part.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&h=450&q=80';
                }}
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider bg-carbon-100 text-carbon-700 px-2 py-0.5 rounded border border-carbon-200">
                  {part.partManufacturer}
                </span>
                <span className="text-xs font-mono text-carbon-500">
                  OEM Ref: #{part.oemNumber}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-carbon-900 leading-snug">
                {part.title}
              </h3>

              <div className="flex items-center gap-3 text-xs font-mono">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-bold text-carbon-800">{part.rating}</span>
                  <span className="text-carbon-400">({part.reviewCount} verified reviews)</span>
                </div>
                <span className="text-carbon-300">|</span>
                <span className="text-carbon-600">{part.warrantyMonths} Mo. Warranty</span>
              </div>

              {/* Price & Stock bar */}
              <div className="p-3.5 rounded-xl bg-carbon-50 border border-carbon-200 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-carbon-500 uppercase tracking-wider font-mono">Exchange Price</div>
                  <div className="text-2xl font-extrabold font-mono text-carbon-950">
                    ${part.price.toFixed(2)}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono px-2 py-1 rounded font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {part.stock > 0 ? `In Stock (${part.stock} units)` : 'Out of Stock'}
                  </span>
                  <div className="text-[11px] text-carbon-500 mt-1 font-mono">
                    Dispatches in {part.shipsInDays} business day
                  </div>
                </div>
              </div>

              {/* Vehicle Compatibility Banner */}
              <div
                className={`p-3 rounded-lg border text-xs font-mono flex items-start gap-2.5 ${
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
                        <strong>GUARANTEED 100% FITMENT</strong>
                        <p className="mt-0.5 text-[11px]">{compatibility.reason}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>POTENTIAL FITMENT MISMATCH</strong>
                        <p className="mt-0.5 text-[11px]">{compatibility.reason}</p>
                      </div>
                    </>
                  )
                ) : (
                  <>
                    <Wrench className="w-4 h-4 text-carbon-500 shrink-0 mt-0.5" />
                    <div>
                      <strong>No Vehicle Selected in Garage</strong>
                      <p className="mt-0.5 text-[11px]">
                        Select your vehicle on the storefront to test compatibility against this part.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Description & Features */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-carbon-500 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              Engineering Overview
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

          {/* Technical Specifications Table */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-carbon-500 mb-2">
              Factory Specifications
            </h4>
            <div className="bg-carbon-50 border border-carbon-200 rounded-xl overflow-hidden font-mono text-xs">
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
                      Shipping Weight
                    </td>
                    <td className="px-4 py-2.5 text-carbon-900 font-semibold">
                      {part.weightKg} kg
                    </td>
                  </tr>
                  <tr className="bg-carbon-50 border-t border-carbon-200">
                    <td className="px-4 py-2.5 font-medium text-carbon-600 border-r border-carbon-200">
                      Verified Supplier
                    </td>
                    <td className="px-4 py-2.5 text-carbon-900 font-semibold flex items-center gap-1.5">
                      <Building className="w-3 h-3 text-carbon-500" />
                      {part.supplierName}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Compatible Vehicles List */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-carbon-500 mb-2">
              Certified Vehicle Application Guide
            </h4>
            <div className="border border-carbon-200 rounded-xl overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-carbon-100 font-mono text-carbon-600 border-b border-carbon-200">
                  <tr>
                    <th className="px-3.5 py-2">Make</th>
                    <th className="px-3.5 py-2">Model</th>
                    <th className="px-3.5 py-2">Model Years</th>
                    <th className="px-3.5 py-2">Engine / Trims</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-carbon-200 font-mono text-[11px]">
                  {part.compatibleVehicles.map((cv, i) => (
                    <tr key={i} className="hover:bg-carbon-50">
                      <td className="px-3.5 py-2 font-bold text-carbon-900">{cv.make}</td>
                      <td className="px-3.5 py-2 text-carbon-700">{cv.model}</td>
                      <td className="px-3.5 py-2 text-carbon-600">{cv.years}</td>
                      <td className="px-3.5 py-2 text-carbon-500">{cv.engine || 'All Applicable Engines'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="bg-carbon-100 px-6 py-4 border-t border-carbon-200 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-carbon-600">
            <Truck className="w-4 h-4 text-brand-600" />
            <span>Fast Worldwide Courier Delivery</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedPartForModal(null)}
              className="px-4 py-2 rounded-lg text-xs font-medium text-carbon-700 hover:bg-carbon-200 transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                addToCart(part, 1);
                setSelectedPartForModal(null);
              }}
              disabled={part.stock <= 0}
              className={`px-5 py-2 rounded-lg text-xs font-bold text-white transition-colors shadow-subtle ${
                part.stock > 0
                  ? 'bg-brand-600 hover:bg-brand-500 active:scale-95'
                  : 'bg-carbon-400 cursor-not-allowed'
              }`}
            >
              Add to Cart (${part.price.toFixed(2)})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
