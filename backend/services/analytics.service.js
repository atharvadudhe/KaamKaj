import Task from "../models/Task.js";
import TaskTransaction from "../models/TaskTransaction.js";
import Analytics from "../models/Analytics.js";

export default async function getAnalyticsSummary(){
    const totalTask = await Task.countDocuments();

    const taskByStatusRaw = await Task.aggregate([
        {
            $group: {
                _id: "$status",
                count: { $sum: 1 }
            }
        }
    ]);

    const taskByStatus = {};
    taskByStatusRaw.forEach(item => {
        taskByStatus[item._id] = item.count;
    });

    const avgTimeRaw = await Analytics.aggregate([
        {
            $group: {
                _id: "$status",
                avgDuration: { $avg: "$durationInSeconds" }
            }
        }
    ]);

    const averageTimePerStatus = {};
    let bottleNeckStatus = null;
    let maxAvgTime = 0;

    avgTimeRaw.forEach(item => {
        averageTimePerStatus[item._id] = Math.round(item.avgDuration);
        if(item.avgDuration > maxAvgTime){
            maxAvgTime = item.avgDuration;
            bottleNeckStatus = item._id;
        }
    });

    return {
        totalTask,
        taskByStatus,
        averageTimePerStatus,
        bottleNeckStatus
    };
};

export async function getRecentActivities(){
    const activities = await TaskTransaction.find()
    .sort({ changedAt: -1 })
    .limit(10)
    .populate("changedBy", "name")
    .populate("taskId", "title");

    return activities.map(activity => ({
        user: activity.changedBy.name,
        action: `changed status to ${activity.toStatus}`,
        task: activity.taskId.title,
        timestamp: activity.changedAt
    }));
};