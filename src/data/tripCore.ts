import type { CitySummary, RouteLeg } from '../types';

export const TRIP_START_DATE = '2026-12-21';
export const TRIP_END_DATE = '2027-01-03';
export const TRIP_TITLE = 'Road trip Europe';
export const TRIP_SUBTITLE = '21 déc. 2026 → 3 janv. 2027';

// Aucune adresse personnelle : tous les points utilisent le centre-ville ou un repère public.
export const CITIES: CitySummary[] = [
  {
    id: 'paris',
    slug: 'paris',
    name: 'Paris (Centre)',
    country: 'France',
    countryCode: 'FR',
    flag: '🇫🇷',
    coords: [48.853, 2.3499], // Notre-Dame, Île de la Cité
    role: 'depart',
    datesLabel: '21 déc. & 3 janv.',
    visitDates: ['2026-12-21', '2027-01-03'],
    tagline: 'Départ depuis Notre-Dame (Île de la Cité)',
    color: '#2563eb',
    wikiTitle: 'Cathédrale Notre-Dame de Paris',
    defaultTempC: { min: 3, max: 8, desc: 'Couvert, frais' },
  },
  {
    id: 'cdg',
    slug: 'cdg',
    name: 'Paris CDG',
    country: 'France',
    countryCode: 'FR',
    flag: '🇫🇷',
    coords: [49.0097, 2.5479],
    role: 'passage',
    datesLabel: '21 déc.',
    visitDates: ['2026-12-21'],
    tagline: 'Point de passage vers l’est (A4)',
    color: '#3b82f6',
    wikiTitle: 'Aéroport de Paris-Charles-de-Gaulle',
    defaultTempC: { min: 2, max: 7, desc: 'Brume matinale' },
  },
  {
    id: 'strasbourg',
    slug: 'strasbourg',
    name: 'Strasbourg',
    country: 'France',
    countryCode: 'FR',
    flag: '🇫🇷',
    coords: [48.5839, 7.7455], // Grande Île / Cathédrale
    role: 'etape',
    datesLabel: '21 déc.',
    visitDates: ['2026-12-21'],
    tagline: 'Capitale de Noël & Petite France',
    color: '#1d4ed8',
    wikiTitle: 'Cathédrale Notre-Dame de Strasbourg',
    defaultTempC: { min: 0, max: 5, desc: 'Froid, ambiance Noël' },
  },
  {
    id: 'kehl',
    slug: 'kehl',
    name: 'Kehl (Frontière)',
    country: 'Allemagne',
    countryCode: 'DE',
    flag: '🇩🇪',
    coords: [48.5729, 7.811], // Exact point from user's Clever-Tanken link
    role: 'passage',
    datesLabel: '21–22 déc.',
    visitDates: ['2026-12-21', '2026-12-22'],
    tagline: 'Appoint carburant 500 km juste après le Rhin',
    color: '#475569',
    wikiTitle: 'Kehl',
    defaultTempC: { min: 0, max: 5, desc: 'Frais au bord du Rhin' },
  },
  {
    id: 'prague',
    slug: 'prague',
    name: 'Prague',
    country: 'République tchèque',
    countryCode: 'CZ',
    flag: '🇨🇿',
    coords: [50.0875, 14.4213], // Vieille Ville
    role: 'etape',
    datesLabel: '22 → 25 déc.',
    visitDates: ['2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25'],
    tagline: 'Réveillon & marchés de Noël + plein SP95 (1,54 €)',
    color: '#dc2626',
    wikiTitle: 'Prague',
    defaultTempC: { min: -2, max: 3, desc: 'Hivernal, risque de neige' },
  },
  {
    id: 'vienne',
    slug: 'vienne',
    name: 'Vienne',
    country: 'Autriche',
    countryCode: 'AT',
    flag: '🇦🇹',
    coords: [48.2082, 16.3738], // Stephansplatz
    role: 'etape',
    datesLabel: '25 → 28 déc.',
    visitDates: ['2026-12-25', '2026-12-26', '2026-12-27', '2026-12-28'],
    tagline: 'Noël impérial, cafés viennois & Schönbrunn',
    color: '#e11d48',
    wikiTitle: 'Vienne (Autriche)',
    defaultTempC: { min: -1, max: 4, desc: 'Froid sec et lumineux' },
  },
  {
    id: 'budapest',
    slug: 'budapest',
    name: 'Budapest',
    country: 'Hongrie',
    countryCode: 'HU',
    flag: '🇭🇺',
    coords: [47.4979, 19.0402], // Centre Pest/Buda
    role: 'etape',
    datesLabel: '28 → 30 déc.',
    visitDates: ['2026-12-28', '2026-12-29', '2026-12-30'],
    tagline: 'Thermes chauds d’hiver, Danube & bon plan essence',
    color: '#059669',
    wikiTitle: 'Budapest',
    defaultTempC: { min: -1, max: 4, desc: 'Frais, parfait pour les thermes' },
  },
  {
    id: 'zagreb',
    slug: 'zagreb',
    name: 'Zagreb',
    country: 'Croatie',
    countryCode: 'HR',
    flag: '🇭🇷',
    coords: [45.815, 15.9819], // Trg bana Jelačića
    role: 'etape',
    datesLabel: '30 → 31 déc.',
    visitDates: ['2026-12-30', '2026-12-31'],
    tagline: 'Advent primé d’Europe & Haute-Ville',
    color: '#0284c7',
    wikiTitle: 'Zagreb',
    defaultTempC: { min: -1, max: 5, desc: 'Frais et animé' },
  },
  {
    id: 'ljubljana',
    slug: 'ljubljana',
    name: 'Ljubljana',
    country: 'Slovénie',
    countryCode: 'SI',
    flag: '🇸🇮',
    coords: [46.0569, 14.5058], // Prešernov trg
    role: 'etape',
    datesLabel: '31 déc. → 1 janv.',
    visitDates: ['2026-12-31', '2027-01-01'],
    tagline: 'Saint-Sylvestre & SP95 le moins cher (1,41 €)',
    color: '#16a34a',
    wikiTitle: 'Ljubljana',
    defaultTempC: { min: -2, max: 4, desc: 'Brume féerique sur la Ljubljanica' },
  },
  {
    id: 'venise',
    slug: 'venise',
    name: 'Venise',
    country: 'Italie',
    countryCode: 'IT',
    flag: '🇮🇹',
    coords: [45.4408, 12.3155], // San Marco / centre
    role: 'etape',
    datesLabel: '1 → 2 janv.',
    visitDates: ['2027-01-01', '2027-01-02'],
    tagline: 'Nouvel An sur la lagune (sans faire le plein !)',
    color: '#d97706',
    wikiTitle: 'Venise',
    defaultTempC: { min: 1, max: 7, desc: 'Humide et poétique' },
  },
  {
    id: 'milan',
    slug: 'milan',
    name: 'Milan',
    country: 'Italie',
    countryCode: 'IT',
    flag: '🇮🇹',
    coords: [45.4642, 9.19], // Duomo
    role: 'etape',
    datesLabel: '2 → 3 janv.',
    visitDates: ['2027-01-02', '2027-01-03'],
    tagline: 'Duomo, Galleria & dernière soirée italienne',
    color: '#ea580c',
    wikiTitle: 'Milan',
    defaultTempC: { min: 0, max: 6, desc: 'Frais, éclaircies' },
  },
];

export const CITY_BY_ID: Record<string, CitySummary> = Object.fromEntries(
  CITIES.map((c) => [c.id, c])
);

export const CITY_BY_SLUG: Record<string, CitySummary> = Object.fromEntries(
  CITIES.map((c) => [c.slug, c])
);

export const ROUTE_LEGS: RouteLeg[] = [
  {
    id: 'leg-1',
    dayNumber: 1,
    date: '2026-12-21',
    dateLabel: 'Lun 21 déc.',
    fromId: 'paris',
    toId: 'cdg',
    title: 'Paris centre → CDG',
    distanceKm: 28,
    durationTollsMin: 35,
    durationNoTollsMin: 50,
    tollsNote: 'A1 / A104 gratuit',
    borderCrossings: [],
    fuelTip: 'Partez avec juste de quoi rejoindre la frontière est (SP95 ~1,95 € en France).',
    waypoints: [
      [48.853, 2.3499],
      [48.912, 2.41],
      [48.965, 2.495],
      [49.0097, 2.5479],
    ],
    color: '#2563eb',
    isSpecialDay: "Aujourd'hui",
  },
  {
    id: 'leg-2',
    dayNumber: 1,
    date: '2026-12-21',
    dateLabel: 'Lun 21 déc.',
    fromId: 'cdg',
    toId: 'strasbourg',
    title: 'CDG → Strasbourg',
    distanceKm: 470,
    durationTollsMin: 280,
    durationNoTollsMin: 405,
    tollsNote: 'A4 (~39 € de péages)',
    borderCrossings: [],
    fuelTip: 'Si besoin d’un appoint vers 500 km, passez le pont vers Kehl (DE) !',
    waypoints: [
      [49.0097, 2.5479],
      [48.95, 3.2],
      [48.96, 4.35], // Châlons
      [49.11, 6.18], // Metz
      [48.78, 6.95],
      [48.5839, 7.7455],
    ],
    color: '#1d4ed8',
    isSpecialDay: "Aujourd'hui",
  },
  {
    id: 'leg-3',
    dayNumber: 2,
    date: '2026-12-22',
    dateLabel: 'Mar 22 déc.',
    fromId: 'strasbourg',
    toId: 'kehl',
    title: 'Strasbourg → Kehl (appoint)',
    distanceKm: 8,
    durationTollsMin: 15,
    durationNoTollsMin: 15,
    tollsNote: 'Sans péage (Pont de l’Europe)',
    borderCrossings: ['🇫🇷 FR → 🇩🇪 DE'],
    fuelTip: 'Complément 500 km à Kehl : consultez Clever-Tanken avant de partir.',
    waypoints: [
      [48.5839, 7.7455],
      [48.5735, 7.785],
      [48.5729, 7.811],
    ],
    color: '#475569',
  },
  {
    id: 'leg-4',
    dayNumber: 2,
    date: '2026-12-22',
    dateLabel: 'Mar 22 déc.',
    fromId: 'kehl',
    toId: 'prague',
    title: 'Kehl → Prague',
    distanceKm: 615,
    durationTollsMin: 365,
    durationNoTollsMin: 470,
    tollsNote: 'Autobahn DE gratuite + vignette CZ obligatoire',
    borderCrossings: ['🇩🇪 DE → 🇨🇿 CZ'],
    fuelTip: 'Évitez l’autoroute allemande ; faites le plein COMPLET en Tchéquie (1,54 €/L) !',
    waypoints: [
      [48.5729, 7.811],
      [49.01, 8.4], // Karlsruhe
      [49.14, 9.22], // Heilbronn
      [49.45, 11.08], // Nuremberg
      [49.65, 12.6], // Rozvadov border
      [49.74, 13.38], // Plzeň
      [50.0875, 14.4213],
    ],
    color: '#dc2626',
  },
  {
    id: 'leg-5',
    dayNumber: 5,
    date: '2026-12-25',
    dateLabel: 'Ven 25 déc.',
    fromId: 'prague',
    toId: 'vienne',
    title: 'Prague → Vienne',
    distanceKm: 335,
    durationTollsMin: 225,
    durationNoTollsMin: 280,
    tollsNote: 'Vignette CZ + vignette AT (e-vignette 10 jours)',
    borderCrossings: ['🇨🇿 CZ → 🇦🇹 AT'],
    fuelTip: 'Appoint correct en Autriche hors autoroute (1,64 €/L).',
    waypoints: [
      [50.0875, 14.4213],
      [49.4, 15.59], // Jihlava
      [49.19, 16.61], // Brno
      [48.8, 16.62], // Mikulov
      [48.2082, 16.3738],
    ],
    color: '#e11d48',
    isSpecialDay: 'Noël',
  },
  {
    id: 'leg-6',
    dayNumber: 8,
    date: '2026-12-28',
    dateLabel: 'Lun 28 déc.',
    fromId: 'vienne',
    toId: 'budapest',
    title: 'Vienne → Budapest',
    distanceKm: 245,
    durationTollsMin: 160,
    durationNoTollsMin: 215,
    tollsNote: 'Vignette AT + e-matrica HU obligatoire',
    borderCrossings: ['🇦🇹 AT → 🇭🇺 HU'],
    fuelTip: 'Bon plan : profitez des stations hors autoroute en Hongrie (1,57 €/L).',
    waypoints: [
      [48.2082, 16.3738],
      [47.92, 17.07], // Hegyeshalom
      [47.69, 17.64], // Győr
      [47.4979, 19.0402],
    ],
    color: '#059669',
  },
  {
    id: 'leg-7',
    dayNumber: 10,
    date: '2026-12-30',
    dateLabel: 'Mer 30 déc.',
    fromId: 'budapest',
    toId: 'zagreb',
    title: 'Budapest → Zagreb',
    distanceKm: 345,
    durationTollsMin: 210,
    durationNoTollsMin: 295,
    tollsNote: 'e-matrica HU + péages autoroute HR (~7 €)',
    borderCrossings: ['🇭🇺 HU → 🇭🇷 HR'],
    fuelTip: 'Complétez le plein en Hongrie (1,57 €/L) avant de passer en Croatie (1,60 €/L).',
    waypoints: [
      [47.4979, 19.0402],
      [46.9, 18.06], // Siófok / Balaton
      [46.46, 16.99], // Nagykanizsa
      [46.3, 16.34], // Varaždin
      [45.815, 15.9819],
    ],
    color: '#0284c7',
  },
  {
    id: 'leg-8',
    dayNumber: 11,
    date: '2026-12-31',
    dateLabel: 'Jeu 31 déc.',
    fromId: 'zagreb',
    toId: 'ljubljana',
    title: 'Zagreb → Ljubljana',
    distanceKm: 140,
    durationTollsMin: 100,
    durationNoTollsMin: 135,
    tollsNote: 'e-vinjeta SI obligatoire (7 jours)',
    borderCrossings: ['🇭🇷 HR → 🇸🇮 SI'],
    fuelTip: 'MEILLEUR PLAN DU VOYAGE : plein complet en Slovénie (1,41 €/L) !',
    waypoints: [
      [45.815, 15.9819],
      [45.85, 15.68], // Bregana
      [45.88, 15.17], // Novo Mesto
      [46.0569, 14.5058],
    ],
    color: '#16a34a',
    isSpecialDay: 'Saint-Sylvestre',
  },
  {
    id: 'leg-9',
    dayNumber: 12,
    date: '2027-01-01',
    dateLabel: 'Ven 1 janv.',
    fromId: 'ljubljana',
    toId: 'venise',
    title: 'Ljubljana → Venise',
    distanceKm: 245,
    durationTollsMin: 165,
    durationNoTollsMin: 225,
    tollsNote: 'e-vinjeta SI + péage autoroute IT (~15 €)',
    borderCrossings: ['🇸🇮 SI → 🇮🇹 IT'],
    fuelTip: 'Tenez avec le plein slovène ! L’Italie est à ~1,88 €/L.',
    waypoints: [
      [46.0569, 14.5058],
      [45.78, 14.21], // Postojna
      [45.65, 13.78], // Trieste
      [45.77, 13.0], // Portogruaro
      [45.4408, 12.3155],
    ],
    color: '#d97706',
    isSpecialDay: "Jour de l'An",
  },
  {
    id: 'leg-10',
    dayNumber: 13,
    date: '2027-01-02',
    dateLabel: 'Sam 2 janv.',
    fromId: 'venise',
    toId: 'milan',
    title: 'Venise → Milan',
    distanceKm: 270,
    durationTollsMin: 175,
    durationNoTollsMin: 265,
    tollsNote: 'A4 Serenissima (~23 € de péages)',
    borderCrossings: [],
    fuelTip: 'Évitez l’autoroute si vous devez remettre quelques litres.',
    waypoints: [
      [45.4408, 12.3155],
      [45.41, 11.88], // Padoue
      [45.44, 10.99], // Vérone
      [45.54, 10.21], // Brescia
      [45.4642, 9.19],
    ],
    color: '#ea580c',
  },
  {
    id: 'leg-11',
    dayNumber: 14,
    date: '2027-01-03',
    dateLabel: 'Dim 3 janv.',
    fromId: 'milan',
    toId: 'paris',
    title: 'Milan → Paris centre',
    distanceKm: 850,
    durationTollsMin: 525,
    durationNoTollsMin: 710,
    tollsNote: 'Tunnel Mont-Blanc / Fréjus + autoroutes FR (~95 € total)',
    borderCrossings: ['🇮🇹 IT → 🇫🇷 FR'],
    fuelTip: 'Appoint minimal avant la France si réserve critique.',
    waypoints: [
      [45.4642, 9.19],
      [45.74, 7.32], // Aoste
      [45.83, 6.87], // Chamonix
      [46.2, 6.14], // Genève / A40
      [46.78, 4.85], // Chalon-sur-Saône
      [47.8, 3.57], // Auxerre
      [48.853, 2.3499],
    ],
    color: '#6366f1',
    isReturn: true,
  },
];

export const TOTAL_DISTANCE_KM = ROUTE_LEGS.reduce((sum, l) => sum + l.distanceKm, 0);
export const TOTAL_COUNTRIES = 8;

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, '0')}`;
}

export function getTodayPlan(now: Date = new Date()) {
  // Format local date as YYYY-MM-DD
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const iso = `${y}-${m}-${d}`;

  // Check if today falls inside the trip window
  if (iso >= TRIP_START_DATE && iso <= TRIP_END_DATE) {
    const start = new Date(`${TRIP_START_DATE}T12:00:00`);
    const cur = new Date(`${iso}T12:00:00`);
    const dayIndex = Math.round((cur.getTime() - start.getTime()) / 86400000) + 1;
    const legsToday = ROUTE_LEGS.filter((l) => l.date === iso);
    const activeCities = CITIES.filter((c) => c.visitDates.includes(iso));
    return {
      iso,
      status: 'active' as const,
      dayNumber: dayIndex,
      legsToday,
      activeCities,
      countdownDays: Math.max(
        0,
        Math.round((new Date('2026-12-25T12:00:00').getTime() - cur.getTime()) / 86400000)
      ),
    };
  }

  if (iso < TRIP_START_DATE) {
    const diff = Math.ceil(
      (new Date(`${TRIP_START_DATE}T00:00:00`).getTime() - now.getTime()) / 86400000
    );
    return {
      iso,
      status: 'upcoming' as const,
      dayNumber: 1,
      legsToday: ROUTE_LEGS.filter((l) => l.date === TRIP_START_DATE),
      activeCities: [CITY_BY_ID.paris, CITY_BY_ID.strasbourg],
      countdownDays: diff,
    };
  }

  return {
    iso,
    status: 'completed' as const,
    dayNumber: 14,
    legsToday: [],
    activeCities: [CITY_BY_ID.paris],
    countdownDays: 0,
  };
}

/**
 * Selects the most relevant route leg based on both current date and hour of day.
 * Example: on Dec 21 after 11:00 (e.g. 15h), jumps directly to CDG → Strasbourg (leg-2)
 * instead of staying stuck on Paris → CDG (leg-1).
 */
export function getCurrentLegId(now: Date = new Date()): string | 'all' {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const iso = `${y}-${m}-${d}`;
  const hour = now.getHours();

  if (iso < TRIP_START_DATE || iso > TRIP_END_DATE) {
    return 'all';
  }

  // Multi-leg days split by departure hour
  if (iso === '2026-12-21') {
    return hour < 11 ? 'leg-1' : 'leg-2';
  }
  if (iso === '2026-12-22') {
    return hour < 10 ? 'leg-3' : 'leg-4';
  }

  const exactLeg = ROUTE_LEGS.find((l) => l.date === iso);
  if (exactLeg) return exactLeg.id;

  // On stationary visit days, highlight the next upcoming departure leg
  const nextLeg = ROUTE_LEGS.find((l) => l.date > iso);
  return nextLeg ? nextLeg.id : 'all';
}
