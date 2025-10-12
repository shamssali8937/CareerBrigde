const Provider=require("../models/Provider");
const User=require("../models/Users");

const  addProviderProfile=async (data)=>{
     const user=await User.findOne({userId:data.userId,role:"jobprovider"});
        if(user)
        {
            const isexisted=await Provider.findOne({user:user._id});
            if(isexisted)
            {
                throw new Error("Same profile is already registerd with same userid");
            }
            const provider=new Provider({...data,user:user._id});
            const savedprovider=await provider.save();

            const populatedProvider=await Provider.findById(savedprovider._id).populate({
                path: "user",
                select: "name email photo role userId",
            });
            
            return populatedProvider;
        }else{
                throw new Error("user you are refrencing does not exists or role is not matching");
        }
}

const updateProvider=async(uId,data)=>{
      const user=await User.findOne({userId:uId,role:"jobprovider"});
      if(!user){
        throw new Error("user not found form id with you logedin");
      }

       const provider=await Provider.findOne({user:user._id});

        const {userId,...onlyupdatedfields}=data;
      const updatedprovider=await Provider.findByIdAndUpdate(provider._id,{$set:onlyupdatedfields},{new:true}).populate({path:"user",select: "name email photo role userId",});

      return updatedprovider;
}

module.exports={addProviderProfile,updateProvider};