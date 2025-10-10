const User=require("../models/Users")
const Seeker=require("../models/Seeker")

const Addseeker=async (data)=>{
    const user=await User.findOne({userId:data.userId,role:"jobseeker"});
    if(user)
    {
        const isexisted=await Seeker.findOne({userId:data.userId});
        if(isexisted)
        {
            throw new Error("Same profile is already registerd with same userid");
        }
        const seeker=new Seeker(data);
        return await seeker.save();
    }else{
            throw new Error("user you are refrencing does not exists");
    }
}

module.exports = { Addseeker };