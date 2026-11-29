import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Order } from '../types';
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
    phone: '+1 (555) 342-9981',
    address: '840 Industrial Blvd, Warehouse 4B, Detroit, MI 48201',
    paymentMethod: 'Credit Card' as 'Credit Card' | 'Wire Transfer' | 'Cash on Delivery'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  if (!isCheckoutOpen) return null;

  const freeShippingThreshold = 150;
  const shipping = cartTotal >= freeShippingThreshold ? 0 : 15.0;
  const tax = Number((cartTotal * 0.0825).toFixed(2));
  const total = Number((cartTotal + shipping + tax).toFixed(2));

  // Projected commission for admin visibility
  const projectedCommission = Number(((cartTotal * commissionSettings.globalRatePercent) / 100).toFixed(2));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const order = createOrder({
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        shippingAddress: formData.address,
        paymentMethod: formData.paymentMethod
      });
      setIsSubmitting(false);
      setCompletedOrder(order);
    }, 700);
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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-carbon-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in">
      <div className="relative bg-white rounded-2xl max-w-2xl w-full border border-carbon-300 shadow-modal overflow-hidden text-carbon-900 my-8">
        {/* Header */}
        <div className="bg-carbon-900 text-white px-6 py-4 flex items-center justify-between border-b border-carbon-800">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-brand-500" />
            <h3 className="font-bold text-base">
              {completedOrder ? 'Order Confirmed' : 'Express Checkout & Order Dispatch'}
            </h3>
          </div>
          <button
            onClick={handleClose}
            className="p-1 rounded-lg text-carbon-400 hover:text-white hover:bg-carbon-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {completedOrder ? (
          /* Order Confirmation View */
          <div className="p-6 sm:p-8 space-y-6 animate-in zoom-in-95 duration-200">
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-3">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-black text-carbon-900 tracking-tight">
                Order Successfully Placed!
              </h4>
              <p className="text-sm text-carbon-600 mt-1 font-mono">
                Order Tracking ID: <span className="text-brand-600 font-bold">{completedOrder.orderNumber}</span>
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-carbon-50 border border-carbon-200 rounded-xl p-4 sm:p-5 font-mono text-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-carbon-200 text-carbon-500">
                <span>DATE: {new Date(completedOrder.createdAt).toLocaleString()}</span>
                <span>STATUS: <strong className="text-emerald-700">{completedOrder.status}</strong></span>
              </div>

              <div>
                <div className="font-bold text-carbon-700 uppercase mb-1">Purchased Spare Parts:</div>
                {completedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between py-1 text-carbon-800 border-b border-carbon-100 last:border-0">
                    <span className="truncate max-w-[280px]">
                      {item.quantity}x {item.partTitle} ({item.brandName})
                    </span>
                    <span className="font-bold">${item.totalPrice.toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-carbon-200 space-y-1 text-carbon-600">
                <div className="flex justify-between">
                  <span>Gross Subtotal:</span>
                  <span>${completedOrder.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Courier Freight:</span>
                  <span>${completedOrder.shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Sales Tax (8.25%):</span>
                  <span>${completedOrder.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-carbon-950 pt-1 border-t border-carbon-200">
                  <span>Grand Total Paid:</span>
                  <span>${completedOrder.totalAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Commission Ledger Insight */}
              <div className="mt-3 p-3 bg-brand-50 border border-brand-200 rounded-lg text-brand-900">
                <div className="flex items-center gap-1.5 font-bold">
                  <Percent className="w-3.5 h-3.5 text-brand-600" />
                  <span>Admin Commission Captured:</span>
                  <span className="text-brand-700 font-extrabold ml-auto">
                    ${completedOrder.totalCommission.toFixed(2)} ({commissionSettings.globalRatePercent}%)
                  </span>
                </div>
                <p className="text-[11px] text-brand-700 mt-0.5">
                  Supplier Payout: ${(completedOrder.subtotal - completedOrder.totalCommission).toFixed(2)}. Logged directly in the Admin Ledger!
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleGoToAdminOrders}
                className="flex-1 py-3 bg-carbon-900 hover:bg-carbon-800 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors font-mono"
              >
                <Receipt className="w-4 h-4 text-brand-400" />
                <span>Verify Commission in Admin Ledger</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleClose}
                className="py-3 px-5 bg-carbon-100 hover:bg-carbon-200 text-carbon-700 rounded-xl font-semibold text-xs transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          /* Checkout Form View */
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-medium text-carbon-700 mb-1">
                  Full Customer Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full text-xs font-sans p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-carbon-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full text-xs font-sans p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-carbon-700 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full text-xs font-sans p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-carbon-700 mb-1">
                  Payment Method
                </label>
                <select
                  value={formData.paymentMethod}
                  onChange={e => setFormData({ ...formData, paymentMethod: e.target.value as any })}
                  className="w-full text-xs font-sans p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
                >
                  <option value="Credit Card">Credit / Debit Card (Simulated)</option>
                  <option value="Wire Transfer">Commercial Wire Transfer</option>
                  <option value="Cash on Delivery">Cash on Delivery (Courier)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-mono font-medium text-carbon-700 mb-1">
                  Delivery Destination Address *
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={e => setFormData({ ...formData, address: e.target.value })}
                  className="w-full text-xs font-sans p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Order Overview Mini Card */}
            <div className="bg-carbon-50 p-4 rounded-xl border border-carbon-200 text-xs font-mono space-y-1.5">
              <div className="flex justify-between text-carbon-600">
                <span>Items Subtotal ({cart.length} types):</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-carbon-600">
                <span>Courier Freight:</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-carbon-600">
                <span>Tax (8.25%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-carbon-900 pt-2 border-t border-carbon-200">
                <span>Total Due:</span>
                <span className="text-brand-600">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Commission Notice */}
            <div className="p-3 bg-brand-50/70 border border-brand-200 rounded-lg text-xs font-mono text-brand-900 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-600" />
                Includes {commissionSettings.globalRatePercent}% Platform Guarantee Escrow
              </span>
              <span className="font-bold text-brand-700">
                (${projectedCommission.toFixed(2)})
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2.5 rounded-lg text-xs font-medium text-carbon-700 hover:bg-carbon-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || cart.length === 0}
                className="px-6 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold text-xs shadow-subtle flex items-center gap-2 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Processing Order...</span>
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
