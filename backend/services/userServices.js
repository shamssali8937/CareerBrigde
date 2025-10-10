const User=require("../models/Users")
const bcrypt=require("bcryptjs")

const createUser= async(data)=>{
    const isexisted=await User.findOne({name:data.name,email:data.email});
    if(isexisted)
    {
        throw new Error("Email or name is already registerd");
    }
    const user= new User(data);
    return await user.save();
}

const login=async(email,password)=>{
    const user=await User.findOne({email});
     if(!user){
         throw new Error("user not found or email is wrong");
     }
     const match=await bcrypt.compare(password,user.password);
     if(!match){
         throw new Error("Invalid credentials password is wrong");
     }
   return user;
}

const updateUser=async(userId,data)=>{
 
    const user=await User.findOne({ userId: userId });
    if(!user){
        throw new Error("user not found");
    }

    Object.assign(user,data);
     return   await user.save();

}

const deleteUser=async(id)=>{
     const user=await User.findOne({ userId: id });
     if(!user){
        throw new Error("user not exist");
     }
     await user.deleteOne();
     return {user:user,message:"user deleted succesfuly"};
}



module.exports = {createUser,updateUser, login, deleteUser};