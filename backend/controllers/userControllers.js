const userServices=require("../services/userServices");
const jwt=require("jsonwebtoken");

const refreshTokens = [];

const createAccessToken=(user)=>{
     return jwt.sign({id:user.userId,email:user.email,role:user.role},process.env.SECRET,{expiresIn:"7h"});
}

const createRefreshToken=(user)=>{
     return jwt.sign({id:user.userId,email:user.email,role:user.role},process.env.REFRESH_SECRET,{expiresIn:"7d"});
}


const createUser=async(req,res)=>{
    try{
        if(req.file)
        {
            // req.body.photo=`${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
            req.body.photo=`uploads/${req.file.filename}`;
        }
        const user=await userServices.createUser(req.body);   
        const accessToken=createAccessToken(user); 
        res.status(200).json({user:user,accessToken:accessToken});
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
    // const id=req.params.id;
    // console.log("FILE:", req.file);
    try{
         const updateuser=await userServices.updateUser(req.user.id,req.body,req.file);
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


const getSpecificUser=async(req,res)=>{
    try{
        const user=await userServices.getSpecificUser(req.user.id);
         res.status(200).json({user:user});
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


const RefreshToken=async(req,res)=>{
    const {token}=req.body;
    if(!token){
        return res.status(401).json({message:"refresh token is required"});
    }
    if(!refreshTokens.includes(token))
    {
         return res.status(401).json({message:"refresh token is invalid"});
    }
    jwt.verify(token,process.env.REFRESH_SECRET,(err,user)=>{
        if(err){
            return res.status(401).json(res.status(403).json({ message: "Invalid or expired refresh token" }))

        }
        const newAccessToken=createAccessToken({ userId: user.id, role: user.role });
        res.status(200).json({ accessToken: newAccessToken });
    })
}


const login=async(req,res)=>{
    try{
         const {email,password}=req.body;
         const user=await userServices.login(email,password);
         const accesstoken=createAccessToken(user);
         const refreshtoken=createRefreshToken(user);
         refreshTokens.push(refreshtoken);
         console.log("All Refresh Tokens:", refreshTokens);

         res.status(200).json({user:user,accessToken:accesstoken,refreshToken:refreshtoken});
    }
    catch(error){
          res.status(400).json({message:error.message})
    }
}

module.exports={createUser,updateUser,login,deleteUser,getAllUsers,RefreshToken,getSpecificUser};