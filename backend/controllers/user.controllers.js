import { User } from "../models/User.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const SignUp = async (req, res) => {
    const { name, email, password } = req.body;

    if(!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const existingUser = await User.findOne({ email });
        if(existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedhPassword = await bcrypt.hash(password, 10);
        if(!hashedhPassword) {      
            return res.status(500).json({ message: "Error hashing password" });
        }

        const newUser=await User.create({
            name,   
            email,
            password:hashedhPassword,
        });
        res.status(201).json({ message: "User created successfully", user: newUser});
    }catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ message: "Internal server error" });
    }

}

export const Login=async (req, res) => {    
    const { email, password } = req.body;

    if(!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    try {
        const user = await User.findOne({email})
        if(!user) {
            return res.status(404).json({ message: "Invalid Credentials" });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid) {
            return res.status(401).json({ message: "Invalid Credentials" });
        }
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        if(!token) {
            return res.status(500).json({ message: "Error generating token" });
        }

        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });

        res.status(200).json({ message: "Login successful", token, user: { id: user._id, name: user.name, email: user.email, token: token } });

    } catch (error) {
        console.error("Error logging in user:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export const Logout = async (req, res) => {

    // const token = req.cookies.token;
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>
    if(!token) {
        return res.status(401).json({ message: "Please Log In first" });
    }
    try {
        res.clearCookie('token');
        res.status(200).json({ message: "Logout successful" });
    } catch (error) {
        console.error("Error logging out user:", error);
        res.status(500).json({ message: "Internal server error" });
    }
    
}

export const getUserInfo=async(req,res)=> {
    const userid=req.id

    if(!userid) {
        return res.status(400).json({ message: "Please Log In First" });
    }

    try {
        const user=await User.findById(userid);
        if(!user) { 
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User information retrieved successfully", user });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }

}