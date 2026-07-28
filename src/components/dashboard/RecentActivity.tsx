import { AlertTriangle, RefreshCw, Wrench, StickyNote } from "lucide-react";
import type { ActivityLogEntry } from "@/types";
import { timeAgo } from "@/lib/utils";
import { cn } from "@/lib/utils";

const KIND_META = {
  alert: { icon: AlertTriangle, color: "text-status-critical" },
  status: { icon: RefreshCw, color: "text-status-scheduled" },
  maintenance: { icon: Wrench, color: "text-status-maintenance" },
  note: { icon: StickyNote, color: "text-graphite" },
} as const;

export function RecentActivity({ entries }: { entries: ActivityLogEntry[] }) {
  return (
    <ul className="divide-y divide-line">
      {entries.map((entry) => {
        const meta = KIND_META[entry.kind];
        const Icon = meta.icon;
        return (
          <li key={entry.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
            <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", meta.color)} />
            <div className="min-w-0">
              <p className="text-sm text-ink">
                <span className="font-medium">{entry.satelliteName}</span>{" "}
                <span className="text-graphite">{entry.message}</span>
              </p>
              <p className="mt-0.5 font-mono text-xs text-muted">
                {timeAgo(entry.timestamp)}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
