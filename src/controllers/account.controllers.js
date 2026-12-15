import { Account } from "../models/account.model.js";

const createAccount = async(req,res)=>{
    console.log("abc");
    const user = req.user;
    const account = await Account.create({user:user._id})
    res.status(201).json({account})
}

export {createAccount}