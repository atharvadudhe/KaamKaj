import Task from "../models/Task.js";
import TaskTransaction from "../models/TaskTransaction.js";
import Analytics from "../models/Analytics.js";
import { isValidTransition } from "../utils/transitionRules.js";

export async function transitionTask(taskId, user, toStatus) {
    const task = await Task.findById(taskId);
    if(!task) throw new Error("Task not Found!");
    if(task.status === toStatus) throw new Error("Task is already in that State");
    let isAllowed = isValidTransition(task.status, toStatus, user.role);
    if(!isAllowed) throw new Error("Invalid status transaction");

    if(user.role == "EMPLOYEE" && task.assignedTo.toString() !== user._id.toString()){
        throw new Error("You cannot update someone else task");
    }

    const fromStatus = task.status;
    task.status = toStatus;
    await task.save();

    await TaskTransaction.create({
        taskId: task._id,
        fromStatus,
        toStatus,
        changedBy: user._id
    });

    let durationInSeconds = (Date.now() - task.updatedAt.getTime()) / 1000;

    await Analytics.create({
        taskId: task._id,
        status: toStatus,
        durationInSeconds
    });

    return task;
};

export async function getTaskWithHistory(taskId, user) {
    const task = await Task.findById({ _id: taskId })
    .populate("assignedTo", "name email role")  
    .populate("createdBy", "name email role");

    if(!task) throw new Error("Task not found");

    if(user.role == "EMPLOYEE" && task.assignedTo._id.toString() != user._id.toString()) throw new Error("You are not allowed to view this task");

    const history = await TaskTransaction.find({ taskId })
    .sort({ changedAt: 1 })
    .populate("changedBy", "name role");

    return { task, history };
};

export async function getTasksForUser(user) {
    let query = {};
    if(user.role == "ADMIN"){
        query = {};
    } else if(user.role == "MANAGER"){
        query = { status: "REVIEW" };
    } else if(user.role == "EMPLOYEE"){
        query = { assignedTo: user._id };
    }

    const task = await Task.find(query)
    .populate("createdBy", "name email role")
    .populate("assignedTo", "name email role")
    .sort({ createdAt: -1 });

    return task;
};

export async function createTask(data, user) {
    if(user.role !== "ADMIN") throw new Error("Only admin can create tasks");
    const {title, description, assignedTo} = data;
    if(!title || !description || !assignedTo) throw new Error("Missing required fields");
    const task = await Task.create({
        title, description, assignedTo, createdBy: user._id, status:"CREATED"
    });
    return task;
}