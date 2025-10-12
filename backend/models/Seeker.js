const mongoose=require("mongoose");

const autoincrement=require("mongoose-sequence")(mongoose);

const Schema=mongoose.Schema;

const experience=new Schema({
     expId:{
        type:Number
     },
     title:{
        type:String,
        required:true
     },
    company:{
        type:String,
        required:true
     },
     description:{
        type:String,
        required:true
     }
});

experience.plugin(autoincrement,{inc_field:"expId"});

const education=new Schema({
     eduId:{
        type:Number
     },
     degree:{
        type:String,
        required:true
     },
     institute:{
        type:String,
        required:true
     },
     year:{
        type:String,
        required:true
     },
     description:{
        type:String,
        required:true
     }
});

education.plugin(autoincrement,{inc_field:"eduId"});


const seeker=new Schema({
     seekerId:{
        type:Number
     },
     user:{
        type:mongoose.Schema.ObjectId,
        required:true,
        ref:"Users"
     },
     headline:{
        type:String,
        required:true
     },
     about:{
        type:String,
        required:true
     },
     address:{
        type:String,
        required:true
     },
     city:{
        type:String,
        required:true
     },
      country:{
        type:String,
        required:true
     },
      phone:{
        type:String,
        required:true
     },
     skills:[String],
     education:[education],
     experience:[experience],
     cv:{
        type:String,
        required:true
     }
},{timestamps:true});
seeker.plugin(autoincrement,{inc_field:"seekerId"});


module.exports=mongoose.model("Seeker",seeker);
