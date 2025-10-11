const userServices=require("../services/userServices");
const jwt=require("jsonwebtoken");

const createToken=(user)=>{
     return jwt.sign({id:user.userId,role:user.role},process.env.SECRET,{expiresIn:"5h"});
}


const createUser=async(req,res)=>{
    try{
        if(req.file)
        {
            // req.body.photo=`${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
            req.body.photo=`uploads/${req.file.originalname}`;
        }
        const user=await userServices.createUser(req.body);    
        res.status(200).json(user);
    }
    catch(error){
        if(error.code===11000){
          res.status(400).json({message:"email is already taken"})  
        }else{
            res.status(400).json({message:error.message})
        }
    }

};

const updateUser=async(req,res)=>{
    const id=req.params.id;
    // console.log("FILE:", req.file);
    try{
         const updateuser=await userServices.updateUser(id,req.body,req.file);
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


const deleteUser=async (req,res)=>{
    try{
        const id=req.params.id;
        const deleted=await userServices.deleteUser(id);
        res.status(200).json(deleted);

    }catch(error){
        res.status(400).json({message:error.message});
    }
}

const getAllUsers=async(req,res)=>{
      try{
        const allUsers=await userServices.getAllUsers();
        res.status(200).json({users:allUsers});
      }catch(error){
        res.status(400).json({message:error.message});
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

module.exports={createUser,updateUser,login,deleteUser,getAllUsers};