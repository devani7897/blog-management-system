const User = require('../models/user.model');
const jwt = require('jsonwebtoken');

module.exports.authenticate = async (req, res, next)=>{
    try {
        const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith('Bearer ')){
            return res.status(401).json({message: "Authorization header missing or malformed", success: false});
        }
        const token = authHeader.split(' ')[1];
        if(!token){
            return res.status(401).json({message: "Access token missing", success: false});
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        res.status(401).json({message: "Invalid or expired token", error: error.message, success: false});
    }
}