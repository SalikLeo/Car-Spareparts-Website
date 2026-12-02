import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatMoney } from '../../utils/formatters';
import { Receipt, Search, Download } from 'lucide-react';

export const AdminOrders: React.FC = () => {
  const { orders, updateOrderStatus, commissionSettings, marketRegion } = useApp();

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

  const handleExportCsv = () => {
    const headers = ['Order Number', 'Date', 'Customer', 'Vehicle', 'Gross Subtotal', 'Commission Cut', 'Supplier Payout', 'Status'];
    const rows = filteredOrders.map(o => [
      o.orderNumber,
      new Date(o.createdAt).toLocaleDateString(),
      `"${o.customerName}"`,
      `"${o.carInfo || ''}"`,
      o.subtotal.toFixed(2),
      o.totalCommission.toFixed(2),
      o.totalSupplierPayout.toFixed(2),
      o.status
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `apex-orders-commission-ledger.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-carbon-200 shadow-card">
          <div className="text-xs font-semibold text-carbon-500 uppercase tracking-wider mb-1">
            Total Commission Earned
          </div>
          <div className="text-2xl font-black text-emerald-600 tabular-nums">
            {formatMoney(totalCommission, marketRegion)}
          </div>
          <div className="text-[11px] text-carbon-400 mt-1 tabular-nums">
            From {orders.length} orders at {commissionSettings.globalRatePercent}% rate
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-carbon-200 shadow-card">
          <div className="text-xs font-semibold text-carbon-500 uppercase tracking-wider mb-1">
            Total Gross Sales
          </div>
          <div className="text-2xl font-black text-carbon-900 tabular-nums">
            {formatMoney(totalGross, marketRegion)}
          </div>
          <div className="text-[11px] text-carbon-400 mt-1">
            Before tax & delivery
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-carbon-200 shadow-card">
          <div className="text-xs font-semibold text-carbon-500 uppercase tracking-wider mb-1">
            Supplier Payouts
          </div>
          <div className="text-2xl font-black text-carbon-900 tabular-nums">
            {formatMoney(totalPayout, marketRegion)}
          </div>
          <div className="text-[11px] text-carbon-400 mt-1 tabular-nums">
            Gross minus {commissionSettings.globalRatePercent}% commission
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white p-5 rounded-xl border border-carbon-200 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-carbon-900 flex items-center gap-2">
            <Receipt className="w-5 h-5 text-brand-600" />
            <span>Orders & Commission Ledger</span>
          </h2>
          <p className="text-xs text-carbon-500 mt-0.5">
            Track order fulfillment, supplier payouts, and retained platform earnings
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-60">
            <input
              type="text"
              placeholder="Search order #, customer, car..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-8 pr-3 py-2 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
            />
            <Search className="w-3.5 h-3.5 text-carbon-400 absolute left-2.5 top-2.5 pointer-events-none" />
          </div>

          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="text-xs p-2 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
          >
            <option value="">All Statuses</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Dispatched">Dispatched</option>
            <option value="Delivered">Delivered</option>
            <option value="Pending">Pending</option>
          </select>

          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3.5 py-2 bg-carbon-900 hover:bg-carbon-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-brand-400" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-carbon-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-carbon-50 text-carbon-600 border-b border-carbon-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Order # / Date</th>
                <th className="px-4 py-3 font-semibold">Customer & Vehicle</th>
                <th className="px-4 py-3 font-semibold">Parts Purchased</th>
                <th className="px-4 py-3 font-semibold">Gross</th>
                <th className="px-4 py-3 font-semibold text-emerald-700 bg-emerald-50/70">
                  Your Cut ({commissionSettings.globalRatePercent}%)
                </th>
                <th className="px-4 py-3 font-semibold">Supplier Net</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-carbon-100 text-carbon-800">
              {filteredOrders.map(order => (
                <tr key={order.id} className="hover:bg-carbon-50/70 transition-colors">
                  <td className="px-4 py-3 tabular-nums">
                    <div className="font-bold text-carbon-900">{order.orderNumber}</div>
                    <div className="text-[10px] text-carbon-400">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    <div className="font-semibold text-carbon-900 text-xs">{order.customerName}</div>
                    <div className="text-[11px] text-carbon-500">{order.customerEmail}</div>
                    <div className="text-[10px] text-carbon-400 mt-0.5">{order.carInfo}</div>
                  </td>

                  <td className="px-4 py-3 max-w-xs">
                    <div className="space-y-1">
                      {order.items.map((item, i) => (
                        <div key={i} className="text-xs text-carbon-700 leading-snug line-clamp-1">
                          <span className="font-bold text-carbon-900">{item.quantity}x</span> {item.partTitle} ({item.brandName})
                        </div>
                      ))}
                    </div>
                  </td>

                  <td className="px-4 py-3 font-bold text-carbon-900 tabular-nums">
                    {formatMoney(order.subtotal, marketRegion)}
                  </td>

                  <td className="px-4 py-3 font-bold text-emerald-700 bg-emerald-50/40 tabular-nums">
                    +{formatMoney(order.totalCommission, marketRegion)}
                  </td>

                  <td className="px-4 py-3 text-carbon-600 tabular-nums">
                    {formatMoney(order.totalSupplierPayout, marketRegion)}
                  </td>

                  <td className="px-4 py-3">
                    <select
                      value={order.status}
                      onChange={e => updateOrderStatus(order.id, e.target.value as any)}
                      className={`text-xs font-semibold px-2 py-1 rounded border focus:outline-none ${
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
