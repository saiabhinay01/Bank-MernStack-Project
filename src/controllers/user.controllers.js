import { User } from "../models/user.model.js"
import cookieParser from "cookie-parser";
import { sendRegistrationEmail } from "../services/email.service.js";
const userCreation = async (req,res)=>{
    const {username,password,email,phonenumber,fullname} = req.body;
    await User.create({username,password,email,phonenumber,fullname});
    await sendRegistrationEmail(email,username)
    res.status(201).json({"message":"user created successfully"});
}
const userLogin= async (req,res)=>{
    const {username,password}=req.body;
    const user = await User.findOne({username});
    if(!user){
        return res.status(404).json({"message":"username not found!"})
    }
    const p = user.isPassword(password)
    if(!p) return res.status(401).json({"message":"password incorrect"})
    user.refreshToken=user.createRefreshToken()
    const accessToken = user.createAccessToken()
    user.save()
    res.cookie("data",{username,accessToken,refreshToken:user.refreshToken})
    res.status(201).json({"message":"login successful"})
}
const passwordupdate=async(req,res)=>{
    const {password,newpassword}=req.body;
    const cookieDetails = req.cookies.data;
    if(!cookieDetails) res.status(404).json({"message":"you are not logged in"});

    const username = cookieDetails.username;
    const user = await User.findOne({username})
    const refreshToken = cc.refreshToken;

    if(!user.checkToken(refreshToken)){
        return res.status(404).json({
            "message":"Please Re-login"
        })
    }
    
    const pass = user.isPassword(user.password,password);
    if(!pass) res.status(401).json({"message":"wrong password!"})

    user.password=newpassword;
    user.save();
    res.status(201).json({"message":"password changed"})
}

export {userCreation,userLogin,passwordupdate}