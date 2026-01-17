import mongoose from "mongoose";

const analyticsSchema = new mongoose.Schema(
    {
        taskId: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"Task",
            required: true
        },
        status: {
            type: String,
            enum: ["CREATED", "IN_PROGRESS", "REVIEW", "COMPLETED"],
            required: true
        },
        durationInSeconds: {
            type: Number,
            required: true,
            min: 0
        },
        calculatedAt: {
            type: Date,
            default: Date.now
        }
    }
);

const Analytics = mongoose.model("Analytics", analyticsSchema);

export default Analytics;