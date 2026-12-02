import React, { useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { formatMoney } from '../../utils/formatters';
import { BrandMark } from '../BrandMark';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  DollarSign,
  TrendingUp,
  Percent,
  Package,
  Building2,
  ArrowUpRight,
  BarChart3
} from 'lucide-react';

export const AdminOverview: React.FC = () => {
  const { orders, parts, brands, commissionSettings, setAdminTab, marketRegion } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.admin-kpi', {
        y: 14,
        opacity: 0,
        duration: 0.4,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });
    },
    { scope: containerRef }
  );

  const totalGrossSales = orders.reduce((sum, ord) => sum + ord.subtotal, 0);
  const totalPlatformCommission = orders.reduce((sum, ord) => sum + ord.totalCommission, 0);
  const totalVendorPayouts = orders.reduce((sum, ord) => sum + ord.totalSupplierPayout, 0);
  const activeBrandsCount = brands.filter(b => b.active).length;
  const totalSkus = parts.length;
  const totalStockUnits = parts.reduce((sum, p) => sum + p.stock, 0);

  // Compute commission & sales breakdown by car brand
  const brandSalesMap: Record<string, { gross: number; commission: number; count: number }> = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      const b = item.brandName || 'Other';
      if (!brandSalesMap[b]) {
        brandSalesMap[b] = { gross: 0, commission: 0, count: 0 };
      }
      brandSalesMap[b].gross += item.totalPrice;
      brandSalesMap[b].commission += item.commissionAmount;
      brandSalesMap[b].count += item.quantity;
    });
  });

  const brandBreakdown = Object.entries(brandSalesMap)
    .map(([name, stats]) => ({ name, ...stats }))
    .sort((a, b) => b.gross - a.gross);

  const maxGross = Math.max(...brandBreakdown.map(b => b.gross), 1);

  return (
    <div ref={containerRef} className="space-y-6">
      {/* Top Banner */}
      <div className="admin-kpi bg-carbon-900 border border-carbon-800 text-white rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs shadow-card">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-brand-600 flex items-center justify-center text-white shrink-0">
            <Percent className="w-5 h-5" />
          </div>
          <div>
            <div className="text-white font-bold text-sm">
              Active Commission Rate:{' '}
              <span className="text-brand-400 font-extrabold tabular-nums">
                {commissionSettings.globalRatePercent}%
              </span>
            </div>
            <p className="text-carbon-300 text-xs mt-0.5">
              Your platform automatically retains {commissionSettings.globalRatePercent}% on every spare part sale across all car brands.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setAdminTab('commission')}
          className="self-start sm:self-auto px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold transition-colors shadow-subtle shrink-0"
        >
          Edit Commission Rate &rarr;
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="admin-kpi bg-white p-5 rounded-xl border border-carbon-200 shadow-card">
          <div className="flex items-center justify-between text-carbon-500 text-xs font-semibold mb-2">
            <span>YOUR COMMISSION EARNED</span>
            <div className="p-1.5 rounded-md bg-emerald-50 text-emerald-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600 tracking-tight tabular-nums">
            {formatMoney(totalPlatformCommission, marketRegion)}
          </div>
          <div className="mt-2 text-[11px] text-carbon-500 flex items-center gap-1 tabular-nums">
            <span className="text-emerald-700 font-bold">100% captured</span> from {orders.length} orders
          </div>
        </div>

        <div className="admin-kpi bg-white p-5 rounded-xl border border-carbon-200 shadow-card">
          <div className="flex items-center justify-between text-carbon-500 text-xs font-semibold mb-2">
            <span>TOTAL SALES VOLUME</span>
            <div className="p-1.5 rounded-md bg-carbon-100 text-carbon-700">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-carbon-900 tracking-tight tabular-nums">
            {formatMoney(totalGrossSales, marketRegion)}
          </div>
          <div className="mt-2 text-[11px] text-carbon-500 tabular-nums">
            Supplier Payouts: {formatMoney(totalVendorPayouts, marketRegion)}
          </div>
        </div>

        <div className="admin-kpi bg-white p-5 rounded-xl border border-carbon-200 shadow-card">
          <div className="flex items-center justify-between text-carbon-500 text-xs font-semibold mb-2">
            <span>CAR BRANDS</span>
            <div className="p-1.5 rounded-md bg-brand-50 text-brand-600">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-carbon-900 tracking-tight tabular-nums">
            {activeBrandsCount}{' '}
            <span className="text-sm font-normal text-carbon-400">/ {brands.length}</span>
          </div>
          <div className="mt-2 text-[11px] text-carbon-500 flex items-center justify-between">
            <span>Toyota, Honda, BMW...</span>
            <button
              type="button"
              onClick={() => setAdminTab('brands')}
              className="text-brand-600 hover:text-brand-700 font-bold"
            >
              Manage &rarr;
            </button>
          </div>
        </div>

        <div className="admin-kpi bg-white p-5 rounded-xl border border-carbon-200 shadow-card">
          <div className="flex items-center justify-between text-carbon-500 text-xs font-semibold mb-2">
            <span>PARTS & INVENTORY</span>
            <div className="p-1.5 rounded-md bg-blue-50 text-blue-600">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-carbon-900 tracking-tight tabular-nums">
            {totalSkus} <span className="text-sm font-normal text-carbon-400">Parts</span>
          </div>
          <div className="mt-2 text-[11px] text-carbon-500 flex items-center justify-between tabular-nums">
            <span>{totalStockUnits} units in stock</span>
            <button
              type="button"
              onClick={() => setAdminTab('inventory')}
              className="text-brand-600 hover:text-brand-700 font-bold"
            >
              Manage &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Commission Analytics Breakdown + Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-carbon-200 shadow-card overflow-hidden">
          <div className="p-5 border-b border-carbon-200 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-carbon-900">Recent Sales & Commission Cut</h3>
              <p className="text-xs text-carbon-500 mt-0.5">
                Live breakdown of each spare part order and your retained commission
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAdminTab('orders')}
              className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
            >
              <span>Full Ledger</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead className="bg-carbon-50 text-carbon-600 border-b border-carbon-200">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Order #</th>
                  <th className="px-4 py-2.5 font-semibold">Customer & Car</th>
                  <th className="px-4 py-2.5 font-semibold">Gross Sale</th>
                  <th className="px-4 py-2.5 font-semibold text-emerald-700">
                    Your Cut ({commissionSettings.globalRatePercent}%)
                  </th>
                  <th className="px-4 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-carbon-100 text-carbon-800">
                {orders.slice(0, 5).map(ord => (
                  <tr key={ord.id} className="hover:bg-carbon-50/80">
                    <td className="px-4 py-3 font-bold text-carbon-900 tabular-nums">
                      {ord.orderNumber}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-carbon-900">{ord.customerName}</div>
                      <div className="text-[11px] text-carbon-500">{ord.carInfo}</div>
                    </td>
                    <td className="px-4 py-3 font-bold tabular-nums">
                      {formatMoney(ord.subtotal, marketRegion)}
                    </td>
                    <td className="px-4 py-3 font-bold text-emerald-700 bg-emerald-50/50 tabular-nums">
                      +{formatMoney(ord.totalCommission, marketRegion)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${
                          ord.status === 'Delivered'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : ord.status === 'Dispatched'
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}
                      >
                        {ord.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Top Brands Revenue Chart + Companies Quick View */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-carbon-200 shadow-card p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-carbon-200">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-brand-600" />
                <h3 className="font-bold text-sm text-carbon-900">Revenue by Car Brand</h3>
              </div>
              <span className="text-[11px] text-carbon-500">Top Sellers</span>
            </div>

            <div className="space-y-3.5">
              {brandBreakdown.map(item => {
                const widthPct = Math.max(10, Math.round((item.gross / maxGross) * 100));
                return (
                  <div key={item.name} className="space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-carbon-900">{item.name}</span>
                      <span className="tabular-nums text-carbon-600">
                        {formatMoney(item.gross, marketRegion)}{' '}
                        <span className="text-emerald-700 font-bold">
                          (+{formatMoney(item.commission, marketRegion)})
                        </span>
                      </span>
                    </div>
                    <div className="w-full h-2 bg-carbon-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-500 rounded-full transition-all duration-500"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-carbon-200 shadow-card p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-carbon-200">
              <h3 className="font-bold text-sm text-carbon-900">Active Car Brands</h3>
              <span className="text-xs text-carbon-500 tabular-nums">{brands.length} Total</span>
            </div>

            <div className="space-y-2.5">
              {brands.slice(0, 4).map(brand => {
                const brandParts = parts.filter(
                  p => p.brandId.toLowerCase() === brand.id.toLowerCase()
                );
                return (
                  <div
                    key={brand.id}
                    className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-carbon-50 border border-carbon-200/60"
                  >
                    <div className="flex items-center gap-2.5">
                      <BrandMark name={brand.name} size="sm" />
                      <div>
                        <div className="font-bold text-carbon-900">{brand.name}</div>
                        <div className="text-[11px] text-carbon-500">
                          {brand.country} &middot; {brand.models.length} Models
                        </div>
                      </div>
                    </div>
                    <span className="font-bold text-carbon-800 tabular-nums">
                      {brandParts.length} parts
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setAdminTab('brands')}
              className="w-full py-2 bg-carbon-100 hover:bg-carbon-200 text-carbon-800 rounded-lg text-xs font-semibold transition-colors"
            >
              Manage All {brands.length} Brands &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
