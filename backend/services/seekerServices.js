const User=require("../models/Users")
const Seeker=require("../models/Seeker")
const filesystem=require("fs");
const path=require("path");

const updateSeeker=async(uId,data,file)=>{

    const user=await User.findOne({userId:uId,role:"jobseeker"})
    if(!user)
    {
        throw new Error("user not found with the userid you logedIn");
    }
    const seeker=await Seeker.findOne({user:user._id});

    if(!seeker){
        // throw new Error("profile not found");
        data.cv=`uploads/${file.filename}`;
         const seeker=new Seeker({...data,user:user._id});
        return await seeker.save();
    }
    if(file){
        if(seeker.cv){
            try{
                  const  oldfile=path.basename(seeker.cv);
                  const oldpath=path.join(__dirname,"..","uploads",oldfile);
                  if(filesystem.existsSync(oldpath)){
                     filesystem.unlinkSync(oldpath);
                  }
            }catch(error){
                  throw new Error(`Failed to remove file: ${error.message}`);
            }
        }
        data.cv=`uploads/${file.filename}`;
    }

   const {userId,...onlyupdatedfields}=data;
  const  updatedseeker= await Seeker.findByIdAndUpdate(seeker._id,{$set:onlyupdatedfields},{new:true}).populate({
                path: "user",
                select: "name email photo role userId",
            });
            
   return updatedseeker;
}

const getSeekerProfile=async(uId)=>{
    const user=await User.findOne({userId:uId,role:"jobseeker"});
    if(!user){
        throw new Error("user not found with id you loged in")
    }
    const seeker=await Seeker.findOne({user:user._id}).populate("user");
    if(!seeker){
        throw new Error("Profile not found");
    }
    return seeker;
    
}

module.exports = { updateSeeker, getSeekerProfile };