import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title:{
            type: String,
            required: true
        },
        description: {
            type: String, 
            required: true
        },
        status: {
            type: String,
            enum: ["CREATED", "IN_PROGRESS", "REVIEW", "COMPLETED"],
            default: "CREATED"
        },
        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: { createdAt: true, updatedAt: true }
    }
);

const Task = mongoose.model("Task", taskSchema);

export default Task;