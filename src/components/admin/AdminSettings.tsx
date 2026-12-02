import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatMoney, getCurrencySymbol } from '../../utils/formatters';
import {
  Percent,
  Calculator,
  Sliders,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const AdminSettings: React.FC = () => {
  const { commissionSettings, updateCommissionSettings, marketRegion } = useApp();

  const [rate, setRate] = useState<number>(commissionSettings.globalRatePercent);
  const [payoutThreshold, setPayoutThreshold] = useState<number>(commissionSettings.payoutThreshold);
  const [payoutSchedule, setPayoutSchedule] = useState(commissionSettings.payoutSchedule);
  const [testAmount, setTestAmount] = useState<number>(250);
  const [savedNotice, setSavedNotice] = useState(false);

  const [enableCategoryOverrides, setEnableCategoryOverrides] = useState(
    commissionSettings.enableCategoryOverrides
  );
  const [categoryRates, setCategoryRates] = useState(commissionSettings.categoryRates);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCommissionSettings({
      globalRatePercent: Number(rate),
      payoutThreshold: Number(payoutThreshold),
      payoutSchedule,
      enableCategoryOverrides,
      categoryRates
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3500);
  };

  const calculatedCommission = Number(((testAmount * rate) / 100).toFixed(2));
  const calculatedSupplierPayout = Number((testAmount - calculatedCommission).toFixed(2));
  const presets = [3.0, 5.0, 7.5, 10.0, 12.5, 15.0];
  const currencySymbol = getCurrencySymbol(marketRegion);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-carbon-200 shadow-card">
        <h2 className="text-lg font-bold text-carbon-900 flex items-center gap-2">
          <Percent className="w-5 h-5 text-brand-600" />
          <span>Commission & Payout Settings</span>
        </h2>
        <p className="text-xs text-carbon-500 mt-0.5">
          Set your platform take rate on every spare part sale and preview supplier payouts in real time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form onSubmit={handleSave} className="lg:col-span-2 space-y-6">
          {/* Global Commission */}
          <div className="bg-white p-6 rounded-xl border border-carbon-200 shadow-card space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-carbon-200">
              <h3 className="font-bold text-sm text-carbon-900 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-brand-600" />
                <span>Global Commission Rate</span>
              </h3>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-brand-50 text-brand-700 border border-brand-200 tabular-nums">
                Active: {rate}%
              </span>
            </div>

            <div>
              <label className="block text-xs text-carbon-600 font-semibold mb-2">
                Quick Presets:
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {presets.map(p => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setRate(p)}
                    className={`py-2 text-xs font-bold rounded-lg border transition-all tabular-nums ${
                      rate === p
                        ? 'bg-brand-600 text-white border-brand-600 shadow-subtle'
                        : 'bg-carbon-50 text-carbon-700 border-carbon-300 hover:border-carbon-400'
                    }`}
                  >
                    {p}%
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-carbon-700">Custom Percentage:</span>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="50"
                    value={rate}
                    onChange={e => setRate(parseFloat(e.target.value) || 0)}
                    className="w-20 text-sm font-bold p-1.5 rounded border border-carbon-300 text-right focus:border-brand-500 focus:outline-none tabular-nums"
                  />
                  <span className="text-sm font-bold text-carbon-500">%</span>
                </div>
              </div>

              <input
                type="range"
                min={1}
                max={30}
                step={0.5}
                value={rate}
                onChange={e => setRate(parseFloat(e.target.value))}
                className="w-full accent-brand-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-carbon-400">
                <span>1% (High Volume)</span>
                <span>5% (Standard)</span>
                <span>15% (Specialty)</span>
                <span>30%</span>
              </div>
            </div>
          </div>

          {/* Payout Rules */}
          <div className="bg-white p-6 rounded-xl border border-carbon-200 shadow-card space-y-4">
            <h3 className="font-bold text-sm text-carbon-900 flex items-center gap-2 pb-3 border-b border-carbon-200">
              <ShieldCheck className="w-4 h-4 text-brand-600" />
              <span>Supplier Payout Schedule</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-carbon-700 mb-1">
                  Minimum Payout Threshold ({currencySymbol})
                </label>
                <input
                  type="number"
                  value={payoutThreshold}
                  onChange={e => setPayoutThreshold(parseFloat(e.target.value) || 0)}
                  className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none tabular-nums"
                />
                <span className="text-[11px] text-carbon-400 mt-1 block">
                  Minimum supplier balance before payout transfer.
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-carbon-700 mb-1">
                  Payout Frequency
                </label>
                <select
                  value={payoutSchedule}
                  onChange={e => setPayoutSchedule(e.target.value as any)}
                  className="w-full text-xs p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
                >
                  <option value="Weekly">Weekly (Every Monday)</option>
                  <option value="Bi-Weekly">Bi-Weekly (1st & 15th)</option>
                  <option value="Monthly">Monthly</option>
                </select>
                <span className="text-[11px] text-carbon-400 mt-1 block">
                  ACH (US) / BACS Faster Payments (UK).
                </span>
              </div>
            </div>
          </div>

          {/* Category Overrides */}
          <div className="bg-white p-6 rounded-xl border border-carbon-200 shadow-card space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-carbon-200">
              <div>
                <h3 className="font-bold text-sm text-carbon-900">
                  Category Commission Overrides
                </h3>
                <p className="text-xs text-carbon-500">
                  Set custom rates by spare part category (optional)
                </p>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableCategoryOverrides}
                  onChange={e => setEnableCategoryOverrides(e.target.checked)}
                  className="w-4 h-4 rounded text-brand-600 border-carbon-300"
                />
                <span className="text-xs font-semibold">Enable Overrides</span>
              </label>
            </div>

            {enableCategoryOverrides && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                {Object.entries(categoryRates).map(([category, catRate]) => (
                  <div key={category} className="flex items-center justify-between p-2.5 rounded-lg bg-carbon-50 border border-carbon-200">
                    <span className="text-carbon-700 font-medium">{category}</span>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        step="0.5"
                        value={catRate || rate}
                        onChange={e => {
                          const val = parseFloat(e.target.value) || rate;
                          setCategoryRates(prev => ({ ...prev, [category]: val }));
                        }}
                        className="w-16 p-1 text-right text-xs font-bold rounded border border-carbon-300 tabular-nums"
                      />
                      <span className="text-carbon-400">%</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-2">
            <div>
              {savedNotice && (
                <div className="text-xs text-emerald-700 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Commission settings saved!</span>
                </div>
              )}
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold text-xs shadow-subtle transition-colors"
            >
              Save Commission Settings
            </button>
          </div>
        </form>

        {/* Live Simulator */}
        <div className="space-y-6">
          <div className="bg-carbon-900 text-white p-6 rounded-xl border border-carbon-800 shadow-modal space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-carbon-800">
              <Calculator className="w-5 h-5 text-brand-500" />
              <div>
                <h3 className="font-bold text-sm">Live Commission Simulator</h3>
                <span className="text-[11px] text-carbon-400">
                  Preview earnings on any spare part price
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs text-carbon-300 mb-1.5">
                Part Sale Price ($ USD Base):
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-carbon-400">$</span>
                <input
                  type="number"
                  step="1"
                  value={testAmount}
                  onChange={e => setTestAmount(parseFloat(e.target.value) || 0)}
                  className="w-full bg-carbon-800 border border-carbon-700 text-white text-sm pl-7 pr-3 py-2 rounded-lg focus:border-brand-500 focus:outline-none tabular-nums"
                />
              </div>
            </div>

            <div className="bg-carbon-950/80 p-4 rounded-xl border border-carbon-800 text-xs space-y-3 tabular-nums">
              <div className="flex justify-between text-carbon-400">
                <span>Customer Paid:</span>
                <span className="text-white font-bold">{formatMoney(testAmount, marketRegion)}</span>
              </div>

              <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-lg">
                <div className="flex items-center justify-between text-emerald-400 font-bold">
                  <span>YOUR COMMISSION:</span>
                  <span className="text-lg font-black text-emerald-300">
                    +{formatMoney(calculatedCommission, marketRegion)}
                  </span>
                </div>
                <div className="text-[11px] text-emerald-500 mt-0.5">
                  Rate: {rate}% of sale
                </div>
              </div>

              <div className="flex justify-between text-carbon-400 pt-1 border-t border-carbon-800">
                <span>Supplier Payout:</span>
                <span className="text-carbon-200">{formatMoney(calculatedSupplierPayout, marketRegion)}</span>
              </div>
            </div>

            <div className="text-[11px] text-carbon-400 leading-relaxed">
              When a customer buys a spare part for <strong className="text-white">{formatMoney(testAmount, marketRegion)}</strong>, your hub keeps{' '}
              <strong className="text-emerald-400">{formatMoney(calculatedCommission, marketRegion)}</strong> and sends{' '}
              <strong className="text-white">{formatMoney(calculatedSupplierPayout, marketRegion)}</strong> to the supplier.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
