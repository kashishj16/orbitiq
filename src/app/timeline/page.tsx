import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { MissionTimeline } from "@/components/timeline/MissionTimeline";
import { missionTimelines } from "@/lib/data";

export default function TimelinePage() {
  return (
    <>
      <Topbar
        title="Mission Timeline"
        description="Lifecycle progression from launch through active maintenance"
      />
      <main className="p-8">
        <Card className="overflow-hidden">
          {missionTimelines.map((record) => (
            <MissionTimeline key={record.satelliteId} record={record} />
          ))}
        </Card>
      </main>
    </>
  );
}
