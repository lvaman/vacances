import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CloudSnow,
  ExternalLink,
  Fuel,
  Languages,
  MapPin,
  Sparkles,
  UtensilsCrossed,
  AlertCircle,
  Clock,
  CakeSlice,
  BookOpen,
} from 'lucide-react';
import { CITY_BY_SLUG, CITIES } from '../data/tripCore';
import { CITY_DETAILS } from '../data/cityDetails';
import { DISHES } from '../data/gastronomyData';
import { LANGUAGE_GUIDES } from '../data/languageData';
import { FUEL_DATA, RATING_STYLES } from '../data/fuelData';
import { fetchCityWeather, fetchHistoricalDay, weatherCodeToFr } from '../utils/weatherApi';
import type { WeatherDay } from '../types';
import WikiPhoto from '../components/WikiPhoto';
import CityMiniMap from '../components/CityMiniMap';

export default function CityDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const city = slug ? CITY_BY_SLUG[slug] : undefined;

  const [forecast, setForecast] = useState<WeatherDay[]>([]);
  const [historical, setHistorical] = useState<WeatherDay | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  useEffect(() => {
    if (!city) return;
    let cancelled = false;
    setWeatherLoading(true);
    setForecast([]);
    setHistorical(null);

    Promise.all([
      fetchCityWeather(city.id, city.coords[0], city.coords[1]),
      fetchHistoricalDay(city.id, city.coords[0], city.coords[1], city.visitDates[0]),
    ]).then(([days, hist]) => {
      if (cancelled) return;
      setForecast(days);
      setHistorical(hist);
      setWeatherLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [city]);

  if (!city) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900">Ville introuvable</h1>
        <p className="mt-2 text-sm text-slate-600">
          Cette étape ne fait pas partie du road trip actuel.
        </p>
        <Link
          to="/carte"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à la carte
        </Link>
      </main>
    );
  }

  const detail = CITY_DETAILS[city.slug];
  const fuel = FUEL_DATA.find((f) => f.countryCode === city.countryCode);
  const cityDishes = DISHES.filter(
    (d) => d.cities.includes(city.id) || d.countryCode === city.countryCode
  );
  const savoryDishes = cityDishes.filter((d) => d.type !== 'Dessert' && d.type !== 'Boisson');
  const dessertDishes = cityDishes.filter((d) => d.type === 'Dessert' || d.type === 'Boisson');
  const langCodeMap: Record<string, string> = {
    DE: 'DE',
    AT: 'DE',
    CH: 'DE',
    CZ: 'CZ',
    SK: 'SK',
    HU: 'HU',
    HR: 'HR',
    SI: 'SI',
    IT: 'IT',
  };
  const targetLang = langCodeMap[city.countryCode];
  const langGuide = targetLang
    ? LANGUAGE_GUIDES.find((g) => g.countryCode === targetLang)
    : undefined;
  const currentIdx = CITIES.findIndex((c) => c.id === city.id);
  const nextCity = CITIES[(currentIdx + 1) % CITIES.length];
  const prevCity = CITIES[(currentIdx - 1 + CITIES.length) % CITIES.length];

  return (
    <main className="animate-panel-in mx-auto max-w-5xl overflow-x-clip px-4 py-6 pb-20 sm:px-6">
      {/* Top back bar */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <Link
          to="/carte"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Retour à la carte
        </Link>
        <div className="flex items-center gap-1.5 text-xs">
          <Link
            to={`/${prevCity.slug}`}
            className="rounded-lg px-2 py-1 font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            ← {prevCity.flag} {prevCity.name.split(' ')[0]}
          </Link>
          <Link
            to={`/${nextCity.slug}`}
            className="rounded-lg px-2 py-1 font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            {nextCity.flag} {nextCity.name.split(' ')[0]} →
          </Link>
        </div>
      </div>

      {/* Hero card with lazy Wikipedia cover */}
      <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
        <div className="relative h-52 sm:h-64">
          <WikiPhoto
            wikiTitle={city.wikiTitle}
            alt={city.name}
            className="h-full w-full"
            eager
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/35 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-7">
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold backdrop-blur-md">
                {city.flag} {city.country}
              </span>
              <span className="rounded-full bg-amber-400/90 px-2.5 py-0.5 text-xs font-bold text-slate-950">
                {city.datesLabel}
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {city.name}
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-200">{city.tagline}</p>
          </div>
        </div>

        {detail && (
          <div className="grid gap-4 p-5 sm:grid-cols-3 sm:p-6">
            <div className="sm:col-span-2">
              <p className="text-sm leading-relaxed text-slate-700">{detail.description}</p>
              {detail.historyNote && (
                <div className="mt-3 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 ring-1 ring-slate-200/70">
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                  <div>
                    <span className="font-bold text-slate-900">Aperçu historique & actuel : </span>
                    {detail.historyNote}
                  </div>
                </div>
              )}
              <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <span className="font-bold">Ambiance Noël & hiver : </span>
                  {detail.christmasNote}
                </div>
              </div>
            </div>

            <div className="space-y-2 rounded-2xl bg-slate-50 p-4 text-xs text-slate-700">
              <div>
                <span className="font-bold text-slate-900">Monnaie : </span>
                {detail.currency}
              </div>
              <div>
                <span className="font-bold text-slate-900">Pratique : </span>
                {detail.plugAndTip}
              </div>
              <div>
                <span className="font-bold text-slate-900">Conduite : </span>
                {detail.transportTip}
              </div>
              {detail.vignetteNote && (
                <div className="flex items-start gap-1.5 rounded-lg bg-indigo-50 p-2 font-medium text-indigo-800">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {detail.vignetteNote}
                </div>
              )}
              <div className="text-[11px] text-slate-400">{detail.emergencyNote}</div>
            </div>
          </div>
        )}
      </section>

      {/* Weather + Fuel row */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {/* Weather card (min-w-0 prevents horizontal page overflow on mobile!) */}
        <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs md:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <CloudSnow className="h-4 w-4 text-sky-600" />
              Météo & historique
            </h2>
            <Link to="/meteo" className="text-xs font-semibold text-sky-700 hover:underline">
              Toutes les villes →
            </Link>
          </div>

          {weatherLoading && (
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="h-20 animate-pulse rounded-xl bg-slate-100" />
              ))}
            </div>
          )}

          {!weatherLoading && forecast.length > 0 && (
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {forecast.map((d) => {
                const info = weatherCodeToFr(d.weatherCode);
                const isVisit = city.visitDates.includes(d.date);
                return (
                  <div
                    key={d.date}
                    className={`min-w-[82px] shrink-0 rounded-xl border p-2.5 text-center ${
                      isVisit
                        ? 'border-amber-300 bg-amber-50/70'
                        : 'border-slate-100 bg-slate-50/70'
                    }`}
                  >
                    <div className="text-[10px] font-semibold uppercase text-slate-500">
                      {new Date(`${d.date}T12:00:00`).toLocaleDateString('fr-FR', {
                        weekday: 'short',
                        day: 'numeric',
                      })}
                    </div>
                    <div className="my-1 text-xl">{info.emoji}</div>
                    <div className="text-xs font-bold text-slate-900">
                      {d.tempMax}° <span className="font-normal text-slate-400">{d.tempMin}°</span>
                    </div>
                    <div className="mt-0.5 text-[10px] text-slate-500">{d.precipProb}%</div>
                  </div>
                );
              })}
            </div>
          )}

          {!weatherLoading && forecast.length === 0 && (
            <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
              Estimation saisonnière : <strong>{city.defaultTempC.min}° / {city.defaultTempC.max}°C</strong> —{' '}
              {city.defaultTempC.desc} (météo en direct indisponible hors ligne).
            </div>
          )}

          {historical && (
            <div className="mt-3 flex items-center justify-between rounded-xl bg-sky-50/70 px-3 py-2 text-xs text-sky-900">
              <span>
                Historique l’an dernier ({historical.date}) :{' '}
                <strong>
                  {weatherCodeToFr(historical.weatherCode).emoji} {historical.tempMin}° /{' '}
                  {historical.tempMax}°C
                </strong>
              </span>
              <span className="text-[10px] text-sky-700">Repère saisonnier</span>
            </div>
          )}
        </section>

        {/* Fuel card */}
        {fuel && (
          <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Fuel className="h-4 w-4 text-emerald-600" />
                Essence SP95
              </h2>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  RATING_STYLES[fuel.rating].badge
                }`}
              >
                {fuel.rank}e / 10
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">
                {city.slug === 'kehl' ? '~1,50 €' : `${fuel.sp95EurPerL.toFixed(2).replace('.', ',')} €`}
              </span>
              <span className="text-xs text-slate-500">
                {city.slug === 'kehl' ? '/ L (Markenfreie Kehl)' : '/ litre (moy. pays)'}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {city.slug === 'kehl'
                ? 'Bon plan frontalier : alors que la moyenne autoroute allemande est ~1,93 €/L, les stations indépendantes comme Markenfreie Tankstelle à Kehl descendent vers ~1,50 €/L ! Vérifiez sur Clever-Tanken.'
                : fuel.advice}
            </p>
            <div className="mt-3 flex flex-col gap-1.5">
              {fuel.externalLinks.map((lnk) => (
                <a
                  key={lnk.url}
                  href={lnk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
                >
                  <span className="truncate">{lnk.label}</span>
                  <ExternalLink className="ml-2 h-3.5 w-3.5 shrink-0" />
                </a>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Interactive city mini-map with circular photo markers */}
      {detail && detail.attractions.some((a) => a.coords) && (
        <section className="mt-8">
          <CityMiniMap city={city} attractions={detail.attractions} />
        </section>
      )}

      {/* Attractions with lazy Wikipedia photos */}
      {detail && detail.attractions.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-bold text-slate-900">
            <MapPin className="h-5 w-5 text-amber-600" />
            À faire & voir à {city.name}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {detail.attractions.map((item) => (
              <article
                key={item.name}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition hover:shadow-md"
              >
                <WikiPhoto
                  wikiTitle={item.wikiTitle}
                  alt={item.name}
                  className="h-40 w-full"
                />
                <div className="flex flex-1 flex-col p-4">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-600">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                      <Clock className="h-3 w-3" />
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{item.name}</h3>
                  <p className="mt-1 flex-1 text-xs leading-relaxed text-slate-600">{item.tip}</p>
                  <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-2.5">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        item.mapsQuery
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:underline"
                    >
                      Google Maps
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={`https://fr.wikipedia.org/wiki/${encodeURIComponent(
                        item.wikiTitle.replace(/ /g, '_')
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900"
                    >
                      Wikipédia
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Local dishes separated: Savory vs Desserts */}
      {cityDishes.length > 0 && (
        <section className="mt-8 space-y-6">
          {savoryDishes.length > 0 && (
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900">
                  <UtensilsCrossed className="h-5 w-5 text-amber-600" />
                  Plats salés & spécialités ({savoryDishes.length})
                </h2>
                <Link to="/gastronomie" className="text-xs font-semibold text-amber-700 hover:underline">
                  Tous les plats →
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {savoryDishes.map((dish) => (
                  <div
                    key={dish.id}
                    className="flex overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs"
                  >
                    <WikiPhoto
                      wikiTitle={dish.wikiTitle}
                      alt={dish.name}
                      className="h-auto w-28 shrink-0 sm:w-36"
                    />
                    <div className="p-3.5">
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold uppercase text-amber-700">
                        <span>
                          {dish.type} · {dish.priceRange}
                        </span>
                        {dish.containsPork ? (
                          <span className="rounded-full bg-rose-50 px-1.5 py-0.5 text-[9px] text-rose-700">
                            Porc classique
                          </span>
                        ) : (
                          <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9px] text-emerald-700">
                            Sans porc
                          </span>
                        )}
                      </div>
                      <h3 className="mt-0.5 text-sm font-bold text-slate-900">{dish.localName}</h3>
                      <div className="text-xs font-medium text-slate-500">{dish.name}</div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{dish.description}</p>
                      {dish.porkFreeOption && (
                        <p className="mt-1.5 rounded-lg bg-emerald-50 px-2 py-1 text-[11px] text-emerald-900">
                          <strong>Sans porc :</strong> {dish.porkFreeOption}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {dessertDishes.length > 0 && (
            <div>
              <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-bold text-slate-900">
                <CakeSlice className="h-5 w-5 text-rose-500" />
                Desserts & douceurs ({dessertDishes.length})
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {dessertDishes.map((dish) => (
                  <div
                    key={dish.id}
                    className="flex overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs"
                  >
                    <WikiPhoto
                      wikiTitle={dish.wikiTitle}
                      alt={dish.name}
                      className="h-auto w-28 shrink-0 sm:w-36"
                    />
                    <div className="p-3.5">
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold uppercase text-rose-700">
                        <span>
                          {dish.type} · {dish.priceRange}
                        </span>
                        <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9px] text-emerald-700">
                          Sans porc
                        </span>
                      </div>
                      <h3 className="mt-0.5 text-sm font-bold text-slate-900">{dish.localName}</h3>
                      <div className="text-xs font-medium text-slate-500">{dish.name}</div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{dish.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Language mini-card */}
      {langGuide && (
        <section className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <Languages className="h-5 w-5 text-indigo-600" />
              Tous les mots utiles ({langGuide.language} · {langGuide.phrases.length})
            </h2>
            <Link to="/langues" className="text-xs font-semibold text-indigo-700 hover:underline">
              Autres langues →
            </Link>
          </div>
          <p className="mb-3 rounded-xl bg-indigo-50/70 px-3 py-2 text-xs text-indigo-900">
            <strong>Prononciation & écriture :</strong> {langGuide.alphabetNote}
          </p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {langGuide.phrases.map((p) => (
              <div key={p.fr} className="rounded-xl bg-slate-50 p-3">
                <div className="text-[11px] font-semibold text-slate-500">{p.fr}</div>
                <div className="mt-0.5 text-sm font-bold text-slate-900">{p.local}</div>
                <div className="text-[11px] italic text-indigo-700">/{p.pronunciation}/</div>
              </div>
            ))}
          </div>

          {langGuide.numbers && (
            <div className="mt-5 border-t border-slate-100 pt-4">
              <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wide text-slate-500">
                Compter de 1 à 10
              </h3>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {langGuide.numbers.map((n) => (
                  <div
                    key={n.num}
                    className="rounded-xl bg-indigo-50/60 p-2 text-center"
                  >
                    <span className="text-[10px] font-bold text-indigo-600">{n.num}</span>
                    <div className="text-sm font-bold text-slate-900">{n.local}</div>
                    <div className="text-[10px] italic text-slate-500">/{n.pronunciation}/</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
