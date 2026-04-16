import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique: true
    },
    phoneNumber:{
        type:Number,
        required:function(){
            return this.authProvider === "local";
        }
    },
    password:{
        type:String,
        required:function(){
            return this.authProvider === "local";
        }
    },
    authProvider:{
        type:String,
        enum:["local","google"],
        default:"local"
    },
    googleId:{
        type:String,
        index:true
    },
    role:{
        type:String,
        enum:['employee','recruiter'],
        required:true
    },
    profile:{
        bio : {type:String},
        skills:[{type:String}],
        skillLevels: [
            {
                name: { type: String },
                level: { type: String },
                years: { type: Number },
                mentions: { type: Number }
            }
        ],
        experience: { type: String, default: "" },
        strengths: { type: String, default: "" },
        weakness: { type: String, default: "" },
        feedback: { type: String, default: "" },
        resume:{type:String}, // URL to resume file
        resumeFileId:{type:mongoose.Schema.Types.ObjectId},
        resumeOriginalName:{type:String},
        company:{type:mongoose.Schema.Types.ObjectId, ref:'Company'},
        savedJobs:[{type:mongoose.Schema.Types.ObjectId, ref:'Job'}],
        profilePhoto:{
            type:String,
            default:""
        }
    },
},{timestamps:true});
export const User = mongoose.model('User',userSchema);
