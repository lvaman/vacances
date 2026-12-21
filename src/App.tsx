import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AppHeader from './components/AppHeader';
import MapView from './components/MapView';

// Lazy-loaded pages: nothing extra is downloaded when the user is just viewing /carte
const ProgrammePage = lazy(() => import('./pages/ProgrammePage'));
const FuelPage = lazy(() => import('./pages/FuelPage'));
const WeatherPage = lazy(() => import('./pages/WeatherPage'));
const GastronomyPage = lazy(() => import('./pages/GastronomyPage'));
const LanguagesPage = lazy(() => import('./pages/LanguagesPage'));
const TipsPage = lazy(() => import('./pages/TipsPage'));
const MemoriesPage = lazy(() => import('./pages/MemoriesPage'));
const CityDetailPage = lazy(() => import('./pages/CityDetailPage'));

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-8">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-200 border-t-slate-900" />
        <span className="text-xs font-semibold text-slate-600">Chargement…</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="flex min-h-full flex-col bg-slate-50">
        <AppHeader />
        <div className="flex-1">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<MapView />} />
              <Route path="/carte" element={<MapView />} />
              <Route path="/programme" element={<ProgrammePage />} />
              <Route path="/essence" element={<FuelPage />} />
              <Route path="/meteo" element={<WeatherPage />} />
              <Route path="/gastronomie" element={<GastronomyPage />} />
              <Route path="/langues" element={<LanguagesPage />} />
              <Route path="/tips" element={<TipsPage />} />
              <Route path="/souvenirs" element={<MemoriesPage />} />
              {/* City slugs: e.g. /vienne, /prague, /budapest, /strasbourg, etc. */}
              <Route path="/:slug" element={<CityDetailPage />} />
              <Route path="*" element={<Navigate to="/carte" replace />} />
            </Routes>
          </Suspense>
        </div>
      </div>
    </BrowserRouter>
  );
}
