import type { CitySummary, RouteLeg } from '../types';

export const TRIP_START_DATE = '2026-12-21';
export const TRIP_END_DATE = '2027-01-03';
export const TRIP_TITLE = 'Road trip Europe';
export const TRIP_SUBTITLE = '21 déc. 2026 → 3 janv. 2027';

// Aucune adresse personnelle : tous les points utilisent le centre-ville ou un repère public.
// Programme officiel :
// J01 (21/12) Paris → CDG → Strasbourg
// J02 (22/12) Strasbourg → Kehl → Nuremberg (stop) → Prague
// J03 (23/12) Prague
// J04 (24/12) Prague → Brno (stop midi) → Vienne (Réveillon)
// J05 (25/12) Vienne (Noël)
// J06 (26/12) Vienne → Bratislava (stop) → Budapest
// J07 (27/12) Budapest
// J08 (28/12) Budapest → Zagreb
// J09 (29/12) Zagreb
// J10 (30/12) Zagreb → Ljubljana (déjeuner) → Venise
// J11 (31/12) Venise (Saint-Sylvestre)
// J12 (01/01) Venise → Milan (visite) → Côme
// J13 (02/01) Côme → Zurich (stop) → Mulhouse
// J14 (03/01) Mulhouse → Paris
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
    tagline: 'Départ symbolique depuis Notre-Dame (Île de la Cité)',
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
    datesLabel: '21 déc. (~11h)',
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
    coords: [48.5839, 7.7455],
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
    coords: [48.5729, 7.811],
    role: 'passage',
    datesLabel: '22 déc.',
    visitDates: ['2026-12-22'],
    tagline: 'Appoint carburant 500 km (Markenfreie ~1,50 €/L)',
    color: '#475569',
    wikiTitle: 'Kehl',
    defaultTempC: { min: 0, max: 5, desc: 'Frais au bord du Rhin' },
  },
  {
    id: 'nuremberg',
    slug: 'nuremberg',
    name: 'Nuremberg (Stop)',
    country: 'Allemagne',
    countryCode: 'DE',
    flag: '🇩🇪',
    coords: [49.4521, 11.0767],
    role: 'etape',
    datesLabel: '22 déc. (stop)',
    visitDates: ['2026-12-22'],
    tagline: 'L’un des plus célèbres marchés de Noël d’Europe (Christkindlesmarkt)',
    color: '#b45309',
    wikiTitle: 'Nuremberg',
    defaultTempC: { min: -2, max: 3, desc: 'Hivernal, magie de Noël' },
  },
  {
    id: 'prague',
    slug: 'prague',
    name: 'Prague',
    country: 'République tchèque',
    countryCode: 'CZ',
    flag: '🇨🇿',
    coords: [50.0875, 14.4213],
    role: 'etape',
    datesLabel: '22 → 24 déc.',
    visitDates: ['2026-12-22', '2026-12-23', '2026-12-24'],
    tagline: 'Marchés de Noël, Pribináček & plein SP95 (1,54 €)',
    color: '#dc2626',
    wikiTitle: 'Prague',
    defaultTempC: { min: -2, max: 3, desc: 'Hivernal, risque de neige' },
  },
  {
    id: 'brno',
    slug: 'brno',
    name: 'Brno (Stop midi)',
    country: 'République tchèque',
    countryCode: 'CZ',
    flag: '🇨🇿',
    coords: [49.1951, 16.6068],
    role: 'etape',
    datesLabel: '24 déc. (midi)',
    visitDates: ['2026-12-24'],
    tagline: 'Stop déjeuner en Moravie entre Prague et Vienne',
    color: '#b91c1c',
    wikiTitle: 'Brno',
    defaultTempC: { min: -2, max: 3, desc: 'Frais, cœur de la Moravie' },
  },
  {
    id: 'vienne',
    slug: 'vienne',
    name: 'Vienne',
    country: 'Autriche',
    countryCode: 'AT',
    flag: '🇦🇹',
    coords: [48.2082, 16.3738],
    role: 'etape',
    datesLabel: '24 → 26 déc.',
    visitDates: ['2026-12-24', '2026-12-25', '2026-12-26'],
    tagline: 'Réveillon, Noël impérial, marchés de Noël & cafés viennois',
    color: '#e11d48',
    wikiTitle: 'Vienne (Autriche)',
    defaultTempC: { min: -1, max: 4, desc: 'Froid sec et lumineux' },
  },
  {
    id: 'bratislava',
    slug: 'bratislava',
    name: 'Bratislava (Stop)',
    country: 'Slovaquie',
    countryCode: 'SK',
    flag: '🇸🇰',
    coords: [48.1486, 17.1077],
    role: 'etape',
    datesLabel: '26 déc. (10h–14h30)',
    visitDates: ['2026-12-26'],
    tagline: 'Détour charmant sur le Danube entre Vienne et Budapest',
    color: '#0ea5e9',
    wikiTitle: 'Bratislava',
    defaultTempC: { min: -2, max: 3, desc: 'Frais, bords du Danube' },
  },
  {
    id: 'budapest',
    slug: 'budapest',
    name: 'Budapest',
    country: 'Hongrie',
    countryCode: 'HU',
    flag: '🇭🇺',
    coords: [47.4979, 19.0402],
    role: 'etape',
    datesLabel: '26 → 28 déc.',
    visitDates: ['2026-12-26', '2026-12-27', '2026-12-28'],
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
    coords: [45.815, 15.9819],
    role: 'etape',
    datesLabel: '28 → 30 déc.',
    visitDates: ['2026-12-28', '2026-12-29', '2026-12-30'],
    tagline: 'Advent primé d’Europe · Concerts 19h & DJ 21h !',
    color: '#0284c7',
    wikiTitle: 'Zagreb',
    defaultTempC: { min: -1, max: 5, desc: 'Frais et animé' },
  },
  {
    id: 'ljubljana',
    slug: 'ljubljana',
    name: 'Ljubljana (Stop)',
    country: 'Slovénie',
    countryCode: 'SI',
    flag: '🇸🇮',
    coords: [46.0569, 14.5058],
    role: 'etape',
    datesLabel: '30 déc. (déjeuner)',
    visitDates: ['2026-12-30'],
    tagline: 'Pont du Dragon & SP95 le moins cher (1,41 €)',
    color: '#16a34a',
    wikiTitle: 'Ljubljana',
    defaultTempC: { min: -2, max: 4, desc: 'Brume féerique sur la Ljubljanica' },
  },
  {
    id: 'venise',
    slug: 'venise',
    name: 'Venise (Mestre)',
    country: 'Italie',
    countryCode: 'IT',
    flag: '🇮🇹',
    coords: [45.4408, 12.3155],
    role: 'etape',
    datesLabel: '30 déc. → 1 janv.',
    visitDates: ['2026-12-30', '2026-12-31', '2027-01-01'],
    tagline: 'Saint-Sylvestre sur la lagune (sans faire le plein !)',
    color: '#d97706',
    wikiTitle: 'Venise',
    defaultTempC: { min: 1, max: 7, desc: 'Humide et poétique' },
  },
  {
    id: 'milan',
    slug: 'milan',
    name: 'Milan (Visite)',
    country: 'Italie',
    countryCode: 'IT',
    flag: '🇮🇹',
    coords: [45.4642, 9.19],
    role: 'etape',
    datesLabel: '1 janv. (12h–16h30)',
    visitDates: ['2027-01-01'],
    tagline: 'Déjeuner & visite Duomo, Galleria & Starbucks Roastery',
    color: '#ea580c',
    wikiTitle: 'Milan',
    defaultTempC: { min: 0, max: 6, desc: 'Frais, éclaircies' },
  },
  {
    id: 'come',
    slug: 'come',
    name: 'Côme (Lac de Côme)',
    country: 'Italie',
    countryCode: 'IT',
    flag: '🇮🇹',
    coords: [45.8081, 9.0852],
    role: 'etape',
    datesLabel: '1 → 2 janv.',
    visitDates: ['2027-01-01', '2027-01-02'],
    tagline: 'Soirée au bord du lac avant les Alpes suisses',
    color: '#0891b2',
    wikiTitle: 'Côme',
    defaultTempC: { min: 0, max: 6, desc: 'Frais et paisible sur le lac' },
  },
  {
    id: 'zurich',
    slug: 'zurich',
    name: 'Zurich (Stop)',
    country: 'Suisse',
    countryCode: 'CH',
    flag: '🇨🇭',
    coords: [47.3769, 8.5417],
    role: 'etape',
    datesLabel: '2 janv. (15h30–17h)',
    visitDates: ['2027-01-02'],
    tagline: 'Stop chocolat & bord de lac via le Gothard',
    color: '#e11d48',
    wikiTitle: 'Zurich',
    defaultTempC: { min: -2, max: 3, desc: 'Froid alpin, risque de neige' },
  },
  {
    id: 'mulhouse',
    slug: 'mulhouse',
    name: 'Mulhouse',
    country: 'France',
    countryCode: 'FR',
    flag: '🇫🇷',
    coords: [47.7508, 7.3359],
    role: 'etape',
    datesLabel: '2 → 3 janv.',
    visitDates: ['2027-01-02', '2027-01-03'],
    tagline: 'Nuit alsacienne avant la dernière ligne droite vers Paris',
    color: '#4f46e5',
    wikiTitle: 'Mulhouse',
    defaultTempC: { min: 0, max: 5, desc: 'Frais en Alsace' },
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
    title: 'Paris centre → CDG (09:30 → 11:00)',
    distanceKm: 28,
    durationTollsMin: 35,
    durationNoTollsMin: 50,
    tollsNote: 'A1 / A104 gratuit',
    tollCostEur: '0 €',
    borderCrossings: [],
    fuelTip: 'Partez avec juste de quoi rejoindre la frontière est (SP95 ~1,95 € en France).',
    waypoints: [
      [48.853, 2.3499],
      [48.912, 2.41],
      [48.965, 2.495],
      [49.0097, 2.5479],
    ],
    color: '#2563eb',
  },
  {
    id: 'leg-2',
    dayNumber: 1,
    date: '2026-12-21',
    dateLabel: 'Lun 21 déc.',
    fromId: 'cdg',
    toId: 'strasbourg',
    title: 'CDG → Strasbourg (11:00 → 18:15)',
    distanceKm: 477,
    durationTollsMin: 285,
    durationNoTollsMin: 405,
    tollsNote: 'A4 (SANEF) — péages classiques',
    tollCostEur: '~39 €',
    borderCrossings: [],
    fuelTip: 'Pour l’appoint vers 500 km, passez le pont vers Kehl (Markenfreie ~1,50 €/L) !',
    waypoints: [
      [49.0097, 2.5479],
      [48.95, 3.2],
      [48.96, 4.35],
      [49.11, 6.18],
      [48.78, 6.95],
      [48.5839, 7.7455],
    ],
    color: '#1d4ed8',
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
    tollsNote: 'Pont de l’Europe (gratuit)',
    tollCostEur: '0 €',
    borderCrossings: ['🇫🇷 FR → 🇩🇪 DE'],
    fuelTip: 'Bon plan Markenfreie Tankstelle à Kehl (~1,50 €/L) — vérifiez Clever-Tanken.',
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
    toId: 'nuremberg',
    title: 'Kehl → Nuremberg (stop)',
    distanceKm: 315,
    durationTollsMin: 185,
    durationNoTollsMin: 245,
    tollsNote: 'Autobahn DE (A5/A6) gratuite',
    tollCostEur: '0 €',
    borderCrossings: [],
    fuelTip: 'Évitez l’autoroute allemande (~1,93 €/L) ; pause marché de Noël au Hauptmarkt !',
    waypoints: [
      [48.5729, 7.811],
      [49.01, 8.4],
      [49.14, 9.22],
      [49.4521, 11.0767],
    ],
    color: '#b45309',
  },
  {
    id: 'leg-4b',
    dayNumber: 2,
    date: '2026-12-22',
    dateLabel: 'Mar 22 déc.',
    fromId: 'nuremberg',
    toId: 'prague',
    title: 'Nuremberg → Prague (18:00–19:00)',
    distanceKm: 300,
    durationTollsMin: 185,
    durationNoTollsMin: 235,
    tollsNote: 'Autobahn DE gratuite + e-vignette CZ 10 j (edalnice.cz)',
    tollCostEur: '~11 € (vignette CZ 270 CZK)',
    borderCrossings: ['🇩🇪 DE → 🇨🇿 CZ'],
    fuelTip: 'Plein COMPLET dès l’entrée en Tchéquie hors autoroute (1,54 €/L) !',
    waypoints: [
      [49.4521, 11.0767],
      [49.65, 12.6],
      [49.74, 13.38],
      [50.0875, 14.4213],
    ],
    color: '#dc2626',
  },
  {
    id: 'leg-5',
    dayNumber: 4,
    date: '2026-12-24',
    dateLabel: 'Jeu 24 déc.',
    fromId: 'prague',
    toId: 'brno',
    title: 'Prague → Brno (stop midi)',
    distanceKm: 205,
    durationTollsMin: 135,
    durationNoTollsMin: 170,
    tollsNote: 'Vignette CZ active (autoroute D1)',
    tollCostEur: '0 € (vignette CZ incluse)',
    borderCrossings: [],
    fuelTip: 'Complétez le plein en Tchéquie (1,54 €/L) avant l’Autriche !',
    waypoints: [
      [50.0875, 14.4213],
      [49.65, 15.1],
      [49.4, 15.59],
      [49.1951, 16.6068],
    ],
    color: '#b91c1c',
    isSpecialDay: 'Réveillon',
  },
  {
    id: 'leg-5b',
    dayNumber: 4,
    date: '2026-12-24',
    dateLabel: 'Jeu 24 déc.',
    fromId: 'brno',
    toId: 'vienne',
    title: 'Brno → Vienne (16:00–16:30)',
    distanceKm: 135,
    durationTollsMin: 95,
    durationNoTollsMin: 120,
    tollsNote: 'e-vignette AT 10 j (ASFiNAG) · Rathausplatz avant 18h30',
    tollCostEur: '~12,40 € (vignette AT)',
    borderCrossings: ['🇨🇿 CZ → 🇦🇹 AT'],
    fuelTip: 'Appoint correct en Autriche hors autoroute (1,64 €/L).',
    waypoints: [
      [49.1951, 16.6068],
      [48.8, 16.62],
      [48.2082, 16.3738],
    ],
    color: '#e11d48',
    isSpecialDay: 'Réveillon',
  },
  {
    id: 'leg-6',
    dayNumber: 6,
    date: '2026-12-26',
    dateLabel: 'Sam 26 déc.',
    fromId: 'vienne',
    toId: 'bratislava',
    title: 'Vienne → Bratislava (09:00 → 10:00)',
    distanceKm: 80,
    durationTollsMin: 60,
    durationNoTollsMin: 75,
    tollsNote: 'e-vignette Slovaquie 10 j (eznamka.sk) ou 0 € par route B9',
    tollCostEur: '~10,80 € (vignette SK) · ou 0 € B9',
    borderCrossings: ['🇦🇹 AT → 🇸🇰 SK'],
    fuelTip: 'Prix corrects en Slovaquie (~1,62 €/L) hors autoroute.',
    waypoints: [
      [48.2082, 16.3738],
      [48.14, 16.75],
      [48.1486, 17.1077],
    ],
    color: '#0ea5e9',
  },
  {
    id: 'leg-7',
    dayNumber: 6,
    date: '2026-12-26',
    dateLabel: 'Sam 26 déc.',
    fromId: 'bratislava',
    toId: 'budapest',
    title: 'Bratislava → Budapest (14:30 → 17:30)',
    distanceKm: 200,
    durationTollsMin: 135,
    durationNoTollsMin: 180,
    tollsNote: 'e-matrica Hongrie 10 j obligatoire (nemzetiutdij.hu)',
    tollCostEur: '~16 € (6 400 HUF)',
    borderCrossings: ['🇸🇰 SK → 🇭🇺 HU'],
    fuelTip: 'Bon plan : profitez des stations hors autoroute en Hongrie (1,57 €/L).',
    waypoints: [
      [48.1486, 17.1077],
      [47.95, 17.25],
      [47.69, 17.64],
      [47.4979, 19.0402],
    ],
    color: '#059669',
  },
  {
    id: 'leg-8',
    dayNumber: 8,
    date: '2026-12-28',
    dateLabel: 'Lun 28 déc.',
    fromId: 'budapest',
    toId: 'zagreb',
    title: 'Budapest → Zagreb (09:30 → 16:00)',
    distanceKm: 340,
    durationTollsMin: 210,
    durationNoTollsMin: 295,
    tollsNote: 'e-matrica HU active + péage autoroute HR · Concert 19h · DJ 21h',
    tollCostEur: '~6–7 € (péage HR)',
    borderCrossings: ['🇭🇺 HU → 🇭🇷 HR'],
    fuelTip: 'Complétez le plein en Hongrie (1,57 €/L) avant de passer en Croatie (1,60 €/L).',
    waypoints: [
      [47.4979, 19.0402],
      [46.9, 18.06],
      [46.46, 16.99],
      [46.3, 16.34],
      [45.815, 15.9819],
    ],
    color: '#0284c7',
  },
  {
    id: 'leg-9',
    dayNumber: 10,
    date: '2026-12-30',
    dateLabel: 'Mer 30 déc.',
    fromId: 'zagreb',
    toId: 'ljubljana',
    title: 'Zagreb → Ljubljana (09:30 → déjeuner)',
    distanceKm: 140,
    durationTollsMin: 100,
    durationNoTollsMin: 135,
    tollsNote: 'e-vinjeta Slovénie 7 j obligatoire (evinjeta.dars.si)',
    tollCostEur: '16 € (vignette SI 7 j)',
    borderCrossings: ['🇭🇷 HR → 🇸🇮 SI'],
    fuelTip: 'MEILLEUR PLAN DU VOYAGE : plein complet en Slovénie (1,41 €/L) !',
    waypoints: [
      [45.815, 15.9819],
      [45.85, 15.68],
      [45.88, 15.17],
      [46.0569, 14.5058],
    ],
    color: '#16a34a',
  },
  {
    id: 'leg-10',
    dayNumber: 10,
    date: '2026-12-30',
    dateLabel: 'Mer 30 déc.',
    fromId: 'ljubljana',
    toId: 'venise',
    title: 'Ljubljana → Venise / Mestre (14:30 → 18:00)',
    distanceKm: 220,
    durationTollsMin: 165,
    durationNoTollsMin: 225,
    tollsNote: 'Vignette SI active + péage autoroute A4 IT (Trieste → Mestre)',
    tollCostEur: '~15 € (péage IT)',
    borderCrossings: ['🇸🇮 SI → 🇮🇹 IT'],
    fuelTip: 'Tenez avec le plein slovène ! L’Italie est à ~1,88 €/L.',
    waypoints: [
      [46.0569, 14.5058],
      [45.78, 14.21],
      [45.65, 13.78],
      [45.77, 13.0],
      [45.4408, 12.3155],
    ],
    color: '#d97706',
  },
  {
    id: 'leg-11',
    dayNumber: 12,
    date: '2027-01-01',
    dateLabel: 'Ven 1 janv.',
    fromId: 'venise',
    toId: 'milan',
    title: 'Venise / Mestre → Milan (08:00 → 12:00)',
    distanceKm: 268,
    durationTollsMin: 175,
    durationNoTollsMin: 265,
    tollsNote: 'Autoroute A4 Serenissima · Déjeuner & visite 12h–16h30',
    tollCostEur: '~23 € (péage IT)',
    borderCrossings: [],
    fuelTip: 'Évitez l’autoroute si vous devez remettre quelques litres.',
    waypoints: [
      [45.4408, 12.3155],
      [45.41, 11.88],
      [45.44, 10.99],
      [45.54, 10.21],
      [45.4642, 9.19],
    ],
    color: '#ea580c',
    isSpecialDay: "Jour de l'An",
  },
  {
    id: 'leg-12',
    dayNumber: 12,
    date: '2027-01-01',
    dateLabel: 'Ven 1 janv.',
    fromId: 'milan',
    toId: 'come',
    title: 'Milan → Côme (16:30 → 18:15)',
    distanceKm: 52,
    durationTollsMin: 50,
    durationNoTollsMin: 65,
    tollsNote: 'Autoroute A9 dei Laghi',
    tollCostEur: '~4,50 €',
    borderCrossings: [],
    fuelTip: 'Dernière soirée italienne avant de traverser la Suisse.',
    waypoints: [
      [45.4642, 9.19],
      [45.63, 9.12],
      [45.8081, 9.0852],
    ],
    color: '#0891b2',
    isSpecialDay: "Jour de l'An",
  },
  {
    id: 'leg-13',
    dayNumber: 13,
    date: '2027-01-02',
    dateLabel: 'Sam 2 janv.',
    fromId: 'come',
    toId: 'zurich',
    title: 'Côme → Zurich (10:30 → 15:30)',
    distanceKm: 235,
    durationTollsMin: 165,
    durationNoTollsMin: 240,
    tollsNote: 'Vignette suisse ANNUELLE obligatoire (40 CHF) · tunnel Gothard inclus',
    tollCostEur: '~42 € (40 CHF vignette CH)',
    borderCrossings: ['🇮🇹 IT → 🇨🇭 CH'],
    fuelTip: 'Essence chère en Suisse (~1,92 €/L), surtout sur autoroute.',
    waypoints: [
      [45.8081, 9.0852],
      [46.0, 8.95],
      [46.55, 8.56],
      [47.05, 8.31],
      [47.3769, 8.5417],
    ],
    color: '#e11d48',
  },
  {
    id: 'leg-14',
    dayNumber: 13,
    date: '2027-01-02',
    dateLabel: 'Sam 2 janv.',
    fromId: 'zurich',
    toId: 'mulhouse',
    title: 'Zurich → Mulhouse (17:00 → 19:00)',
    distanceKm: 120,
    durationTollsMin: 90,
    durationNoTollsMin: 115,
    tollsNote: 'Vignette CH active + A35 gratuite en Alsace',
    tollCostEur: '0 € (en plus de la vignette CH)',
    borderCrossings: ['🇨🇭 CH → 🇫🇷 FR'],
    fuelTip: 'Retour en France : hypermarché uniquement si besoin d’un appoint.',
    waypoints: [
      [47.3769, 8.5417],
      [47.56, 7.59],
      [47.7508, 7.3359],
    ],
    color: '#4f46e5',
  },
  {
    id: 'leg-15',
    dayNumber: 14,
    date: '2027-01-03',
    dateLabel: 'Dim 3 janv.',
    fromId: 'mulhouse',
    toId: 'paris',
    title: 'Mulhouse → Paris centre (09:30 → 18:00)',
    distanceKm: 465,
    durationTollsMin: 300,
    durationNoTollsMin: 430,
    tollsNote: 'A36 / A5 (péages classiques France)',
    tollCostEur: '~38 €',
    borderCrossings: [],
    fuelTip: 'Dernière ligne droite vers Notre-Dame de Paris !',
    waypoints: [
      [47.7508, 7.3359],
      [47.64, 6.86],
      [47.87, 5.33],
      [48.3, 4.07],
      [48.853, 2.3499],
    ],
    color: '#6366f1',
    isReturn: true,
  },
];

export const TOTAL_DISTANCE_KM = ROUTE_LEGS.reduce((sum, l) => sum + l.distanceKm, 0);
export const TOTAL_COUNTRIES = 10;
export const ESTIMATED_TOLLS_TOTAL = '~218 € (dont 42 € vignette CH & 39+38 € A4/A5 FR)';

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, '0')}`;
}

export function getTodayPlan(now: Date = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const iso = `${y}-${m}-${d}`;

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
 */
export function getCurrentLegId(now: Date = new Date()): string | 'all' {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const iso = `${y}-${m}-${d}`;
  const hour = now.getHours();

  if (iso < TRIP_START_DATE || iso > TRIP_END_DATE) return 'all';

  if (iso === '2026-12-21') return hour < 11 ? 'leg-1' : 'leg-2';
  if (iso === '2026-12-22') {
    if (hour < 9) return 'leg-3';
    if (hour < 14) return 'leg-4';
    return 'leg-4b';
  }
  if (iso === '2026-12-24') return hour < 13 ? 'leg-5' : 'leg-5b';
  if (iso === '2026-12-26') return hour < 14 ? 'leg-6' : 'leg-7';
  if (iso === '2026-12-30') return hour < 14 ? 'leg-9' : 'leg-10';
  if (iso === '2027-01-01') return hour < 16 ? 'leg-11' : 'leg-12';
  if (iso === '2027-01-02') return hour < 16 ? 'leg-13' : 'leg-14';
  if (iso === '2027-01-03') return 'leg-15';

  const exactLeg = ROUTE_LEGS.find((l) => l.date === iso);
  if (exactLeg) return exactLeg.id;

  const nextLeg = ROUTE_LEGS.find((l) => l.date > iso);
  return nextLeg ? nextLeg.id : 'all';
}
