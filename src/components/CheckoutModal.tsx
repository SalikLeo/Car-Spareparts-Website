import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Order } from '../types';
import {
  formatMoney,
  getFreeShippingThresholdUsd,
  getStandardShippingUsd
} from '../utils/formatters';
import {
  X,
  CreditCard,
  CheckCircle2,
  ShieldCheck,
  Percent,
  ArrowRight,
  Receipt
} from 'lucide-react';

export const CheckoutModal: React.FC = () => {
  const {
    marketRegion,
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartTotal,
    createOrder,
    setViewMode,
    setAdminTab,
    commissionSettings
  } = useApp();

  const [formData, setFormData] = useState({
    name: 'Marcus Vance',
    email: 'm.vance@vancemotors.com',
    phone: '',
    address: '',
    paymentMethod: 'Credit Card' as 'Credit Card' | 'Wire Transfer' | 'Cash on Delivery'
  });

  const displayPhone =
    formData.phone || (marketRegion === 'UK' ? '+44 20 7946 0821' : '+1 (512) 342-9981');
  const displayAddress =
    formData.address ||
    (marketRegion === 'UK'
      ? '22 Bishopsgate, London EC2N 4BQ, United Kingdom'
      : '840 Congress Ave, Austin, TX 78701, USA');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  if (!isCheckoutOpen) return null;

  const freeShippingThreshold = getFreeShippingThresholdUsd(marketRegion);
  const shipping = cartTotal >= freeShippingThreshold ? 0 : getStandardShippingUsd(marketRegion);
  const taxRate = marketRegion === 'UK' ? 0.2 : 0.0825;
  const tax = Number((cartTotal * taxRate).toFixed(2));
  const total = Number((cartTotal + shipping + tax).toFixed(2));
  const projectedCommission = Number(((cartTotal * commissionSettings.globalRatePercent) / 100).toFixed(2));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const order = createOrder({
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: displayPhone,
        shippingAddress: displayAddress,
        paymentMethod: formData.paymentMethod
      });
      setIsSubmitting(false);
      setCompletedOrder(order);
    }, 600);
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setCompletedOrder(null);
  };

  const handleGoToAdminOrders = () => {
    handleClose();
    setViewMode('admin');
    setAdminTab('orders');
  };

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 overflow-y-auto bg-carbon-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div className="relative bg-white rounded-2xl max-w-2xl w-full border border-carbon-300 shadow-modal overflow-hidden text-carbon-900 my-8">
        {/* Header */}
        <div className="bg-carbon-900 text-white px-6 py-4 flex items-center justify-between border-b border-carbon-800">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-brand-500" />
            <h3 className="font-bold text-base">
              {completedOrder ? 'Order Confirmed' : `Checkout (${marketRegion} Dispatch)`}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1 rounded-lg text-carbon-400 hover:text-white hover:bg-carbon-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {completedOrder ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-3">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-black text-carbon-900 tracking-tight">
                Order Placed!
              </h4>
              <p className="text-sm text-carbon-600 mt-1">
                Order Reference: <span className="text-brand-600 font-bold">{completedOrder.orderNumber}</span>
              </p>
            </div>

            <div className="bg-carbon-50 border border-carbon-200 rounded-xl p-4 sm:p-5 text-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-carbon-200 text-carbon-500">
                <span>Date: {new Date(completedOrder.createdAt).toLocaleString()}</span>
                <span>Status: <strong className="text-emerald-700">{completedOrder.status}</strong></span>
              </div>

              <div>
                <div className="font-bold text-carbon-700 uppercase mb-1">Parts Ordered:</div>
                {completedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between py-1 text-carbon-800 border-b border-carbon-100 last:border-0">
                    <span className="truncate max-w-[280px]">
                      {item.quantity}x {item.partTitle} ({item.brandName})
                    </span>
                    <span className="font-bold tabular-nums">{formatMoney(item.totalPrice, marketRegion)}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-carbon-200 space-y-1 text-carbon-600 tabular-nums">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formatMoney(completedOrder.subtotal, marketRegion)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery:</span>
                  <span>{completedOrder.shipping === 0 ? 'FREE' : formatMoney(completedOrder.shipping, marketRegion)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{marketRegion === 'UK' ? 'VAT:' : 'Tax:'}</span>
                  <span>{formatMoney(completedOrder.tax, marketRegion)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-carbon-950 pt-1 border-t border-carbon-200">
                  <span>Total Paid:</span>
                  <span>{formatMoney(completedOrder.totalAmount, marketRegion)}</span>
                </div>
              </div>

              <div className="mt-3 p-3 bg-brand-50 border border-brand-200 rounded-lg text-brand-900">
                <div className="flex items-center gap-1.5 font-bold">
                  <Percent className="w-3.5 h-3.5 text-brand-600" />
                  <span>Admin Commission Logged:</span>
                  <span className="text-brand-700 font-extrabold ml-auto tabular-nums">
                    {formatMoney(completedOrder.totalCommission, marketRegion)} ({commissionSettings.globalRatePercent}%)
                  </span>
                </div>
                <p className="text-[11px] text-brand-700 mt-0.5 tabular-nums">
                  Supplier payout: {formatMoney(completedOrder.subtotal - completedOrder.totalCommission, marketRegion)}. Saved in your Admin Ledger.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={handleGoToAdminOrders}
                className="flex-1 py-3 bg-carbon-900 hover:bg-carbon-800 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Receipt className="w-4 h-4 text-brand-400" />
                <span>View in Admin Orders Ledger</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="py-3 px-5 bg-carbon-100 hover:bg-carbon-200 text-carbon-700 rounded-xl font-semibold text-xs transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-carbon-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-carbon-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-carbon-700 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={displayPhone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-carbon-700 mb-1">
                  Payment Method
                </label>
                <select
                  value={formData.paymentMethod}
                  onChange={e => setFormData({ ...formData, paymentMethod: e.target.value as any })}
                  className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
                >
                  <option value="Credit Card">Credit / Debit Card</option>
                  <option value="Wire Transfer">Bank Transfer / BACS / ACH</option>
                  <option value="Cash on Delivery">Pay on Delivery</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-carbon-700 mb-1">
                  {marketRegion === 'UK' ? 'Delivery Address & Postcode *' : 'Shipping Address & ZIP Code *'}
                </label>
                <input
                  type="text"
                  required
                  value={displayAddress}
                  onChange={e => setFormData({ ...formData, address: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="bg-carbon-50 p-4 rounded-xl border border-carbon-200 text-xs space-y-1.5 tabular-nums">
              <div className="flex justify-between text-carbon-600">
                <span>Items Subtotal ({cart.length}):</span>
                <span>{formatMoney(cartTotal, marketRegion)}</span>
              </div>
              <div className="flex justify-between text-carbon-600">
                <span>Delivery:</span>
                <span>{shipping === 0 ? 'FREE' : formatMoney(shipping, marketRegion)}</span>
              </div>
              <div className="flex justify-between text-carbon-600">
                <span>{marketRegion === 'UK' ? 'VAT (20%):' : 'Sales Tax (8.25%):'}</span>
                <span>{formatMoney(tax, marketRegion)}</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-carbon-900 pt-2 border-t border-carbon-200">
                <span>Total Due:</span>
                <span className="text-brand-600">{formatMoney(total, marketRegion)}</span>
              </div>
            </div>

            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900 flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Protected by 2-Year Warranty & {commissionSettings.globalRatePercent}% Hub Guarantee
              </span>
              <span className="font-bold text-emerald-700 tabular-nums">
                ({formatMoney(projectedCommission, marketRegion)} fee)
              </span>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2.5 rounded-lg text-xs font-semibold text-carbon-700 hover:bg-carbon-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || cart.length === 0}
                className="px-6 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold text-xs shadow-subtle flex items-center gap-2 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Placing Order...</span>
                ) : (
                  <>
                    <span>Confirm & Place Order</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
