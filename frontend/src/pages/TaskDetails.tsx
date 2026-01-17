import { Header } from "@/components/Header";
import { StatusBadge, TaskStatus } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  User,
  Clock,
  Play,
  Eye,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";

const statusActions: Record<TaskStatus, { next: TaskStatus | null; label: string; icon: React.ComponentType<{ className?: string }> }> = {
  CREATED: { next: "IN_PROGRESS", label: "Start Work", icon: Play },
  IN_PROGRESS: { next: "REVIEW", label: "Submit for Review", icon: Eye },
  REVIEW: { next: "COMPLETED", label: "Mark Complete", icon: CheckCircle2 },
  COMPLETED: { next: null, label: "Completed", icon: CheckCircle2 },
};

export default function TaskDetails() {
  const { id } = useParams();
  const queryClient = useQueryClient();

  const { data: taskData, isLoading } = useQuery({
    queryKey: ["task", id],
    queryFn: async () => {
      const res = await api.get(`/task/${id}`);
      return res.data.data;
    },
  });

  const transitionMutation = useMutation({
    mutationFn: async (toStatus: string) => {
      const res = await api.patch(`/task/${id}/transaction`, { toStatus });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["task", id] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const task = taskData?.task;
  const history = taskData?.history || [];

  if (!task) {
    return <div>Task not found</div>;
  }

  const currentAction = statusActions[task.status];
  const role = "EMPLOYEE"; // Simulated role

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 container py-8 max-w-4xl">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm text-muted-foreground font-mono">
                  TASK-{task._id}
                </span>
                <StatusBadge status={task.status} />
              </div>
              <h1 className="text-2xl font-semibold">{task.title}</h1>
            </div>

            {currentAction.next && (
              <Button size="lg" onClick={() => transitionMutation.mutate(currentAction.next!)} disabled={transitionMutation.isPending}>
                <currentAction.icon className="w-4 h-4 mr-2" />
                {transitionMutation.isPending ? "Updating..." : currentAction.label}
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>Assigned to</span>
              <span className="font-medium text-foreground">{task.assignedTo.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>Created</span>
              <span className="font-medium text-foreground">{new Date(task.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-sm font-semibold text-foreground mb-3">
                Description
              </h2>
              <div className="p-4 bg-card rounded-lg border border-border">
                <p className="text-muted-foreground leading-relaxed">
                  {task.description}
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-sm font-semibold text-foreground mb-4">
                Workflow
              </h2>
              <div className="flex items-center gap-2">
                {(["CREATED", "IN_PROGRESS", "REVIEW", "COMPLETED"] as TaskStatus[]).map(
                  (status, i, arr) => (
                    <div key={status} className="flex items-center gap-2">
                      <div
                        className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                          status === task.status
                            ? "bg-primary text-primary-foreground"
                            : arr.indexOf(task.status) > i
                            ? "bg-status-completed/20 text-status-completed-text"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {status === "IN_PROGRESS" ? "In Progress" : 
                         status === "REVIEW" ? "Review" :
                         status.charAt(0) + status.slice(1).toLowerCase()}
                      </div>
                      {i < arr.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                  )
                )}
              </div>
            </section>

            <section>
              <h2 className="text-sm font-semibold text-foreground mb-4">
                Activity
              </h2>
              <div className="space-y-0">
                {history.map((entry, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
                        <span className="text-xs font-medium">
                          {entry.changedBy.name.split(" ").map((n) => n[0]).join("")}
                        </span>
                      </div>
                      {i < history.length - 1 && (
                        <div className="w-px flex-1 bg-border my-2" />
                      )}
                    </div>
                    <div className="pb-6">
                      <p className="text-sm text-foreground">Status changed from {entry.fromStatus} to {entry.toStatus}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {entry.changedBy.name} · {new Date(entry.changedAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <div className="space-y-6">
            <div className="p-5 bg-card rounded-lg border border-border">
              <h3 className="text-sm font-semibold mb-4">Details</h3>
              <dl className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Status</dt>
                  <dd>
                    <StatusBadge status={task.status} />
                  </dd>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Assignee</dt>
                  <dd className="font-medium">{task.assignedTo.name}</dd>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Created by</dt>
                  <dd className="font-medium">{task.createdBy.name}</dd>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Created at</dt>
                  <dd className="font-medium">{new Date(task.createdAt).toLocaleDateString()}</dd>
                </div>
              </dl>
            </div>

            <div className="p-5 bg-card rounded-lg border border-border">
              <h3 className="text-sm font-semibold mb-4">Actions</h3>
              <div className="space-y-2">
                {currentAction.next && (
                  <Button className="w-full" size="sm" onClick={() => transitionMutation.mutate(currentAction.next!)} disabled={transitionMutation.isPending}>
                    <currentAction.icon className="w-4 h-4 mr-2" />
                    {transitionMutation.isPending ? "Updating..." : currentAction.label}
                  </Button>
                )}
                <Button variant="outline" className="w-full" size="sm">
                  Edit Task
                </Button>
                <Button variant="ghost" className="w-full text-destructive hover:text-destructive hover:bg-destructive/10" size="sm">
                  Delete Task
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
