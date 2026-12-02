import React from 'react';
import { useApp } from '../context/AppContext';
import {
  formatMoney,
  getFreeShippingThresholdUsd,
  getStandardShippingUsd
} from '../utils/formatters';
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
    marketRegion,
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

  const freeShippingThreshold = getFreeShippingThresholdUsd(marketRegion);
  const standardShipping = getStandardShippingUsd(marketRegion);
  const taxRate = marketRegion === 'UK' ? 0.2 : 0.0825;
  const freeShippingProgress = Math.min(100, (cartTotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartTotal);

  const estimatedShipping = cartTotal >= freeShippingThreshold ? 0 : standardShipping;
  const estimatedTax = cartTotal * taxRate;
  const estimatedGrandTotal = cartTotal + estimatedShipping + estimatedTax;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 overflow-hidden bg-carbon-950/70 backdrop-blur-xs flex justify-end"
    >
      <div className="w-full max-w-md bg-white h-full shadow-modal flex flex-col justify-between text-carbon-900">
        {/* Header */}
        <div className="p-5 border-b border-carbon-200 bg-carbon-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="w-5 h-5 text-brand-500" />
            <div>
              <h3 className="font-bold text-base leading-none">
                Your {marketRegion === 'UK' ? 'Basket' : 'Cart'}
              </h3>
              <span className="text-xs text-carbon-400">
                {cartCount} {cartCount === 1 ? 'part' : 'parts'} selected
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="p-1 rounded-lg text-carbon-400 hover:text-white hover:bg-carbon-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping meter */}
        <div className="px-5 py-3 bg-carbon-100 border-b border-carbon-200 text-xs">
          <div className="flex items-center justify-between text-carbon-700 mb-1.5">
            <span className="flex items-center gap-1.5 font-medium">
              <Truck className="w-3.5 h-3.5 text-brand-600" />
              {remainingForFreeShipping > 0
                ? `Add ${formatMoney(remainingForFreeShipping, marketRegion)} for FREE ${marketRegion} delivery`
                : `FREE ${marketRegion} delivery unlocked!`}
            </span>
            <span className="font-bold tabular-nums">{Math.round(freeShippingProgress)}%</span>
          </div>
          <div className="w-full h-1.5 bg-carbon-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-500 transition-all duration-300 rounded-full"
              style={{ width: `${freeShippingProgress}%` }}
            ></div>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
          {cart.length === 0 ? (
            <div className="text-center py-16 text-carbon-400">
              <ShoppingCart className="w-12 h-12 mx-auto mb-3 stroke-[1.2] text-carbon-300" />
              <p className="text-sm font-semibold text-carbon-600">
                Your {marketRegion === 'UK' ? 'basket' : 'cart'} is empty
              </p>
              <p className="text-xs text-carbon-400 mt-1 max-w-xs mx-auto">
                Select your car brand or search parts above to add items.
              </p>
            </div>
          ) : (
            cart.map(item => (
              <div
                key={item.part.id}
                className="flex gap-3.5 p-3 rounded-xl border border-carbon-200 bg-carbon-50/70"
              >
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F4F6F8] border border-carbon-200 shrink-0">
                  <img
                    src={item.part.image}
                    alt={item.part.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="text-xs font-bold text-carbon-900 line-clamp-1">
                        {item.part.title}
                      </h4>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.part.id)}
                        className="text-carbon-400 hover:text-rose-600 p-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-[11px] text-carbon-500 mt-0.5">
                      {item.part.brandName} &middot; OEM {item.part.oemNumber}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-carbon-200/80">
                    <div className="flex items-center border border-carbon-300 rounded bg-white">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.part.id, item.quantity - 1)}
                        className="p-1 text-carbon-600 hover:bg-carbon-100 rounded-l"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.part.id, item.quantity + 1)}
                        disabled={item.quantity >= item.part.stock}
                        className="p-1 text-carbon-600 hover:bg-carbon-100 rounded-r disabled:opacity-30"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-xs font-bold text-carbon-900 tabular-nums">
                      {formatMoney(item.part.price * item.quantity, marketRegion)}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary & Checkout */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-carbon-200 bg-carbon-50 space-y-3">
            <div className="space-y-1.5 text-xs tabular-nums">
              <div className="flex items-center justify-between text-carbon-600">
                <span>Subtotal</span>
                <span>{formatMoney(cartTotal, marketRegion)}</span>
              </div>
              <div className="flex items-center justify-between text-carbon-600">
                <span>Delivery</span>
                <span className={estimatedShipping === 0 ? 'text-emerald-700 font-bold' : ''}>
                  {estimatedShipping === 0 ? 'FREE' : formatMoney(estimatedShipping, marketRegion)}
                </span>
              </div>
              <div className="flex items-center justify-between text-carbon-600">
                <span>{marketRegion === 'UK' ? 'Est. VAT (20%)' : 'Est. Tax (8.25%)'}</span>
                <span>{formatMoney(estimatedTax, marketRegion)}</span>
              </div>
              <div className="flex items-center justify-between text-sm font-extrabold text-carbon-950 pt-2 border-t border-carbon-200">
                <span>Total</span>
                <span>{formatMoney(estimatedGrandTotal, marketRegion)}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-carbon-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>365-Day Returns & Fitment Guarantee</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="w-full py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold text-sm shadow-subtle flex items-center justify-center gap-2 transition-colors"
            >
              <span>Checkout Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
