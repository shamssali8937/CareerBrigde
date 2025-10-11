const seekerServices=require("../services/seekerServices")

const Addseeker=async (req,res)=>{
    try{
        const seeker=await seekerServices.Addseeker(req.body);
          res.status(200).json(seeker);
    } 
    catch(error){
          res.status(400).json({message:error.message})
    }
}

const updateSeeker=async(req,res)=>{
    try{
        const updatedseeker=await seekerServices.updateSeeker(req.user.id,req.body);
        if(!updatedseeker){
        res.status(400).json("error in updating profile");      
        }
      res.status(200).json({seekr:updatedseeker});

    }catch(error){
        res.status(400).json({message:error.message});
    }
}

module.exports={Addseeker,updateSeeker};