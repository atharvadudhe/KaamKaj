import express from "express";
import { getUsers } from "../controller/user.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/authorize.middleware.js";

const userRouter = express.Router();

userRouter.get("/users", authenticate, authorizeRoles("ADMIN", "MANAGER"), getUsers);

export default userRouter;