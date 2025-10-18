const mongoose=require("mongoose");

const autoincrement=require("mongoose-sequence")(mongoose);

const Schema=mongoose.Schema;

const job=new Schema({
     jobId:{
        type:Number
     },
     provider:{
        type:mongoose.Schema.ObjectId,
         required:true,
        ref:"Provider"
     },
      title:{
        type:String,
        required:true
     },
     location:{
        type:String,
        required:true
     },
     jobType:{
        type:String,
        required:true
     },
      salary:{
        type:String,
     },
      description:{
        type:String,
        required:true
     },
     requirements:[String],
     screeningQuestions:[String],
     postDate:{
        type:Date,
        required:true,
        default:Date.now()
     },
    lastDate:{
        type:Date,
        required:true
     },
     isdelete:{
        type:Boolean,
        default:false
    }
},{timestamps:true});
job.plugin(autoincrement,{inc_field:"jobId"});


module.exports=mongoose.model("Jobs",job);
