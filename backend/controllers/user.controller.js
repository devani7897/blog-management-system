const User = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');


module.exports.signup = async (req, res)=>{
    try {
        const {name, email, phone, password} = req.body;
        if(!name || !email || !phone || !password){
            return res.status(400).json({message: "All fields are required", success: false});
        }
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: "User already exists with this email", success: false});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            name,
            email,
            phone,
            password: hashedPassword,
        });
        const savedUser = await newUser.save();
        res.status(201).json({message: "User registered successfully", user: savedUser, success: true});
    } catch (error) {
        res.status(500).json({message: "Server Error", error: error.message});
    }
}

module.exports.login = async (req, res)=>{
    try {
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({message: "Email and Password are required", success: false});
        }
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message: "Invalid email or password", success: false});
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            return res.status(400).json({message: "Invalid email or password", success: false});
        }
        const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});
        res.status(200).json({message: "User login successfully", token:token, success: true});
    } catch (error) {
        res.status(500).json({message: "Server Error", error: error.message});
    }
}

module.exports.getProfile = async (req, res)=>{
    try {
        const userId = req.userId;
        const user = await User.findById(userId).select('-password');
        if(!user){
            return res.status(404).json({message: "User not found", success: false});
        }
        res.status(200).json({message: "User profile fetched successfully", user:user, success: true});
    } catch (error) {
        res.status(500).json({message: "Server Error", error: error.message});
    }   
}
module.exports.updateProfile = async (req, res)=>{
    try {
        const userId = req.userId;
        const {name, phone} = req.body;
        const profileImage = req.file ? req.file.path : undefined;
        const avatarImage = req.file ? req.file.path : undefined;
        const updatedData = {};
        if(name) updatedData.name = name;
        if(phone) updatedData.phone = phone;
        if(profileImage) updatedData.profileImage = profileImage;
        if(avatarImage) updatedData.avatarImage = avatarImage;
        const updatedUser = await User.findByIdAndUpdate(userId, updatedData, {new: true}).select('-password');
        res.status(200).json({message: "User profile updated successfully", user: updatedUser, success: true});
    } catch (error) {
        res.status(500).json({message: "Server Error", error: error.message});
    }   
}
module.exports.changePassword = async (req, res)=>{
    try {
        const userId = req.userId;
        const {oldPassword, newPassword} = req.body;
        if(!oldPassword || !newPassword){
            return res.status(400).json({message: "Old Password and New Password are required", success: false});
        }
        const user = await User.findById(userId);
        const isOldPasswordValid = await bcrypt.compare(oldPassword, user.password);
        if(!isOldPasswordValid){
            return res.status(400).json({message: "Old Password is incorrect", success: false});
        }   
        const hashedNewPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedNewPassword;
        await user.save();
        res.status(200).json({message: "Password changed successfully", success: true});
    } catch (error) {
        res.status(500).json({message: "Server Error", error: error.message});
    }
}

module.exports.logout = async (req, res)=>{
    try {
     let token = null;
     res.status(200).json({message: "User logged out successfully", token: token, success: true});
    } catch (error) {
        res.status(500).json({message: "Server Error", error: error.message});
    }
}
