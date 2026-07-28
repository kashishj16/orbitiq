"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Badge, toneForHealth, toneForMissionStatus } from "@/components/ui/Badge";
import type { MissionStatus, Satellite } from "@/types";
import { formatDate } from "@/lib/utils";

const STATUS_FILTERS: (MissionStatus | "All")[] = [
  "All",
  "Operational",
  "Scheduled",
  "Maintenance",
  "Offline",
];

export function FleetTable({ satellites }: { satellites: Satellite[] }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<MissionStatus | "All">("All");

  const filtered = useMemo(() => {
    return satellites.filter((sat) => {
      const matchesQuery =
        query.trim() === "" ||
        sat.name.toLowerCase().includes(query.toLowerCase()) ||
        sat.operator.toLowerCase().includes(query.toLowerCase()) ||
        sat.id.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || sat.missionStatus === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [satellites, query, statusFilter]);

  return (
    <div>
      <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input
            placeholder="Search by name, ID, or operator"
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                statusFilter === status
                  ? "bg-ink text-white"
                  : "bg-canvas text-graphite hover:bg-line"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
              <th className="px-4 py-3 font-medium">Satellite</th>
              <th className="px-4 py-3 font-medium">Operator</th>
              <th className="px-4 py-3 font-medium">Orbit</th>
              <th className="px-4 py-3 font-medium">Launch Date</th>
              <th className="px-4 py-3 font-medium">Mission Status</th>
              <th className="px-4 py-3 font-medium">Health</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filtered.map((sat) => (
              <tr key={sat.id} className="hover:bg-canvas/60">
                <td className="px-4 py-3">
                  <p className="font-medium text-ink">{sat.name}</p>
                  <p className="font-mono text-xs text-muted">{sat.id}</p>
                </td>
                <td className="px-4 py-3 text-graphite">{sat.operator}</td>
                <td className="px-4 py-3">
                  <span className="font-mono text-xs text-graphite">{sat.orbit}</span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-graphite">
                  {formatDate(sat.launchDate)}
                </td>
                <td className="px-4 py-3">
                  <Badge tone={toneForMissionStatus(sat.missionStatus)}>
                    {sat.missionStatus}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge tone={toneForHealth(sat.health)}>{sat.health}</Badge>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-muted">
                  No satellites match your search. Try a different name or operator.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
