import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { Attraction, CitySummary } from '../types';
import { fetchWikiSummary } from '../utils/wikiApi';

interface CityMiniMapProps {
  city: CitySummary;
  attractions: Attraction[];
}

const CATEGORY_META: Record<
  Attraction['category'],
  { emoji: string; color: string; bg: string }
> = {
  Monument: { emoji: '🏛️', color: '#1d4ed8', bg: '#dbeafe' },
  Noël: { emoji: '🎄', color: '#b45309', bg: '#fef3c7' },
  Culture: { emoji: '🎭', color: '#7c3aed', bg: '#ede9fe' },
  Balade: { emoji: '🚶', color: '#047857', bg: '#d1fae5' },
  Détente: { emoji: '♨️', color: '#0e7490', bg: '#cffafe' },
  Quartier: { emoji: '🏘️', color: '#475569', bg: '#f1f5f9' },
  'Café / Resto': { emoji: '☕', color: '#be123c', bg: '#ffe4e6' },
};

export default function CityMiniMap({ city, attractions }: CityMiniMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  const mapped = attractions.filter((a): a is Attraction & { coords: [number, number] } =>
    Boolean(a.coords)
  );

  useEffect(() => {
    if (!containerRef.current) return;
    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    const map = L.map(containerRef.current, {
      center: city.coords,
      zoom: 14,
      zoomControl: false,
      scrollWheelZoom: false,
      tapHold: false,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Detailed keyless OSM map so streets, rivers, islands (like Grande Île Strasbourg) are crystal clear!
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    const boundsPts: [number, number][] = [city.coords];

    // City center reference pin
    L.circleMarker(city.coords, {
      radius: 7,
      color: '#ffffff',
      weight: 2.5,
      fillColor: city.color,
      fillOpacity: 1,
    })
      .bindPopup(
        `<div style="padding:10px 12px;font-family:Inter,sans-serif;font-size:12px;"><strong>${city.flag} Centre — ${city.name}</strong></div>`
      )
      .addTo(map);

    const markerEls: { id: string; el: HTMLElement; wikiTitle: string }[] = [];

    mapped.forEach((spot, idx) => {
      boundsPts.push(spot.coords);
      const meta = CATEGORY_META[spot.category];
      const shortName =
        spot.name.length > 22 ? `${spot.name.slice(0, 20).trim()}…` : spot.name;
      const domId = `spot-circle-${city.slug}-${idx}`;

      const icon = L.divIcon({
        className: 'custom-city-marker',
        html: `
          <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-50%);cursor:pointer;">
            <div id="${domId}" style="
              width:40px;height:40px;border-radius:9999px;
              background:${meta.bg};
              border:2.5px solid ${meta.color};
              box-shadow:0 6px 14px rgba(15,23,42,0.25);
              display:flex;align-items:center;justify-content:center;
              overflow:hidden;font-size:18px;
              background-size:cover;background-position:center;
            ">
              ${meta.emoji}
            </div>
            <span style="
              margin-top:3px;
              background:rgba(255,255,255,0.94);
              color:#0f172a;
              border:1px solid rgba(15,23,42,0.12);
              border-radius:9999px;
              padding:1px 7px;
              font-size:10px;
              font-weight:700;
              white-space:nowrap;
              box-shadow:0 2px 6px rgba(15,23,42,0.14);
            ">${shortName}</span>
          </div>
        `,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      const popupHtml = `
        <div style="padding:12px 14px;font-family:Inter,sans-serif;max-width:220px;">
          <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:${meta.color};margin-bottom:2px;">
            ${meta.emoji} ${spot.category} · ${spot.duration}
          </div>
          <div style="font-size:13px;font-weight:700;color:#0f172a;margin-bottom:4px;">${spot.name}</div>
          <div style="font-size:11px;color:#475569;line-height:1.4;margin-bottom:8px;">${spot.tip}</div>
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            spot.mapsQuery
          )}" target="_blank" rel="noopener noreferrer" style="
            display:inline-block;background:#0f172a;color:#fff;text-decoration:none;
            padding:5px 10px;border-radius:8px;font-size:11px;font-weight:600;
          ">Itinéraire Maps →</a>
        </div>
      `;

      L.marker(spot.coords, { icon }).bindPopup(popupHtml).addTo(map);
      markerEls.push({ id: domId, el: document.createElement('div'), wikiTitle: spot.wikiTitle });
    });

    if (boundsPts.length > 1) {
      map.fitBounds(L.latLngBounds(boundsPts), { padding: [46, 46], maxZoom: 15 });
    }

    // Lazily swap emoji circle for real Wikipedia thumbnail photo!
    let cancelled = false;
    markerEls.forEach(({ id, wikiTitle }) => {
      fetchWikiSummary(wikiTitle).then((summary) => {
        if (cancelled || !summary?.thumbnail) return;
        const circle = document.getElementById(id);
        if (circle) {
          circle.style.backgroundImage = `url('${summary.thumbnail}')`;
          circle.textContent = '';
        }
      });
    });

    mapRef.current = map;

    return () => {
      cancelled = true;
      map.remove();
      mapRef.current = null;
    };
  }, [city, attractions]);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
        <span className="text-xs font-bold text-slate-900">
          Plan interactif — {city.flag} {city.name} ({mapped.length} lieux repérés)
        </span>
        <span className="text-[10px] font-medium text-slate-500">
          Touchez un cercle pour le détail
        </span>
      </div>
      <div ref={containerRef} className="h-[340px] w-full sm:h-[400px]" />
    </div>
  );
}
