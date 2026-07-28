"use client";

import { useMemo, useState } from "react";
import {
  Badge,
  toneForAlertPriority,
  toneForAlertStatus,
} from "@/components/ui/Badge";
import type { Alert, AlertStatus } from "@/types";
import { formatDateTime } from "@/lib/utils";

const TABS: (AlertStatus | "All")[] = ["All", "Open", "Acknowledged", "Resolved"];
const PRIORITY_WEIGHT: Record<Alert["priority"], number> = { High: 0, Medium: 1, Low: 2 };

export function AlertsList({ alerts }: { alerts: Alert[] }) {
  const [tab, setTab] = useState<AlertStatus | "All">("All");

  const filtered = useMemo(() => {
    const scoped = tab === "All" ? alerts : alerts.filter((a) => a.status === tab);
    return [...scoped].sort(
      (a, b) =>
        PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority] ||
        new Date(b.raisedAt).getTime() - new Date(a.raisedAt).getTime()
    );
  }, [alerts, tab]);

  return (
    <div>
      <div className="flex gap-1.5 border-b border-line p-4">
        {TABS.map((status) => {
          const count =
            status === "All" ? alerts.length : alerts.filter((a) => a.status === status).length;
          return (
            <button
              key={status}
              onClick={() => setTab(status)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                tab === status ? "bg-ink text-white" : "bg-canvas text-graphite hover:bg-line"
              }`}
            >
              {status}
              <span className="ml-1.5 font-mono opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="divide-y divide-line">
        {filtered.map((alert) => (
          <li key={alert.id} className="flex items-start gap-4 px-5 py-4">
            <div className="w-24 shrink-0 pt-0.5">
              <Badge tone={toneForAlertPriority(alert.priority)}>{alert.priority}</Badge>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-medium text-ink">{alert.satelliteName}</p>
                <span className="text-xs text-muted">&middot;</span>
                <p className="text-sm text-graphite">{alert.type}</p>
              </div>
              <p className="mt-1 text-sm text-graphite">{alert.description}</p>
              <p className="mt-1.5 font-mono text-xs text-muted">
                {alert.id} &middot; raised {formatDateTime(alert.raisedAt)}
              </p>
            </div>
            <div className="shrink-0 pt-0.5">
              <Badge tone={toneForAlertStatus(alert.status)}>{alert.status}</Badge>
            </div>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="px-5 py-10 text-center text-sm text-muted">
            No alerts in this view.
          </li>
        )}
      </ul>
    </div>
  );
}
