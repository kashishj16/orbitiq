import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { FleetTable } from "@/components/fleet/FleetTable";
import { satellites } from "@/lib/data";

export default function FleetPage() {
  return (
    <>
      <Topbar
        title="Satellite Fleet"
        description={`${satellites.length} satellites under active management`}
      />
      <main className="p-8">
        <Card>
          <FleetTable satellites={satellites} />
        </Card>
      </main>
    </>
  );
}
