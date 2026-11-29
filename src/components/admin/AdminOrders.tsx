import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Receipt,
  Search
} from 'lucide-react';

export const AdminOrders: React.FC = () => {
  const { orders, updateOrderStatus, commissionSettings } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const totalGross = orders.reduce((sum, o) => sum + o.subtotal, 0);
  const totalCommission = orders.reduce((sum, o) => sum + o.totalCommission, 0);
  const totalPayout = orders.reduce((sum, o) => sum + o.totalSupplierPayout, 0);

  const filteredOrders = orders.filter(ord => {
    if (statusFilter && ord.status !== statusFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        ord.orderNumber.toLowerCase().includes(q) ||
        ord.customerName.toLowerCase().includes(q) ||
        ord.customerEmail.toLowerCase().includes(q) ||
        (ord.carInfo && ord.carInfo.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Commission Financial Highlights Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-carbon-200 shadow-card">
          <div className="text-xs font-mono text-carbon-500 uppercase tracking-wider mb-1">
            Total Commission Captured
          </div>
          <div className="text-2xl font-black font-mono text-emerald-600">
            ${totalCommission.toFixed(2)}
          </div>
          <div className="text-[11px] font-mono text-carbon-400 mt-1">
            Across {orders.length} transactions at {commissionSettings.globalRatePercent}%
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-carbon-200 shadow-card">
          <div className="text-xs font-mono text-carbon-500 uppercase tracking-wider mb-1">
            Total Gross Merchandise Volume
          </div>
          <div className="text-2xl font-black font-mono text-carbon-900">
            ${totalGross.toFixed(2)}
          </div>
          <div className="text-[11px] font-mono text-carbon-400 mt-1">
            Excluding customer sales taxes
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-carbon-200 shadow-card">
          <div className="text-xs font-mono text-carbon-500 uppercase tracking-wider mb-1">
            Vendor / Supplier Net Payouts
          </div>
          <div className="text-2xl font-black font-mono text-carbon-900">
            ${totalPayout.toFixed(2)}
          </div>
          <div className="text-[11px] font-mono text-carbon-400 mt-1">
            Gross minus your {commissionSettings.globalRatePercent}% cut
          </div>
        </div>
      </div>

      {/* Header & Filter Controls */}
      <div className="bg-white p-5 rounded-xl border border-carbon-200 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-carbon-900 flex items-center gap-2">
            <Receipt className="w-5 h-5 text-brand-600" />
            Orders & Platform Commission Ledger
          </h2>
          <p className="text-xs text-carbon-500 font-mono mt-0.5">
            Audit sales, track dealer payouts, and view exact platform earnings
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <input
              type="text"
              placeholder="Search order #, customer, car..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full text-xs font-sans pl-8 pr-3 py-2 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
            />
            <Search className="w-3.5 h-3.5 text-carbon-400 absolute left-2.5 top-2.5 pointer-events-none" />
          </div>

          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="text-xs font-sans p-2 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
          >
            <option value="">All Statuses</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Dispatched">Dispatched</option>
            <option value="Delivered">Delivered</option>
            <option value="Pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl border border-carbon-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto font-mono text-xs">
          <table className="w-full text-left">
            <thead className="bg-carbon-50 text-carbon-600 border-b border-carbon-200">
              <tr>
                <th className="px-4 py-3">Order # / Date</th>
                <th className="px-4 py-3">Customer & Vehicle</th>
                <th className="px-4 py-3">Spare Parts Purchased</th>
                <th className="px-4 py-3">Gross Total</th>
                <th className="px-4 py-3 text-emerald-700 bg-emerald-50/70">Platform Cut ({commissionSettings.globalRatePercent}%)</th>
                <th className="px-4 py-3">Supplier Net</th>
                <th className="px-4 py-3">Order Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-carbon-100 text-carbon-800">
              {filteredOrders.map(order => (
                <tr key={order.id} className="hover:bg-carbon-50/70 transition-colors">
                  {/* Order & Date */}
                  <td className="px-4 py-3">
                    <div className="font-bold text-carbon-900">{order.orderNumber}</div>
                    <div className="text-[10px] text-carbon-400">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                  </td>

                  {/* Customer info */}
                  <td className="px-4 py-3 font-sans">
                    <div className="font-semibold text-carbon-900 text-xs">{order.customerName}</div>
                    <div className="text-[11px] text-carbon-500 font-mono">{order.customerEmail}</div>
                    <div className="text-[10px] text-carbon-400 font-mono mt-0.5">{order.carInfo}</div>
                  </td>

                  {/* Purchased items */}
                  <td className="px-4 py-3 max-w-xs font-sans">
                    <div className="space-y-1">
                      {order.items.map((item, i) => (
                        <div key={i} className="text-xs text-carbon-700 leading-snug line-clamp-1">
                          <span className="font-mono font-bold text-carbon-900">{item.quantity}x</span> {item.partTitle} ({item.brandName})
                        </div>
                      ))}
                    </div>
                  </td>

                  {/* Gross Total */}
                  <td className="px-4 py-3 font-bold text-carbon-900">
                    ${order.subtotal.toFixed(2)}
                  </td>

                  {/* Platform Commission */}
                  <td className="px-4 py-3 font-bold text-emerald-700 bg-emerald-50/40">
                    +${order.totalCommission.toFixed(2)}
                  </td>

                  {/* Supplier Net */}
                  <td className="px-4 py-3 text-carbon-600">
                    ${order.totalSupplierPayout.toFixed(2)}
                  </td>

                  {/* Status Dropdown */}
                  <td className="px-4 py-3">
                    <select
                      value={order.status}
                      onChange={e => updateOrderStatus(order.id, e.target.value as any)}
                      className={`text-xs font-mono font-semibold px-2 py-1 rounded border focus:outline-none ${
                        order.status === 'Delivered'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : order.status === 'Dispatched'
                          ? 'bg-blue-50 text-blue-800 border-blue-300'
                          : 'bg-amber-50 text-amber-800 border-amber-300'
                      }`}
                    >
                      <option value="Confirmed">Confirmed</option>
                      <option value="Dispatched">Dispatched</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Pending">Pending</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
