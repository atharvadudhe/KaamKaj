import jwt from "jsonwebtoken";
import User from "../models/User.js";
import dotenv from "dotenv";
dotenv.config();

export async function authenticate(req, res, next) {
    try {
        let token = req.cookies.token;
        if(!token) return res.status(401).json({ success: false, message: "Authentication Required" });
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decode.userId).select("-password");
        if(!user){
            return res.status(401).json({ success: false, message: "User not found" });
        }
        req.user = user;
        next();
    } catch(err){
        console.log(err);
        return res.status(400).json({ success: false, message: err });
    }
}