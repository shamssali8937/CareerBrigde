const Provider=require("../models/Provider");
const Job=require("../models/Jobs");
const User=require("../models/Users");
const Seeker=require("../models/Seeker");
const ApplyJob=require("../models/ApplyJob");
const Jobs = require("../models/Jobs");


const postJob=async(uId,data)=>{
      const user=await User.findOne({userId:uId,role:"jobprovider"});
      if(!user){
        throw new Error("user is not register with id you logedin");
      }

      const provider=await Provider.findOne({user:user._id});
      if(!provider){
        throw new Error("user is not found");
      }
      
      const newjob= new Job({...data,provider:provider._id});
      const savedjob=await newjob.save();
      const populatedjob=await Job.findById(savedjob._id).populate({path:"provider",populate:{path:"user",select: "name email photo role userId"}});
      return populatedjob;

}

const editJob=async(uId,data)=>{
      const user=await User.findOne({userId:uId,role:"jobprovider"});
      if(!user){
        throw new Error("user is not register with id you logedin");
      }

      const provider=await Provider.findOne({user:user._id});
      if(!provider){
        throw new Error("user is not found");
      }

      const job=await Job.findOne({jobId:data.jobId,provider:provider._id});
      if(!job){
       throw new Error("job with the id u are sending doent exist or u didnt posted job"); 
      }
      
      const editedjob=await Job.findByIdAndUpdate(job._id,data,{new:true});
      const populatedjob=await Job.findById(editedjob._id).populate({path:"provider",populate:{path:"user",select: "name email photo role userId"}});
      return populatedjob;

}

const getAllJobs=async(uId)=>{ 
   const user = await User.findOne({userId:uId});
    if (!user) {
      throw new Error("User not found");
    }
    const seeker = await Seeker.findOne({ user: user._id });
    if (!seeker) {
      throw new Error("Seeker profile not found");
    }
   const seekerSkills = seeker.skills.map(s => s.toLowerCase());
   const allJobs=await Job.find({isdelete:false}).populate({path:"provider"});
   if(!allJobs){
    throw new Error("No job is posted yet");
   }
   const matchedJobs = allJobs.filter(job => {
    const title = job.title?.toLowerCase() || "";
    const desc = job.description?.toLowerCase() || "";
    const reqs = (job.requirements || []).map(r => r.toLowerCase().trim());

    return seekerSkills.some(skill =>
      reqs.some(r => r.includes(skill) || skill.includes(r)) ||
      title.includes(skill) ||
      desc.includes(skill)
    );
  });
   return matchedJobs;
}

const allJobs=async()=>{
  const alljobs=await Jobs.find({isdelete:false}).lean()
  .populate({
      path: "provider",
      populate: { path: "user", select: "name email photo role userId" }
    });

   if(!alljobs){
    throw new Error("No Company found");
   }
   return alljobs
}

const getAllCompanies = async () => {
  const providers = await Provider.find().lean()
    .populate({
      path: "user",
      select: "name photo email"
    });

  if (!providers || providers.length === 0) {
    throw new Error("No Company found");
  }

  const companies = [];

  for (const provider of providers) {
    // Jobs of this provider
    const jobs = await Job.find({
      provider: provider._id,
      isdelete: false
    }).populate({
      path: "provider",
      populate: { path: "user", select: "name email photo role userId" }
    }).lean();


    // Push formatted company object
    if (jobs.length > 0) {
      companies.push({
        ...provider,
        jobs,
      });
    }
  }

  return companies;
};



const getJobsOfSpecificCompany=async(id)=>{
    const provider=await Provider.findOne({providerId:id});
    if(!provider){
      throw new Error("no company found");
    }
    const jobs=await Job.find({provider:provider._id,isdelete:false}).populate({path:"provider",populate:{path:"user",select: "name email photo role userId"}});
   return jobs;
}


const getJobOfSepecifProvider=async(uId)=>{
        const user=await User.findOne({userId:uId,role:"jobprovider"});
      if(!user){
        throw new Error("user is not register with id you logedin");
      }

      const provider=await Provider.findOne({user:user._id});
      if(!provider){
        throw new Error("user is not found");
      }
      const populatedjob=await Job.find({provider:provider._id,isdelete:false}).populate({path:"provider",populate:{path:"user",select: "name email photo role userId"}});
      if (!populatedjob||populatedjob.length===0) {
        return [];
      }
      return populatedjob;
}

const deleteJob=async(uId,jobId)=>{
    const user=await User.findOne({userId:uId,role:"jobprovider"});
      if(!user){
        throw new Error("user is not register with id you logedin");
      }

      const provider=await Provider.findOne({user:user._id});
      if(!provider){
        throw new Error("provider not found");
      }

      const job=await Job.findOne({jobId:jobId,provider:provider._id});
      if(!job){
        throw new Error("job is not found  or you didnt posted job");
      }else if(job.isdelete===true){
        throw new Error("Already deleted");
     }

     if(job.provider.toString() !== provider._id.toString())
      {
        throw new Error("you are not authourized to delete job"); 
      }

      job.isdelete=true;

     const deletedjob=await job.save();

     await ApplyJob.updateMany({ job: job._id },{ $set: { isdelete: true } });

     return deletedjob;
}

const searchJobsWithJobType = async (jobType) => {
  return await Jobs.find({
    jobType,
    isdelete: false
  })
  .lean() //for read only api plain objects
  .populate({
    path: "provider",
    populate: {
      path: "user",
      select: "name email photo role",
    },
  });
};

// const searchJobs = async (searchword, jobType, salary, location) => {
//   const andConditions = [
//      { isdelete: false }  // Not deleted
//   ];

//   if (jobType) andConditions.push({ jobType: { $regex: jobType, $options: "i" } });
//   if (location) andConditions.push({ location: { $regex: location, $options: "i" } });
//   if (salary) andConditions.push({ salary: { $regex: salary, $options: "i" } });

//   if (searchword && searchword.trim() !== "") {
//     const keywordRegex = new RegExp(searchword, "i");
//     andConditions.push({ $or: [{ title: keywordRegex }, { description: keywordRegex }, { requirements: keywordRegex }] });
//     // console.log("Received searchword:", keywordRegex);
//   }
   
//   const jobs = await Jobs.find({ $and: andConditions }).lean()
//     .populate({
//       path: "provider",
//       populate: { path: "user", select: "name email photo role" },
//     });
// // console.dir(andConditions, { depth: null });

//   return jobs;
// };

const searchJobs = async (searchword, jobType, salary, location) => {
  const andConditions = [{ isdelete: false }];

  if (jobType) andConditions.push({ jobType: { $regex: jobType, $options: "i" } });
  if (location) andConditions.push({ location: { $regex: location, $options: "i" } });
  if (salary) andConditions.push({ salary: { $regex: salary, $options: "i" } });

  // Query MongoDB without companyName
  let jobs = await Jobs.find({ $and: andConditions })
    .populate({
      path: "provider",
      populate: { path: "user", select: "name email photo role" },
    })
    .lean();

  // Filter jobs in JS for companyName
  if (searchword && searchword.trim() !== "") {
    const keywordRegex = new RegExp(searchword, "i");
    jobs = jobs.filter(job =>
      keywordRegex.test(job.title) ||
      keywordRegex.test(job.description) ||
      keywordRegex.test(job.location)||
      keywordRegex.test(job.requirements.join(" ")) ||
      (job.provider.companyname && keywordRegex.test(job.provider.companyname))
    );
  }

  return jobs;
};



module.exports={postJob,editJob,allJobs,getAllJobs,getAllCompanies,getJobsOfSpecificCompany,getJobOfSepecifProvider,deleteJob,searchJobsWithJobType,searchJobs};