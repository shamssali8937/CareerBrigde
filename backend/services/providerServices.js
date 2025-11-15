const Provider=require("../models/Provider");
const User=require("../models/Users");


const updateProvider=async(uId,data)=>{
      const user=await User.findOne({userId:uId,role:"jobprovider"});
      if(!user){    
        throw new Error("user not found form id with you logedin");
      }

       const provider=await Provider.findOne({user:user._id});
       if(!provider){
         const newprovider=new Provider({...data,user:user._id});
            const savedprovider=await newprovider.save();

            const populatedProvider=await Provider.findById(savedprovider._id).populate({
                path: "user",
                select: "name email photo role userId",
            });
            
            return populatedProvider;
       }

        const {userId,...onlyupdatedfields}=data;
      const updatedprovider=await Provider.findByIdAndUpdate(provider._id,{$set:onlyupdatedfields},{new:true}).populate({path:"user",select: "name email photo role userId",});

      return updatedprovider;
}

const getProviderProfile=async(uId)=>{
    const user=await User.findOne({userId:uId,role:"jobprovider"});
    if(!user){
        throw new Error("user not found with id you loged in")
    }
    const seeker=await Provider.findOne({user:user._id}).populate("user");
    if(!seeker){
        throw new Error("Profile not found");
    }
    return seeker;
    
}

module.exports={updateProvider,getProviderProfile};