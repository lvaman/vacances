import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Languages } from 'lucide-react';
import { LANGUAGE_GUIDES } from '../data/languageData';

export default function LanguagesPage() {
  const [activeCode, setActiveCode] = useState(LANGUAGE_GUIDES[0].countryCode);
  const active = LANGUAGE_GUIDES.find((g) => g.countryCode === activeCode) ?? LANGUAGE_GUIDES[0];

  return (
    <main className="animate-panel-in mx-auto max-w-4xl px-4 py-6 pb-20 sm:px-6">
      <Link
        to="/carte"
        className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Retour à la carte
      </Link>
      <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
        <Languages className="h-6 w-6 text-indigo-600" />
        Mini-guide de langues & prononciation
      </h1>
      <p className="mt-1 text-sm text-slate-600">
        L’essentiel pour dire bonjour, merci, au revoir et demander du carburant dans chaque pays.
      </p>

      <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
        {LANGUAGE_GUIDES.map((g) => {
          const isActive = g.countryCode === activeCode;
          return (
            <button
              key={g.countryCode}
              type="button"
              onClick={() => setActiveCode(g.countryCode)}
              className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{g.flag}</span>
              <span>{g.language}</span>
            </button>
          );
        })}
      </div>

      <section className="mt-5 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {active.flag} {active.language}
            </h2>
            <p className="text-xs font-medium text-slate-500">{active.countries}</p>
          </div>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            {active.phrases.length} expressions clés
          </span>
        </div>

        <p className="mt-4 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
          <strong>Astuce d’écriture & prononciation : </strong>
          {active.alphabetNote}
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {active.phrases.map((p) => (
            <div
              key={p.fr}
              className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/30"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-500">{p.fr}</span>
                {p.context && (
                  <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                    {p.context}
                  </span>
                )}
              </div>
              <div className="mt-1 text-lg font-bold text-slate-900">{p.local}</div>
              <div className="mt-0.5 text-xs font-medium italic text-indigo-700">
                Prononciation : /{p.pronunciation}/
              </div>
            </div>
          ))}
        </div>

        {active.numbers && (
          <div className="mt-6 border-t border-slate-100 pt-5">
            <h3 className="mb-3 text-sm font-bold text-slate-900">
              Compter de 1 à 10 ({active.language})
            </h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {active.numbers.map((n) => (
                <div
                  key={n.num}
                  className="rounded-xl border border-slate-100 bg-indigo-50/40 p-2.5 text-center"
                >
                  <div className="text-[11px] font-bold text-indigo-600">{n.num}</div>
                  <div className="text-sm font-bold text-slate-900">{n.local}</div>
                  <div className="text-[10px] italic text-slate-500">/{n.pronunciation}/</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
