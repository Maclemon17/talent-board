import type { ApplicationStatus } from "@/types";

const STATUS_CONFIG: Record<
  ApplicationStatus,
  { label: string; className: string }
> = {
  pending:    { label: "Pending",    className: "bg-amber-50   text-amber-700   border-amber-200"  },
  reviewing:  { label: "Reviewing",  className: "bg-blue-50    text-blue-700    border-blue-200"   },
  interview:  { label: "Interview",  className: "bg-violet-50  text-violet-700  border-violet-200" },
  offered:    { label: "Offered",    className: "bg-emerald-50 text-emerald-700 border-emerald-200"},
  rejected:   { label: "Rejected",   className: "bg-rose-50    text-rose-700    border-rose-200"   },
};

interface StatusBadgeProps {
  status: ApplicationStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, className } = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${className}`}
    >
      {label}
    </span>
  );
}
