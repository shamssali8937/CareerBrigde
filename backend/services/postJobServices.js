const Provider=require("../models/Provider");
const Job=require("../models/Jobs");
const User=require("../models/Users");


const postJob=async(uId,data)=>{
      const user=await User.findOne({userId:uId,role:"jobprovider"});
      if(!user){
        throw new Error("user is not register with id you logedin");
      }

      const provider=await Provider.findOne({user:user._id});
      if(!provider){
        throw new Error("user is not found");
      }
      
      const newjob= new Job({...data,provider:provider._id});
      const savedjob=await newjob.save();
      const populatedjob=await Job.findById(savedjob._id).populate({path:"provider",populate:{path:"user",select: "name email photo role userId"}});
      return populatedjob;

}

module.exports={postJob};