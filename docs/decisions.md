# Decision Log & Retrospective — OrbitIQ

This is the honest record of what got cut, why, and what I'd do differently with more time. It exists because *how* someone scopes under a deadline is a better signal than a longer feature list.

## Decision Log

**D-1: Cut the spec from 6 pages to 4.**
Original scope included standalone Analytics and Reports pages. At 16 satellites, a separate Analytics page would mostly repeat the Dashboard's charts with different framing — not enough new information to justify a page. Reports (Mission Summary, Weekly Status, Decision Log) is better served by this docs set, which a reviewer actually reads, than by a fifth UI screen.
*Trade-off:* loses a "trend over time" view. Noted in the roadmap as a Next-cycle item.

**D-2: Cut 15 planned PM documents to 4.**
The original spec called for a Charter, PRD, Problem Statement, Goals, Scope, Success Metrics, Stakeholder Register, Personas, User Journey, User Stories, Acceptance Criteria, Feature Prioritization, MoSCoW, Roadmap, Sprint Plan, Risk Register, Retrospective, and Architecture Decisions as separate files.
*Reasoning:* most of these are natural sections of a single document, not separate artifacts. Personas/User Stories/Acceptance Criteria/MoSCoW/Roadmap all live inside `prd.md`. Problem/Goals/Scope/Success Metrics live in `charter.md`. This log covers Decisions, Risk, and Retro together. Fewer, denser documents are more likely to actually get read.

**D-3: No cross-linking between Fleet, Alerts, and Timeline by satellite ID (yet).**
Clicking a satellite in Alerts to jump to its Fleet record, or vice versa, is the single highest-value feature I didn't build. It was cut purely for time — the data model already supports it (every entity carries `satelliteId`), so it's a routing change, not a data change. First item in the Next-cycle roadmap.

**D-4: No live data or backend.**
Per the original brief, this is mock-data only. The data model (`src/types/index.ts`) is written as if a real API would eventually return exactly these shapes, so swapping `src/lib/data.ts` for a fetch call is the only real integration work — a deliberate architecture choice, not a shortcut.

**D-5: Custom UI primitives instead of a component library dependency.**
Built Button/Card/Badge/Input directly with `class-variance-authority` rather than pulling in a full component library. Keeps the dependency footprint small and every component's behavior fully visible in the repo — appropriate for a portfolio project a reviewer might actually open.

## Risk Register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Reviewer judges the project only by page count vs. the original 6-page spec | Medium | Medium | This log states the reasoning up front rather than hiding the cut |
| Mock data reads as obviously fake | Low | Medium | Data includes realistic edge cases: a satellite mid-maintenance, two in Scheduled with future launch dates, staggered alert timestamps |
| Recruiter doesn't read past the README | High | Low | README leads with the product thesis and links directly to charter.md and decisions.md as the two highest-signal docs |

## Retrospective

**What went well:** scoping down before writing any code. Deciding what NOT to build was the actual PM work here — the original spec was closer to a 3-week product than a 4-day one, and cutting it required trade-offs, not just "working faster."

**What I'd do differently with another cycle:** build the cross-linking in D-3 first, before Mission Timeline — it would have made the whole app feel more like one connected system rather than four separate pages that happen to share a color system.

**What this project is meant to demonstrate:** not that I can wire up a dashboard, but that I can take an ambitious brief, tell the difference between what's essential and what's decorative, and leave a paper trail explaining the difference — which is the actual day-to-day of the PM/TPM roles this is built for.
