import React from 'react';
import { useApp } from '../context/AppContext';
import { formatMoney } from '../utils/formatters';
import { Scale, X, ArrowRight, Star, ShieldCheck, ShoppingCart } from 'lucide-react';

export const CompareBar: React.FC = () => {
  const { compareIds, parts, clearCompare, toggleCompare, setIsCompareOpen } = useApp();

  if (compareIds.length === 0) return null;

  const selectedParts = parts.filter(p => compareIds.includes(p.id));

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-2xl bg-carbon-900 text-white rounded-2xl border border-carbon-700 shadow-modal p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
      <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto">
        <div className="flex items-center gap-1.5 text-xs font-bold text-brand-400 shrink-0">
          <Scale className="w-4 h-4" />
          <span>Compare ({selectedParts.length}/3):</span>
        </div>

        <div className="flex items-center gap-2">
          {selectedParts.map(p => (
            <div
              key={p.id}
              className="flex items-center gap-1.5 bg-carbon-800 border border-carbon-700 rounded-lg px-2 py-1 text-[11px] shrink-0"
            >
              <span className="truncate max-w-[110px] font-medium">{p.title}</span>
              <button
                type="button"
                onClick={() => toggleCompare(p.id)}
                className="text-carbon-400 hover:text-white"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
        <button
          type="button"
          onClick={clearCompare}
          className="text-xs text-carbon-400 hover:text-white px-2.5 py-1.5"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={() => setIsCompareOpen(true)}
          disabled={selectedParts.length < 2}
          className="px-4 py-1.5 bg-brand-600 hover:bg-brand-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
        >
          <span>Compare Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export const CompareModal: React.FC = () => {
  const {
    isCompareOpen,
    setIsCompareOpen,
    compareIds,
    parts,
    marketRegion,
    addToCart,
    toggleCompare
  } = useApp();

  if (!isCompareOpen) return null;

  const selectedParts = parts.filter(p => compareIds.includes(p.id));

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 overflow-y-auto bg-carbon-950/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl max-w-4xl w-full border border-carbon-300 shadow-modal overflow-hidden text-carbon-900">
        <div className="bg-carbon-900 text-white px-6 py-4 flex items-center justify-between border-b border-carbon-800">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-brand-500" />
            <h3 className="font-bold text-base">Side-by-Side Part Comparison</h3>
          </div>
          <button
            type="button"
            onClick={() => setIsCompareOpen(false)}
            className="p-1 rounded-lg text-carbon-400 hover:text-white hover:bg-carbon-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-x-auto">
          {selectedParts.length === 0 ? (
            <p className="text-center text-sm text-carbon-500 py-8">
              Select at least 2 parts from the catalog to compare specs and prices.
            </p>
          ) : (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-carbon-200">
                  <th className="py-3 px-3 text-carbon-500 font-bold w-36">Part Details</th>
                  {selectedParts.map(p => (
                    <th key={p.id} className="py-3 px-4 min-w-[200px] align-top">
                      <div className="relative bg-[#F4F6F8] rounded-lg p-2 border border-carbon-200 mb-2 aspect-[4/3] overflow-hidden">
                        <img src={p.image} alt={p.title} className="w-full h-full object-cover rounded" />
                        <button
                          type="button"
                          onClick={() => toggleCompare(p.id)}
                          className="absolute top-1.5 right-1.5 bg-white/90 p-1 rounded-md text-carbon-500 hover:text-rose-600 shadow-subtle"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="font-bold text-sm text-carbon-900 leading-snug">{p.title}</div>
                      <div className="text-[11px] text-carbon-500 mt-0.5">{p.partManufacturer}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-carbon-100">
                <tr>
                  <td className="py-3 px-3 font-semibold text-carbon-600">Price</td>
                  {selectedParts.map(p => (
                    <td key={p.id} className="py-3 px-4 text-base font-extrabold text-brand-600 tabular-nums">
                      {formatMoney(p.price, marketRegion)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-carbon-600">Car Brand</td>
                  {selectedParts.map(p => (
                    <td key={p.id} className="py-3 px-4 font-semibold text-carbon-900">
                      {p.brandName}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-carbon-600">Part Grade</td>
                  {selectedParts.map(p => (
                    <td key={p.id} className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded bg-carbon-100 border border-carbon-200 font-semibold">
                        {p.condition}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-carbon-600">OEM Number</td>
                  {selectedParts.map(p => (
                    <td key={p.id} className="py-3 px-4 tabular-nums text-carbon-700">
                      {p.oemNumber}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-carbon-600">Warranty</td>
                  {selectedParts.map(p => (
                    <td key={p.id} className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        <span>{p.warrantyMonths} Months</span>
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-carbon-600">Customer Rating</td>
                  {selectedParts.map(p => (
                    <td key={p.id} className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 font-bold text-carbon-800">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
                        {p.rating} ({p.reviewCount})
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-carbon-600">Stock & Action</td>
                  {selectedParts.map(p => (
                    <td key={p.id} className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(p, 1);
                          setIsCompareOpen(false);
                        }}
                        disabled={p.stock <= 0}
                        className="w-full py-2 bg-carbon-900 hover:bg-brand-600 text-white rounded-lg font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Add to {marketRegion === 'UK' ? 'Basket' : 'Cart'}</span>
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
