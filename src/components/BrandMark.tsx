import React from 'react';

interface BrandMarkProps {
  name: string;
  country?: string;
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
}

const BRAND_STYLES: Record<string, { abbr: string; accent: string }> = {
  toyota: { abbr: 'TYT', accent: 'bg-carbon-900 text-rose-400 border-rose-500/40' },
  honda: { abbr: 'HND', accent: 'bg-carbon-900 text-red-400 border-red-500/40' },
  'mercedes-benz': { abbr: 'MB', accent: 'bg-carbon-900 text-white border-carbon-600' },
  bmw: { abbr: 'BMW', accent: 'bg-carbon-900 text-sky-400 border-sky-500/40' },
  audi: { abbr: 'AUD', accent: 'bg-carbon-900 text-zinc-100 border-zinc-500/50' },
  porsche: { abbr: 'POR', accent: 'bg-carbon-900 text-amber-400 border-amber-500/40' },
  nissan: { abbr: 'NSN', accent: 'bg-carbon-900 text-orange-400 border-orange-500/40' },
  ford: { abbr: 'FRD', accent: 'bg-carbon-900 text-blue-400 border-blue-500/40' },
  hyundai: { abbr: 'HYU', accent: 'bg-carbon-900 text-cyan-400 border-cyan-500/40' },
  lexus: { abbr: 'LEX', accent: 'bg-carbon-900 text-stone-100 border-stone-500/50' },
  volkswagen: { abbr: 'VW', accent: 'bg-carbon-900 text-indigo-300 border-indigo-500/40' },
  subaru: { abbr: 'SUB', accent: 'bg-carbon-900 text-sky-300 border-sky-400/40' }
};

export const BrandMark: React.FC<BrandMarkProps> = ({ name, size = 'md', active = false }) => {
  const key = name.toLowerCase();
  const style = BRAND_STYLES[key] || {
    abbr: name.slice(0, 3).toUpperCase(),
    accent: 'bg-carbon-900 text-carbon-100 border-carbon-700'
  };

  const sizeClass =
    size === 'sm'
      ? 'w-7 h-7 text-[10px] rounded-md'
      : size === 'lg'
      ? 'w-12 h-12 text-xs rounded-xl'
      : 'w-9 h-9 text-[11px] rounded-lg';

  return (
    <div
      className={`${sizeClass} ${style.accent} border flex items-center justify-center font-extrabold tracking-tight shrink-0 transition-transform shadow-subtle ${
        active ? 'ring-1 ring-brand-500 scale-105' : ''
      }`}
      aria-hidden="true"
    >
      {style.abbr}
    </div>
  );
};
