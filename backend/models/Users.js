const mongoose=require("mongoose");
const autoincrement=require("mongoose-sequence")(mongoose);
const bcrypt=require("bcryptjs");

const Schema=mongoose.Schema

const users=new Schema({
     userId: {
      type: Number,
    },
    name:{
       type: String,
       required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    photo:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["jobseeker","jobprovider"],
        required:true
    },
    password:{
        type:String,
        required:function(){return !this.googleId;}
    },
    googleId: {
    type: String,
    default: null
     },
    isdelete:{
        type:Boolean,
        default:false
    },
    forgetToken:{
        type:String,
        default:""
    },
    Otp:{
        type:String,
        default:""
    }
},{timestamps:true})

users.pre("save", async function (next){
    if(!this.isModified("password")){
        return next();
    }
    const salt=await bcrypt.genSalt(10);
    this.password=await bcrypt.hash(this.password,salt);
    return next();
})

users.plugin(autoincrement,{inc_field:"userId"});

module.exports = mongoose.model("Users",users);