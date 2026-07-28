import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export function KpiCard({
  label,
  value,
  icon: Icon,
  tone = "ink",
  helper,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone?: "ink" | "healthy" | "warning" | "critical";
  helper?: string;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <p className="text-[13px] font-medium text-graphite">{label}</p>
        <Icon
          className={cn(
            "h-4 w-4",
            tone === "ink" && "text-muted",
            tone === "healthy" && "text-status-healthy",
            tone === "warning" && "text-status-warning",
            tone === "critical" && "text-status-critical"
          )}
        />
      </div>
      <p className="mt-3 font-mono text-3xl font-semibold tabular-nums text-ink">
        {value}
      </p>
      {helper && <p className="mt-1 text-xs text-muted">{helper}</p>}
    </Card>
  );
}
