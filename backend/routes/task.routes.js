import express from "express";
import { transitionTaskController, getTaskByIdController, getTasksController, createTaskController } from "../controller/task.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/authorize.middleware.js";

const taskRouter = express.Router();

taskRouter.patch("/task/:id/transaction", authenticate, transitionTaskController);
taskRouter.get("/task/:id", authenticate, getTaskByIdController);
taskRouter.get("/tasks", authenticate, getTasksController);
taskRouter.post("/tasks", authenticate, authorizeRoles("ADMIN", "MANAGER"), createTaskController)

export default taskRouter;