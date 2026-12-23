export type CountryCode = 'FR' | 'DE' | 'CZ' | 'AT' | 'SK' | 'HU' | 'HR' | 'SI' | 'IT' | 'CH';

export interface CitySummary {
  id: string;
  slug: string;
  name: string;
  country: string;
  countryCode: CountryCode;
  flag: string;
  coords: [number, number]; // [lat, lng]
  role: 'depart' | 'etape' | 'hub' | 'passage' | 'retour';
  datesLabel: string;
  visitDates: string[]; // ISO YYYY-MM-DD
  tagline: string;
  color: string;
  wikiTitle: string; // French Wikipedia page title for lazy thumbnail
  defaultTempC: { min: number; max: number; desc: string };
}

export interface RouteLeg {
  id: string;
  dayNumber: number;
  date: string; // ISO YYYY-MM-DD
  dateLabel: string;
  fromId: string;
  toId: string;
  title: string;
  distanceKm: number;
  durationTollsMin: number;
  durationNoTollsMin: number;
  tollsNote: string;
  tollCostEur?: string; // Coût estimé péage/vignette sur ce tronçon
  borderCrossings: string[];
  fuelTip?: string;
  waypoints: [number, number][]; // Curved highway path approximation [lat, lng]
  color: string;
  isReturn?: boolean;
  isSpecialDay?: string; // e.g. "Aujourd'hui", "Réveillon", "Noël", "Saint-Sylvestre"
}

export interface Attraction {
  name: string;
  category: 'Monument' | 'Noël' | 'Culture' | 'Balade' | 'Détente' | 'Quartier' | 'Café / Resto';
  duration: string;
  tip: string;
  wikiTitle: string;
  mapsQuery: string;
  coords?: [number, number]; // [lat, lng] pour la mini-carte ville
}

export interface CityDetail {
  slug: string;
  description: string;
  historyNote?: string;
  christmasNote: string;
  transportTip: string;
  vignetteNote?: string;
  currency: string;
  plugAndTip: string;
  attractions: Attraction[];
  neighborhoods: string[];
  emergencyNote: string;
}

export interface FuelCountryInfo {
  order: number;
  country: string;
  countryCode: CountryCode;
  flag: string;
  sp95EurPerL: number;
  rank: number;
  rating: 'best' | 'good' | 'ok' | 'avoid';
  advice: string;
  shortLabel: string;
  highwayWarning: string;
  externalLinks: { label: string; url: string; note: string }[];
  zoneCenter: [number, number];
  zoneRadiusKm: number;
}

export interface Dish {
  id: string;
  name: string;
  localName: string;
  countryCode: CountryCode;
  country: string;
  flag: string;
  cities: string[];
  type: 'Plat' | 'Soupe' | 'Street food' | 'Dessert' | 'Boisson';
  description: string;
  wikiTitle: string;
  priceRange: string;
  containsPork?: boolean; // true si la recette classique contient souvent du porc
  porkFreeOption?: string; // alternative traditionnelle sans porc
}

export interface Phrase {
  fr: string;
  local: string;
  pronunciation: string;
  context?: string;
}

export interface LanguageGuide {
  countryCode: CountryCode;
  language: string;
  countries: string;
  flag: string;
  alphabetNote: string;
  phrases: Phrase[];
  numbers?: { num: number; local: string; pronunciation: string }[];
}

export interface WeatherDay {
  date: string;
  tempMin: number;
  tempMax: number;
  weatherCode: number;
  precipProb: number;
  windMax: number;
  isHistorical?: boolean;
  isLive?: boolean;
}
