import mongoose from "mongoose"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:[true,"Username is Mandatory..."],
        unique:true,
        trim:true,
        lowercase:true
    },
    password:{
        type:String,
        required:[true,"Password is Mandatory..."],
        trim:true
    },
    email:{
        type:String,
        unique:true,
        require:true,
        trim:true
    },
    phonenumber:{
        type:Number,
        require:true,
        trim:true
    },
    fullname:{
        type:String,
        trim:true,
    },
    refreshtokens:{
        type:String
    }
},{timestamps: true})

userSchema.pre("save",async function(){
    if(!this.isModified("password")){
        return;
    }
    this.password=bcrypt.hash(this.password,10);
})

userSchema.methods.isPassword=async function(pass){
    return await bcrypt.compare(pass,this.password);
}

userSchema.methods.createAccessTokens=function(){
    return jwt.sign({username:this.username},process.env.ACCESS_KEY,{expiresIn:ACCESS_EX_TIME});
}

userSchema.methods.createRefreshTokens=function(){
    return jwt.sign({username:this.username},process.env.REFRESH_KEY,{expiresIn:REFRESH_EX_TIME});
}

userSchema.methods.checktoken=async function(token){
    return await jwt.compare(token,process.REFRESH_KEY)
}
const User=mongoose.model("User",userSchema)
export {User};