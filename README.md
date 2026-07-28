# OrbitIQ

**Satellite Mission Operations Platform** — an internal-style dashboard for monitoring satellite mission health, alerts, and lifecycle status in one place.

Built as a product/PM portfolio project. The code proves I can ship a working product; the docs prove I can decide what a product should be. Start with [`docs/decisions.md`](docs/decisions.md) if you only read one thing — it's the honest record of what got cut from the original spec and why.

## Screenshots

![Dashboard](docs/screenshots/ss1.png)
*Fleet-wide KPIs, status distribution, and recent activity*

![Satellite Fleet](docs/screenshots/ss2.png)
*Searchable, filterable satellite registry*

![Alerts](docs/screenshots/ss3.png)
*Priority-sorted alert triage queue*


## The problem

Satellite mission data is usually spread across telemetry reports, maintenance logs, and operator updates. Mission managers spend time cross-referencing tools just to answer: *what needs my attention right now?* OrbitIQ centralizes that into one operational view.

Full problem framing: [`docs/charter.md`](docs/charter.md)

## What's in the MVP

Scoped down from a 6-page, 15-document spec to 4 pages and 4 documents, on a fixed deadline — see [`docs/decisions.md`](docs/decisions.md) for the reasoning.

| Page | What it's for |
|---|---|
| **Dashboard** | Fleet-wide KPIs, mission status split, orbit distribution, health breakdown, recent activity |
| **Satellite Fleet** | Searchable, filterable registry of all 16 satellites across 4 operators |
| **Alerts** | Priority-sorted triage queue with Open / Acknowledged / Resolved filtering |
| **Mission Timeline** | Per-mission lifecycle stepper: Launch → Deployment → Calibration → Operational → Maintenance |

## Product thinking

- [`docs/charter.md`](docs/charter.md) — problem, goals, non-goals, scope, success metrics
- [`docs/prd.md`](docs/prd.md) — personas, user journey, user stories, acceptance criteria, MoSCoW, roadmap
- [`docs/stakeholders.md`](docs/stakeholders.md) — stakeholder register and RACI
- [`docs/decisions.md`](docs/decisions.md) — decision log, risk register, retrospective

## Design system

Designed to feel like software an operator watches for eight hours a day, not a marketing dashboard: dense, calm, high-legibility, color reserved strictly for operational meaning.

- **Status color coding** — Healthy (green), Warning (amber), Critical (red), Scheduled (blue), Maintenance (purple), Offline (gray) — consistent across every page and chart
- **Typographic split** — UI text in Inter, every measured/logged value (IDs, timestamps, coordinates) in JetBrains Mono, so the eye can tell "label" from "data" at a glance
- **Live sync indicator** — a ticking "last synced" clock in the header, because data freshness is a real concern in ops tooling

## Tech stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Recharts · Lucide icons · mock JSON data, no backend, no auth — per the original brief.

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). Requires internet access on first run (Google Fonts, loaded via `next/font`).

Production build:

```bash
npm run build
npm start
```

## Project structure

```
orbitiq/
├── docs/                  # PM documentation (start here)
│   ├── charter.md
│   ├── prd.md
│   ├── stakeholders.md
│   └── decisions.md
├── src/
│   ├── app/                # Routes: /, /fleet, /alerts, /timeline
│   ├── components/
│   │   ├── layout/          # Sidebar, Topbar
│   │   ├── ui/               # Button, Card, Badge, Input primitives
│   │   ├── dashboard/       # KPI cards, charts, activity feed
│   │   ├── fleet/            # Fleet table
│   │   ├── alerts/           # Alerts list
│   │   └── timeline/         # Mission lifecycle stepper
│   ├── lib/                 # Mock data + utilities
│   └── types/                # Domain types (Satellite, Alert, Timeline)
└── README.md
```

## Author

Built by Kashish as a Product/Program Management portfolio project, connecting a long-standing interest in aerospace and physical-world systems with product and operations thinking.
