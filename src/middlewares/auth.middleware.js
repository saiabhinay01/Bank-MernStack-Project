import { Blacklist } from "../models/blackList.model.js";
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
 
async function authMiddleware(req,res,next){
    const token = req.cookies.data || req.header.authorization?.split(" ")[1];
    if(!token){ return res.status(401).json({"message":"unauthorised access"})}

    const isBlacklisted = await Blacklist.findOne({token:token.refreshToken})
    if(isBlacklisted){
        return res.status(401).json({message:"Unauthorized access, token is invalid"})
    }

    try{
        const decode = jwt.verify(token.refreshToken,process.env.REFRESH_KEY);
        const user = await User.findOne({username:decode.username});
        req.user=user;

        return next();
    }
    catch(e){
        res.status(404).json({message:"Unauthorised access, Token is invalid"})
    }
}

async function authSystemUserMiddleware(req,res,next){
    const token = req.cookies.data || req.header.authorization?.split(" ")[1];
    if(!token){ return res.status(401).json({"message":"unauthorised access"})}

    const isBlacklisted = await Blacklist.findOne({token:token.refreshToken})
    if(isBlacklisted){
        return res.status(401).json({message:"Unauthorized access, token is invalid"})
    }
    
    try{
        const decode = jwt.verify(token.refreshToken,process.env.REFRESH_KEY);
        const user = await User.findOne({username:decode.username}).select("+systemUser");
        if(!user.systemUser){
            return res.status(403).json({message:"Forbidden Access,Not a System User"})
        }

        req.user=user;

        return next()
    }
    catch(err){
        return res.status(404).json({message:"Unauthorised access, Token is invalid"});
    }
}

export {authMiddleware,authSystemUserMiddleware}