import User from "../models/User.js";
import bcrypt from "bcryptjs";
import sendEmail from "../services/emailSet.js";
export const registerUser = async (req, res) => {
    try {
        const { name, phone, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ 
                success:false,
                message: "User already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const userData=await User.create({
            name,
            phone,
            email,
            password:hashedPassword
        })
            await sendEmail(email,"Welcome to Social Connect",`<h1>Hi ${name},</h1><p>Thank you for registering on our platform. We're excited to have you join our community!</p><p>Best regards,<br/>The Social Connect Team</p>`)
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data:userData
        });
    }
        catch(error){
            console.log(error);
            res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }}