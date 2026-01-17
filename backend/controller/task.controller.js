import { transitionTask, getTaskWithHistory, getTasksForUser, createTask } from "../services/task.service.js";

export async function transitionTaskController(req, res) {
    try {
        const { id: taskId } = req.params;
        const { toStatus } = req.body;
        const user = req.user;
        const updatedTask = await transitionTask(taskId, user, toStatus);
        res.status(200).json({success: true, data: updatedTask});
    } catch(err){
        console.log(err);
        return res.status(500).json({error: err});
    }
};

export async function getTaskByIdController(req, res) {
    try {
        const { id: taskId } = req.params;
        const user = req.user;

        const data = await getTaskWithHistory(taskId, user);
        return res.status(200).json({ success:true, data });
    } catch (err){
        console.log(err);
        return res.status(403).json({ success:false, error: err });
    }
};

export async function getTasksController(req, res) {
    try {
        const user = req.user;
        const tasks = await getTasksForUser(user);
        return res.status(200).json({ success: true, count: tasks.length, data: tasks });
    } catch(err){
        console.log(err);
        return res.status(403).json({ success:false, error: err });
    }
};

export async function createTaskController(req, res) {
    try {
        const task = await createTask(req.body, req.user);
        return res.status(201).json({ success: true, data: task });
    } catch(err){
        console.log(err);
        return res.status(403).json({ success: false, error: err });
    }
}