import { cn } from "@/lib/utils";

export type TaskStatus = "CREATED" | "IN_PROGRESS" | "REVIEW" | "COMPLETED";

interface StatusBadgeProps {
  status: TaskStatus;
  className?: string;
}

const statusConfig: Record<TaskStatus, { label: string; className: string }> = {
  CREATED: {
    label: "Created",
    className: "status-created",
  },
  IN_PROGRESS: {
    label: "In Progress",
    className: "status-progress",
  },
  REVIEW: {
    label: "In Review",
    className: "status-review",
  },
  COMPLETED: {
    label: "Completed",
    className: "status-completed",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}
