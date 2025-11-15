const mongoose=require("mongoose");

const autoincrement=require("mongoose-sequence")(mongoose);

const Schema=mongoose.Schema;

const provider=new Schema({
     providerId:{
        type:Number
     },
     user:{
        type:mongoose.Schema.ObjectId,
         required:true,
        ref:"Users"
     },
     contact:{
        type:String,
        required:true
     },
      companyname:{
        type:String,
        required:true
     },
     goalOfCompany:{
        type:String,
        required:true
     },
     address:{
        type:String,
        required:true
     },
     positionInCompany:{
        type:String,
        required:true
     },
      tenureTimePeriod:{
        type:String,
        required:true
     },
     aboutCompany:{
        type:String,
        required:true
     },
     isdelete:{
        type:Boolean,
        default:false
    }
     
},{timestamps:true});
provider.plugin(autoincrement,{inc_field:"providerId"});


module.exports=mongoose.model("Provider",provider);
