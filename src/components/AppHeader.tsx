import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Map,
  CalendarRange,
  Fuel,
  CloudSnow,
  UtensilsCrossed,
  Languages,
  Lightbulb,
  Camera,
  Menu,
  X,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { CITIES, TRIP_TITLE, getTodayPlan } from '../data/tripCore';

const NAV_ITEMS = [
  { to: '/carte', label: 'Carte', icon: Map, desc: 'Itinéraire & trajets animés' },
  { to: '/programme', label: 'Programme', icon: CalendarRange, desc: '14 jours, péages & étapes' },
  { to: '/essence', label: 'Essence', icon: Fuel, desc: 'Zones SP95, Kehl & Tchéquie' },
  { to: '/meteo', label: 'Météo', icon: CloudSnow, desc: 'Prévisions & historique' },
  { to: '/gastronomie', label: 'Plats locaux', icon: UtensilsCrossed, desc: 'Spécialités par pays' },
  { to: '/langues', label: 'Langues', icon: Languages, desc: 'Bonjour, merci & prononciation' },
  { to: '/tips', label: 'Conseils', icon: Lightbulb, desc: 'Vignettes, frontières & hiver' },
  { to: '/souvenirs', label: 'Souvenirs', icon: Camera, desc: 'Journal & photos privées' },
];

export default function AppHeader() {
  const [open, setOpen] = useState(false);
  const [citiesOpen, setCitiesOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const today = getTodayPlan();

  useEffect(() => {
    setOpen(false);
    setCitiesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const currentItem =
    NAV_ITEMS.find((i) => location.pathname === i.to) ??
    (location.pathname === '/' ? NAV_ITEMS[0] : null);

  return (
    <header className="sticky top-0 z-[1100] h-14 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-3 sm:px-5">
        {/* Brand */}
        <Link
          to="/carte"
          className="flex min-w-0 items-center gap-2.5 rounded-xl py-1 pr-2 transition hover:bg-slate-100/80"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 to-amber-700 text-sm text-amber-200 shadow-sm">
            🎄
          </span>
          <div className="min-w-0 leading-tight">
            <div className="truncate text-sm font-bold tracking-tight text-slate-900">
              {TRIP_TITLE}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
              <span>21 déc. → 3 janv.</span>
              {today.countdownDays > 0 && today.status === 'active' && (
                <span className="hidden rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 sm:inline">
                  J{today.dayNumber} · Noël J-{today.countdownDays}
                </span>
              )}
            </div>
          </div>
        </Link>

        {/* Desktop quick links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.slice(0, 6).map((item) => {
            const Icon = item.icon;
            const active =
              location.pathname === item.to ||
              (item.to === '/carte' && location.pathname === '/');
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Dropdown Menu Button */}
        <div className="relative flex items-center gap-2" ref={menuRef}>
          {currentItem && location.pathname !== '/carte' && location.pathname !== '/' && (
            <Link
              to="/carte"
              className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 sm:flex"
            >
              <Map className="h-3.5 w-3.5 text-amber-600" />
              Carte
            </Link>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Ouvrir le menu de navigation"
            className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.98]"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Menu</span>
          </button>

          {open && (
            <div className="animate-panel-in fixed right-3 left-3 top-[3.75rem] z-[1200] max-h-[calc(100dvh-4.75rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl sm:left-auto sm:w-[340px]">
              <div className="border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <Sparkles className="h-3 w-3 text-amber-500" />
                  Navigation rapide
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5 p-2.5">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active =
                    location.pathname === item.to ||
                    (item.to === '/carte' && location.pathname === '/');
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex flex-col gap-0.5 rounded-xl p-2.5 transition ${
                        active
                          ? 'bg-slate-900 text-white shadow-sm'
                          : 'bg-slate-50/70 text-slate-800 hover:bg-amber-50'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <Icon className={`h-3.5 w-3.5 ${active ? 'text-amber-300' : 'text-amber-600'}`} />
                        <span className="text-xs font-semibold">{item.label}</span>
                      </div>
                      <span
                        className={`text-[10px] leading-tight ${
                          active ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {item.desc}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="border-t border-slate-100 px-2.5 pb-2.5 pt-1.5">
                <button
                  type="button"
                  onClick={() => setCitiesOpen((v) => !v)}
                  className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  <span>Villes & étapes ({CITIES.length})</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${citiesOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {citiesOpen && (
                  <div className="mt-1 max-h-52 space-y-0.5 overflow-y-auto px-1">
                    {CITIES.map((city) => (
                      <Link
                        key={city.id}
                        to={`/${city.slug}`}
                        className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs text-slate-700 transition hover:bg-slate-100"
                      >
                        <span className="flex items-center gap-2 font-medium">
                          <span>{city.flag}</span>
                          {city.name}
                        </span>
                        <span className="text-[10px] text-slate-400">{city.datesLabel}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
