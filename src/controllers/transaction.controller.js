import { Transaction } from "../models/transactions.model.js";
import { Account } from "../models/account.model.js";
import mongoose from "mongoose";
import { Ledger } from "../models/ledger.models.js";
import { sendTransactionEmail } from "../services/email.service.js";

async function createTransaction(req,res){
    const {fromAccount,toAccount,amount,idempotencyKey}= req.body;

    if(!fromAccount||!toAccount||!amount||!idempotencyKey){
        res.status(400).json({message:"Provide all details"});
    }

    const fromAcc = await Account.findOne({_id:fromAccount});
    const toAcc=await Account.findOne({_id:toAccount});
    
    if(!fromAcc || !toAcc){
        res.status(401).json({message:"Account doesn't exist"});
    }

    const isTransactionAlreadyExists = await Transaction.findOne({idempotencyKey});

    if(isTransactionAlreadyExists){
        if(isTransactionAlreadyExists.status==="COMPLETED"){
            return res.status(200).json({
                message:"Transaction already processed",
                transaction: isTransactionAlreadyExists
            })
        }
        if(isTransactionAlreadyExists.status==="PENDING"){
            return res.status(200).json({
                message:"Transaction is still processing"
            })
        }
        if(isTransactionAlreadyExists.status==="FAILED"){
            return res.status(500).json({
                message:"Transaction processing failed,please retry"
            })
        }
        if(isTransactionAlreadyExists.status==="REVERSED"){
            return res.status(500).json({
                message:"Transaction was reversed,please retry"
            })
        }
    }

    if(fromAcc.status!=="Active"|| toAcc.status!=="Active"){
        return res.status(500).json({
            message:"Account is inactive"
        })
    }

    const balance = await fromAcc.getBalance()

    if(balance<amount){
        res.status(400).json({message:`Insufficient Balance. Current balance is $(balance)`})
    }

    const session = await mongoose.startSession()
    session.startTransaction()
    const transaction = await Transaction.create({
        fromAccount,
        toAccount,
        amount,
        idempotencyKey,
        status:"PENDING"
    })

    const creditLedgerEntry = await Ledger.create([{
        account:toAcc,
        amount:amount,
        transaction:transaction._id,
        type:"CREDIT"
    }],{session})

    const debitLedgerEntry = await Ledger.create([{
        account:fromAcc,
        amount:amount,
        transaction:transaction._id,
        type:"DEBIT"
    }],{session})

    transaction.status = "COMPLETED"
    await transaction.save({session})

    await session.commitTransaction()
    session.endSession()


    await sendTransactionEmail(
        req.user.email,
        req.user.fullname,
        amount,
        toAccount,
    )
    return res.status(201).json({
            message:"Transaction completed successfully",
            transaction:transaction
        })
    
}

async function createInitialFundsTransaction(req,res){
    const {toAccount,amount,idempotencyKey}=req.body;

    if(!toAccount||!amount||!idempotencyKey){
        return res.status(400).json({
            message:"Provide all details"
        })
    }

    const toAcc=await Account.findOne({_id:toAccount});
    if(!toAcc){
        res.status(401).json({message:"Account doesn't exist"});
    }

    const fromAcc=await Account.findOne({
        user:req.user._id
    })

    if(!fromAcc){
        return res.status(404).json({
            message:"SystemUser Account not found"
        })
    }

    const session = await mongoose.startSession()
    session.startTransaction()
    const transaction = await Transaction.create({
        fromAccount:fromAcc._id,
        toAccount,
        amount,
        idempotencyKey,
        status:"PENDING"
    })

    const creditLedgerEntry = await Ledger.create([{
        account:toAccount,
        amount:amount,
        transaction:transaction._id,
        type:"CREDIT"
    }],{session})

    const debitLedgerEntry = await Ledger.create([{
        account:fromAcc._id,
        amount:amount,
        transaction:transaction._id,
        type:"DEBIT"
    }],{session})

    transaction.status = "COMPLETED"
    await transaction.save({session})

    await session.commitTransaction()
    session.endSession()

    return res.status(201).json({
            message:"Transaction completed successfully",
            transaction:transaction
        })
}

export {createTransaction,createInitialFundsTransaction}