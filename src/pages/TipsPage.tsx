import { Link } from 'react-router-dom';
import { ArrowLeft, Car, ShieldCheck, Snowflake, ExternalLink, Ticket } from 'lucide-react';

const VIGNETTES = [
  {
    flag: '🇨🇿',
    country: 'République tchèque',
    type: 'e-vignette 10 j · ~11 €',
    url: 'https://edalnice.cz/en/',
    note: '270 CZK. Obligatoire sur autoroutes D1/D5. Liée à la plaque d’immatriculation.',
  },
  {
    flag: '🇦🇹',
    country: 'Autriche',
    type: 'e-vignette 10 j · ~12,40 €',
    url: 'https://shop.asfinag.at/en/',
    note: 'Achetez sur ASFiNAG officiel avant d’entrer (attention aux surcoûts des sites tiers).',
  },
  {
    flag: '🇸🇰',
    country: 'Slovaquie',
    type: 'e-vignette 10 j · ~10,80 €',
    url: 'https://eznamka.sk/en/',
    note: 'Obligatoire si vous prenez l’autoroute vers Bratislava (gratuite par la route B9).',
  },
  {
    flag: '🇭🇺',
    country: 'Hongrie',
    type: 'e-matrica 10 j · ~16 €',
    url: 'https://ematrica.nemzetiutdij.hu/en',
    note: '6 400 HUF. Activez-la dès le passage de la frontière avant toute section rapide.',
  },
  {
    flag: '🇸🇮',
    country: 'Slovénie',
    type: 'e-vinjeta 7 j · 16 €',
    url: 'https://evinjeta.dars.si/en',
    note: 'Obligatoire sur les autoroutes slovènes. Pensez au plein SP95 (1,41 €) !',
  },
  {
    flag: '🇨🇭',
    country: 'Suisse',
    type: 'e-vignette annuelle · ~42 €',
    url: 'https://www.e-vignette.ch/',
    note: '40 CHF obligatoire (pas de vignette courte durée). Tunnel du Saint-Gothard inclus.',
  },
];

export default function TipsPage() {
  return (
    <main className="animate-panel-in mx-auto max-w-4xl px-4 py-6 pb-20 sm:px-6">
      <Link
        to="/carte"
        className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Retour à la carte
      </Link>
      <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
        Conseils route, vignettes & hiver
      </h1>
      <p className="mt-1 text-sm text-slate-600">
        Tout ce qu’il faut garder en tête avant de traverser les 8 pays en plein mois de décembre.
      </p>

      {/* Vignettes */}
      <section className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
          <Ticket className="h-5 w-5 text-indigo-600" />
          Vignettes autoroutières officielles
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {VIGNETTES.map((v) => (
            <div key={v.country} className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-900">
                  {v.flag} {v.country}
                </span>
                <span className="rounded-md bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-800">
                  {v.type}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-600">{v.note}</p>
              <a
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
              >
                Site officiel
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Driving & winter cards */}
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <Snowflake className="mb-2 h-5 w-5 text-sky-600" />
          <h3 className="text-sm font-bold text-slate-900">Équipement hiver</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Pneus hiver obligatoires en Allemagne, Tchéquie, Autriche, Croatie et Slovénie en cas de
            conditions hivernales. Gardez grattoir, lave-glace -20°C et couvertures dans le coffre.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <Car className="mb-2 h-5 w-5 text-amber-600" />
          <h3 className="text-sm font-bold text-slate-900">Péages & ZTL</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            La Croatie et l’Italie utilisent des péages classiques (CB). À Milan, attention à la
            zone ZTL (Area C) payante en semaine. À Venise, garez-vous à Tronchetto ou Piazzale Roma.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <ShieldCheck className="mb-2 h-5 w-5 text-emerald-600" />
          <h3 className="text-sm font-bold text-slate-900">Papiers & secours</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Carte d’identité/passeport (même dans Schengen), carte verte d’assurance, CEAM
            (assurance maladie européenne), gilets jaunes (1 par passager en Autriche) et triangle.
          </p>
        </div>
      </div>
    </main>
  );
}
