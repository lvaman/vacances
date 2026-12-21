import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Fuel, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { FUEL_DATA, FUEL_RANKED, RATING_STYLES } from '../data/fuelData';

export default function FuelPage() {
  return (
    <main className="animate-panel-in mx-auto max-w-5xl px-4 py-6 pb-20 sm:px-6">
      <Link
        to="/carte"
        className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Retour à la carte
      </Link>
      <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
        Stratégie essence (SP95) par zones
      </h1>
      <p className="mt-1 max-w-2xl text-sm text-slate-600">
        Comparatif inspiré de votre tableau Notion : faites le plein complet en{' '}
        <strong className="text-emerald-700">Slovénie (1,41 €)</strong> et en{' '}
        <strong className="text-emerald-700">République tchèque (1,54 €)</strong>, et évitez les
        autoroutes en France, Allemagne et Italie.
      </p>

      {/* Highlighted quick links requested by user */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <a
          href="https://www.clever-tanken.de/tankstelle_liste?lat=48.5728929144533&lon=7.81097682374022&ort=77694+Kehl&spritsorte=5&r=5"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 p-4 text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              🇩🇪 Complément 500 km · Kehl
            </div>
            <div className="mt-1 text-base font-bold">Clever-Tanken (77694 Kehl, r=5 km)</div>
            <p className="mt-0.5 text-xs text-slate-300">
              Stations en temps réel juste après Strasbourg (SP95 E5).
            </p>
          </div>
          <ExternalLink className="h-5 w-5 shrink-0 text-amber-300" />
        </a>

        <a
          href="https://www.ceskybenzin.cz/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start justify-between gap-3 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-700 to-teal-700 p-4 text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-100">
              🇨🇿 Plein complet recommandé
            </div>
            <div className="mt-1 text-base font-bold">ČeskýBenzín.cz (Tchéquie)</div>
            <p className="mt-0.5 text-xs text-emerald-50">
              Trouvez les meilleures stations hors autoroute en République tchèque (~1,54 €/L).
            </p>
          </div>
          <ExternalLink className="h-5 w-5 shrink-0 text-emerald-100" />
        </a>
      </div>

      {/* Price bar comparison */}
      <section className="mt-7 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-900">
          <Fuel className="h-4 w-4 text-emerald-600" />
          Classement du moins cher au plus cher
        </h2>
        <div className="space-y-3">
          {FUEL_RANKED.map((f) => {
            const pct = Math.min(100, Math.round(((f.sp95EurPerL - 1.2) / 0.85) * 100));
            const st = RATING_STYLES[f.rating];
            return (
              <div key={f.countryCode} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-2 text-slate-800">
                    <span className="w-5 text-slate-400">{f.rank}e</span>
                    <span>{f.flag}</span>
                    <span>{f.country}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${st.badge}`}>
                      {f.shortLabel}
                    </span>
                    <span className="font-mono text-sm font-bold text-slate-900">
                      {f.sp95EurPerL.toFixed(2).replace('.', ',')} €
                    </span>
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${pct}%`, backgroundColor: st.fill }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Detailed table in route order */}
      <section className="mt-7">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
          Dans l’ordre de votre trajet
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {FUEL_DATA.map((f) => {
            const st = RATING_STYLES[f.rating];
            return (
              <article
                key={f.countryCode}
                className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-semibold text-slate-400">
                      Étape {f.order} · Classé {f.rank}e / 10
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      {f.flag} {f.country}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-slate-900">
                      {f.sp95EurPerL.toFixed(2).replace('.', ',')} €/L
                    </div>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${st.badge}`}>
                      {f.shortLabel}
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 flex items-start gap-2 text-xs text-slate-700">
                  {f.rating === 'best' || f.rating === 'good' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  )}
                  <span>{f.advice}</span>
                </div>

                <p className="mt-2 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] text-slate-600">
                  {f.highwayWarning}
                </p>

                <div className="mt-auto pt-3">
                  {f.externalLinks.map((lnk) => (
                    <a
                      key={lnk.url}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:underline"
                    >
                      {lnk.label}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
