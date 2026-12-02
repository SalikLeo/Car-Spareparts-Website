import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatMoney } from '../utils/formatters';
import {
  X,
  PackageSearch,
  CheckCircle2,
  PackageCheck,
  Truck,
  Home,
  Search
} from 'lucide-react';

export const TrackOrderModal: React.FC = () => {
  const { isTrackOrderOpen, setIsTrackOrderOpen, orders, marketRegion } = useApp();
  const [query, setQuery] = useState('APX-2026-9042');

  if (!isTrackOrderOpen) return null;

  const foundOrder = orders.find(
    o => o.orderNumber.toLowerCase() === query.trim().toLowerCase()
  );

  const stages = ['Confirmed', 'Picked & Packed', 'Dispatched', 'Delivered'];
  const getStageIndex = (status: string) => {
    if (status === 'Delivered') return 3;
    if (status === 'Dispatched') return 2;
    if (status === 'Confirmed') return 1;
    return 0;
  };
  const currentStage = foundOrder ? getStageIndex(foundOrder.status) : 0;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 overflow-y-auto bg-carbon-950/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl max-w-xl w-full border border-carbon-300 shadow-modal overflow-hidden text-carbon-900">
        <div className="bg-carbon-900 text-white px-6 py-4 flex items-center justify-between border-b border-carbon-800">
          <div className="flex items-center gap-2">
            <PackageSearch className="w-5 h-5 text-brand-500" />
            <h3 className="font-bold text-base">Track Your Order</h3>
          </div>
          <button
            type="button"
            onClick={() => setIsTrackOrderOpen(false)}
            className="p-1 rounded-lg text-carbon-400 hover:text-white hover:bg-carbon-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold text-carbon-700 mb-1.5">
              Enter Order Reference Number
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="e.g. APX-2026-9041"
                  className="w-full text-sm pl-9 pr-3 py-2 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none uppercase"
                />
                <Search className="w-4 h-4 text-carbon-400 absolute left-3 top-2.5" />
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2 text-[11px] text-carbon-500">
              <span>Recent orders:</span>
              {orders.slice(0, 3).map(o => (
                <button
                  type="button"
                  key={o.id}
                  onClick={() => setQuery(o.orderNumber)}
                  className="px-2 py-0.5 rounded bg-carbon-100 hover:bg-carbon-200 text-carbon-700 font-semibold"
                >
                  {o.orderNumber}
                </button>
              ))}
            </div>
          </div>

          {foundOrder ? (
            <div className="bg-carbon-50 rounded-xl border border-carbon-200 p-4 space-y-4">
              <div className="flex items-center justify-between border-b border-carbon-200 pb-3">
                <div>
                  <div className="text-xs text-carbon-500">Order Reference</div>
                  <div className="text-sm font-extrabold text-carbon-900">{foundOrder.orderNumber}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-carbon-500">Vehicle</div>
                  <div className="text-xs font-bold text-carbon-800">{foundOrder.carInfo}</div>
                </div>
              </div>

              {/* 4-Stage Visual Progress */}
              <div className="grid grid-cols-4 gap-2 pt-2">
                {stages.map((label, idx) => {
                  const done = idx <= currentStage;
                  return (
                    <div key={label} className="text-center">
                      <div
                        className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center border ${
                          done
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-white border-carbon-300 text-carbon-400'
                        }`}
                      >
                        {idx === 0 && <CheckCircle2 className="w-4 h-4" />}
                        {idx === 1 && <PackageCheck className="w-4 h-4" />}
                        {idx === 2 && <Truck className="w-4 h-4" />}
                        {idx === 3 && <Home className="w-4 h-4" />}
                      </div>
                      <div
                        className={`text-[10px] font-semibold mt-1.5 ${
                          done ? 'text-emerald-700' : 'text-carbon-400'
                        }`}
                      >
                        {label}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-carbon-200 space-y-1 text-xs">
                <div className="flex justify-between text-carbon-600">
                  <span>Recipient:</span>
                  <span className="font-semibold text-carbon-900">{foundOrder.customerName}</span>
                </div>
                <div className="flex justify-between text-carbon-600">
                  <span>Destination:</span>
                  <span className="text-right max-w-[260px] truncate text-carbon-800">{foundOrder.shippingAddress}</span>
                </div>
                <div className="flex justify-between text-carbon-600">
                  <span>Total Paid:</span>
                  <span className="font-bold text-carbon-900 tabular-nums">
                    {formatMoney(foundOrder.totalAmount, marketRegion)}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center bg-carbon-50 rounded-xl border border-carbon-200 text-xs text-carbon-500">
              No order found matching <strong>{query}</strong>. Try one of the sample order numbers above.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
