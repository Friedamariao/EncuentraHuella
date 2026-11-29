# Frontend Architecture

## Purpose

The EncuentraHuella frontend architecture provides a clear separation between:

- Structure
- Presentation
- Interaction
- Visual assets
- Documentation

The current prototype uses HTML, CSS and JavaScript without frameworks or a build process.

## Architecture layers

| Layer | Responsibility | Technology |
|---|---|---|
| Structure | Content and semantic markup | HTML |
| Presentation | Visual design and responsive layouts | CSS |
| Interaction | Mobile navigation and interface behavior | JavaScript |
| Visual assets | Icons and illustrations | SVG |
| Mock data | Demonstration content | Static HTML |
| Backend | Not implemented | Pending |

## Directory structure

```text
encuentrahuella/
│
├── index.html
│
├── pages/
│   ├── sightings.html
│   └── report.html
│
├── assets/
│   ├── icons/
│   │   ├── calendar.svg
│   │   ├── clock.svg
│   │   ├── favicon.svg
│   │   ├── map-pin.svg
│   │   ├── menu.svg
│   │   ├── paw.svg
│   │   ├── search.svg
│   │   ├── telegram.svg
│   │   └── upload.svg
│   │
│   └── images/
│       ├── home/
│       │   └── hero-animals.svg
│       └── sightings/
│           ├── sample-bird.svg
│           ├── sample-cat.svg
│           └── sample-dog.svg
│
├── css/
│   ├── main.css
│   │
│   ├── base/
│   │   ├── reset.css
│   │   ├── typography.css
│   │   └── variables.css
│   │
│   ├── layout/
│   │   ├── containers.css
│   │   ├── footer.css
│   │   ├── header.css
│   │   └── navigation.css
│   │
│   ├── components/
│   │   ├── buttons.css
│   │   ├── cards.css
│   │   ├── forms.css
│   │   └── tags.css
│   │
│   └── pages/
│       ├── home.css
│       ├── report.css
│       └── sightings.css
│
├── js/
│   ├── main.js
│   └── components/
│       └── mobile-menu.js
│
└── docs/
    ├── architecture.md
    ├── design-system.md
    ├── git-workflow.md
    └── setup.md