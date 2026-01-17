import mongoose from "mongoose";

const taskTransactionSchema = mongoose.Schema(
    {
        taskId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Task",
            required: true
        },
        fromStatus: {
            type: String,
            enum: ["CREATED", "IN_PROGRESS", "REVIEW", "COMPLETED"],
            required: true
        },
        toStatus: {
            type: String,
            enum: ["CREATED", "IN_PROGRESS", "REVIEW", "COMPLETED"],
            required: true
        },
        changedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        changedAt: {
            type: Date,
            default: Date.now
        }
    }
);

const TaskTransaction = mongoose.model("TaskTransaction", taskTransactionSchema);

export default TaskTransaction;