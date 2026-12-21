import { Link } from 'react-router-dom';
import { ArrowLeft, Camera, Lock, Cloud, Sparkles } from 'lucide-react';
import { CITIES } from '../data/tripCore';

export default function MemoriesPage() {
  return (
    <main className="animate-panel-in mx-auto max-w-4xl px-4 py-6 pb-20 sm:px-6">
      <Link
        to="/carte"
        className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Retour à la carte
      </Link>

      <div className="rounded-3xl border border-slate-200/80 bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900 p-6 text-white shadow-lg sm:p-8">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-amber-200 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5" />
          Début du voyage · 21 déc. 2026
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold">Album & souvenirs privés</h1>
        <p className="mt-2 max-w-xl text-sm text-slate-200">
          Cette section est prête pour accueillir vos photos et notes de voyage une fois de retour —
          sans jamais exposer vos photos personnelles sur un dépôt GitHub public.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-md">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-200">
              <Cloud className="h-4 w-4" />
              Option 1 : Google Photos partagé
            </div>
            <p className="mt-1 text-xs text-slate-200">
              Simple et immédiat : créez un album privé par étape sur Google Photos et ajoutez le
              lien partagé uniquement à la famille.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-md">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-200">
              <Lock className="h-4 w-4" />
              Option 2 : Firebase Auth + Storage
            </div>
            <p className="mt-1 text-xs text-slate-200">
              Accès privé protégé par authentification Google et règles de sécurité côté serveur
              pour ne rien publier publiquement.
            </p>
          </div>
        </div>
      </div>

      {/* Empty souvenir timeline ready to fill */}
      <section className="mt-7">
        <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-500">
          <Camera className="h-4 w-4" />
          Emplacements préparés par ville
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CITIES.filter((c) => c.role !== 'passage').map((city) => (
            <Link
              key={city.id}
              to={`/${city.slug}`}
              className="group rounded-2xl border border-dashed border-slate-300 bg-white p-4 transition hover:border-amber-400 hover:shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">
                  {city.flag} {city.name}
                </span>
                <span className="text-[11px] font-medium text-slate-400">{city.datesLabel}</span>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Aucune photo ajoutée pour le moment — bon voyage !
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
