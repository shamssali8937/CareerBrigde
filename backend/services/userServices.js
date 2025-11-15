const User=require("../models/Users");
const bcrypt=require("bcryptjs");
const filesystem=require("fs");
const path=require("path");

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

const getSpecificUser=async(uId)=>{
    const user=await User.findOne({userId:uId});
     if(!user){
         throw new Error("no user existed");
     }
     return user;
}

const getAllUsers=async()=>{
    const allUsers=await User.find({isdelete:false});
     if(!allUsers){
         throw new Error("no user existed");
     }
     return allUsers;
}

const updateUser=async(userId,data,file)=>{
 
    const user=await User.findOne({ userId: userId });
    if(!user){
        throw new Error("user not found");
    }
    if(file){
        if(user.photo){
            try{
                const oldfile=path.basename(user.photo);
                const oldpath=path.join(__dirname,"..","uploads",oldfile);
                if(filesystem.existsSync(oldpath)){
                    filesystem.unlinkSync(oldpath);
                }
            }catch(error){
                 throw new Error("Failed to remove file:",error);
            }
        }
        data.photo=`uploads/${file.filename}`;
    }
    // Object.assign(user,data);
    // return   await user.save();
    const updateduser=await User.findByIdAndUpdate(user._id,{$set:data},{new:true});

    return updateduser;

}

const deleteUser=async(id)=>{
     const user=await User.findOne({ userId: id });
     if(!user){
        throw new Error("user not exist");
     }
    //  await user.deleteOne();
     user.isdelete=true;
     await user.save();
     return {user:user,message:"user deleted succesfuly"};
}



module.exports = {createUser,updateUser, login, deleteUser, getAllUsers, getSpecificUser};