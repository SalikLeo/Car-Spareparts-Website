import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Car, CheckCircle2, AlertCircle, RotateCcw, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';

export const VehicleMatcher: React.FC = () => {
  const { brands, garageVehicle, setGarageVehicle } = useApp();

  const [selectedMake, setSelectedMake] = useState<string>('');
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [selectedYear, setSelectedYear] = useState<string>('');
  const [selectedEngine, setSelectedEngine] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'dropdown' | 'vin'>('dropdown');
  const [vinInput, setVinInput] = useState<string>('');
  const [notification, setNotification] = useState<string | null>(null);

  // Sync with current garage vehicle if set
  useEffect(() => {
    if (garageVehicle) {
      setSelectedMake(garageVehicle.make);
      setSelectedModel(garageVehicle.model);
      setSelectedYear(garageVehicle.year.toString());
      if (garageVehicle.engine) setSelectedEngine(garageVehicle.engine);
    }
  }, [garageVehicle]);

  // Available models for selected brand
  const currentBrandObj = brands.find(
    b => b.name.toLowerCase() === selectedMake.toLowerCase() || b.slug.toLowerCase() === selectedMake.toLowerCase()
  );
  const availableModels = currentBrandObj ? currentBrandObj.models : [];

  // Years range
  const years = Array.from({ length: 22 }, (_, i) => 2026 - i);

  const handleApplyVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMake || !selectedModel || !selectedYear) {
      setNotification('Please select Year, Make, and Model.');
      setTimeout(() => setNotification(null), 3500);
      return;
    }

    setGarageVehicle({
      make: selectedMake,
      model: selectedModel,
      year: parseInt(selectedYear),
      engine: selectedEngine || undefined
    });

    setNotification(`Locked vehicle: ${selectedYear} ${selectedMake} ${selectedModel}. Catalog filtered!`);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleClear = () => {
    setGarageVehicle(null);
    setSelectedMake('');
    setSelectedModel('');
    setSelectedYear('');
    setSelectedEngine('');
    setNotification('Vehicle cleared. Displaying all universal parts.');
    setTimeout(() => setNotification(null), 3000);
  };

  const handleVinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (vinInput.trim().length < 11) {
      setNotification('Please enter a valid standard 17-character or 11+ character VIN number.');
      setTimeout(() => setNotification(null), 3500);
      return;
    }
    // Simulate smart VIN decode
    const sampleMake = brands[0]?.name || 'Toyota';
    const sampleModel = brands[0]?.models[0] || 'Camry';
    setGarageVehicle({
      make: sampleMake,
      model: sampleModel,
      year: 2022,
      engine: '2.5L I4 DOHC VVT-i'
    });
    setNotification(`VIN Decoded: 2022 ${sampleMake} ${sampleModel}. Filter applied!`);
    setTimeout(() => setNotification(null), 4000);
  };

  return (
    <section id="vehicle-matcher-section" className="bg-carbon-900 border-b border-carbon-800 relative py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-carbon-950/70 rounded-xl border border-carbon-800 p-5 md:p-6 shadow-elevated">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-carbon-800">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-mono font-medium mb-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                CENTRAL VEHICLE SPECIFICATION ENGINE
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Select Your Vehicle to Ensure Exact Fitment
              </h2>
              <p className="text-xs sm:text-sm text-carbon-400 mt-0.5">
                Eliminate return hassle. Our hub verifies exact OEM engineering tolerances across all major auto companies.
              </p>
            </div>

            {/* Mode Tabs */}
            <div className="flex items-center bg-carbon-900 p-1 rounded-lg border border-carbon-800 self-start md:self-auto font-mono text-xs">
              <button
                onClick={() => setActiveTab('dropdown')}
                className={`px-3 py-1.5 rounded transition-colors ${
                  activeTab === 'dropdown'
                    ? 'bg-brand-600 text-white font-medium shadow-subtle'
                    : 'text-carbon-400 hover:text-carbon-200'
                }`}
              >
                SELECT MAKE & MODEL
              </button>
              <button
                onClick={() => setActiveTab('vin')}
                className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
                  activeTab === 'vin'
                    ? 'bg-brand-600 text-white font-medium shadow-subtle'
                    : 'text-carbon-400 hover:text-carbon-200'
                }`}
              >
                <Cpu className="w-3 h-3" />
                DECODE VIN
              </button>
            </div>
          </div>

          {/* Tab 1: Dropdown Selector */}
          {activeTab === 'dropdown' ? (
            <form onSubmit={handleApplyVehicle} className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end">
              {/* Year */}
              <div>
                <label className="block text-xs font-medium text-carbon-300 uppercase tracking-wider mb-1.5 font-mono">
                  1. Year
                </label>
                <select
                  value={selectedYear}
                  onChange={e => setSelectedYear(e.target.value)}
                  className="w-full bg-carbon-900 border border-carbon-700 text-white text-xs sm:text-sm rounded-lg px-3 py-2.5 focus:border-brand-500 focus:outline-none"
                >
                  <option value="">Select Model Year</option>
                  {years.map(y => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              {/* Make / Brand */}
              <div>
                <label className="block text-xs font-medium text-carbon-300 uppercase tracking-wider mb-1.5 font-mono">
                  2. Make (Company)
                </label>
                <select
                  value={selectedMake}
                  onChange={e => {
                    setSelectedMake(e.target.value);
                    setSelectedModel('');
                  }}
                  className="w-full bg-carbon-900 border border-carbon-700 text-white text-xs sm:text-sm rounded-lg px-3 py-2.5 focus:border-brand-500 focus:outline-none"
                >
                  <option value="">Select Manufacturer</option>
                  {brands.map(b => (
                    <option key={b.id} value={b.name}>
                      {b.name} ({b.country})
                    </option>
                  ))}
                </select>
              </div>

              {/* Model */}
              <div>
                <label className="block text-xs font-medium text-carbon-300 uppercase tracking-wider mb-1.5 font-mono">
                  3. Model
                </label>
                <select
                  value={selectedModel}
                  disabled={!selectedMake}
                  onChange={e => setSelectedModel(e.target.value)}
                  className={`w-full bg-carbon-900 border border-carbon-700 text-white text-xs sm:text-sm rounded-lg px-3 py-2.5 focus:border-brand-500 focus:outline-none ${
                    !selectedMake ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <option value="">
                    {selectedMake ? 'Select Model' : 'Select Make First'}
                  </option>
                  {availableModels.map(m => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              {/* Engine Spec (Optional) */}
              <div>
                <label className="block text-xs font-medium text-carbon-300 uppercase tracking-wider mb-1.5 font-mono">
                  4. Engine / Trim (Opt.)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 2.0L Turbo, V6, Hybrid"
                  value={selectedEngine}
                  onChange={e => setSelectedEngine(e.target.value)}
                  className="w-full bg-carbon-900 border border-carbon-700 text-white text-xs sm:text-sm rounded-lg px-3 py-2.5 focus:border-brand-500 focus:outline-none"
                />
              </div>

              {/* Submit & Reset actions */}
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 shadow-subtle transition-colors"
                >
                  <Car className="w-4 h-4" />
                  <span>Lock Vehicle</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                {garageVehicle && (
                  <button
                    type="button"
                    onClick={handleClear}
                    title="Reset Vehicle"
                    className="p-2.5 bg-carbon-800 hover:bg-carbon-700 text-carbon-300 hover:text-white rounded-lg border border-carbon-700 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          ) : (
            /* Tab 2: VIN Decoder */
            <form onSubmit={handleVinSubmit} className="mt-5 flex flex-col sm:flex-row items-center gap-3">
              <div className="flex-1 w-full">
                <input
                  type="text"
                  placeholder="Enter 17-character Vehicle Identification Number (VIN)..."
                  value={vinInput}
                  onChange={e => setVinInput(e.target.value.toUpperCase())}
                  maxLength={17}
                  className="w-full font-mono uppercase bg-carbon-900 border border-carbon-700 text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs sm:text-sm py-2.5 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <Cpu className="w-4 h-4" />
                Decode & Match Fitment
              </button>
            </form>
          )}

          {/* Active status indicator or notification */}
          {notification && (
            <div className="mt-4 p-2.5 rounded-lg bg-brand-950/60 border border-brand-500/40 text-brand-300 text-xs flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 text-brand-400 shrink-0" />
              <span>{notification}</span>
            </div>
          )}

          {garageVehicle && !notification && (
            <div className="mt-4 p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  Currently filtering for: <strong className="text-white font-mono">{garageVehicle.year} {garageVehicle.make} {garageVehicle.model}</strong>
                  {garageVehicle.engine && ` (${garageVehicle.engine})`}
                </span>
              </div>
              <span className="text-[11px] text-emerald-400 font-mono hidden sm:inline">
                [Guaranteed Fit Badges Active]
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
