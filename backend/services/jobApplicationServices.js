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
         populate: { path: "user", select: "name email photo role userId" },
       })
       .populate({
      path: "job", 
      populate: {
        path: "provider", 
        populate: { 
            path: "user", 
            select: "name email photo role userId" 
        } 
      }
    });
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

const changeApplicationStatus=async(uId,apId,data)=>{
   const user=await User.findOne({userId:uId,role:"jobprovider"});
      if(!user){
        throw new Error("user is not register with id you logedin");
      }
    const provider=await Provider.findOne({user:user._id});
     if(!provider){
        throw new Error("user is not a job provider");
      }  
     
      const application=await ApplyJob.findOne({apId:apId}).populate("job");
   if(!application){
    throw new Error("application not found");
   }else if(application.job.provider.toString() !== provider._id.toString()){
    throw new Error("u are not authorized to change status");
   }
   

   const updatedApllication=await ApplyJob.findByIdAndUpdate(application._id,{...data,isViewed:true},{new:true})
   return updatedApllication;
}


const searchApplicants = async (jobId, status, viewed, searchword) => {
  const filter = { isdelete: false };

  const job = await Job.findOne({jobId:jobId});
  if (!job) throw new Error("Cannot find the job");
  if (job.isdelete) throw new Error("Job is deleted");

  filter.job = job._id;

  if (status) filter.status = status;
  if (viewed !== undefined) filter.isViewed = viewed;

  let applications = await ApplyJob.find(filter)
    .populate({
      path: "seeker",
      populate: {
        path: "user",
        select: "name email photo role"
      }
    });

  if (searchword) {
    const keyword = searchword.toLowerCase();

    applications = applications.filter(app => {
      const seeker = app.seeker || {};
      const user = seeker.user || {};

      const nameMatch = user.name?.toLowerCase().includes(keyword);
      const skillMatch = seeker.skills?.some(s =>
        s?.toLowerCase().includes(keyword)
      );
      const expMatch = seeker.experience?.some(e =>
        e?.title?.toLowerCase().includes(keyword)
      );

      return nameMatch || skillMatch || expMatch;
    });
  }

  return applications;
};


const specificApplicationById=async(apId)=>{
  const application = await ApplyJob.findOne({ apId: apId })
    .populate({
      path: "seeker",
      populate: { path: "user", select: "name email photo role" },
    })
    .populate("job");
  if(!application){
    throw new Error("Application Not Found");
  }
  return application;
}

const applicationsForJobOfSpecificProvider=async(apId)=>{
  const user=await User.findOne({userId:apId,role:"jobprovider"});
      if(!user){
        throw new Error("user is not register with id you logedin");
      }

    const provider = await Provider.findOne({ user:user._id,isdelete: false });
  if (!provider) {
    throw new Error("No company found");
  }

  // Find all jobs posted by this provider
  const jobs = await Job.find({ provider: provider._id,isdelete: false}).populate({
    path: "provider",
    populate: { path: "user", select: "name email photo role userId" }
  });

  // Attach applications to each job
  const jobsWithApplications = [];
  for (const job of jobs) {
    const applications = await ApplyJob.find({ job: job._id, isdelete: false })
      .populate({
        path: "seeker",
        populate: { path: "user", select: "name email photo role userId" }
      });
   if (applications.length > 0) {
      jobsWithApplications.push({
        ...job.toObject(),
        applications
      });
    }
  }

  return jobsWithApplications;
}

module.exports={jobApplication,getAllJobapplications,deleteJobApplication,changeApplicationStatus,applicationsForSpecificJob,searchApplicants,specificApplicationById,applicationsForJobOfSpecificProvider};