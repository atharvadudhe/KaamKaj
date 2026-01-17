import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import getAnalyticsSummaryController, { getRecentActivitiesController } from "../controller/analytics.controller.js";
import { authorizeRoles } from "../middleware/authorize.middleware.js";

const analyticsRouter = express.Router();

analyticsRouter.get("/analytics/summary", authenticate, authorizeRoles("ADMIN", "MANAGER"), getAnalyticsSummaryController);
analyticsRouter.get("/analytics/activities", authenticate, getRecentActivitiesController);

export default analyticsRouter;
