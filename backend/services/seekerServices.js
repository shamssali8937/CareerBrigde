const User=require("../models/Users")
const Seeker=require("../models/Seeker")
const filesystem=require("fs");
const path=require("path");

const Addseeker=async (data)=>{
    const user=await User.findOne({userId:data.userId,role:"jobseeker"});
    if(user)
    {
        const isexisted=await Seeker.findOne({user:user._id});
        if(isexisted)
        {
            throw new Error("Same profile is already registerd with same userid");
        }
        const seeker=new Seeker({...data,user:user._id});
        return await seeker.save();
    }else{
            throw new Error("user you are refrencing does not exists");
    }
}

const updateSeeker=async(uId,data,file)=>{

    const user=await User.findOne({userId:uId,role:"jobseeker"})
    if(!user)
    {
        throw new Error("user not found with the userid you logedIn");
    }
    const seeker=await Seeker.findOne({user:user._id});

    if(!seeker){
        throw new Error("profile not found");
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
                  throw new Error("Failed to remove file:",error);
            }
        }
        data.cv=`uploads/${file.filename}`;
    }

   const {userId,...onlyupdatedfields}=data;
  const  updatedseeker= await Seeker.findByIdAndUpdate(seeker._id,{$set:onlyupdatedfields},{new:true}).populate({
                path: "user",
                select: "name email photo role userId",
            }).exec();
            
   return updatedseeker;
}

module.exports = { Addseeker, updateSeeker };