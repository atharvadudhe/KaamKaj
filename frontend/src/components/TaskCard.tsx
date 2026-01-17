import { cn } from "@/lib/utils";
import { StatusBadge, TaskStatus } from "./StatusBadge";
import { Calendar, User } from "lucide-react";
import { Link } from "react-router-dom";

export interface Task {
  _id: string;
  title: string;
  description: string;
  status: TaskStatus;
  assignedTo: {
    _id: string;
    name: string;
    email: string;
  };
  createdAt: string;
}

interface TaskCardProps {
  task: Task;
  className?: string;
}

export function TaskCard({ task, className }: TaskCardProps) {
  return (
    <Link
      to={`/task/${task._id}`}
      className={cn(
        "block p-4 bg-card rounded-lg border border-border shadow-card card-hover",
        "animate-fade-in",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-foreground truncate">{task.title}</h4>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
            {task.description}
          </p>
        </div>
        <StatusBadge status={task.status} />
      </div>

      <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <User className="w-3.5 h-3.5" />
          <span>{task.assignedTo.name}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>{new Date(task.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    </Link>
  );
}
