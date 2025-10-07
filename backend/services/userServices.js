const User=require("../models/Users")

const createUser= async(data)=>{
    const user= new User(data);
    return await user.save();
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

module.exports = {createUser,updateUser};