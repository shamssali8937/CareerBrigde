const User=require("../models/Users")
const Seeker=require("../models/Seeker")

const Addseeker=async (data)=>{
    const isexisted=await Seeker.findOne({userId:data.userId});
    if(isexisted)
    {
        throw new Error("Same profile is already registerd with same userid");
    }
    const seeker=new Seeker(data);
    return await seeker.save();
}

module.exports = { Addseeker };