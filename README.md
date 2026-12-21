# 🎄 Road trip Europe — 21 déc. 2026 → 3 janv. 2027

Application web moderne, rapide et responsive (mobile & ordinateur) pour suivre notre road trip en famille à travers 8 pays d’Europe. Déployable directement sur **GitHub Pages** (`https://lvaman.github.io/vacances/`).

## ✨ Fonctionnalités

- **Carte interactive fluide (`/carte`)** : Leaflet + CartoDB Voyager, zoom/pinch tactile & trackpad, **frontières** des 8 pays (GeoJSON chargé à la demande), marqueurs avec drapeaux et halo animé sur l’étape du jour.
- **Trajets animés & péages** : Boutons rapides par étape (`J1 → J14`), animation de tracé fluide (`stroke-dashoffset`), option **Avec / Sans péages** mettant à jour instantanément les temps de route.
- **Zones essence GasBuddy-style (`/essence`)** : Overlay sur la carte + page dédiée basée sur notre tableau Notion, avec liens directs vers **Clever-Tanken (Kehl, 500 km)**, **ČeskýBenzín.cz (Tchéquie)** et les comparateurs officiels de chaque pays.
- **Fiches villes à la demande (`/:slug`)** : `/paris`, `/strasbourg`, `/kehl`, `/prague`, `/vienne`, `/budapest`, `/zagreb`, `/ljubljana`, `/venise`, `/milan` — photos chargées paresseusement depuis **Wikipédia** (avec cache `localStorage`).
- **Météo & historique (`/meteo`)** : Prévisions Open-Meteo gratuites (sans clé API) + température historique à la même date l’an dernier.
- **Plats locaux (`/gastronomie`)** : Spécialités filtrables par pays avec photos Wikipédia lazy-loadées.
- **Mini-guide de langues (`/langues`)** : Bonjour, au revoir, merci, prononciation phonétique et astuces d’écriture.
- **Conseils route & vignettes (`/tips`)** : Liens officiels pour les e-vignettes (CZ, AT, HU, SI), hiver, ZTL.
- **Album souvenirs (`/souvenirs`)** : Prêt pour brancher Google Photos partagé ou Firebase Auth + Storage (rien de privé n’est commité sur GitHub).
- **Confidentialité** : Aucune adresse personnelle — départ symbolique depuis **Notre-Dame de Paris (Île de la Cité)**.

## 🚀 Lancer en local

```bash
cd vacances
npm install
npm run dev
```

Ouvrez ensuite l’URL affichée (ex. `http://localhost:5173`).

## 🧪 Vérifier & builder

```bash
npm run typecheck
npm run build
npm run preview
```

## 🔐 Configuration Git & déploiement GitHub Pages

Le dépôt est configuré avec l’alias SSH `github-lvaman` et l’email privé GitHub noreply :

```bash
git config user.name "lvaman"
git config user.email "225920587+lvaman@users.noreply.github.com"
```

Pour publier :

```bash
git add -A
git commit -m "feat: initial road trip Europe web app"
git push -u origin main
```

Sur GitHub : **Settings → Pages → Source : GitHub Actions**. Le workflow `.github/workflows/deploy.yml` déploie automatiquement `dist/` à chaque push sur `main`.
