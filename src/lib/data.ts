import type {
  Satellite,
  Alert,
  ActivityLogEntry,
  MissionTimelineRecord,
} from "@/types";

export const satellites: Satellite[] = [
  { id: "AURA-1", name: "Aura-1", operator: "Meridian Space", orbit: "LEO", launchDate: "2021-03-14", missionStatus: "Operational", health: "Healthy", altitudeKm: 551 },
  { id: "AURA-2", name: "Aura-2", operator: "Meridian Space", orbit: "LEO", launchDate: "2021-03-14", missionStatus: "Operational", health: "Healthy", altitudeKm: 549 },
  { id: "AURA-3", name: "Aura-3", operator: "Meridian Space", orbit: "LEO", launchDate: "2024-02-08", missionStatus: "Operational", health: "Warning", altitudeKm: 555 },
  { id: "ECHOSAT-5", name: "EchoSat-5", operator: "Meridian Space", orbit: "LEO", launchDate: "2025-11-30", missionStatus: "Operational", health: "Healthy", altitudeKm: 540 },
  { id: "HELIOS-3", name: "Helios-3", operator: "Solara Dynamics", orbit: "SSO", launchDate: "2019-11-02", missionStatus: "Operational", health: "Warning", altitudeKm: 705 },
  { id: "HELIOS-4", name: "Helios-4", operator: "Solara Dynamics", orbit: "SSO", launchDate: "2020-01-19", missionStatus: "Operational", health: "Healthy", altitudeKm: 703 },
  { id: "HELIOS-5", name: "Helios-5", operator: "Solara Dynamics", orbit: "SSO", launchDate: "2025-03-22", missionStatus: "Operational", health: "Healthy", altitudeKm: 701 },
  { id: "TITAN-C1", name: "Titan-ComSat-1", operator: "Continuum Orbital", orbit: "GEO", launchDate: "2017-06-30", missionStatus: "Operational", health: "Healthy", altitudeKm: 35786 },
  { id: "TITAN-C2", name: "Titan-ComSat-2", operator: "Continuum Orbital", orbit: "GEO", launchDate: "2018-09-12", missionStatus: "Maintenance", health: "Warning", altitudeKm: 35786 },
  { id: "TITAN-C3", name: "Titan-ComSat-3", operator: "Continuum Orbital", orbit: "GEO", launchDate: "2026-09-01", missionStatus: "Scheduled", health: "Healthy", altitudeKm: 35786 },
  { id: "NAVSTAR-X7", name: "NavStar-X7", operator: "Polestar Systems", orbit: "MEO", launchDate: "2016-02-25", missionStatus: "Operational", health: "Healthy", altitudeKm: 20200 },
  { id: "NAVSTAR-X8", name: "NavStar-X8", operator: "Polestar Systems", orbit: "MEO", launchDate: "2016-02-25", missionStatus: "Operational", health: "Healthy", altitudeKm: 20200 },
  { id: "NAVSTAR-X9", name: "NavStar-X9", operator: "Polestar Systems", orbit: "MEO", launchDate: "2026-10-15", missionStatus: "Scheduled", health: "Healthy", altitudeKm: 20200 },
  { id: "RESOLVE-EO1", name: "Resolve-EO1", operator: "Fieldview Analytics", orbit: "SSO", launchDate: "2022-08-04", missionStatus: "Operational", health: "Critical", altitudeKm: 620 },
  { id: "RESOLVE-EO2", name: "Resolve-EO2", operator: "Fieldview Analytics", orbit: "SSO", launchDate: "2022-08-04", missionStatus: "Operational", health: "Healthy", altitudeKm: 618 },
  { id: "VESTA-OBS1", name: "Vesta-Obs-1", operator: "Fieldview Analytics", orbit: "LEO", launchDate: "2024-06-19", missionStatus: "Offline", health: "Critical", altitudeKm: 560 },
];

export const alerts: Alert[] = [
  { id: "ALT-1042", satelliteId: "VESTA-OBS1", satelliteName: "Vesta-Obs-1", type: "Communication Delay", priority: "High", status: "Open", raisedAt: "2026-07-28T03:12:00Z", description: "No telemetry received across three consecutive contact windows." },
  { id: "ALT-1041", satelliteId: "VESTA-OBS1", satelliteName: "Vesta-Obs-1", type: "Battery Warning", priority: "High", status: "Open", raisedAt: "2026-07-27T22:40:00Z", description: "Battery voltage below safe operating threshold during last pass." },
  { id: "ALT-1040", satelliteId: "RESOLVE-EO1", satelliteName: "Resolve-EO1", type: "Battery Warning", priority: "High", status: "Open", raisedAt: "2026-07-27T14:05:00Z", description: "Battery discharge depth exceeded nominal threshold on orbit 14,203." },
  { id: "ALT-1039", satelliteId: "RESOLVE-EO1", satelliteName: "Resolve-EO1", type: "Communication Delay", priority: "Medium", status: "Acknowledged", raisedAt: "2026-07-26T09:30:00Z", description: "Downlink latency trending above baseline over the last two passes." },
  { id: "ALT-1038", satelliteId: "TITAN-C2", satelliteName: "Titan-ComSat-2", type: "Maintenance Due", priority: "Medium", status: "Acknowledged", raisedAt: "2026-07-25T11:00:00Z", description: "Scheduled thruster inspection window opens in 4 days." },
  { id: "ALT-1037", satelliteId: "HELIOS-3", satelliteName: "Helios-3", type: "Battery Warning", priority: "Medium", status: "Open", raisedAt: "2026-07-25T06:18:00Z", description: "Battery temperature trending above nominal range during eclipse." },
  { id: "ALT-1036", satelliteId: "AURA-3", satelliteName: "Aura-3", type: "Orbit Adjustment", priority: "Low", status: "Acknowledged", raisedAt: "2026-07-24T15:45:00Z", description: "Minor station-keeping burn required to correct orbital drift." },
  { id: "ALT-1035", satelliteId: "RESOLVE-EO2", satelliteName: "Resolve-EO2", type: "Maintenance Due", priority: "Low", status: "Open", raisedAt: "2026-07-24T08:00:00Z", description: "Sensor calibration due within 10 days." },
  { id: "ALT-1034", satelliteId: "NAVSTAR-X7", satelliteName: "NavStar-X7", type: "Orbit Adjustment", priority: "Low", status: "Resolved", raisedAt: "2026-07-21T12:00:00Z", description: "Routine station-keeping burn completed successfully." },
  { id: "ALT-1033", satelliteId: "HELIOS-4", satelliteName: "Helios-4", type: "Maintenance Due", priority: "Low", status: "Resolved", raisedAt: "2026-07-19T10:20:00Z", description: "Annual instrument calibration completed ahead of schedule." },
  { id: "ALT-1032", satelliteId: "TITAN-C1", satelliteName: "Titan-ComSat-1", type: "Orbit Adjustment", priority: "Low", status: "Resolved", raisedAt: "2026-07-17T07:50:00Z", description: "Station-keeping burn completed, drift within tolerance." },
  { id: "ALT-1031", satelliteId: "AURA-1", satelliteName: "Aura-1", type: "Communication Delay", priority: "Low", status: "Resolved", raisedAt: "2026-07-15T19:10:00Z", description: "Brief signal dropout during ground station handover, resolved automatically." },
];

export const activityLog: ActivityLogEntry[] = [
  { id: "ACT-1", timestamp: "2026-07-28T03:12:00Z", satelliteName: "Vesta-Obs-1", message: "Telemetry loss triggered High priority communication alert.", kind: "alert" },
  { id: "ACT-2", timestamp: "2026-07-28T01:00:00Z", satelliteName: "Vesta-Obs-1", message: "Mission status changed to Offline pending ground diagnostics.", kind: "status" },
  { id: "ACT-3", timestamp: "2026-07-27T14:05:00Z", satelliteName: "Resolve-EO1", message: "Battery discharge alert raised, priority High.", kind: "alert" },
  { id: "ACT-4", timestamp: "2026-07-26T09:00:00Z", satelliteName: "Titan-ComSat-2", message: "Entered Maintenance for scheduled thruster inspection.", kind: "maintenance" },
  { id: "ACT-5", timestamp: "2026-07-25T17:30:00Z", satelliteName: "Helios-5", message: "Completed calibration, transitioned to Operational.", kind: "status" },
  { id: "ACT-6", timestamp: "2026-07-24T15:45:00Z", satelliteName: "Aura-3", message: "Station-keeping burn scheduled to correct orbital drift.", kind: "note" },
  { id: "ACT-7", timestamp: "2026-07-23T10:00:00Z", satelliteName: "NavStar-X9", message: "Launch window confirmed for October 15, mission added to schedule.", kind: "note" },
  { id: "ACT-8", timestamp: "2026-07-21T12:00:00Z", satelliteName: "NavStar-X7", message: "Routine station-keeping burn completed successfully.", kind: "status" },
];

export const missionTimelines: MissionTimelineRecord[] = [
  {
    satelliteId: "TITAN-C3",
    satelliteName: "Titan-ComSat-3",
    currentStage: "Launch",
    stages: [
      { stage: "Launch", date: "2026-09-01", complete: false },
      { stage: "Deployment", date: "2026-09-08", complete: false },
      { stage: "Calibration", date: "2026-09-22", complete: false },
      { stage: "Operational", date: "2026-10-05", complete: false },
      { stage: "Maintenance", date: "", complete: false },
    ],
  },
  {
    satelliteId: "NAVSTAR-X9",
    satelliteName: "NavStar-X9",
    currentStage: "Launch",
    stages: [
      { stage: "Launch", date: "2026-10-15", complete: false },
      { stage: "Deployment", date: "2026-10-20", complete: false },
      { stage: "Calibration", date: "2026-11-02", complete: false },
      { stage: "Operational", date: "2026-11-15", complete: false },
      { stage: "Maintenance", date: "", complete: false },
    ],
  },
  {
    satelliteId: "ECHOSAT-5",
    satelliteName: "EchoSat-5",
    currentStage: "Operational",
    stages: [
      { stage: "Launch", date: "2025-11-30", complete: true },
      { stage: "Deployment", date: "2025-12-06", complete: true },
      { stage: "Calibration", date: "2025-12-21", complete: true },
      { stage: "Operational", date: "2026-01-05", complete: true },
      { stage: "Maintenance", date: "", complete: false },
    ],
  },
  {
    satelliteId: "HELIOS-5",
    satelliteName: "Helios-5",
    currentStage: "Operational",
    stages: [
      { stage: "Launch", date: "2025-03-22", complete: true },
      { stage: "Deployment", date: "2025-03-29", complete: true },
      { stage: "Calibration", date: "2025-04-14", complete: true },
      { stage: "Operational", date: "2025-04-30", complete: true },
      { stage: "Maintenance", date: "", complete: false },
    ],
  },
  {
    satelliteId: "RESOLVE-EO1",
    satelliteName: "Resolve-EO1",
    currentStage: "Operational",
    stages: [
      { stage: "Launch", date: "2022-08-04", complete: true },
      { stage: "Deployment", date: "2022-08-11", complete: true },
      { stage: "Calibration", date: "2022-08-29", complete: true },
      { stage: "Operational", date: "2022-09-15", complete: true },
      { stage: "Maintenance", date: "2025-02-10", complete: true },
    ],
  },
  {
    satelliteId: "TITAN-C2",
    satelliteName: "Titan-ComSat-2",
    currentStage: "Maintenance",
    stages: [
      { stage: "Launch", date: "2018-09-12", complete: true },
      { stage: "Deployment", date: "2018-09-20", complete: true },
      { stage: "Calibration", date: "2018-10-10", complete: true },
      { stage: "Operational", date: "2018-11-01", complete: true },
      { stage: "Maintenance", date: "2026-07-26", complete: true },
    ],
  },
  {
    satelliteId: "VESTA-OBS1",
    satelliteName: "Vesta-Obs-1",
    currentStage: "Maintenance",
    stages: [
      { stage: "Launch", date: "2024-06-19", complete: true },
      { stage: "Deployment", date: "2024-06-26", complete: true },
      { stage: "Calibration", date: "2024-07-12", complete: true },
      { stage: "Operational", date: "2024-07-28", complete: true },
      { stage: "Maintenance", date: "2026-07-28", complete: true },
    ],
  },
  {
    satelliteId: "AURA-3",
    satelliteName: "Aura-3",
    currentStage: "Operational",
    stages: [
      { stage: "Launch", date: "2024-02-08", complete: true },
      { stage: "Deployment", date: "2024-02-15", complete: true },
      { stage: "Calibration", date: "2024-03-02", complete: true },
      { stage: "Operational", date: "2024-03-18", complete: true },
      { stage: "Maintenance", date: "", complete: false },
    ],
  },
];
