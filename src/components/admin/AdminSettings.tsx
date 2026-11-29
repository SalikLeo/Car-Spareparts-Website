import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Percent,
  Calculator,
  Sliders,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const AdminSettings: React.FC = () => {
  const { commissionSettings, updateCommissionSettings } = useApp();

  const [rate, setRate] = useState<number>(commissionSettings.globalRatePercent);
  const [payoutThreshold, setPayoutThreshold] = useState<number>(commissionSettings.payoutThreshold);
  const [payoutSchedule, setPayoutSchedule] = useState(commissionSettings.payoutSchedule);
  const [testAmount, setTestAmount] = useState<number>(250);
  const [savedNotice, setSavedNotice] = useState(false);

  // Category rates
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

  // Calculator outputs
  const calculatedCommission = Number(((testAmount * rate) / 100).toFixed(2));
  const calculatedSupplierPayout = Number((testAmount - calculatedCommission).toFixed(2));

  const presets = [3.0, 5.0, 7.5, 10.0, 12.5, 15.0];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-xl border border-carbon-200 shadow-card">
        <h2 className="text-lg font-bold text-carbon-900 flex items-center gap-2">
          <Percent className="w-5 h-5 text-brand-600" />
          Platform Commission & Monetization Settings
        </h2>
        <p className="text-xs text-carbon-500 font-sans mt-0.5">
          Configure your platform take rate on every spare part sale, simulate dealer payouts, and establish payout schedules.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Main Settings Form */}
        <form onSubmit={handleSave} className="lg:col-span-2 space-y-6">
          {/* Global Commission Setting Card */}
          <div className="bg-white p-6 rounded-xl border border-carbon-200 shadow-card space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-carbon-200">
              <h3 className="font-bold text-sm text-carbon-900 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-brand-600" />
                Global Spare Part Commission Rate
              </h3>
              <span className="text-xs font-sans font-bold px-2 py-0.5 rounded bg-brand-50 text-brand-700 border border-brand-200">
                ACTIVE: {rate}%
              </span>
            </div>

            {/* Presets */}
            <div>
              <label className="block text-xs font-sans text-carbon-600 uppercase mb-2">
                Quick Preset Rates:
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {presets.map(p => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setRate(p)}
                    className={`py-2 text-xs font-sans font-bold rounded-lg border transition-all ${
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

            {/* Custom Input & Slider */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-sans text-carbon-700">Custom Rate Slider:</span>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="50"
                    value={rate}
                    onChange={e => setRate(parseFloat(e.target.value) || 0)}
                    className="w-20 text-sm font-sans font-bold p-1.5 rounded border border-carbon-300 text-right focus:border-brand-500 focus:outline-none"
                  />
                  <span className="text-sm font-sans font-bold text-carbon-500">%</span>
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
              <div className="flex justify-between text-[10px] font-sans text-carbon-400">
                <span>1% (Low margin volume)</span>
                <span>5% (Industry Standard)</span>
                <span>15% (Specialized/Luxury)</span>
                <span>30%</span>
              </div>
            </div>
          </div>

          {/* Supplier Payout Rules */}
          <div className="bg-white p-6 rounded-xl border border-carbon-200 shadow-card space-y-4">
            <h3 className="font-bold text-sm text-carbon-900 flex items-center gap-2 pb-3 border-b border-carbon-200">
              <ShieldCheck className="w-4 h-4 text-brand-600" />
              Supplier Payout & Escrow Terms
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-sans text-carbon-700 mb-1">
                  Minimum Payout Threshold ($)
                </label>
                <input
                  type="number"
                  value={payoutThreshold}
                  onChange={e => setPayoutThreshold(parseFloat(e.target.value) || 0)}
                  className="w-full text-xs font-sans p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none"
                />
                <span className="text-[11px] text-carbon-400 font-sans mt-0.5 block">
                  Suppliers must accumulate this balance before payout release.
                </span>
              </div>

              <div>
                <label className="block text-xs font-sans text-carbon-700 mb-1">
                  Automated Payout Frequency
                </label>
                <select
                  value={payoutSchedule}
                  onChange={e => setPayoutSchedule(e.target.value as any)}
                  className="w-full text-xs font-sans p-2.5 rounded-lg border border-carbon-300 focus:border-brand-500 focus:outline-none bg-white"
                >
                  <option value="Weekly">Weekly (Every Monday)</option>
                  <option value="Bi-Weekly">Bi-Weekly (1st & 15th)</option>
                  <option value="Monthly">Monthly</option>
                </select>
                <span className="text-[11px] text-carbon-400 font-sans mt-0.5 block">
                  Automated ACH / Wire transfer schedule.
                </span>
              </div>
            </div>
          </div>

          {/* Category-Specific Overrides (Optional) */}
          <div className="bg-white p-6 rounded-xl border border-carbon-200 shadow-card space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-carbon-200">
              <div>
                <h3 className="font-bold text-sm text-carbon-900">
                  Category-Specific Rate Overrides
                </h3>
                <p className="text-xs text-carbon-500 font-sans">
                  Charge different percentages on heavy engines vs fast-moving filters
                </p>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableCategoryOverrides}
                  onChange={e => setEnableCategoryOverrides(e.target.checked)}
                  className="w-4 h-4 rounded text-brand-600 border-carbon-300"
                />
                <span className="text-xs font-sans font-medium">Enable Overrides</span>
              </label>
            </div>

            {enableCategoryOverrides && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-sans text-xs">
                {Object.entries(categoryRates).map(([category, catRate]) => (
                  <div key={category} className="flex items-center justify-between p-2 rounded bg-carbon-50 border border-carbon-200">
                    <span className="text-carbon-700">{category}</span>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        step="0.5"
                        value={catRate || rate}
                        onChange={e => {
                          const val = parseFloat(e.target.value) || rate;
                          setCategoryRates(prev => ({ ...prev, [category]: val }));
                        }}
                        className="w-16 p-1 text-right text-xs font-bold rounded border border-carbon-300"
                      />
                      <span className="text-carbon-400">%</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Save Action */}
          <div className="flex items-center justify-between pt-2">
            <div>
              {savedNotice && (
                <div className="text-xs font-sans text-emerald-700 font-bold flex items-center gap-1.5 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Settings saved successfully! Active across all storefront sales.</span>
                </div>
              )}
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold text-xs shadow-subtle font-sans transition-colors"
            >
              Save Commission Settings
            </button>
          </div>
        </form>

        {/* Right Col: Live Interactive Calculator / Simulator */}
        <div className="space-y-6">
          <div className="bg-carbon-900 text-white p-6 rounded-xl border border-carbon-800 shadow-modal space-y-5">
            <div className="flex items-center gap-2 pb-3 border-b border-carbon-800">
              <Calculator className="w-5 h-5 text-brand-500" />
              <div>
                <h3 className="font-bold text-sm">Live Commission Simulator</h3>
                <span className="text-[11px] text-carbon-400 font-sans">
                  Test your earnings on any sale
                </span>
              </div>
            </div>

            {/* Input Test Amount */}
            <div>
              <label className="block text-xs font-sans text-carbon-300 mb-1.5">
                Simulated Spare Part Price ($):
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-carbon-400 font-sans">$</span>
                <input
                  type="number"
                  step="1"
                  value={testAmount}
                  onChange={e => setTestAmount(parseFloat(e.target.value) || 0)}
                  className="w-full bg-carbon-800 border border-carbon-700 text-white text-sm font-sans pl-7 pr-3 py-2 rounded-lg focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Live Calculation Output Card */}
            <div className="bg-carbon-950/80 p-4 rounded-xl border border-carbon-800 font-sans text-xs space-y-3">
              <div className="flex justify-between text-carbon-400">
                <span>Customer Gross Price:</span>
                <span className="text-white font-bold">${testAmount.toFixed(2)}</span>
              </div>

              {/* Commission Cut Highlight */}
              <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-lg">
                <div className="flex items-center justify-between text-emerald-400 font-bold">
                  <span>YOUR NET COMMISSION:</span>
                  <span className="text-lg font-black text-emerald-300">
                    +${calculatedCommission.toFixed(2)}
                  </span>
                </div>
                <div className="text-[10px] text-emerald-500 mt-0.5">
                  Calculation: ${testAmount.toFixed(2)} &times; {rate}%
                </div>
              </div>

              <div className="flex justify-between text-carbon-400 pt-1 border-t border-carbon-800">
                <span>Supplier Depots Payout:</span>
                <span className="text-carbon-200">${calculatedSupplierPayout.toFixed(2)}</span>
              </div>
            </div>

            {/* Practical example */}
            <div className="text-[11px] text-carbon-400 font-sans leading-relaxed">
              If an auto mechanic purchases an OEM BMW turbo oil cooler for <strong className="text-white">${testAmount}</strong>, your account automatically retains <strong className="text-emerald-400">${calculatedCommission}</strong> as commission, and <strong className="text-white">${calculatedSupplierPayout}</strong> is dispatched to the manufacturer depot.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
