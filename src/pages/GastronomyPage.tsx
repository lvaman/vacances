import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, UtensilsCrossed } from 'lucide-react';
import { DISHES } from '../data/gastronomyData';
import type { CountryCode } from '../types';
import WikiPhoto from '../components/WikiPhoto';

const FILTERS: { code: CountryCode | 'ALL'; label: string }[] = [
  { code: 'ALL', label: 'Tous' },
  { code: 'FR', label: '🇫🇷 France' },
  { code: 'DE', label: '🇩🇪 Allemagne' },
  { code: 'CZ', label: '🇨🇿 Tchéquie' },
  { code: 'AT', label: '🇦🇹 Autriche' },
  { code: 'SK', label: '🇸🇰 Slovaquie' },
  { code: 'HU', label: '🇭🇺 Hongrie' },
  { code: 'HR', label: '🇭🇷 Croatie' },
  { code: 'SI', label: '🇸🇮 Slovénie' },
  { code: 'IT', label: '🇮🇹 Italie' },
  { code: 'CH', label: '🇨🇭 Suisse' },
];

export default function GastronomyPage() {
  const [filter, setFilter] = useState<CountryCode | 'ALL'>('ALL');
  const shown = filter === 'ALL' ? DISHES : DISHES.filter((d) => d.countryCode === filter);

  return (
    <main className="animate-panel-in mx-auto max-w-5xl px-4 py-6 pb-20 sm:px-6">
      <Link
        to="/carte"
        className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Retour à la carte
      </Link>
      <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
        <UtensilsCrossed className="h-6 w-6 text-rose-500" />
        Plats locaux du road trip
      </h1>
      <p className="mt-1 text-sm text-slate-600">
        Pour reconnaître les spécialités sur la carte du restaurant ! Les photos se chargent à la
        demande depuis Wikipédia.
      </p>

      <div className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f.code}
            type="button"
            onClick={() => setFilter(f.code)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              filter === f.code
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((dish) => (
          <article
            key={dish.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition hover:shadow-md"
          >
            <WikiPhoto wikiTitle={dish.wikiTitle} alt={dish.name} className="h-44 w-full" />
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-slate-600">
                  {dish.flag} {dish.country}
                </span>
                <span className="rounded-md bg-amber-50 px-1.5 py-0.5 font-bold text-amber-800">
                  {dish.priceRange}
                </span>
              </div>
              <h2 className="mt-1.5 text-base font-bold text-slate-900">{dish.localName}</h2>
              <div className="text-xs font-medium text-slate-500">
                {dish.name} · {dish.type}
              </div>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                {dish.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
