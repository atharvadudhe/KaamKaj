import { Header } from "@/components/Header";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ListTodo,
  Clock,
  Eye,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Users,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import api from "../api/axios";

export default function Analytics() {
  const { data: analyticsData, isLoading } = useQuery({
    queryKey: ["analytics"],
    queryFn: async () => {
      const res = await api.get("/analytics/summary");
      return res.data.data;
    },
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const { totalTask, taskByStatus, averageTimePerStatus, bottleNeckStatus } = analyticsData || {};

  const statusDistribution = [
    { status: "CREATED", count: taskByStatus?.CREATED || 0, percentage: totalTask ? Math.round((taskByStatus?.CREATED || 0) / totalTask * 100) : 0, color: "bg-muted" },
    { status: "IN_PROGRESS", count: taskByStatus?.IN_PROGRESS || 0, percentage: totalTask ? Math.round((taskByStatus?.IN_PROGRESS || 0) / totalTask * 100) : 0, color: "bg-status-progress" },
    { status: "REVIEW", count: taskByStatus?.REVIEW || 0, percentage: totalTask ? Math.round((taskByStatus?.REVIEW || 0) / totalTask * 100) : 0, color: "bg-status-review" },
    { status: "COMPLETED", count: taskByStatus?.COMPLETED || 0, percentage: totalTask ? Math.round((taskByStatus?.COMPLETED || 0) / totalTask * 100) : 0, color: "bg-status-completed" },
  ];

  const bottlenecks = [
    {
      status: bottleNeckStatus,
      avgTime: averageTimePerStatus?.[bottleNeckStatus] || 0,
    },
  ];

  const totalTasks = totalTask || 0;
  const completionRate = 49;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 container py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold">Analytics</h1>
          <p className="mt-1 text-muted-foreground">
            Understand how work flows through your team.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            title="Total Tasks"
            value={totalTasks}
            subtitle="Across all stages"
            icon={ListTodo}
          />
          <StatCard
            title="In Progress"
            value={taskByStatus?.IN_PROGRESS || 0}
            subtitle="Active work"
            icon={Clock}
            trend="neutral"
            trendValue="Same as last week"
          />
          <StatCard
            title="In Review"
            value={taskByStatus?.REVIEW || 0}
            subtitle="Awaiting approval"
            icon={Eye}
            trend="up"
            trendValue="+2 this week"
          />
          <StatCard
            title="Completed"
            value={taskByStatus?.COMPLETED || 0}
            subtitle="This month"
            icon={CheckCircle2}
            trend="up"
            trendValue="+15% vs last month"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Status Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-4 rounded-full overflow-hidden flex mb-6">
                {statusDistribution.map((item) => (
                  <div
                    key={item.status}
                    className={`${item.color} transition-all`}
                    style={{ width: `${item.percentage}%` }}
                    title={`${item.status}: ${item.count}`}
                  />
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                {statusDistribution.map((item) => (
                  <div key={item.status} className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          {item.status}
                        </span>
                        <span className="text-sm font-medium">{item.count}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-status-review-text" />
                Potential Bottlenecks
              </CardTitle>
            </CardHeader>
            <CardContent>
              {bottlenecks.length > 0 && bottlenecks[0].status ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="font-medium text-sm">{bottlenecks[0].status}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Average time: {Math.round(bottlenecks[0].avgTime / 3600)} hours
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No bottlenecks detected. Great work!
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
