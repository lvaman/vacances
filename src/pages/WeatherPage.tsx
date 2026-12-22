import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CloudSnow, History } from 'lucide-react';
import { CITIES } from '../data/tripCore';
import { fetchCityWeather, fetchHistoricalDay, weatherCodeToFr } from '../utils/weatherApi';
import type { WeatherDay } from '../types';

interface CityWeatherState {
  live: WeatherDay[];
  hist: WeatherDay | null;
}

export default function WeatherPage() {
  const [data, setData] = useState<Record<string, CityWeatherState>>({});
  const [loading, setLoading] = useState(true);

  const displayCities = CITIES.filter((c) => c.role !== 'passage');

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      displayCities.map(async (city) => {
        const [live, hist] = await Promise.all([
          fetchCityWeather(city.id, city.coords[0], city.coords[1]),
          fetchHistoricalDay(city.id, city.coords[0], city.coords[1], city.visitDates[0]),
        ]);
        return [city.id, { live, hist }] as const;
      })
    ).then((entries) => {
      if (cancelled) return;
      setData(Object.fromEntries(entries));
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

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
        Météo du road trip & historique
      </h1>
      <p className="mt-1 text-sm text-slate-600">
        Prévisions jusqu’au <strong>3 janvier 2027</strong> (scroll horizontal sur chaque ville) via
        Open-Meteo + repère historique de l’an dernier.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {displayCities.map((city) => {
          const entry = data[city.id];
          return (
            <article
              key={city.id}
              className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs"
            >
              <div className="mb-3 flex items-center justify-between">
                <Link to={`/${city.slug}`} className="group flex items-center gap-2">
                  <span className="text-xl">{city.flag}</span>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 group-hover:text-amber-700">
                      {city.name}
                    </h2>
                    <div className="text-[11px] font-medium text-slate-500">{city.datesLabel}</div>
                  </div>
                </Link>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                  <CloudSnow className="h-3.5 w-3.5 text-sky-600" />
                  {city.defaultTempC.min}°/{city.defaultTempC.max}°C
                </span>
              </div>

              {loading ? (
                <div className="h-16 animate-pulse rounded-xl bg-slate-100" />
              ) : entry?.live?.length ? (
                <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                  {entry.live.map((d) => {
                    const info = weatherCodeToFr(d.weatherCode);
                    const isVisit = city.visitDates.includes(d.date);
                    return (
                      <div
                        key={d.date}
                        className={`min-w-[68px] shrink-0 rounded-xl border p-2 text-center ${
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
                        <div className="my-0.5 text-lg">{info.emoji}</div>
                        <div className="text-[11px] font-bold text-slate-900">
                          {d.tempMax}°/{d.tempMin}°
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                  {city.defaultTempC.desc} (données en direct indisponibles hors ligne).
                </div>
              )}

              {entry?.hist && (
                <div className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-sky-50/70 px-2.5 py-1.5 text-[11px] text-sky-900">
                  <History className="h-3.5 w-3.5 shrink-0 text-sky-600" />
                  <span>
                    L’an dernier ({entry.hist.date}) :{' '}
                    <strong>
                      {weatherCodeToFr(entry.hist.weatherCode).emoji} {entry.hist.tempMin}° /{' '}
                      {entry.hist.tempMax}°C
                    </strong>
                  </span>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </main>
  );
}
