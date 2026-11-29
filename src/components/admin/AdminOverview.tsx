import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  DollarSign,
  TrendingUp,
  Percent,
  Package,
  Building2,
  ArrowUpRight
} from 'lucide-react';

export const AdminOverview: React.FC = () => {
  const { orders, parts, brands, commissionSettings, setAdminTab } = useApp();

  // Aggregate metrics
  const totalGrossSales = orders.reduce((sum, ord) => sum + ord.subtotal, 0);
  const totalPlatformCommission = orders.reduce((sum, ord) => sum + ord.totalCommission, 0);
  const totalVendorPayouts = orders.reduce((sum, ord) => sum + ord.totalSupplierPayout, 0);
  const activeBrandsCount = brands.filter(b => b.active).length;
  const totalSkus = parts.length;
  const totalStockUnits = parts.reduce((sum, p) => sum + p.stock, 0);

  return (
    <div className="space-y-6">
      {/* Top Banner: Commission Status Bar */}
      <div className="bg-carbon-900 border border-carbon-800 text-white rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans text-xs shadow-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-brand-600 flex items-center justify-center text-white shrink-0">
            <Percent className="w-5 h-5" />
          </div>
          <div>
            <div className="text-white font-bold text-sm">
              Active Platform Commission: <span className="text-brand-400 font-extrabold">{commissionSettings.globalRatePercent}%</span>
            </div>
            <p className="text-carbon-300 text-xs mt-0.5">
              You earn {commissionSettings.globalRatePercent}% net commission on every spare part transaction across all automobile companies.
            </p>
          </div>
        </div>
        <button
          onClick={() => setAdminTab('commission')}
          className="self-start sm:self-auto px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold transition-colors shadow-subtle shrink-0"
        >
          Adjust Commission Rate &rarr;
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Platform Commission Revenue */}
        <div className="bg-white p-5 rounded-xl border border-carbon-200 shadow-card">
          <div className="flex items-center justify-between text-carbon-500 font-sans text-xs mb-2">
            <span>YOUR COMMISSION EARNED</span>
            <div className="p-1.5 rounded-md bg-emerald-50 text-emerald-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black font-sans text-emerald-600 tracking-tight">
            ${totalPlatformCommission.toFixed(2)}
          </div>
          <div className="mt-2 text-[11px] font-sans text-carbon-500 flex items-center gap-1">
            <span className="text-emerald-700 font-bold">100% captured</span> from {orders.length} orders
          </div>
        </div>

        {/* Gross Sales Volume */}
        <div className="bg-white p-5 rounded-xl border border-carbon-200 shadow-card">
          <div className="flex items-center justify-between text-carbon-500 font-sans text-xs mb-2">
            <span>GROSS ORDER VOLUME (GMV)</span>
            <div className="p-1.5 rounded-md bg-carbon-100 text-carbon-700">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black font-sans text-carbon-900 tracking-tight">
            ${totalGrossSales.toFixed(2)}
          </div>
          <div className="mt-2 text-[11px] font-sans text-carbon-500">
            Supplier Payouts: ${totalVendorPayouts.toFixed(2)}
          </div>
        </div>

        {/* Automobile Companies Managed */}
        <div className="bg-white p-5 rounded-xl border border-carbon-200 shadow-card">
          <div className="flex items-center justify-between text-carbon-500 font-sans text-xs mb-2">
            <span>AUTOMOBILE COMPANIES</span>
            <div className="p-1.5 rounded-md bg-brand-50 text-brand-600">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black font-sans text-carbon-900 tracking-tight">
            {activeBrandsCount} <span className="text-sm font-normal text-carbon-400">/ {brands.length}</span>
          </div>
          <div className="mt-2 text-[11px] font-sans text-carbon-500 flex items-center justify-between">
            <span>Toyota, Honda, Mercedes...</span>
            <button
              onClick={() => setAdminTab('brands')}
              className="text-brand-600 hover:text-brand-700 font-bold"
            >
              Manage &rarr;
            </button>
          </div>
        </div>

        {/* Total Spare Parts Catalog */}
        <div className="bg-white p-5 rounded-xl border border-carbon-200 shadow-card">
          <div className="flex items-center justify-between text-carbon-500 font-sans text-xs mb-2">
            <span>CATALOG SKUS & STOCK</span>
            <div className="p-1.5 rounded-md bg-precision-blue/10 text-precision-blue">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black font-sans text-carbon-900 tracking-tight">
            {totalSkus} <span className="text-sm font-normal text-carbon-400">SKUs</span>
          </div>
          <div className="mt-2 text-[11px] font-sans text-carbon-500 flex items-center justify-between">
            <span>{totalStockUnits} units in stock</span>
            <button
              onClick={() => setAdminTab('inventory')}
              className="text-brand-600 hover:text-brand-700 font-bold"
            >
              Manage &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Two Column Section: Recent Orders & Quick Brand Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions & Commission Ledger */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-carbon-200 shadow-card overflow-hidden">
          <div className="p-5 border-b border-carbon-200 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-carbon-900">Recent Customer Sales & Commission Cut</h3>
              <p className="text-xs text-carbon-500 font-sans mt-0.5">
                Every sale automatically apportions your platform fee
              </p>
            </div>
            <button
              onClick={() => setAdminTab('orders')}
              className="text-xs font-sans font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
            >
              <span>View Full Ledger</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto font-sans text-xs">
            <table className="w-full text-left">
              <thead className="bg-carbon-50 text-carbon-600 border-b border-carbon-200">
                <tr>
                  <th className="px-4 py-2.5">Order #</th>
                  <th className="px-4 py-2.5">Customer / Vehicle</th>
                  <th className="px-4 py-2.5">Gross Total</th>
                  <th className="px-4 py-2.5 text-emerald-700">Your Comm. ({commissionSettings.globalRatePercent}%)</th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-carbon-100 text-carbon-800">
                {orders.slice(0, 5).map(ord => (
                  <tr key={ord.id} className="hover:bg-carbon-50/80">
                    <td className="px-4 py-3 font-bold text-carbon-900">
                      {ord.orderNumber}
                    </td>
                    <td className="px-4 py-3 font-sans">
                      <div className="font-semibold text-carbon-900">{ord.customerName}</div>
                      <div className="text-[11px] text-carbon-500 font-sans">{ord.carInfo}</div>
                    </td>
                    <td className="px-4 py-3 font-bold">
                      ${ord.subtotal.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 font-bold text-emerald-700 bg-emerald-50/50">
                      +${ord.totalCommission.toFixed(2)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-carbon-100 text-carbon-700 border border-carbon-200">
                        {ord.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Automotive Companies Hub Snapshot */}
        <div className="bg-white rounded-xl border border-carbon-200 shadow-card p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-carbon-200">
            <h3 className="font-bold text-sm text-carbon-900">Companies Overview</h3>
            <span className="text-xs font-sans text-carbon-500">{brands.length} Total</span>
          </div>

          <div className="space-y-3">
            {brands.slice(0, 5).map(brand => {
              const brandParts = parts.filter(
                p => p.brandId.toLowerCase() === brand.id.toLowerCase()
              );
              return (
                <div key={brand.id} className="flex items-center justify-between text-xs font-sans p-2.5 rounded-lg bg-carbon-50 border border-carbon-200/60">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="w-6 h-6 rounded object-cover border border-carbon-300"
                    />
                    <div>
                      <div className="font-bold font-sans text-carbon-900">{brand.name}</div>
                      <div className="text-[10px] text-carbon-500">{brand.country} &bull; {brand.models.length} Models</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-carbon-800">{brandParts.length} Parts</span>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => setAdminTab('brands')}
            className="w-full py-2 bg-carbon-100 hover:bg-carbon-200 text-carbon-800 rounded-lg text-xs font-sans font-semibold transition-colors"
          >
            Manage All {brands.length} Companies &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};
