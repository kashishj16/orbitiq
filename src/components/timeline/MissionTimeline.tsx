import { Check } from "lucide-react";
import type { MissionTimelineRecord, TimelineStage } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

const STAGES: TimelineStage[] = [
  "Launch",
  "Deployment",
  "Calibration",
  "Operational",
  "Maintenance",
];

function stageTone(stage: TimelineStage, isCurrent: boolean, isComplete: boolean) {
  if (isCurrent && stage === "Maintenance") return "maintenance" as const;
  if (isComplete) return "healthy" as const;
  return "neutral" as const;
}

export function MissionTimeline({ record }: { record: MissionTimelineRecord }) {
  return (
    <div className="border-b border-line p-5 last:border-b-0">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-medium text-ink">{record.satelliteName}</p>
          <p className="font-mono text-xs text-muted">{record.satelliteId}</p>
        </div>
        <Badge tone={stageTone(record.currentStage, true, true)}>
          Current: {record.currentStage}
        </Badge>
      </div>

      <ol className="flex items-start gap-1">
        {STAGES.map((stage, idx) => {
          const stageRecord = record.stages.find((s) => s.stage === stage);
          const complete = stageRecord?.complete ?? false;
          const isCurrent = record.currentStage === stage;
          const isLast = idx === STAGES.length - 1;

          return (
            <li key={stage} className="flex flex-1 flex-col items-start">
              <div className="flex w-full items-center">
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold ${
                    complete
                      ? "border-status-healthy bg-status-healthy text-white"
                      : isCurrent
                      ? "border-accent text-accent"
                      : "border-line text-muted"
                  }`}
                >
                  {complete ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                </div>
                {!isLast && (
                  <div
                    className={`mx-1 h-px flex-1 ${
                      complete ? "bg-status-healthy" : "bg-line"
                    }`}
                  />
                )}
              </div>
              <p
                className={`mt-1.5 text-xs font-medium ${
                  complete || isCurrent ? "text-ink" : "text-muted"
                }`}
              >
                {stage}
              </p>
              <p className="font-mono text-[11px] text-muted">
                {stageRecord?.date ? formatDate(stageRecord.date) : "TBD"}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
