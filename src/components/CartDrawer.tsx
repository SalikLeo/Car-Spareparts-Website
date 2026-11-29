import React from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingCart,
  ArrowRight,
  ShieldCheck,
  Truck
} from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    cartTotal,
    cartCount,
    setIsCheckoutOpen
  } = useApp();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 150;
  const freeShippingProgress = Math.min(100, (cartTotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartTotal);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-carbon-950/70 backdrop-blur-xs flex justify-end animate-in fade-in">
      <div className="w-full max-w-md bg-white h-full shadow-modal flex flex-col justify-between text-carbon-900 animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="p-5 border-b border-carbon-200 bg-carbon-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="w-5 h-5 text-brand-500" />
            <div>
              <h3 className="font-bold text-base leading-none">Your Spare Parts Cart</h3>
              <span className="text-xs text-carbon-400 font-sans">
                {cartCount} {cartCount === 1 ? 'part' : 'parts'} selected
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1 rounded-lg text-carbon-400 hover:text-white hover:bg-carbon-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping meter */}
        <div className="px-5 py-3 bg-carbon-100 border-b border-carbon-200 text-xs font-sans">
          <div className="flex items-center justify-between text-carbon-700 mb-1">
            <span className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-brand-600" />
              {remainingForFreeShipping > 0
                ? `Add $${remainingForFreeShipping.toFixed(2)} more for FREE Courier Freight`
                : 'FREE Courier Shipping unlocked!'}
            </span>
            <span className="font-bold">{Math.round(freeShippingProgress)}%</span>
          </div>
          <div className="w-full h-1.5 bg-carbon-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-500 transition-all duration-300 rounded-full"
              style={{ width: `${freeShippingProgress}%` }}
            ></div>
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 text-carbon-400">
              <ShoppingCart className="w-12 h-12 mx-auto mb-3 stroke-[1.2] text-carbon-300" />
              <p className="text-sm font-medium text-carbon-600">Your cart is currently empty</p>
              <p className="text-xs text-carbon-400 mt-1 max-w-xs mx-auto">
                Select your car make or search spare parts in the catalog to add items.
              </p>
            </div>
          ) : (
            cart.map(item => (
              <div
                key={item.part.id}
                className="flex gap-3.5 p-3 rounded-xl border border-carbon-200 bg-carbon-50/70"
              >
                {/* Thumbnail */}
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-white border border-carbon-200 shrink-0">
                  <img
                    src={item.part.image}
                    alt={item.part.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="text-xs font-bold text-carbon-900 line-clamp-1">
                        {item.part.title}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.part.id)}
                        className="text-carbon-400 hover:text-ruby-600 p-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-[11px] font-sans text-carbon-500 mt-0.5">
                      OEM #{item.part.oemNumber} &bull; {item.part.brandName}
                    </div>
                  </div>

                  {/* Quantity & Line Total */}
                  <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-carbon-200/80">
                    <div className="flex items-center border border-carbon-300 rounded bg-white">
                      <button
                        onClick={() => updateCartQuantity(item.part.id, item.quantity - 1)}
                        className="p-1 text-carbon-600 hover:bg-carbon-100 rounded-l"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-sans font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.part.id, item.quantity + 1)}
                        disabled={item.quantity >= item.part.stock}
                        className="p-1 text-carbon-600 hover:bg-carbon-100 rounded-r disabled:opacity-30"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-xs font-sans font-bold text-carbon-900">
                      ${(item.part.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout CTA */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-carbon-200 bg-carbon-50 space-y-3">
            <div className="space-y-1.5 text-xs font-sans">
              <div className="flex items-center justify-between text-carbon-600">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-carbon-600">
                <span>Est. Courier Freight</span>
                <span>{cartTotal >= freeShippingThreshold ? 'FREE' : '$15.00'}</span>
              </div>
              <div className="flex items-center justify-between text-carbon-600">
                <span>Est. Sales Tax (8.25%)</span>
                <span>${(cartTotal * 0.0825).toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm font-bold text-carbon-950 pt-2 border-t border-carbon-200">
                <span>Estimated Total</span>
                <span>
                  $
                  {(
                    cartTotal +
                    (cartTotal >= freeShippingThreshold ? 0 : 15.0) +
                    cartTotal * 0.0825
                  ).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-carbon-500 font-sans">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Full 30-Day Money-Back Fitment Guarantee</span>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="w-full py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold text-sm shadow-subtle flex items-center justify-center gap-2 transition-colors active:scale-98"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
