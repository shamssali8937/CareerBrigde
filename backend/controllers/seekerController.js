const seekerServices=require("../services/seekerServices")

const updateSeeker=async(req,res)=>{
    try{
         const isFormdata = req.is('multipart/form-data');

        
        if (isFormdata) {
          if (req.body.skills) req.body.skills = JSON.parse(req.body.skills);
          if (req.body.education) req.body.education = JSON.parse(req.body.education);
          if (req.body.experience) req.body.experience = JSON.parse(req.body.experience);
          if (req.body.SocialLinks) req.body.SocialLinks = JSON.parse(req.body.SocialLinks);
        }
    
        const updatedseeker=await seekerServices.updateSeeker(req.user.id,req.body,req.file);
        if(!updatedseeker){
        res.status(400).json("error in updating profile");      
        }
      res.status(200).json({seeker:updatedseeker});

    }catch(error){
        res.status(400).json({message:error.message});
    }
}

const getSeekerProfile=async(req,res)=>{
  try{
       const seeker=await seekerServices.getSeekerProfile(req.user.id);
       res.status(200).json({seeker:seeker});
  }catch(error){
     res.status(400).json({message:error.message});
  }
}

module.exports={updateSeeker,getSeekerProfile};