import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium whitespace-nowrap",
  {
    variants: {
      tone: {
        healthy: "bg-status-healthy-soft text-status-healthy",
        warning: "bg-status-warning-soft text-status-warning",
        critical: "bg-status-critical-soft text-status-critical",
        scheduled: "bg-status-scheduled-soft text-status-scheduled",
        maintenance: "bg-status-maintenance-soft text-status-maintenance",
        offline: "bg-status-offline-soft text-status-offline",
        neutral: "bg-canvas text-graphite border border-line",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  }
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

export function Badge({ className, tone, dot = true, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ tone }), className)} {...props}>
      {dot && tone && tone !== "neutral" && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            tone === "healthy" && "bg-status-healthy",
            tone === "warning" && "bg-status-warning",
            tone === "critical" && "bg-status-critical",
            tone === "scheduled" && "bg-status-scheduled",
            tone === "maintenance" && "bg-status-maintenance",
            tone === "offline" && "bg-status-offline"
          )}
        />
      )}
      {children}
    </span>
  );
}

// Maps domain status strings to a badge tone so pages don't repeat this logic.
export function toneForHealth(health: string) {
  switch (health) {
    case "Healthy":
      return "healthy" as const;
    case "Warning":
      return "warning" as const;
    case "Critical":
      return "critical" as const;
    default:
      return "neutral" as const;
  }
}

export function toneForMissionStatus(status: string) {
  switch (status) {
    case "Operational":
      return "healthy" as const;
    case "Scheduled":
      return "scheduled" as const;
    case "Maintenance":
      return "maintenance" as const;
    case "Offline":
      return "offline" as const;
    default:
      return "neutral" as const;
  }
}

export function toneForAlertPriority(priority: string) {
  switch (priority) {
    case "High":
      return "critical" as const;
    case "Medium":
      return "warning" as const;
    case "Low":
      return "scheduled" as const;
    default:
      return "neutral" as const;
  }
}

export function toneForAlertStatus(status: string) {
  switch (status) {
    case "Open":
      return "critical" as const;
    case "Acknowledged":
      return "warning" as const;
    case "Resolved":
      return "healthy" as const;
    default:
      return "neutral" as const;
  }
}
