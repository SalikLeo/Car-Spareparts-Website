import React from 'react';
import { useApp } from '../../context/AppContext';
import { AdminOverview } from './AdminOverview';
import { AdminBrands } from './AdminBrands';
import { AdminInventory } from './AdminInventory';
import { AdminOrders } from './AdminOrders';
import { AdminSettings } from './AdminSettings';
import {
  LayoutDashboard,
  Building2,
  Package,
  Receipt,
  Percent,
  Store,
  ArrowLeft
} from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const { adminTab, setAdminTab, setViewMode, marketRegion } = useApp();

  const tabs: {
    id: 'overview' | 'brands' | 'inventory' | 'orders' | 'commission';
    label: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'brands', label: 'Car Brands', icon: <Building2 className="w-4 h-4" /> },
    { id: 'inventory', label: 'Parts Catalog', icon: <Package className="w-4 h-4" /> },
    { id: 'orders', label: 'Orders & Commission', icon: <Receipt className="w-4 h-4" /> },
    { id: 'commission', label: 'Commission Settings', icon: <Percent className="w-4 h-4" /> }
  ];

  return (
    <div className="min-h-screen bg-carbon-100 pb-16">
      {/* Top Admin Sub-Header */}
      <div className="bg-carbon-900 border-b border-carbon-800 text-white py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setViewMode('store')}
              className="p-2 rounded-lg bg-carbon-800 hover:bg-carbon-700 text-carbon-300 hover:text-white transition-colors"
              title="Back to Storefront"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight">
                  APEX PARTS &middot; Admin Portal
                </h1>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-semibold uppercase tracking-wide">
                  {marketRegion} Active
                </span>
              </div>
              <p className="text-xs text-carbon-400 mt-0.5">
                Manage car brands, spare parts stock, order payouts & your platform commission rate
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setViewMode('store')}
            className="flex items-center gap-2 px-3.5 py-2 bg-carbon-800 hover:bg-carbon-700 text-carbon-100 rounded-lg text-xs font-semibold border border-carbon-700 transition-colors self-start sm:self-auto"
          >
            <Store className="w-3.5 h-3.5 text-brand-400" />
            <span>Back to Storefront</span>
          </button>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="bg-white border-b border-carbon-200 sticky top-16 z-30 shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto py-2.5">
            {tabs.map(tab => {
              const active = adminTab === tab.id;
              return (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setAdminTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-carbon-900 text-white shadow-subtle'
                      : 'text-carbon-600 hover:text-carbon-900 hover:bg-carbon-100'
                  }`}
                >
                  <span className={active ? 'text-brand-400' : 'text-carbon-400'}>
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {adminTab === 'overview' && <AdminOverview />}
        {adminTab === 'brands' && <AdminBrands />}
        {adminTab === 'inventory' && <AdminInventory />}
        {adminTab === 'orders' && <AdminOrders />}
        {adminTab === 'commission' && <AdminSettings />}
      </div>
    </div>
  );
};
