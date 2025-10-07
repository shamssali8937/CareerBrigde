const mongoose=require("mongoose");
const autoincrement=require("mongoose-sequence")(mongoose);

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
        required:true
    }
},{timestamps:true})

users.plugin(autoincrement,{inc_field:"userId"});

module.exports = mongoose.model("Users",users);