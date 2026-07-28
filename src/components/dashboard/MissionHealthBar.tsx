import type { Satellite } from "@/types";

const HEALTH_ORDER = ["Healthy", "Warning", "Critical"] as const;
const HEALTH_COLOR: Record<string, string> = {
  Healthy: "bg-status-healthy",
  Warning: "bg-status-warning",
  Critical: "bg-status-critical",
};

export function MissionHealthBar({ satellites }: { satellites: Satellite[] }) {
  const total = satellites.length;
  const counts = satellites.reduce<Record<string, number>>((acc, sat) => {
    acc[sat.health] = (acc[sat.health] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-canvas">
        {HEALTH_ORDER.map((status) => {
          const count = counts[status] ?? 0;
          if (!count) return null;
          const width = (count / total) * 100;
          return (
            <div
              key={status}
              className={HEALTH_COLOR[status]}
              style={{ width: `${width}%` }}
              title={`${status}: ${count}`}
            />
          );
        })}
      </div>
      <ul className="mt-4 space-y-2.5">
        {HEALTH_ORDER.map((status) => {
          const count = counts[status] ?? 0;
          return (
            <li key={status} className="flex items-center gap-2 text-sm">
              <span className={`h-2.5 w-2.5 rounded-full ${HEALTH_COLOR[status]}`} />
              <span className="text-graphite">{status}</span>
              <span className="ml-auto font-mono tabular-nums text-ink">{count}</span>
              <span className="w-10 text-right font-mono text-xs text-muted">
                {total ? Math.round((count / total) * 100) : 0}%
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
