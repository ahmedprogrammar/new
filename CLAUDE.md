# CLAUDE.md — Smart Visitor Guide (دليل الزائر الذكي)

## Project Overview

A React + TypeScript single-page application serving as a smart digital guide for visitors to Iraq's holy shrines (Al-Najaf, Karbala, Al-Kadhimiyyah, Samarra). The app provides real-time crowd monitoring, service location mapping, an AI chatbot, emergency SOS, religious content browsing, and multi-language support (Arabic, Farsi, English).

## Tech Stack

- **Framework:** React 19 with TypeScript
- **Build tool:** Vite 6.2.0
- **Styling:** Tailwind CSS (loaded via CDN in `index.html`)
- **AI Integration:** Google Gemini API (`@google/genai`)
- **Mapping:** Leaflet.js (CSS via CDN, JS via importmap)
- **Charts:** Recharts
- **Icons:** lucide-react
- **Fonts:** Google Fonts — Noto Kufi Arabic (body), Amiri (serif/ritual text)

## Quick Start

```bash
npm install
# Set GEMINI_API_KEY in .env.local
npm run dev       # Dev server on http://localhost:3000
npm run build     # Production build to dist/
npm run preview   # Preview production build
```

## Project Structure

```
.
├── index.html                  # HTML entry — CDN imports (Tailwind, Leaflet CSS, fonts, importmap)
├── index.tsx                   # React DOM mount point (StrictMode)
├── App.tsx                     # Root component — tab routing, global state
├── types.ts                    # Shared TypeScript types and enums
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript config (ES2022, react-jsx, bundler resolution)
├── vite.config.ts              # Vite config (port 3000, path alias @/*, env injection)
├── .env.local                  # GEMINI_API_KEY (not committed — listed in .gitignore via *.local)
├── metadata.json               # App metadata (name, description, geolocation permission)
├── components/
│   ├── Layout.tsx              # Shell: header, bottom nav, SOS modal, language toggle
│   ├── Dashboard.tsx           # Home tab: crowd stats, alerts, visitor profile selector
│   ├── ServicesMap.tsx          # Map tab: Leaflet map with service markers and geofencing
│   ├── AtabaServices.tsx       # Services tab: comprehensive service directory (largest component)
│   ├── Favorites.tsx           # Favorites tab: saved services via LocalStorage
│   ├── Rituals.tsx             # Rituals tab: prayers/duas with reader UI
│   └── ChatAssistant.tsx       # Chat tab: AI assistant powered by Gemini
├── services/
│   └── geminiService.ts        # Gemini API wrapper (system prompt, conversation history)
└── utils/
    └── translations.ts         # i18n strings for ar/fa/en
```

## Architecture & Key Patterns

### Component Hierarchy

```
App (global state: activeTab, visitorType, millionMode, language)
└── Layout (navigation, SOS modal, language switcher)
    └── [active tab component]
        ├── Dashboard
        ├── ServicesMap
        ├── AtabaServices
        ├── Favorites
        ├── Rituals
        └── ChatAssistant
```

### State Management

- **No global state library** — all state lives in `App.tsx` and is passed via props
- `activeTab` (string) — controls which tab component renders
- `visitorType` (VisitorProfile) — `'general' | 'elderly' | 'family' | 'special'`
- `millionMode` (boolean) — emergency/peak visitor mode toggle
- `language` (Language) — `'ar' | 'fa' | 'en'`
- **LocalStorage** is used for favorites persistence (key: `saved_ataba_services`)

### Routing

Tab-based routing via `activeTab` state in `App.tsx` — no router library. Tabs: `home`, `map`, `services`, `favorites`, `rituals`, `chat`. In `millionMode`, `rituals` and `chat` tabs are hidden.

### Internationalization

- Translations centralized in `utils/translations.ts` as a nested object keyed by language code
- Access pattern: `const t = translations[language];` then `t.appTitle`, `t.profiles.general`, `t.tabs.command`, etc.
- RTL/LTR is set dynamically on `<html>` via `document.documentElement.dir` in `App.tsx`
- Arabic and Farsi are RTL; English is LTR

### Type System

All shared types are in `types.ts`:
- `ServiceType` enum — Arabic string values (`'طبي'`, `'توزيع طعام'`, etc.)
- `VisitorProfile` type — `'general' | 'elderly' | 'family' | 'special'`
- `Language` type — `'ar' | 'fa' | 'en'`
- `ServiceLocation` interface — id, name, type, lat/lng, description, status, optional phone/isMobile/heading
- Service status values are Arabic strings: `'نشط'` (active), `'مزدحم'` (crowded), `'مغلق'` (closed)
- `Announcement`, `ChatMessage`, `Ritual` interfaces

### Styling Conventions

- Tailwind CSS utility classes throughout — no CSS modules or styled-components
- Color theme: emerald/green tones for normal mode; red tones for millionMode (emergency)
- Responsive: mobile-first, `max-w-2xl mx-auto` container in `App.tsx`
- Custom Leaflet marker styles defined in `index.html` `<style>` block
- Arabic serif font via `.font-amiri` class (defined in `index.html`)

### AI Service

- `services/geminiService.ts` wraps the Google Gemini API
- Model: `gemini-3-flash-preview`
- System prompt is in Arabic, instructing the AI to act as a shrine visitor assistant
- Conversation history is passed for multi-turn context
- Temperature: 0.7
- API key injected via Vite's `define` from `process.env.GEMINI_API_KEY` / `process.env.API_KEY`

### Module System

- ES Modules (`"type": "module"` in package.json)
- Import map in `index.html` resolves `react`, `react-dom`, `@google/genai`, `lucide-react`, `recharts`, `leaflet` from `esm.sh` CDN
- Path alias: `@/*` maps to project root (configured in both `tsconfig.json` and `vite.config.ts`)

## Development Conventions

### Component Patterns

- Functional components with `React.FC` or `React.FC<PropsInterface>`
- Props interfaces defined inline above each component (e.g., `interface LayoutProps`)
- Hooks: `useState`, `useEffect`, `useRef`, `useMemo` — no custom hooks
- Event handling via inline arrow functions
- Conditional rendering based on `visitorType`, `millionMode`, and `language`

### File Organization

- One component per file in `components/`
- Service layer in `services/` (currently only Gemini integration)
- Utility modules in `utils/` (currently only translations)
- Shared types in root `types.ts`

### Naming

- Components: PascalCase files and exports (`Dashboard.tsx`, `ServicesMap.tsx`)
- Types/Interfaces: PascalCase (`ServiceLocation`, `VisitorProfile`)
- Enums: PascalCase with UPPER_CASE members (`ServiceType.MEDICAL`)
- Variables/functions: camelCase
- Translation keys: camelCase with nested objects for grouped items

### Data

- Mock/hardcoded data is embedded directly in component files (service locations in `ServicesMap.tsx`, rituals in `Rituals.tsx`, events in `Dashboard.tsx`)
- No external API calls besides Gemini — all map data, services, and content are static

## Environment Variables

| Variable | Purpose | Set In |
|----------|---------|--------|
| `GEMINI_API_KEY` | Google Gemini API key | `.env.local` |

Vite exposes it as both `process.env.API_KEY` and `process.env.GEMINI_API_KEY` via the `define` config.

## Build & Configuration

### TypeScript (`tsconfig.json`)

- Target: ES2022, Module: ESNext
- JSX: `react-jsx` (automatic runtime)
- Module resolution: `bundler`
- `noEmit: true` — Vite handles compilation
- `skipLibCheck: true`
- Path alias: `@/*` -> `./*`

### Vite (`vite.config.ts`)

- React plugin enabled
- Dev server: port 3000, host 0.0.0.0
- Environment variable injection for Gemini API key
- Path alias resolution matching tsconfig

## Known Constraints

- No test framework is configured — no tests exist
- No linter or formatter configuration (no ESLint, Prettier)
- No CI/CD pipeline
- No router library — navigation is tab-state driven
- No global state management library (no Redux, Zustand, Context API)
- Large component files: `AtabaServices.tsx` (~98KB) and `Dashboard.tsx` (~26KB) contain significant amounts of inline data
- Tailwind CSS is loaded via CDN `<script>` tag, not as a PostCSS plugin
- Dependencies are also loaded via CDN importmap in `index.html` for dev/preview

## Important Notes for AI Assistants

1. **Arabic content is dominant** — most UI strings, enum values, status fields, and mock data are in Arabic. Do not translate or alter Arabic content unless explicitly asked.
2. **The `.env.local` file is gitignored** — never commit API keys. The placeholder value `PLACEHOLDER_API_KEY` must be replaced locally.
3. **No test suite exists** — validate changes by running `npm run build` to catch TypeScript/compilation errors.
4. **Component size** — `AtabaServices.tsx` is very large (~98KB). When modifying it, be precise about which section you're editing.
5. **RTL layout** — the app defaults to RTL (Arabic). CSS changes must account for bidirectional text. Use logical properties (`start`/`end`) over `left`/`right` where possible.
6. **Tailwind via CDN** — `@apply` directives and `tailwind.config.js` customization are not available. All styling must use inline Tailwind utility classes.
7. **Import map** — adding new npm dependencies also requires updating the importmap in `index.html` for CDN resolution.
