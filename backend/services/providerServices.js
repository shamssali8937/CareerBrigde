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
            }).exec();
            
            return populatedProvider;
        }else{
                throw new Error("user you are refrencing does not exists or role is not matching");
        }
}

module.exports={addProviderProfile};