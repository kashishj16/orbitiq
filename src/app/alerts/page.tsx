import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { AlertsList } from "@/components/alerts/AlertsList";
import { alerts } from "@/lib/data";

export default function AlertsPage() {
  const openCount = alerts.filter((a) => a.status === "Open").length;

  return (
    <>
      <Topbar
        title="Alerts"
        description={`${openCount} open alerts requiring triage`}
      />
      <main className="p-8">
        <Card>
          <AlertsList alerts={alerts} />
        </Card>
      </main>
    </>
  );
}
