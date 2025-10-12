const providerServices=require("../services/providerServices");

const addProviderProfile=async (req,res)=>{
    try{
        const provider=await providerServices.addProviderProfile(req.body);
          res.status(200).json({userDetail:provider});
    } 
    catch(error){
          res.status(400).json({message:error.message})
    }
}
const updateProvider=async(req,res)=>{
    try{
        const providerupdated=await providerServices.updateProvider(req.user.id,req.body);
        res.status(200).json({updateProvider:providerupdated});

    }catch(error){
          res.status(400).json({message:error.message})
    }
}
module.exports={addProviderProfile,updateProvider};