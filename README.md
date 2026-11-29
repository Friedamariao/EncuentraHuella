# EncuentraHuella

EncuentraHuella is a community-driven web platform designed to centralize reports of animals that have been seen or found.

Its purpose is to help people search for a lost pet by reviewing sighting reports within a selected location and radius.

## Project status

The current version is a semi-functional demo that runs entirely in the browser and can be hosted as a static site (GitHub Pages).

There is no backend or database. The sample reports live in `js/data/reports-store.js`, and the reports added from the form are kept in the browser's `localStorage`, so each visitor only sees their own data. The "Restablecer demo" button on the sightings page restores the sample reports.

The map uses Leaflet with OpenStreetMap tiles (no API key required). Leaflet is included in `js/lib/leaflet/`.

Because the scripts are ES modules, the project must be served over HTTP (GitHub Pages or the VS Code Live Server extension), not opened directly as a `file://` page.

## Current features

- Responsive homepage
- Desktop and mobile navigation
- Visual sighting search interface
- Location and search radius controls
- Fictional animal sighting reports
- Simulated sighting map
- Sighting report form
- Visual photograph upload area
- Reusable SVG icons and illustrations
- Responsive layouts
- Site favicon

## Pending features

- Backend integration
- Database persistence
- Real report submission
- Photograph upload and storage
- Geolocation
- Geographic radius calculations
- Interactive map integration
- Telegram notifications
- Server-side validation
- Report management

## Technologies

- HTML5
- CSS3
- JavaScript
- Git
- GitHub

The frontend does not use frameworks, package managers or build tools.

## Project structure

```text
encuentrahuella/
├── assets/
│   ├── icons/
│   └── images/
├── css/
│   ├── base/
│   ├── components/
│   ├── layout/
│   └── pages/
├── docs/
├── js/
│   └── components/
├── pages/
│   ├── report.html
│   └── sightings.html
├── index.html
└── README.md