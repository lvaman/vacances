import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Fuel, MapPin, Route, Sparkles } from 'lucide-react';
import {
  CITY_BY_ID,
  ESTIMATED_TOLLS_TOTAL,
  ROUTE_LEGS,
  TOTAL_DISTANCE_KM,
  formatDuration,
  getTodayPlan,
} from '../data/tripCore';

export default function ProgrammePage() {
  const [withTolls, setWithTolls] = useState(true);
  const today = getTodayPlan();
  const totalMin = ROUTE_LEGS.reduce(
    (s, l) => s + (withTolls ? l.durationTollsMin : l.durationNoTollsMin),
    0
  );

  return (
    <main className="animate-panel-in mx-auto max-w-4xl px-4 py-6 pb-16 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to="/carte"
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Retour à la carte
          </Link>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Programme du road trip
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            21 déc. 2026 → 3 janv. 2027 · {TOTAL_DISTANCE_KM.toLocaleString('fr-FR')} km ·{' '}
            {formatDuration(totalMin)} de route ({withTolls ? 'avec péages' : 'sans péages'})
          </p>
          <p className="mt-0.5 text-xs font-semibold text-indigo-700">
            Budget autoroutes / vignettes estimé : {ESTIMATED_TOLLS_TOTAL}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setWithTolls((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold shadow-sm transition ${
            withTolls
              ? 'bg-slate-900 text-white hover:bg-slate-800'
              : 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
          }`}
        >
          <Clock className="h-4 w-4 text-amber-400" />
          {withTolls ? 'Temps avec péages' : 'Temps sans péages'}
        </button>
      </div>

      {/* Today highlight */}
      {today.status === 'active' && (
        <div className="mb-6 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50/70 p-4 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-800">
            <Sparkles className="h-4 w-4" />
            Aujourd’hui — Jour {today.dayNumber}
          </div>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            {today.legsToday.length > 0
              ? today.legsToday.map((l) => l.title).join(' · ')
              : `Journée sur place à ${today.activeCities.map((c) => c.name).join(', ')}`}
          </p>
          {today.countdownDays > 0 && (
            <p className="mt-0.5 text-xs text-amber-800/80">
              🎄 Noël dans {today.countdownDays} jour{today.countdownDays > 1 ? 's' : ''} !
            </p>
          )}
        </div>
      )}

      {/* Timeline */}
      <div className="space-y-3">
        {ROUTE_LEGS.map((leg) => {
          const from = CITY_BY_ID[leg.fromId];
          const to = CITY_BY_ID[leg.toId];
          const isToday = leg.date === today.iso;
          return (
            <article
              key={leg.id}
              className={`rounded-2xl border bg-white p-4 shadow-xs transition hover:shadow-md ${
                isToday ? 'border-amber-400 ring-2 ring-amber-100' : 'border-slate-200/80'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className="rounded-lg px-2 py-0.5 text-[11px] font-bold text-white"
                    style={{ backgroundColor: leg.color }}
                  >
                    Jour {leg.dayNumber} · {leg.dateLabel}
                  </span>
                  {leg.isSpecialDay && (
                    <span className="rounded-lg bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                      {leg.isSpecialDay}
                    </span>
                  )}
                  {leg.borderCrossings.map((b) => (
                    <span
                      key={b}
                      className="rounded-lg bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700"
                    >
                      {b}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 text-xs font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-1">
                    <Route className="h-3.5 w-3.5 text-slate-400" />
                    {leg.distanceKm} km
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-amber-600" />
                    {formatDuration(withTolls ? leg.durationTollsMin : leg.durationNoTollsMin)}
                  </span>
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    {from.flag} {from.name} <span className="text-slate-400">→</span> {to.flag}{' '}
                    {to.name}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {leg.tollsNote}
                    {leg.tollCostEur && (
                      <span className="ml-2 inline-block rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-indigo-800">
                        {leg.tollCostEur}
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to={`/${to.slug}`}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-100"
                  >
                    <MapPin className="h-3.5 w-3.5 text-amber-600" />
                    Découvrir {to.name.split(' ')[0]}
                  </Link>
                </div>
              </div>

              {leg.fuelTip && (
                <div className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
                  <Fuel className="h-3.5 w-3.5 shrink-0" />
                  <span>{leg.fuelTip}</span>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <p className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-xs text-slate-500">
        Ce programme est un <strong>plan initial évolutif</strong> basé sur votre itinéraire en 8 pays
        (sans aucune adresse personnelle). Vous pourrez facilement ajuster les étapes et dates dans{' '}
        <code className="rounded bg-slate-200/70 px-1 py-0.5 text-[11px]">src/data/tripCore.ts</code>.
      </p>
    </main>
  );
}
