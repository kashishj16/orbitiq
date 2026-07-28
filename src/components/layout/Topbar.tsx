"use client";

import { useEffect, useState } from "react";
import { RadioTower } from "lucide-react";

export function Topbar({ title, description }: { title: string; description?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface/95 px-8 py-4 backdrop-blur">
      <div>
        <h1 className="text-lg font-semibold text-ink">{title}</h1>
        {description && (
          <p className="mt-0.5 text-sm text-graphite">{description}</p>
        )}
      </div>
      <div className="flex items-center gap-2 rounded-md border border-line bg-canvas px-3 py-1.5 text-xs text-graphite">
        <RadioTower className="h-3.5 w-3.5 text-status-healthy" />
        <span>Last synced</span>
        <span className="font-mono tabular-nums text-ink">
          {now ? now.toLocaleTimeString("en-US", { hour12: false }) : "--:--:--"}
        </span>
      </div>
    </header>
  );
}
