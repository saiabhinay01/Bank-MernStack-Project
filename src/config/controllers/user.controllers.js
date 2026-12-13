import { User } from "../models/user.model.js"
import cookieParser from "cookie-parser";
const userCreation = async (req,res)=>{
    const {username,password,email,phonenumber,fullname} = req.body;
    await User.create({username,password,email,phonenumber,fullname});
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
    user.refreshtoken=user.createRefreshToken()
    const accesstoken = user.createAccessToken()
    user.save()
    res.cookie("data",{username,accesstoken,refreshtoken:user.refreshtoken})
    res.status(201).json({"message":"login successful"})
}
const passwordupdate=async(req,res)=>{
    const {password,newpassword}=req.body;
    const username = req.cookies.data.username;
    const user = await User.findOne({username})
    const pass = user.isPassword(user.password,password);
    if(!pass) res.status(401).json({"message":"wrong password!"})

    user.password=newpassword;
    user.save();
    res.status(201).json({"message":"password changed"})
}

export {userCreation,userLogin,passwordupdate}