# Project Charter — OrbitIQ

## Problem Statement

Satellite mission data is scattered across telemetry reports, maintenance logs, and operator status updates. Mission managers piece together fleet health by checking multiple sources, which slows down triage and makes it easy to miss a satellite quietly drifting from Healthy to Critical. There is no single view that answers, in under 30 seconds: *what needs my attention right now, and what's changed since I last looked?*

## Goals

1. Give mission managers one screen that answers "what needs attention right now" without cross-referencing other tools.
2. Make satellite health and alert priority visually scannable — status should be readable from color and position alone, not require reading every row.
3. Represent the full mission lifecycle (launch → deployment → calibration → operational → maintenance) so managers can see where each mission stands, not just its current snapshot.

## Non-Goals

OrbitIQ is explicitly **not**:
- An orbital mechanics simulator or physics engine
- A real mission control system (no live telemetry ingestion, no command-and-control)
- A general-purpose BI tool — every view is purpose-built for mission operations, not ad hoc analysis

Keeping these out of scope is what makes a 4-day MVP possible. See `decisions.md` for the reasoning behind each cut.

## Scope (MVP)

**In scope:**
- Dashboard — fleet-wide KPIs, status distribution, recent activity
- Satellite Fleet — searchable/filterable registry of all satellites
- Alerts — triage queue with priority and status filtering
- Mission Timeline — lifecycle stage tracking per mission

**Out of scope for MVP:** live data ingestion, authentication/role-based access, a standalone Analytics page (its charts are folded into the Dashboard instead), a standalone Reports page (superseded by this docs set).

## Success Metrics

Since this is a portfolio MVP without real users, success is measured against product-thinking criteria rather than usage data:

| Metric | Target |
|---|---|
| Time to identify all open High-priority alerts | Under 10 seconds from Dashboard |
| Pages requiring zero explanation to navigate | 4 of 4 |
| Status meaning inferable from color alone | Yes, without a legend |
| Docs a reviewer needs to understand scope decisions | This charter + decisions.md only |

## Stakeholders

See `stakeholders.md` for the full register.
