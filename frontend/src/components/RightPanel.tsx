import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Clock, CheckCircle2, AlertCircle, Pause } from "lucide-react";
import { useState } from "react";
import { Task } from "./TaskCard";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";

interface RightPanelProps {
  role?: "ADMIN" | "MANAGER" | "EMPLOYEE";
  tasks?: Task[];
}

export function RightPanel({ role = "ADMIN", tasks = [] }: RightPanelProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignedTo: "",
  });
  const queryClient = useQueryClient();

  const { data: activities } = useQuery({
    queryKey: ["activities"],
    queryFn: async () => {
      const res = await api.get("/analytics/activities");
      return res.data.data;
    },
  });

  const { data: users } = useQuery({
    queryKey: ["users", "EMPLOYEE"],
    queryFn: async () => {
      const res = await api.get("/users?role=EMPLOYEE");
      return res.data.data;
    },
    enabled: role === "ADMIN" || role === "MANAGER",
  });

  const createTaskMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await api.post("/tasks", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      setIsCreating(false);
      setFormData({ title: "", description: "", assignedTo: "" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createTaskMutation.mutate(formData);
  };

  const quickStats = [
    { label: "Created", value: tasks.filter(t => t.status === "CREATED").length, icon: Clock, color: "text-muted-foreground" },
    { label: "In Progress", value: tasks.filter(t => t.status === "IN_PROGRESS").length, icon: AlertCircle, color: "text-status-progress" },
    { label: "In Review", value: tasks.filter(t => t.status === "REVIEW").length, icon: Pause, color: "text-status-review-text" },
    { label: "Completed", value: tasks.filter(t => t.status === "COMPLETED").length, icon: CheckCircle2, color: "text-status-completed-text" },
  ];

  return (
    <aside className="w-full h-full flex flex-col bg-muted/30 border-l border-border">
      {/* Overview Section */}
      <div className="p-5 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground mb-4">Overview</h3>
        <div className="grid grid-cols-2 gap-3">
          {quickStats.map((stat) => (
            <div
              key={stat.label}
              className="p-3 rounded-lg bg-background border border-border"
            >
              <div className="flex items-center gap-2 mb-1">
                <stat.icon className={`w-3.5 h-3.5 ${stat.color}`} />
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
              <p className="text-xl font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Create Task Section - Admin/Manager Only */}
      {(role === "ADMIN" || role === "MANAGER") && (
        <div className="p-5 flex-1">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">Quick Create</h3>
            {!isCreating && (
              <Button
                size="sm"
                variant="subtle"
                onClick={() => setIsCreating(true)}
              >
                <Plus className="w-4 h-4" />
              </Button>
            )}
          </div>

          {isCreating ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-xs">
                  Task Title
                </Label>
                <Input
                  id="title"
                  placeholder="Enter task title..."
                  className="h-9 text-sm"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-xs">
                  Description
                </Label>
                <Textarea
                  id="description"
                  placeholder="Brief description..."
                  className="min-h-[80px] text-sm resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="assignee" className="text-xs">
                  Assignee
                </Label>
                <Select value={formData.assignedTo} onValueChange={(value) => setFormData(prev => ({ ...prev, assignedTo: value }))}>
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue placeholder="Select assignee" />
                  </SelectTrigger>
                  <SelectContent>
                    {users?.map((user) => (
                      <SelectItem key={user._id} value={user._id}>
                        {user.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2 pt-2">
                <Button type="submit" size="sm" className="flex-1" disabled={createTaskMutation.isPending}>
                  {createTaskMutation.isPending ? "Creating..." : "Create Task"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setIsCreating(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <p className="text-sm text-muted-foreground">
              Click the button above to create a new task.
            </p>
          )}
        </div>
      )}

      {/* Team Activity */}
      <div className="p-5 border-t border-border mt-auto">
        <h3 className="text-sm font-semibold text-foreground mb-3">Team Activity</h3>
        <div className="space-y-3">
          {activities?.slice(0, 5).map((activity, i) => (
            <div key={i} className="flex items-start gap-2 text-xs">
              <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-[10px] font-medium">
                  {activity.user.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <p className="text-muted-foreground">
                <span className="font-medium text-foreground">{activity.user}</span>{" "}
                {activity.action}{" "}
                <span className="text-foreground">{activity.task}</span>
              </p>
            </div>
          )) || (
            <p className="text-xs text-muted-foreground">No recent activities</p>
          )}
        </div>
      </div>
    </aside>
  );
}
