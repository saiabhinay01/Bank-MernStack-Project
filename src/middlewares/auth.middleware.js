import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
 
async function authMiddleware(req,res,next){
    const token = req.cookies.data || req.header.authorization?.split(" ")[1];
    if(!token){ return res.status(401).json({"message":"unauthorised access"})}

    try{
        const decode = jwt.verify(token.refreshToken,process.env.REFRESH_KEY);
        console.log(decode);
        const user = await User.findOne({username:decode.username});
        console.log(decode);
        req.user=user;
        console.log(decode);

        return next();
    }
    catch(e){
        res.status(404).json({message:"Unauthorised access, Token is invalid"})
    }
}

export {authMiddleware}