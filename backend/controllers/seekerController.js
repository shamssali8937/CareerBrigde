const seekerServices=require("../services/seekerServices")

const Addseeker=async (req,res)=>{
    try{
        const isFormdata = req.is('multipart/form-data');

        
        if (isFormdata) {
          if (req.body.skills) req.body.skills = JSON.parse(req.body.skills);
          if (req.body.education) req.body.education = JSON.parse(req.body.education);
          if (req.body.experience) req.body.experience = JSON.parse(req.body.experience);
        }
    
        
        if (req.file) {
          req.body.cv = `uploads/${req.file.filename}`;
        }
       
        const seeker=await seekerServices.Addseeker(req.body);
          res.status(200).json(seeker);
    } 
    catch(error){
          res.status(400).json({message:error.message})
    }
}

const updateSeeker=async(req,res)=>{
    try{
         const isFormdata = req.is('multipart/form-data');

        
        if (isFormdata) {
          if (req.body.skills) req.body.skills = JSON.parse(req.body.skills);
          if (req.body.education) req.body.education = JSON.parse(req.body.education);
          if (req.body.experience) req.body.experience = JSON.parse(req.body.experience);
        }
    
        const updatedseeker=await seekerServices.updateSeeker(req.user.id,req.body,req.file);
        if(!updatedseeker){
        res.status(400).json("error in updating profile");      
        }
      res.status(200).json({seekr:updatedseeker});

    }catch(error){
        res.status(400).json({message:error.message});
    }
}

module.exports={Addseeker,updateSeeker};