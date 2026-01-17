import getAnalyticsSummary, { getRecentActivities } from "../services/analytics.service.js";

export default async function getAnalyticsSummaryController(req, res) {
    try {
        const summary = await getAnalyticsSummary();
        return res.status(200).json({ success: true, data: summary });
    } catch(err){
        console.log(err);
        return res.status(500).json({ success: false, message: err });
    }
};

export async function getRecentActivitiesController(req, res) {
    try {
        const activities = await getRecentActivities();
        return res.status(200).json({ success: true, data: activities });
    } catch(err){
        console.log(err);
        return res.status(500).json({ success: false, message: err });
    }
};