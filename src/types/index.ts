export type OrbitType = "LEO" | "MEO" | "GEO" | "SSO";

export type MissionStatus =
  | "Operational"
  | "Scheduled"
  | "Maintenance"
  | "Offline";

export type HealthStatus = "Healthy" | "Warning" | "Critical";

export type AlertType =
  | "Communication Delay"
  | "Battery Warning"
  | "Maintenance Due"
  | "Orbit Adjustment";

export type AlertPriority = "High" | "Medium" | "Low";

export type AlertStatus = "Open" | "Acknowledged" | "Resolved";

export type TimelineStage =
  | "Launch"
  | "Deployment"
  | "Calibration"
  | "Operational"
  | "Maintenance";

export interface Satellite {
  id: string;
  name: string;
  operator: string;
  orbit: OrbitType;
  launchDate: string; // ISO date
  missionStatus: MissionStatus;
  health: HealthStatus;
  altitudeKm: number;
}

export interface Alert {
  id: string;
  satelliteId: string;
  satelliteName: string;
  type: AlertType;
  priority: AlertPriority;
  status: AlertStatus;
  raisedAt: string; // ISO datetime
  description: string;
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string; // ISO datetime
  satelliteName: string;
  message: string;
  kind: "status" | "alert" | "maintenance" | "note";
}

export interface MissionTimelineRecord {
  satelliteId: string;
  satelliteName: string;
  currentStage: TimelineStage;
  stages: {
    stage: TimelineStage;
    date: string; // ISO date, when the stage was reached
    complete: boolean;
  }[];
}
