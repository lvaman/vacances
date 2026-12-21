import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, UtensilsCrossed, Leaf, Info } from 'lucide-react';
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
  const [porkFreeOnly, setPorkFreeOnly] = useState(false);

  const shown = DISHES.filter((d) => {
    if (filter !== 'ALL' && d.countryCode !== filter) return false;
    if (porkFreeOnly && d.containsPork) return false;
    return true;
  });

  return (
    <main className="animate-panel-in mx-auto max-w-5xl px-4 py-6 pb-20 sm:px-6">
      <Link
        to="/carte"
        className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Retour à la carte
      </Link>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            <UtensilsCrossed className="h-6 w-6 text-rose-500" />
            Plats locaux du road trip
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Recettes traditionnelles + version sans porc pour chaque pays, avec photos Wikipédia
            chargées à la demande.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPorkFreeOnly((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold shadow-xs transition ${
            porkFreeOnly
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
          }`}
        >
          <Leaf className="h-3.5 w-3.5" />
          {porkFreeOnly ? 'Affichage : sans porc uniquement' : 'Filtrer : sans porc'}
        </button>
      </div>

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

              <div className="mt-1.5 flex items-start justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">{dish.localName}</h2>
                {dish.containsPork ? (
                  <span className="shrink-0 rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700 ring-1 ring-rose-200">
                    Porc classique
                  </span>
                ) : (
                  <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-200">
                    Sans porc
                  </span>
                )}
              </div>

              <div className="text-xs font-medium text-slate-500">
                {dish.name} · {dish.type}
              </div>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                {dish.description}
              </p>

              {dish.porkFreeOption && (
                <div className="mt-3 flex items-start gap-1.5 rounded-xl bg-emerald-50/90 p-2.5 text-[11px] leading-snug text-emerald-900">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>
                    <strong className="font-bold">Version sans porc : </strong>
                    {dish.porkFreeOption}
                  </span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
