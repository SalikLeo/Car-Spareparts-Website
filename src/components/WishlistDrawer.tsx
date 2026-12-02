import React from 'react';
import { useApp } from '../context/AppContext';
import { formatMoney } from '../utils/formatters';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';

export const WishlistDrawer: React.FC = () => {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlistIds,
    parts,
    toggleWishlist,
    addToCart,
    marketRegion
  } = useApp();

  if (!isWishlistOpen) return null;

  const savedParts = parts.filter(p => wishlistIds.includes(p.id));

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 overflow-hidden bg-carbon-950/70 backdrop-blur-xs flex justify-end"
    >
      <div className="w-full max-w-md bg-white h-full shadow-modal flex flex-col justify-between text-carbon-900">
        <div className="p-5 border-b border-carbon-200 bg-carbon-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
            <div>
              <h3 className="font-bold text-base leading-none">Saved Parts</h3>
              <span className="text-xs text-carbon-400">
                {savedParts.length} {savedParts.length === 1 ? 'item' : 'items'} saved for later
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            className="p-1 rounded-lg text-carbon-400 hover:text-white hover:bg-carbon-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {savedParts.length === 0 ? (
            <div className="text-center py-16 text-carbon-400">
              <Heart className="w-12 h-12 mx-auto mb-3 stroke-[1.2] text-carbon-300" />
              <p className="text-sm font-semibold text-carbon-600">No saved parts yet</p>
              <p className="text-xs text-carbon-400 mt-1 max-w-xs mx-auto">
                Click the heart icon on any spare part to save it here while comparing options.
              </p>
            </div>
          ) : (
            savedParts.map(part => (
              <div
                key={part.id}
                className="flex gap-3.5 p-3 rounded-xl border border-carbon-200 bg-carbon-50"
              >
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F4F6F8] border border-carbon-200 shrink-0">
                  <img src={part.image} alt={part.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-carbon-900 line-clamp-1">{part.title}</h4>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(part.id)}
                        className="text-carbon-400 hover:text-rose-600"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-[11px] text-carbon-500 mt-0.5">
                      {part.brandName} &middot; OEM {part.oemNumber}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-carbon-200/80">
                    <span className="text-sm font-extrabold text-carbon-900 tabular-nums">
                      {formatMoney(part.price, marketRegion)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setIsWishlistOpen(false);
                        addToCart(part, 1);
                      }}
                      disabled={part.stock <= 0}
                      className="px-3 py-1.5 bg-carbon-900 hover:bg-brand-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                    >
                      <ShoppingCart className="w-3 h-3" />
                      <span>Move to {marketRegion === 'UK' ? 'Basket' : 'Cart'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
