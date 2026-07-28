"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Satellite } from "@/types";

export function OrbitDistributionChart({ satellites }: { satellites: Satellite[] }) {
  const counts = satellites.reduce<Record<string, number>>((acc, sat) => {
    acc[sat.orbit] = (acc[sat.orbit] ?? 0) + 1;
    return acc;
  }, {});

  const order = ["LEO", "MEO", "GEO", "SSO"];
  const data = order
    .filter((orbit) => counts[orbit])
    .map((orbit) => ({ orbit, count: counts[orbit] }));

  return (
    <div className="h-40">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#E2E5EA" />
          <XAxis
            dataKey="orbit"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: "#5B6472" }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={28}
            tick={{ fontSize: 11, fill: "#8A93A3" }}
            allowDecimals={false}
          />
          <Tooltip
            cursor={{ fill: "#F7F8FA" }}
            contentStyle={{
              borderRadius: 8,
              border: "1px solid #E2E5EA",
              fontSize: 12,
            }}
          />
          <Bar dataKey="count" fill="#2453FF" radius={[4, 4, 0, 0]} maxBarSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
