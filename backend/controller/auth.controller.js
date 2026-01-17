import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

export async function register(req, res) {
    try {
        const { name, email, role, password } = req.body;
        const exisitingUser = await User.findOne({email});
        if(exisitingUser) return res.status(400).json({message: "User already exisits"});
        const passwordHash = await bcrypt.hash(password, 12);
        const user = await User.create({ name, email, password: passwordHash, role });
        return res.status(201).json({ success: true, data: user });
    } catch(err){
        console.log(err);
        return res.status(401).json({ success: false, message: err });
    }
};

export async function login(req, res) {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if(!user) return res.status(404).json({ message: "User not found!" });
        const passwordMatch = await bcrypt.compare(password, user.password);
        if(!passwordMatch) return res.status(401).json({ message: "Invalid Credentials" });
        const token = jwt.sign({
            userId: user._id,
            role: user.role
        }, process.env.JWT_SECRET, { expiresIn: "1d" });

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 24 * 60 * 60 * 1000
        });

        res.status(201).json({ success: true, token });
    } catch(err){
        console.log(err);
        return res.status(401).json({ success: false, message: err });
    }
}

export async function getMe(req, res) {
    return res.status(200).json({ success: true, user: req.user });
};

export async function logout(req, res) {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "lax",
        secure: false
    });

    res.status(200).json({ 
        success: true,
        message: "Logged out successfully"
    })
};