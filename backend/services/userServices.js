const User=require("../models/Users")
const Seeker=require("../models/Seeker")
const bcrypt=require("bcryptjs")
const createUser= async(data)=>{
    const user= new User(data);
    return await user.save();
}

const login=async(email,password)=>{
    const user=await User.findOne({email});
     if(!user){
         throw new Error("user not found");
     }
     const match=await bcrypt.compare(password,user.password);
     if(!match){
         throw new Error("Invalid credentials");
     }
   return user;
}

const updateUser=async(userId,data)=>{
    // return await User.findByIdAndUpdate(userId,data,{new:true}); 

    const user=await User.findOne({ userId: userId });
    if(!user){
        throw new Error("user not found");
    }

    Object.assign(user,data);
     return   await user.save();

}

const Addseeker=async (data)=>{
    const seeker=new Seeker(data);
    return await seeker.save();
}

module.exports = {createUser,updateUser, Addseeker, login};