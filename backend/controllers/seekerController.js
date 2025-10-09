const userServices=require("../services/userServices");

const Addseeker=async (req,res)=>{
    try{
        const seeker=await userServices.Addseeker(req.body);
          res.status(200).json(seeker);
    } 
    catch(error){
          res.status(400).json({message:error.message})
    }
}

module.exports={Addseeker};