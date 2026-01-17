import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import morgan from "morgan";
import cors from "cors";
import taskRouter from "./routes/task.routes.js";
import authRouter from "./routes/auth.routes.js";
import analyticsRouter from "./routes/analytics.routes.js";
import userRouter from "./routes/user.routes.js";
import cookieParser from "cookie-parser";

dotenv.config();
const app = express();
const PORT = process.env.PORT | 8000;

app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));

app.use("/api", taskRouter);
app.use("/api", analyticsRouter);
app.use("/api/auth", authRouter);
app.use("/api", userRouter);

app.get("/", (req,res) => {
    return res.send("<h1>Welcome to KaamKaaj Backend Server</h1>");
})

const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log(`Connected to DB!`);
        app.listen(PORT, () => {
            console.log(`Server running on PORT: ${PORT}`);
        })

    } catch (err){
        console.log("Failed to Connect to DB!", err);
        process.exit(1);
    }
}

startServer();