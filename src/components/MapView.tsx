import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import L from 'leaflet';
import {
  ChevronLeft,
  ChevronRight,
  Fuel,
  Globe,
  Navigation,
  Route,
  Clock,
  Sparkles,
  ExternalLink,
  Layers,
  X,
} from 'lucide-react';
import {
  CITIES,
  CITY_BY_ID,
  ROUTE_LEGS,
  TOTAL_DISTANCE_KM,
  formatDuration,
  getCurrentLegId,
  getTodayPlan,
} from '../data/tripCore';
import { FUEL_DATA, RATING_STYLES } from '../data/fuelData';
import type { RouteLeg } from '../types';

type BaseMapStyle = 'topo' | 'osm';

const BASEMAPS: Record<
  BaseMapStyle,
  { label: string; url: string; attribution: string; maxZoom: number }
> = {
  topo: {
    label: 'Clair',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Garmin, USGS, NGA, OpenStreetMap',
    maxZoom: 18,
  },
  osm: {
    label: 'Rues',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19,
  },
};

const COUNTRY_ISO_TO_CODE: Record<string, string> = {
  FRA: 'FR',
  DEU: 'DE',
  CZE: 'CZ',
  AUT: 'AT',
  SVK: 'SK',
  HUN: 'HU',
  HRV: 'HR',
  SVN: 'SI',
  ITA: 'IT',
  CHE: 'CH',
};

const FUEL_BY_CODE = Object.fromEntries(FUEL_DATA.map((f) => [f.countryCode, f]));

export default function MapView() {
  const navigate = useNavigate();
  const mapElRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const fuelLayerRef = useRef<L.LayerGroup | null>(null);
  const borderLayerRef = useRef<L.GeoJSON | null>(null);

  const [selectedLegId, setSelectedLegId] = useState<string | 'all'>(() => getCurrentLegId());
  const [basemap, setBasemap] = useState<BaseMapStyle>('topo');
  const [withTolls, setWithTolls] = useState(true);
  const [showFuelZones, setShowFuelZones] = useState(false);
  const [showBorders, setShowBorders] = useState(true);
  const [panelOpen, setPanelOpen] = useState(true);
  const [bordersLoaded, setBordersLoaded] = useState(false);

  const today = useMemo(() => getTodayPlan(), []);
  const activeCityIds = useMemo(() => new Set(today.activeCities.map((c) => c.id)), [today]);

  const selectedLeg: RouteLeg | null = useMemo(
    () => (selectedLegId === 'all' ? null : ROUTE_LEGS.find((l) => l.id === selectedLegId) ?? null),
    [selectedLegId]
  );

  const selectedIndex = useMemo(
    () => ROUTE_LEGS.findIndex((l) => l.id === selectedLegId),
    [selectedLegId]
  );

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return;

    const map = L.map(mapElRef.current, {
      center: [47.5, 11.2],
      zoom: 6,
      minZoom: 4,
      maxZoom: 16,
      zoomControl: false,
      scrollWheelZoom: true,
      tapHold: false,
      wheelDebounceTime: 40,
      wheelPxPerZoomLevel: 90,
      preferCanvas: false, // SVG allows crisp stroke-dashoffset animations!
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Keyless Esri WorldTopoMap basemap (zero API key, zero watermark)
    tileLayerRef.current = L.tileLayer(BASEMAPS.topo.url, {
      attribution: BASEMAPS.topo.attribution,
      maxZoom: BASEMAPS.topo.maxZoom,
    }).addTo(map);

    routeLayerRef.current = L.layerGroup().addTo(map);
    fuelLayerRef.current = L.layerGroup().addTo(map);

    // City markers
    CITIES.forEach((city) => {
      const isToday = activeCityIds.has(city.id);
      const size = city.role === 'passage' ? 28 : 34;

      const icon = L.divIcon({
        className: 'custom-city-marker',
        html: `
          <div style="position:relative;width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;">
            ${isToday ? '<span class="marker-pulse-ring"></span>' : ''}
            <div style="
              position:relative;
              width:${size}px;height:${size}px;border-radius:9999px;
              background:#ffffff;
              border:2.5px solid ${city.color};
              box-shadow:0 6px 16px rgba(15,23,42,0.22);
              display:flex;align-items:center;justify-content:center;
              font-size:${city.role === 'passage' ? 14 : 17}px;
              transition:transform 0.18s ease;
              cursor:pointer;
            " title="${city.name}">
              ${city.flag}
            </div>
          </div>
        `,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        popupAnchor: [0, -size / 2],
      });

      const marker = L.marker(city.coords, { icon }).addTo(map);

      const popupEl = document.createElement('div');
      popupEl.innerHTML = `
        <div style="padding:14px 16px;font-family:Inter,sans-serif;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
            <span style="font-size:15px;font-weight:700;color:#0f172a;">${city.flag} ${city.name}</span>
            <span style="font-size:11px;font-weight:600;color:#475569;background:#f1f5f9;padding:2px 7px;border-radius:9999px;">
              ${city.defaultTempC.min}°/${city.defaultTempC.max}°C
            </span>
          </div>
          <div style="font-size:11px;font-weight:600;color:#b45309;margin-bottom:6px;">${city.datesLabel}</div>
          <div style="font-size:12px;color:#475569;line-height:1.4;margin-bottom:10px;">${city.tagline}</div>
          <button type="button" data-city-slug="${city.slug}" style="
            width:100%;background:#0f172a;color:#fff;border:none;border-radius:10px;
            padding:8px 12px;font-size:12px;font-weight:600;cursor:pointer;
          ">
            Voir la fiche & à faire →
          </button>
        </div>
      `;

      const btn = popupEl.querySelector('button[data-city-slug]');
      if (btn) {
        btn.addEventListener('click', () => {
          navigate(`/${city.slug}`);
        });
      }

      marker.bindPopup(popupEl);
    });

    mapRef.current = map;

    // Fit full trip initially after mount
    const allBounds = L.latLngBounds(CITIES.map((c) => c.coords));
    map.fitBounds(allBounds, { padding: [55, 55], maxZoom: 6 });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [activeCityIds, navigate]);

  // Lazy-load lightweight country borders GeoJSON from public CDN (once)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (!showBorders) {
      if (borderLayerRef.current) {
        map.removeLayer(borderLayerRef.current);
      }
      return;
    }

    if (borderLayerRef.current) {
      borderLayerRef.current.addTo(map);
      borderLayerRef.current.bringToBack();
      return;
    }

    let cancelled = false;

    const mountGeoJson = (filtered: GeoJSON.FeatureCollection) => {
      if (cancelled || !mapRef.current) return;
      const layer = L.geoJSON(filtered, {
        interactive: false,
        style: (feature) => {
          const iso = String((feature as { id?: string })?.id || '');
          const code = COUNTRY_ISO_TO_CODE[iso];
          const fuel = code ? FUEL_BY_CODE[code] : undefined;
          const style = fuel ? RATING_STYLES[fuel.rating] : null;
          return {
            color: showFuelZones && style ? style.border : '#334155',
            weight: showFuelZones ? 2.2 : 1.4,
            opacity: 0.65,
            dashArray: showFuelZones ? undefined : '4 4',
            fillColor: showFuelZones && style ? style.fill : '#f59e0b',
            fillOpacity: showFuelZones ? 0.18 : 0.04,
          };
        },
      }).addTo(mapRef.current);

      layer.bringToBack();
      borderLayerRef.current = layer;
      setBordersLoaded(true);
    };

    // Load our bundled 8-country GeoJSON directly from the repo (~1.9 kB gzipped, instant!)
    fetch(`${import.meta.env.BASE_URL}europe-borders.geojson`)
      .then((res) => (res.ok ? res.json() : null))
      .then((geojson: GeoJSON.FeatureCollection | null) => {
        if (cancelled || !geojson?.features) return;
        mountGeoJson(geojson);
      })
      .catch(() => {
        // Silently skip if unavailable
      });

    return () => {
      cancelled = true;
    };
  }, [showBorders, showFuelZones]);

  // Switch basemap tiles (Esri WorldTopoMap vs OpenStreetMap)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const cfg = BASEMAPS[basemap];
    tileLayerRef.current = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
    }).addTo(map);
    tileLayerRef.current.bringToBack();
  }, [basemap]);

  // Update border styling when fuel zones toggle changes
  useEffect(() => {
    if (!borderLayerRef.current) return;
    borderLayerRef.current.setStyle((feature) => {
      const iso = String((feature as { id?: string })?.id || '');
      const code = COUNTRY_ISO_TO_CODE[iso];
      const fuel = code ? FUEL_BY_CODE[code] : undefined;
      const style = fuel ? RATING_STYLES[fuel.rating] : null;
      return {
        color: showFuelZones && style ? style.border : '#334155',
        weight: showFuelZones ? 2.2 : 1.4,
        opacity: 0.65,
        dashArray: showFuelZones ? undefined : '4 4',
        fillColor: showFuelZones && style ? style.fill : '#f59e0b',
        fillOpacity: showFuelZones ? 0.2 : 0.04,
      };
    });
  }, [showFuelZones, bordersLoaded]);

  // Render GasBuddy-style fuel zone circles when enabled
  useEffect(() => {
    const group = fuelLayerRef.current;
    if (!group) return;
    group.clearLayers();
    if (!showFuelZones) return;

    FUEL_DATA.forEach((f) => {
      const st = RATING_STYLES[f.rating];
      L.circle(f.zoneCenter, {
        radius: f.zoneRadiusKm * 1000,
        color: st.border,
        weight: 1.5,
        opacity: 0.5,
        fillColor: st.fill,
        fillOpacity: 0.14,
        interactive: false,
      }).addTo(group);

      const pill = L.divIcon({
        className: 'custom-city-marker',
        html: `
          <div style="
            display:inline-flex;align-items:center;gap:4px;
            background:#ffffff;border:1.5px solid ${st.border};
            color:#0f172a;border-radius:9999px;padding:2px 8px;
            font-size:11px;font-weight:700;white-space:nowrap;
            box-shadow:0 4px 12px rgba(15,23,42,0.16);
          ">
            <span>${f.flag}</span>
            <span>${f.sp95EurPerL.toFixed(2).replace('.', ',')} €</span>
          </div>
        `,
        iconSize: [0, 0],
        iconAnchor: [38, 12],
      });
      L.marker(f.zoneCenter, { icon: pill, interactive: false }).addTo(group);
    });
  }, [showFuelZones]);

  // Draw & animate selected route(s)
  useEffect(() => {
    const map = mapRef.current;
    const group = routeLayerRef.current;
    if (!map || !group) return;
    group.clearLayers();

    // Always draw faint full route background so the loop stays readable
    ROUTE_LEGS.forEach((leg) => {
      L.polyline(leg.waypoints, {
        color: '#94a3b8',
        weight: 3,
        opacity: selectedLegId === 'all' ? 0.25 : 0.42,
        dashArray: leg.isReturn ? '6 6' : undefined,
        interactive: true,
      })
        .on('click', () => setSelectedLegId(leg.id))
        .addTo(group);
    });

    const legsToHighlight = selectedLegId === 'all' ? ROUTE_LEGS : selectedLeg ? [selectedLeg] : [];

    legsToHighlight.forEach((leg) => {
      // Glow outline
      L.polyline(leg.waypoints, {
        color: '#ffffff',
        weight: 8,
        opacity: 0.78,
        lineCap: 'round',
        lineJoin: 'round',
        interactive: false,
      }).addTo(group);

      // Animated crisp route line
      L.polyline(leg.waypoints, {
        color: leg.color,
        weight: 4.5,
        opacity: 0.95,
        lineCap: 'round',
        lineJoin: 'round',
        className: 'route-animated',
        interactive: true,
      })
        .on('click', () => setSelectedLegId(leg.id))
        .addTo(group);

      // Subtle directional flow dashed overlay
      L.polyline(leg.waypoints, {
        color: '#ffffff',
        weight: 2,
        opacity: 0.75,
        className: 'route-flow',
        interactive: false,
      }).addTo(group);
    });

    // Smooth camera animation
    if (selectedLegId === 'all') {
      const bounds = L.latLngBounds(CITIES.map((c) => c.coords));
      map.flyToBounds(bounds, { padding: [55, 55], duration: 0.75, maxZoom: 6 });
    } else if (selectedLeg) {
      const bounds = L.latLngBounds(selectedLeg.waypoints);
      map.flyToBounds(bounds, {
        paddingTopLeft: [40, 80],
        paddingBottomRight: [40, panelOpen ? 190 : 70],
        duration: 0.75,
        maxZoom: 8,
      });
    }
  }, [selectedLegId, selectedLeg, panelOpen]);

  const totalDurationMin = useMemo(
    () =>
      ROUTE_LEGS.reduce(
        (sum, l) => sum + (withTolls ? l.durationTollsMin : l.durationNoTollsMin),
        0
      ),
    [withTolls]
  );

  const goPrev = () => {
    if (selectedLegId === 'all') return setSelectedLegId(ROUTE_LEGS[ROUTE_LEGS.length - 1].id);
    const prev = (selectedIndex - 1 + ROUTE_LEGS.length) % ROUTE_LEGS.length;
    setSelectedLegId(ROUTE_LEGS[prev].id);
  };

  const goNext = () => {
    if (selectedLegId === 'all') return setSelectedLegId(ROUTE_LEGS[0].id);
    const next = (selectedIndex + 1) % ROUTE_LEGS.length;
    setSelectedLegId(ROUTE_LEGS[next].id);
  };

  return (
    <div className="relative flex h-[calc(100vh-3.5rem)] w-full flex-col overflow-hidden bg-slate-200">
      {/* Map canvas */}
      <div ref={mapElRef} className="h-full w-full" />

      {/* Top floating bar: Today's plan + quick toggles */}
      <div className="pointer-events-none absolute left-3 right-3 top-3 z-[400] flex flex-wrap items-start justify-between gap-2">
        <div className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-white/70 bg-white/92 px-3 py-2 shadow-lg backdrop-blur-md">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <div className="text-[11px] font-bold uppercase tracking-wide text-amber-700">
              {today.status === 'active'
                ? `Aujourd’hui · Jour ${today.dayNumber}`
                : today.status === 'upcoming'
                ? `Départ dans ${today.countdownDays} j`
                : 'Souvenirs du voyage'}
            </div>
            <div className="text-xs font-semibold text-slate-900">
              {selectedLeg && today.status === 'active'
                ? `${selectedLeg.title} (${selectedLeg.dateLabel})`
                : today.legsToday[0]
                ? `${today.legsToday[0].title} (${today.legsToday[0].dateLabel})`
                : `${TOTAL_DISTANCE_KM.toLocaleString('fr-FR')} km · 10 pays`}
            </div>
          </div>
        </div>

        {/* Toggle pills */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setWithTolls((v) => !v)}
            className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold shadow-md backdrop-blur-md transition active:scale-[0.97] ${
              withTolls
                ? 'bg-slate-900 text-white'
                : 'border border-white/80 bg-white/92 text-slate-700 hover:bg-white'
            }`}
            title="Afficher les temps avec ou sans péages"
          >
            <Clock className="h-3.5 w-3.5 text-amber-400" />
            <span>{withTolls ? 'Avec péages' : 'Sans péages'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowFuelZones((v) => !v)}
            className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold shadow-md backdrop-blur-md transition active:scale-[0.97] ${
              showFuelZones
                ? 'bg-emerald-600 text-white'
                : 'border border-white/80 bg-white/92 text-slate-700 hover:bg-white'
            }`}
            title="Zones de prix SP95"
          >
            <Fuel className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Zones essence</span>
            <span className="sm:hidden">Essence</span>
          </button>

          <button
            type="button"
            onClick={() => setShowBorders((v) => !v)}
            className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold shadow-md backdrop-blur-md transition active:scale-[0.97] ${
              showBorders
                ? 'bg-indigo-600 text-white'
                : 'border border-white/80 bg-white/92 text-slate-700 hover:bg-white'
            }`}
            title="Afficher/masquer les frontières"
          >
            <Globe className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Frontières</span>
          </button>

          <button
            type="button"
            onClick={() => setBasemap((b) => (b === 'topo' ? 'osm' : 'topo'))}
            className="flex items-center gap-1.5 rounded-xl border border-white/80 bg-white/92 px-2.5 py-2 text-xs font-semibold text-slate-700 shadow-md backdrop-blur-md transition hover:bg-white active:scale-[0.97]"
            title="Changer le fond de carte (Clair / Rues OSM)"
          >
            <Layers className="h-3.5 w-3.5 text-slate-600" />
            <span>{basemap === 'topo' ? 'Clair' : 'Rues'}</span>
          </button>
        </div>
      </div>

      {/* Reopen panel button if collapsed */}
      {!panelOpen && (
        <button
          type="button"
          onClick={() => setPanelOpen(true)}
          className="safe-bottom absolute bottom-4 left-3 z-[400] flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xl transition hover:bg-slate-800"
        >
          <Layers className="h-4 w-4 text-amber-300" />
          Trajets & étapes
        </button>
      )}

      {/* Bottom sleek interactive route drawer (mobile & desktop friendly) */}
      {panelOpen && (
        <div className="safe-bottom animate-panel-in pointer-events-none absolute bottom-3 left-3 right-3 z-[400] flex justify-start">
          <div className="pointer-events-auto w-full max-w-xl rounded-2xl border border-white/75 bg-white/94 p-3 shadow-2xl backdrop-blur-xl sm:p-4">
            {/* Horizontal quick leg selector chips */}
            <div className="no-scrollbar mb-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5">
              <button
                type="button"
                onClick={() => setSelectedLegId('all')}
                className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                  selectedLegId === 'all'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Tout ({TOTAL_DISTANCE_KM.toLocaleString('fr-FR')} km)
              </button>
              {ROUTE_LEGS.map((leg) => {
                const active = leg.id === selectedLegId;
                const from = CITY_BY_ID[leg.fromId];
                const to = CITY_BY_ID[leg.toId];
                return (
                  <button
                    key={leg.id}
                    type="button"
                    onClick={() => setSelectedLegId(leg.id)}
                    className={`flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                      active
                        ? 'text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                    style={active ? { backgroundColor: leg.color } : undefined}
                  >
                    <span>J{leg.dayNumber}</span>
                    <span>{from.flag}</span>
                    <span className="opacity-70">→</span>
                    <span>{to.flag}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                className="ml-auto shrink-0 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Réduire le panneau"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Active leg card */}
            {selectedLeg ? (
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className="rounded-md px-1.5 py-0.5 text-[10px] font-bold text-white"
                      style={{ backgroundColor: selectedLeg.color }}
                    >
                      J{selectedLeg.dayNumber} · {selectedLeg.dateLabel}
                    </span>
                    {selectedLeg.isSpecialDay && (
                      <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                        {selectedLeg.isSpecialDay}
                      </span>
                    )}
                    {selectedLeg.borderCrossings.map((b) => (
                      <span
                        key={b}
                        className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                  <h2 className="mt-1 truncate text-sm font-bold text-slate-900 sm:text-base">
                    {selectedLeg.title}
                  </h2>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                      <Route className="h-3.5 w-3.5 text-slate-400" />
                      {selectedLeg.distanceKm} km
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                      <Clock className="h-3.5 w-3.5 text-amber-600" />
                      {formatDuration(
                        withTolls ? selectedLeg.durationTollsMin : selectedLeg.durationNoTollsMin
                      )}
                      <span className="font-normal text-slate-400">
                        ({withTolls ? 'péages' : 'sans péage'})
                      </span>
                    </span>
                    <span className="hidden text-[11px] text-slate-500 sm:inline">
                      {selectedLeg.tollsNote}
                    </span>
                    {selectedLeg.tollCostEur && (
                      <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                        Péage : {selectedLeg.tollCostEur}
                      </span>
                    )}
                  </div>
                  {selectedLeg.fuelTip && (
                    <div className="mt-1.5 flex items-center gap-1.5 rounded-lg bg-emerald-50/90 px-2 py-1 text-[11px] font-medium text-emerald-800">
                      <Fuel className="h-3 w-3 shrink-0" />
                      <span className="truncate">{selectedLeg.fuelTip}</span>
                    </div>
                  )}
                </div>

                {/* Prev / Next + City detail link */}
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 active:scale-95"
                      aria-label="Trajet précédent"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-white transition hover:bg-slate-800 active:scale-95"
                      aria-label="Trajet suivant"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                  <Link
                    to={`/${CITY_BY_ID[selectedLeg.toId].slug}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900 transition hover:bg-amber-100"
                  >
                    <Navigation className="h-3 w-3" />
                    {CITY_BY_ID[selectedLeg.toId].name.split(' ')[0]}
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Boucle complète · 10 pays d’Europe
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {TOTAL_DISTANCE_KM.toLocaleString('fr-FR')} km au total · ~
                    {formatDuration(totalDurationMin)} de route ({withTolls ? 'avec' : 'sans'} péages)
                  </p>
                </div>
                <Link
                  to="/programme"
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
                >
                  Programme
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
