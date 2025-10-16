const Provider=require("../models/Provider");
const Seeker=require("../models/Seeker");
const ApplyJob=require("../models/ApplyJob");
const Job=require("../models/Jobs");
const User=require("../models/Users");
const { application } = require("express");


const jobApplication=async(uId,jobId,data)=>{
      const user=await User.findOne({userId:uId,role:"jobseeker"});
      if(!user){
        throw new Error("user is not register with id you logedin");
      }

      const seeker=await Seeker.findOne({user:user._id});
      if(!seeker){
        throw new Error("user is not found");
      }

      const job=await Job.findOne({jobId:jobId});
      if(!job){
        throw new Error("job doesnt exist you are applying for");
      }else if(job.lastDate<Date.now()){
            throw new Error("Job is closed");     
      }
      const alreadyapplied=await ApplyJob.findOne({seeker:seeker._id,job:job._id});
      data.cv=seeker.cv;
      if(alreadyapplied){
            throw new Error("already applied");     
      }
      const newJobApplication= new ApplyJob({...data,seeker:seeker._id,job:job._id});
      const savedJobApplication=await newJobApplication.save();
      const populatedJobApplication=await ApplyJob.findById(savedJobApplication._id).populate({
        path: "seeker",
        populate: { path: "user", select: "name email photo role userId" }
      })
      .populate("job");
      return populatedJobApplication;

}

const getAllJobapplications=async(uId)=>{
       const user=await User.findOne({userId:uId,role:"jobseeker"});
      if(!user){
        throw new Error("user is not register with id you logedin");
      }

      const seeker=await Seeker.findOne({user:user._id});
      if(!seeker){
        throw new Error("user is not found");
      }
      
       const jobApplications = await ApplyJob.find({ seeker: seeker._id ,isdelete:false})
       .populate({
         path: "seeker",
         // populate: { path: "user", select: "name email photo role userId" },
       })
       .populate("job");
       return jobApplications;
}

const deleteJobApplication=async(aId)=>{
     const jobApplication=await ApplyJob.findOne({ apId: aId });
     if(!jobApplication){
        throw new Error("qpplication not exist");
     }else if(jobApplication.isdelete===true){
        throw new Error("Already deleted");
     }
     jobApplication.isdelete=true;
     await jobApplication.save();
     return {application:jobApplication,message:"Job application deleted succesfuly"};
}


const applicationsForSpecificJob=async(Id)=>{
      const job=await Job.findOne({jobId:Id});
      if(!job){
        throw new Error("job not found");
      }
           
     const specificApplications=await ApplyJob.find({job:job._id}).populate({
      path: "job",
    })
    .populate({
      path: "seeker",
      populate: {
        path: "user",
        select: "name email photo role userId"
      }
    });
     if(!specificApplications||specificApplications.length === 0){
       return [];
     }
     return specificApplications;
}

module.exports={jobApplication,getAllJobapplications,deleteJobApplication,applicationsForSpecificJob};