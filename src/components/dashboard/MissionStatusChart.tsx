"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { Satellite } from "@/types";

const STATUS_COLORS: Record<string, string> = {
  Operational: "#1A8754",
  Scheduled: "#2453FF",
  Maintenance: "#7C3AED",
  Offline: "#8A93A3",
};

export function MissionStatusChart({ satellites }: { satellites: Satellite[] }) {
  const counts = satellites.reduce<Record<string, number>>((acc, sat) => {
    acc[sat.missionStatus] = (acc[sat.missionStatus] ?? 0) + 1;
    return acc;
  }, {});

  const data = Object.entries(counts).map(([name, value]) => ({ name, value }));

  return (
    <div className="flex items-center gap-6">
      <div className="h-40 w-40 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={48}
              outerRadius={70}
              paddingAngle={2}
              strokeWidth={0}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={STATUS_COLORS[entry.name]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: 8,
                border: "1px solid #E2E5EA",
                fontSize: 12,
                fontFamily: "var(--font-inter)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="space-y-2">
        {data.map((entry) => (
          <li key={entry.name} className="flex items-center gap-2 text-sm">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: STATUS_COLORS[entry.name] }}
            />
            <span className="text-graphite">{entry.name}</span>
            <span className="ml-auto font-mono tabular-nums text-ink">
              {entry.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
