import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Loader2,
} from "lucide-react";

import type { AutomationAnalysisStatusValue } from "@/lib/automation/types";

const statusConfig: Record<
  AutomationAnalysisStatusValue,
  {
    label: string;
    classes: string;
    icon: typeof Clock;
    spin?: boolean;
  }
> = {
  PENDING: {
    label: "Pending",
    classes: "border-[#B5892D]/30 bg-[#B5892D]/15 text-[#EFDAAD]",
    icon: Clock,
  },
  PROCESSING: {
    label: "Processing",
    classes: "border-blue-400/30 bg-blue-500/15 text-blue-300",
    icon: Loader2,
    spin: true,
  },
  COMPLETED: {
    label: "Completed",
    classes: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
    icon: CheckCircle2,
  },
  FAILED: {
    label: "Failed",
    classes: "border-red-400/30 bg-red-500/15 text-red-300",
    icon: AlertTriangle,
  },
};

export default function AutomationStatusBadge({
  status,
}: {
  status: AutomationAnalysisStatusValue;
}) {
  const config = statusConfig[status] ?? statusConfig.PENDING;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${config.classes}`}
    >
      <Icon
        size={13}
        className={config.spin ? "animate-spin" : undefined}
      />
      <span>{config.label}</span>
    </span>
  );
}
