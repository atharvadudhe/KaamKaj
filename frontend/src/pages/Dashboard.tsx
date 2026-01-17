import { Header } from "@/components/Header";
import { RightPanel } from "@/components/RightPanel";
import { TaskCard, Task } from "@/components/TaskCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  const { data: tasksData, isLoading } = useQuery({
    queryKey: ["tasks"],
    queryFn: async () => {
      const res = await api.get("/tasks");
      return res.data.data;
    },
  });

  const tasks = tasksData || [];

  const tasksByStatus = {
    IN_PROGRESS: tasks.filter((t) => t.status === "IN_PROGRESS"),
    REVIEW: tasks.filter((t) => t.status === "REVIEW"),
    CREATED: tasks.filter((t) => t.status === "CREATED"),
    COMPLETED: tasks.filter((t) => t.status === "COMPLETED"),
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 flex">
        <main className="flex-1 p-6 lg:p-8 overflow-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold">Dashboard</h1>
            <p className="mt-1 text-muted-foreground">
              Track your team's work in one place.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search tasks..."
                className="pl-9 h-10"
              />
            </div>
            <div className="flex gap-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-[140px] h-10">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="created">Created</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="review">In Review</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-[140px] h-10">
                  <SelectValue placeholder="Assignee" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Assignees</SelectItem>
                  <SelectItem value="john">John Doe</SelectItem>
                  <SelectItem value="jane">Jane Smith</SelectItem>
                  <SelectItem value="mike">Mike Johnson</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-8">
            <section>
              <div className="flex items-center gap-2 mb-4">
                <h2 className="font-medium text-foreground">In Progress</h2>
                <span className="text-xs px-2 py-0.5 rounded-full bg-status-progress/10 text-status-progress-text">
                  {tasksByStatus.IN_PROGRESS.length}
                </span>
              </div>
              <div className="grid gap-3">
                {tasksByStatus.IN_PROGRESS.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-4">
                <h2 className="font-medium text-foreground">In Review</h2>
                <span className="text-xs px-2 py-0.5 rounded-full bg-status-review/10 text-status-review-text">
                  {tasksByStatus.REVIEW.length}
                </span>
              </div>
              <div className="grid gap-3">
                {tasksByStatus.REVIEW.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-4">
                <h2 className="font-medium text-foreground">Backlog</h2>
                <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                  {tasksByStatus.CREATED.length}
                </span>
              </div>
              <div className="grid gap-3">
                {tasksByStatus.CREATED.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-4">
                <h2 className="font-medium text-foreground">Completed</h2>
                <span className="text-xs px-2 py-0.5 rounded-full bg-status-completed/10 text-status-completed-text">
                  {tasksByStatus.COMPLETED.length}
                </span>
              </div>
              <div className="grid gap-3">
                {tasksByStatus.COMPLETED.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </section>
          </div>
        </main>

        <div className="hidden lg:block w-[350px] shrink-0">
          <RightPanel role={user?.role} tasks={tasks} />
        </div>
      </div>
    </div>
  );
}
