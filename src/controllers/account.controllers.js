import { Account } from "../models/account.model.js";

const createAccount = async(req,res)=>{
    const user = req.user;
    const account = await Account.create({user:user._id})
    res.status(201).json({account})
}

async function getUserAccounts(req,res){
    const acc = await Account.find({user:req.user._id});
    res.status(200).json({acc})
}

async function balance(req,res){
    const {account}= req.body;
    const user = req.user;
    const check = await Account.findOne({_id:account,user:user._id})
    if(!check){
        return res.status(404).json({message:"You cannot access this account"});
    }
    const balance = await check.getBalance();
    return res.status(201).json({"Balance":`${balance}`});
}

export {createAccount,getUserAccounts,balance}