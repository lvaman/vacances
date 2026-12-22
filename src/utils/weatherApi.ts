// Utilitaire météo via Open-Meteo (gratuit, sans clé API, CORS OK) avec cache localStorage.
import type { WeatherDay } from '../types';
import { getCached, setCached } from './cache';

export function weatherCodeToFr(code: number): { label: string; emoji: string } {
  if (code === 0) return { label: 'Ciel dégagé', emoji: '☀️' };
  if (code === 1 || code === 2) return { label: 'Éclaircies', emoji: '⛅' };
  if (code === 3) return { label: 'Couvert', emoji: '☁️' };
  if (code === 45 || code === 48) return { label: 'Brouillard', emoji: '🌫️' };
  if (code >= 51 && code <= 57) return { label: 'Bruine', emoji: '🌦️' };
  if (code >= 61 && code <= 67) return { label: 'Pluie', emoji: '🌧️' };
  if (code >= 71 && code <= 77) return { label: 'Neige', emoji: '❄️' };
  if (code >= 80 && code <= 82) return { label: 'Averses', emoji: '🌧️' };
  if (code >= 85 && code <= 86) return { label: 'Averses de neige', emoji: '🌨️' };
  if (code >= 95) return { label: 'Orage', emoji: '⛈️' };
  return { label: 'Variable', emoji: '🌤️' };
}

export async function fetchCityWeather(
  cityId: string,
  lat: number,
  lng: number
): Promise<WeatherDay[]> {
  const cacheKey = `weather-v3:${cityId}`;
  const cached = getCached<WeatherDay[]>(cacheKey);
  if (cached) return cached;

  try {
    // Fixed trip window (21 Dec 2026 → 3 Jan 2027) so past trip days stay visible as history!
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(3)}&longitude=${lng.toFixed(
      3
    )}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Europe%2FParis&start_date=2026-12-21&end_date=2027-01-03`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const d = data.daily;
    if (!d?.time?.length) throw new Error('Empty forecast');

    const days: WeatherDay[] = d.time.map((date: string, i: number) => ({
      date,
      tempMin: Math.round(d.temperature_2m_min[i]),
      tempMax: Math.round(d.temperature_2m_max[i]),
      weatherCode: d.weather_code[i] ?? 3,
      precipProb: d.precipitation_probability_max?.[i] ?? 0,
      windMax: Math.round(d.wind_speed_10m_max?.[i] ?? 0),
      isLive: true,
    }));

    setCached(cacheKey, days, 45);
    return days;
  } catch {
    return [];
  }
}

export async function fetchHistoricalDay(
  cityId: string,
  lat: number,
  lng: number,
  visitIsoDate: string
): Promise<WeatherDay | null> {
  // Fetch the same calendar day from previous year as a seasonal reference
  const [, month, day] = visitIsoDate.split('-');
  const histYear = Number(visitIsoDate.slice(0, 4)) - 1;
  const histDate = `${histYear}-${month}-${day}`;
  const cacheKey = `weather-hist-v1:${cityId}:${histDate}`;
  const cached = getCached<WeatherDay>(cacheKey);
  if (cached) return cached;

  try {
    const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat.toFixed(3)}&longitude=${lng.toFixed(
      3
    )}&start_date=${histDate}&end_date=${histDate}&daily=weather_code,temperature_2m_max,temperature_2m_min,wind_speed_10m_max&timezone=Europe%2FParis`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const d = data.daily;
    if (!d?.time?.length) return null;

    const item: WeatherDay = {
      date: histDate,
      tempMin: Math.round(d.temperature_2m_min[0]),
      tempMax: Math.round(d.temperature_2m_max[0]),
      weatherCode: d.weather_code[0] ?? 3,
      precipProb: 0,
      windMax: Math.round(d.wind_speed_10m_max?.[0] ?? 0),
      isHistorical: true,
    };
    setCached(cacheKey, item, 60 * 24 * 7);
    return item;
  } catch {
    return null;
  }
}
