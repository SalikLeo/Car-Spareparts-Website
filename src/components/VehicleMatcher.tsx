import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Car,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  ArrowRight,
  ShieldCheck,
  Search,
  Award,
  Clock,
  Truck
} from 'lucide-react';

export const VehicleMatcher: React.FC = () => {
  const { brands, garageVehicle, setGarageVehicle, marketRegion } = useApp();
  const containerRef = useRef<HTMLElement>(null);

  const [selectedMake, setSelectedMake] = useState<string>(() => garageVehicle?.make || '');
  const [selectedModel, setSelectedModel] = useState<string>(() => garageVehicle?.model || '');
  const [selectedYear, setSelectedYear] = useState<string>(() =>
    garageVehicle ? garageVehicle.year.toString() : ''
  );
  const [selectedEngine, setSelectedEngine] = useState<string>(() => garageVehicle?.engine || '');
  const [activeTab, setActiveTab] = useState<'dropdown' | 'lookup'>('dropdown');
  const [lookupInput, setLookupInput] = useState<string>('');
  const [notification, setNotification] = useState<string | null>(null);

  useGSAP(
    () => {
      gsap.from('.hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });
    },
    { scope: containerRef }
  );

  // Use user selection or fall back to active garage vehicle
  const displayMake = selectedMake || garageVehicle?.make || '';
  const displayModel = selectedModel || (selectedMake ? '' : garageVehicle?.model || '');
  const displayYear = selectedYear || (garageVehicle ? garageVehicle.year.toString() : '');
  const displayEngine = selectedEngine || (selectedMake ? '' : garageVehicle?.engine || '');

  const currentBrandObj = brands.find(
    b => b.name.toLowerCase() === displayMake.toLowerCase() || b.slug.toLowerCase() === displayMake.toLowerCase()
  );
  const availableModels = currentBrandObj ? currentBrandObj.models : [];
  const years = Array.from({ length: 22 }, (_, i) => 2026 - i);

  const handleApplyVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayMake || !displayModel || !displayYear) {
      setNotification('Please pick a Year, Car Brand, and Model.');
      setTimeout(() => setNotification(null), 3500);
      return;
    }

    setGarageVehicle({
      make: displayMake,
      model: displayModel,
      year: parseInt(displayYear, 10),
      engine: displayEngine || undefined
    });

    setNotification(`Showing verified parts for your ${displayYear} ${displayMake} ${displayModel}.`);
    setTimeout(() => setNotification(null), 4000);

    const catalogEl = document.getElementById('catalog-section');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleClear = () => {
    setGarageVehicle(null);
    setSelectedMake('');
    setSelectedModel('');
    setSelectedYear('');
    setSelectedEngine('');
    setLookupInput('');
    setNotification('Vehicle filter cleared. Showing all car parts.');
    setTimeout(() => setNotification(null), 3000);
  };

  const decodePlateOrVin = (rawValue: string) => {
    const val = rawValue.trim().toUpperCase();
    if (val.length < 5) {
      setNotification(
        marketRegion === 'UK'
          ? 'Enter a valid UK Registration Plate (e.g. YC21 KLM).'
          : 'Enter a valid VIN or License Plate (e.g. 4T1BF1FK... ).'
      );
      setTimeout(() => setNotification(null), 3500);
      return;
    }

    // Smart realistic demo matching for UK VRM & US VIN samples
    let matched = { make: 'Toyota', model: 'Camry', year: 2021, engine: '2.5L Hybrid' };
    if (val.includes('BMW') || val.includes('LN20')) {
      matched = { make: 'BMW', model: '3 Series', year: 2020, engine: '330i / M340i' };
    } else if (val.includes('FST') || val.includes('FORD') || val.includes('1FTE')) {
      matched = { make: 'Ford', model: 'Focus', year: 2021, engine: '1.5L EcoBoost' };
    } else if (val.includes('HND') || val.includes('CIV')) {
      matched = { make: 'Honda', model: 'Civic', year: 2022, engine: '1.5L Turbo' };
    } else if (val.includes('MER') || val.includes('C20')) {
      matched = { make: 'Mercedes-Benz', model: 'C-Class', year: 2020, engine: 'C300 2.0L' };
    }

    setGarageVehicle({
      ...matched,
      regOrVin: val
    });
    setNotification(`Matched ${val} → ${matched.year} ${matched.make} ${matched.model}.`);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    decodePlateOrVin(lookupInput);
  };

  return (
    <section
      ref={containerRef}
      id="vehicle-matcher-section"
      className="bg-[#E2E7EE] border-b border-carbon-300/80 relative pt-8 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle architectural grid backdrop (non-slop, crisp technical precision) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10 space-y-6">
        {/* Editorial Hero Header */}
        <div className="hero-stagger flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-brand-500/10 border border-brand-500/30 text-brand-700 text-xs font-semibold mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{marketRegion === 'UK' ? 'UK & US Verified Fitment Hub' : 'US & UK Verified Fitment Hub'}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-carbon-900 tracking-tight leading-tight">
              Every Car Brand’s Spare Parts. <span className="text-brand-600">One Place.</span>
            </h1>
            <p className="text-sm sm:text-base text-carbon-600 mt-2.5 leading-relaxed">
              Shop genuine OEM and trusted aftermarket parts for Toyota, Honda, Mercedes-Benz, BMW, Ford, VW and more — matched to your exact vehicle in seconds.
            </p>
          </div>

          {/* US / UK Trust Metrics */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
            <div className="bg-[#F4F6F9] border border-carbon-300/90 rounded-xl px-3.5 py-2.5 shadow-xs">
              <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-semibold">
                <Award className="w-3.5 h-3.5" />
                <span>99.4% Fit</span>
              </div>
              <div className="text-[11px] text-carbon-600 mt-0.5">Verified OEM Data</div>
            </div>
            <div className="bg-[#F4F6F9] border border-carbon-300/90 rounded-xl px-3.5 py-2.5 shadow-xs">
              <div className="flex items-center gap-1.5 text-brand-600 text-xs font-semibold">
                <Clock className="w-3.5 h-3.5" />
                <span>Same-Day</span>
              </div>
              <div className="text-[11px] text-carbon-600 mt-0.5">Dispatch Before 4pm</div>
            </div>
            <div className="bg-[#F4F6F9] border border-carbon-300/90 rounded-xl px-3.5 py-2.5 shadow-xs">
              <div className="flex items-center gap-1.5 text-sky-700 text-xs font-semibold">
                <Truck className="w-3.5 h-3.5" />
                <span>{marketRegion === 'UK' ? 'Next-Day UK' : 'Fast US'}</span>
              </div>
              <div className="text-[11px] text-carbon-600 mt-0.5">Tracked Courier</div>
            </div>
          </div>
        </div>

        {/* Interactive Vehicle Finder Card */}
        <div className="hero-stagger bg-[#F4F6F9] rounded-2xl border border-carbon-300/90 p-5 md:p-6 shadow-elevated">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-carbon-200">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-carbon-900">
                {marketRegion === 'UK' ? 'Enter Your Reg or Select Your Car' : 'Select Your Vehicle for Exact Fitment'}
              </h2>
              <p className="text-xs text-carbon-600 mt-0.5">
                Pick your car once and we’ll only show parts guaranteed to fit.
              </p>
            </div>

            {/* Mode Switcher */}
            <div className="flex items-center bg-[#E7EBF1] p-1 rounded-lg border border-carbon-300 self-start md:self-auto text-xs">
              <button
                type="button"
                onClick={() => setActiveTab('dropdown')}
                className={`px-3.5 py-1.5 rounded-md font-semibold transition-colors ${
                  activeTab === 'dropdown'
                    ? 'bg-brand-600 text-white shadow-subtle'
                    : 'text-carbon-600 hover:text-carbon-900'
                }`}
              >
                Select Make & Model
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('lookup')}
                className={`px-3.5 py-1.5 rounded-md font-semibold transition-colors flex items-center gap-1.5 ${
                  activeTab === 'lookup'
                    ? 'bg-brand-600 text-white shadow-subtle'
                    : 'text-carbon-600 hover:text-carbon-900'
                }`}
              >
                <Search className="w-3.5 h-3.5" />
                <span>{marketRegion === 'UK' ? 'UK Reg Plate' : 'VIN / Plate Lookup'}</span>
              </button>
            </div>
          </div>

          {activeTab === 'dropdown' ? (
            <form onSubmit={handleApplyVehicle} className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end">
              <div>
                <label className="block text-xs font-semibold text-carbon-700 mb-1.5">
                  1. Year
                </label>
                <select
                  value={displayYear}
                  onChange={e => setSelectedYear(e.target.value)}
                  className="w-full bg-[#EAEEF3] border border-carbon-300 text-carbon-900 text-sm rounded-lg px-3 py-2.5 focus:border-brand-500 focus:outline-none"
                >
                  <option value="">Select Year</option>
                  {years.map(y => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-carbon-700 mb-1.5">
                  2. Make (Brand)
                </label>
                <select
                  value={displayMake}
                  onChange={e => {
                    setSelectedMake(e.target.value);
                    setSelectedModel('');
                  }}
                  className="w-full bg-[#EAEEF3] border border-carbon-300 text-carbon-900 text-sm rounded-lg px-3 py-2.5 focus:border-brand-500 focus:outline-none"
                >
                  <option value="">Select Brand</option>
                  {brands.filter(b => b.active).map(b => (
                    <option key={b.id} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-carbon-300 mb-1.5">
                  3. Model
                </label>
                <select
                  value={displayModel}
                  disabled={!displayMake}
                  onChange={e => setSelectedModel(e.target.value)}
                  className={`w-full bg-carbon-900 border border-carbon-700 text-white text-sm rounded-lg px-3 py-2.5 focus:border-brand-500 focus:outline-none ${
                    !displayMake ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <option value="">
                    {displayMake ? 'Select Model' : 'Choose Make First'}
                  </option>
                  {availableModels.map(m => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-carbon-300 mb-1.5">
                  4. Engine / Trim (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 2.0L Turbo, Hybrid"
                  value={displayEngine}
                  onChange={e => setSelectedEngine(e.target.value)}
                  className="w-full bg-carbon-900 border border-carbon-700 text-white text-sm rounded-lg px-3 py-2.5 focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 shadow-subtle transition-colors"
                >
                  <Car className="w-4 h-4" />
                  <span>Find Parts</span>
                  <ArrowRight className="w-4 h-4" />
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
            <form onSubmit={handleLookupSubmit} className="mt-5 space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {marketRegion === 'UK' ? (
                  /* Authentic UK Number Plate Input */
                  <div className="flex flex-1 rounded-lg overflow-hidden border-2 border-amber-400 bg-amber-300 shadow-subtle">
                    <div className="bg-blue-700 text-white px-3 py-2 flex flex-col items-center justify-center font-bold text-[10px] leading-tight shrink-0">
                      <span>UK</span>
                    </div>
                    <input
                      type="text"
                      placeholder="ENTER REG (E.G. YC21 KLM)"
                      value={lookupInput}
                      onChange={e => setLookupInput(e.target.value.toUpperCase())}
                      maxLength={10}
                      className="w-full bg-amber-300 text-carbon-950 placeholder-carbon-700/70 font-extrabold text-base tracking-widest uppercase px-4 py-2.5 focus:outline-none"
                    />
                  </div>
                ) : (
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="Enter 17-character VIN or US License Plate (e.g. 4T1BF1FK...)"
                      value={lookupInput}
                      onChange={e => setLookupInput(e.target.value.toUpperCase())}
                      maxLength={17}
                      className="w-full uppercase bg-carbon-900 border border-carbon-700 text-white text-sm font-semibold tracking-wider rounded-lg px-4 py-2.5 focus:border-brand-500 focus:outline-none"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm py-2.5 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors shrink-0"
                >
                  <Search className="w-4 h-4" />
                  <span>Lookup Car</span>
                </button>
              </div>

              {/* Quick sample chips */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-carbon-400">
                <span>Try a quick lookup:</span>
                <button
                  type="button"
                  onClick={() => {
                    const sample = marketRegion === 'UK' ? 'YC21 KLM' : '4T1BF1FK8CU1029';
                    setLookupInput(sample);
                    decodePlateOrVin(sample);
                  }}
                  className="px-2 py-0.5 rounded bg-carbon-900 border border-carbon-700 text-carbon-200 hover:border-brand-500 transition-colors"
                >
                  {marketRegion === 'UK' ? 'YC21 KLM (Toyota Camry)' : '2021 Toyota Camry VIN'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const sample = marketRegion === 'UK' ? 'LN20 BMW' : 'WBA5R1C50LFH33';
                    setLookupInput(sample);
                    decodePlateOrVin(sample);
                  }}
                  className="px-2 py-0.5 rounded bg-carbon-900 border border-carbon-700 text-carbon-200 hover:border-brand-500 transition-colors"
                >
                  {marketRegion === 'UK' ? 'LN20 BMW (BMW 3 Series)' : '2020 BMW 3 Series VIN'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const sample = marketRegion === 'UK' ? 'HV19 FST' : '1FTEW1EPXNFB20';
                    setLookupInput(sample);
                    decodePlateOrVin(sample);
                  }}
                  className="px-2 py-0.5 rounded bg-carbon-900 border border-carbon-700 text-carbon-200 hover:border-brand-500 transition-colors"
                >
                  {marketRegion === 'UK' ? 'HV19 FST (Ford Focus)' : '2021 Ford Focus Plate'}
                </button>
              </div>
            </form>
          )}

          {notification && (
            <div className="mt-4 p-2.5 rounded-lg bg-brand-950/60 border border-brand-500/40 text-brand-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-brand-400 shrink-0" />
              <span>{notification}</span>
            </div>
          )}

          {garageVehicle && !notification && (
            <div className="mt-4 p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  Active vehicle: <strong className="text-white">{garageVehicle.year} {garageVehicle.make} {garageVehicle.model}</strong>
                  {garageVehicle.engine && ` · ${garageVehicle.engine}`}
                </span>
              </div>
              <span className="text-[11px] text-emerald-400 font-semibold hidden sm:inline">
                Guaranteed Fit Badges Active
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
