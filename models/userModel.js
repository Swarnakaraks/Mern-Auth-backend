import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username:{type:String, requried: true},
    email:{type:String, requried: true, unique:true},
    password:{type:String, requried: true},
    isVerified:{type:Boolean, default: false},
    isLoggedIn:{type:Boolean, default:false},
    token:{type:String, default:null},
    otp:{type:String, default: null},
    optExpiry:{type:Date, default:null}
},
{ 
    timestamps: true
})

export const User  = mongoose.model("User", userSchema)