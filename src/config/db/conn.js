import mongoose from "mongoose";

const connectdb = async()=>{
    try{
    await mongoose.connect(`${process.env.DB_URL}`);
    }
    catch(e){throw e;}
}

export {connectdb}