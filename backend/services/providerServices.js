const Provider=require("../models/Provider");
const User=require("../models/Users");

const  addProviderProfile=async (data)=>{
     const user=await User.findOne({userId:data.userId,role:"jobprovider"});
        if(user)
        {
            const isexisted=await Provider.findOne({userId:data.userId});
            if(isexisted)
            {
                throw new Error("Same profile is already registerd with same userid");
            }
            const provider=new Provider(data);
            const savedprovider=await provider.save();
           const populateduser = await User.findOne({ userId: provider.userId }).select("name email photo role");

           const populatedProvider = { ...provider.toObject(), populateduser};
            
            return populatedProvider;
        }else{
                throw new Error("user you are refrencing does not exists or role is not matching");
        }
}

module.exports={addProviderProfile};