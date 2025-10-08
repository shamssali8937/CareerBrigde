const userServices=require("../services/userServices");
const jwt=require("jsonwebtoken");

const createToken=(user)=>{
     return jwt.sign({id:user.userId},process.env.SECRET,{expiresIn:"2m"});
}
const createUser=async(req,res)=>{
    try{
        const user=await userServices.createUser(req.body);
        const token=createToken(user);
        res.status(200).json({user:user,token:token});
    }
    catch(error){
          res.status(400).json({message:error.message})
    }

};

const updateUser=async(req,res)=>{
    const id=req.params.id;
    try{
         const updateuser=await userServices.updateUser(id,req.body);
         if(!updateuser)
         {
           return  res.status(404).json({ message: "User not found" });
         }
         res.status(200).json(updateuser);
    }
    catch(error){
          res.status(400).json({message:error.message})
    }
}

const login=async(req,res)=>{
    try{
         const {email,password}=req.body;
         const user=await userServices.login(email,password);
          const token=createToken(user);
         res.status(200).json({user:user,token:token});
    }
    catch(error){
          res.status(400).json({message:error.message})
    }
}

const Addseeker=async (req,res)=>{
    try{
        const seeker=await userServices.Addseeker(req.body);
          res.status(200).json(seeker);
    } 
    catch(error){
          res.status(400).json({message:error.message})
    }
}

module.exports={createUser,updateUser,Addseeker,login};