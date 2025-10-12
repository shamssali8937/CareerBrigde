const User=require("../models/Users")
const Seeker=require("../models/Seeker")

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

const updateSeeker=async(uId,data)=>{

    // const user=await User.findOne({name:name,userId:data.userId})
    // if(!user)
    // {
    //     throw new Error("user not found with the name you provided");
    // }
    const seeker=await Seeker.findOne({userId:uId});

    if(!seeker){
        throw new Error("profile not found");
    }

   const {userId,...onlyupdatedfields}=data;
   Object.assign(seeker,onlyupdatedfields);
   const updseeker=await seeker.save();
   return updseeker;
}

module.exports = { Addseeker, updateSeeker };