# Product Requirements Document — OrbitIQ

## 1. Overview

OrbitIQ is an internal operations dashboard that centralizes satellite mission health, alerts, and lifecycle status for a fleet of 16 satellites across four operators. It replaces a workflow of checking multiple reports with a single source of operational truth.

## 2. Personas

### Mission Manager (primary)
Owns outcomes for a portfolio of missions. Checks OrbitIQ multiple times a day. Needs: fleet-wide status at a glance, fast identification of what's degrading, confidence that nothing critical is being missed.

### Operations Analyst
Handles day-to-day triage of alerts and coordinates maintenance windows. Needs: a prioritized alert queue, enough detail per alert to decide urgency without opening a separate ticket.

### Satellite Operator
Responsible for a specific satellite or small group. Needs: to quickly find "their" satellite in the fleet and confirm its current health and lifecycle stage.

### Program Manager
Reports mission status upward, cares about schedule and milestones more than telemetry detail. Needs: mission timeline view, at-a-glance counts (active, scheduled, in maintenance).

### Mission Planner
Plans future launches and lifecycle transitions. Needs: visibility into scheduled missions and where each stands relative to launch.

## 3. User Journey (Mission Manager, daily check-in)

1. Opens OrbitIQ → lands on Dashboard
2. Scans KPI row: active missions, healthy count, open alerts, maintenance count
3. Notices Open Alerts is elevated → clicks through to Alerts
4. Filters to High priority, sorted to top automatically
5. Identifies the affected satellite → cross-references Fleet page for full context
6. Checks Mission Timeline to confirm the satellite isn't mid-transition (which could explain the alert)
7. Has enough context to decide: escalate, acknowledge, or monitor

This journey is why Alerts, Fleet, and Timeline all reference the same satellite identifiers — cross-navigation has to be fast, not a search exercise.

## 4. User Stories & Acceptance Criteria

**US-1**: As a Mission Manager, I want to see fleet-wide KPIs the moment I open the app, so I don't have to hunt for a summary.
- AC: Dashboard shows Active Missions, Healthy Satellites, Open Alerts, and Scheduled Maintenance as the first thing visible, no scrolling required.

**US-2**: As an Operations Analyst, I want alerts sorted by priority by default, so the most urgent items are never buried.
- AC: Alerts list sorts High → Medium → Low by default, with a secondary sort by most recent.

**US-3**: As a Satellite Operator, I want to search the fleet by name or ID, so I can find my satellite in seconds regardless of fleet size.
- AC: Fleet search matches on satellite name, satellite ID, and operator, updating results as the user types.

**US-4**: As a Program Manager, I want to filter alerts by status, so I can distinguish what's still open from what's already handled.
- AC: Alerts page has All / Open / Acknowledged / Resolved tabs with live counts per tab.

**US-5**: As a Mission Planner, I want to see each mission's lifecycle stage, so I know how far along a satellite is without asking anyone.
- AC: Timeline page shows a 5-stage stepper (Launch → Deployment → Calibration → Operational → Maintenance) per mission, with completed stages visually distinct from the current and upcoming ones.

## 5. MoSCoW Prioritization

| Priority | Item | Rationale |
|---|---|---|
| Must | Dashboard KPIs + status charts | Core value prop — the "one view" promise |
| Must | Satellite Fleet table (search + filter) | System of record; every other page references it |
| Must | Alerts triage (priority + status filtering) | The operational reason this app exists |
| Must | Mission Timeline stepper | Differentiator; shows lifecycle thinking, not just a status snapshot |
| Should | Recent Activity feed | Adds context but isn't required to complete any core task |
| Should | Cross-linking between Fleet/Alerts/Timeline by satellite ID | High value, deferred past MVP due to time, noted in decisions.md |
| Won't (this cycle) | Standalone Analytics page | Redundant with Dashboard charts for an MVP-sized fleet |
| Won't (this cycle) | Standalone Reports page / exports | This docs set covers the same need for a portfolio project |
| Won't (this cycle) | Auth, live data ingestion | Explicitly out of scope — see Charter |

## 6. Roadmap (if this were a real product)

- **Now (this build)**: Dashboard, Fleet, Alerts, Timeline on mock data
- **Next**: Cross-linking (click a satellite anywhere → jump to its full record), Analytics page for trend-over-time views, CSV export from Fleet/Alerts
- **Later**: Live telemetry ingestion, role-based views per persona, notification rules for alert thresholds
