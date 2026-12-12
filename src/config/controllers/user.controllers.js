import { User } from "../models/user.model.js"
const userCreation = async (req,res)=>{
    const {username,password,email,phonenumber,fullname} = req.body;
    await User.create({username,password,email,phonenumber,fullname});
    res.status(201).json({"message":"user created successfully"});
}
const userLogin= async (req,res)=>{

}

export {userCreation,userLogin}