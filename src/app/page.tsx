import { Radio, Satellite as SatelliteIcon, AlertTriangle, Wrench } from "lucide-react";
import { Topbar } from "@/components/layout/Topbar";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { MissionStatusChart } from "@/components/dashboard/MissionStatusChart";
import { OrbitDistributionChart } from "@/components/dashboard/OrbitDistributionChart";
import { MissionHealthBar } from "@/components/dashboard/MissionHealthBar";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { satellites, alerts, activityLog } from "@/lib/data";

export default function DashboardPage() {
  const activeMissions = satellites.filter((s) => s.missionStatus === "Operational").length;
  const healthySatellites = satellites.filter((s) => s.health === "Healthy").length;
  const openAlerts = alerts.filter((a) => a.status !== "Resolved").length;
  const scheduledMaintenance = satellites.filter((s) => s.missionStatus === "Maintenance").length
    + satellites.filter((s) => s.missionStatus === "Scheduled").length;

  return (
    <>
      <Topbar
        title="Mission Operations Dashboard"
        description="Fleet-wide health, alerts, and status at a glance"
      />
      <main className="space-y-6 p-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard label="Active Missions" value={activeMissions} icon={SatelliteIcon} tone="healthy" helper={`of ${satellites.length} in fleet`} />
          <KpiCard label="Healthy Satellites" value={healthySatellites} icon={Radio} tone="healthy" helper={`${satellites.length - healthySatellites} need attention`} />
          <KpiCard label="Open Alerts" value={openAlerts} icon={AlertTriangle} tone="critical" helper={`of ${alerts.length} total this cycle`} />
          <KpiCard label="Scheduled Maintenance" value={scheduledMaintenance} icon={Wrench} tone="warning" helper="missions in maintenance or upcoming" />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Mission Status</CardTitle>
            </CardHeader>
            <CardContent>
              <MissionStatusChart satellites={satellites} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Orbit Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <OrbitDistributionChart satellites={satellites} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Mission Health</CardTitle>
            </CardHeader>
            <CardContent>
              <MissionHealthBar satellites={satellites} />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentActivity entries={activityLog} />
          </CardContent>
        </Card>
      </main>
    </>
  );
}
