import User from "../models/User.js";

export async function getUsers(req, res) {
    try {
        const { role } = req.query;
        let query = {};
        if (role) {
            query.role = role;
        }
        const users = await User.find(query).select("name email role");
        return res.status(200).json({ success: true, data: users });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ success: false, message: err });
    }
}