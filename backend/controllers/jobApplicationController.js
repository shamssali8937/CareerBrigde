const jobApplicationServices=require("../services/jobApplicationServices");


const jobApplication=async(req,res)=>{
    try{
        const jobId=req.params.id;
        const isFormdata = req.is('multipart/form-data');
        
        if (isFormdata) {
          if (req.body.screeninganswers) req.body.screeninganswers = JSON.parse(req.body.screeninganswers);
        }
        const jobApplication=await jobApplicationServices.jobApplication(req.user.id,jobId,req.body);
        res.status(200).json({jobApplication:jobApplication});

    }catch(error){
          res.status(400).json({message:error.message})
    }
}

const getAllJobapplications=async(req,res)=>{
    try{
    const jobApplications=await jobApplicationServices.getAllJobapplications(req.user.id);
     res.status(200).json({ applications: jobApplications })
    }catch(error){
          res.status(400).json({message:error.message})
    }

}

const applicationsForSpecificJob=async(req,res)=>{
    try{
           const jobId=req.params.id
           const jobSpecificApllications=await jobApplicationServices.applicationsForSpecificJob(jobId);
           res.status(200).json({application:jobSpecificApllications})
    }catch(error){
           res.status(400).json({message:error.message})
    }
}

const deleteJobApplication=async(req,res)=>{
     try{
           const applicationId=req.params.id;
          const deletedJobApplication=await jobApplicationServices.deleteJobApplication(applicationId);
          res.status(200).json({application : deletedJobApplication});
     }catch(error){
           res.status(400).json({message:error.message})
     }
}

//change status of job apllication

const changeApplicationStatus=async(req,res)=>{
    try{
          const apId=req.params.id;
          const updatedApllication=await jobApplicationServices.changeApplicationStatus(req.user.id,apId,req.body);
           res.status(200).json({application : updatedApllication});  
    }catch(error){
          res.status(400).json({message:error.message})
    }
}

const searchApplicants = async (req, res) => {
  try {
    const { jobId, status, viewed, searchword } = req.query;

    let viewedBool;
    if (viewed !== undefined) {
      viewedBool = viewed === true || viewed === "true";
    }

    const searchedApplications =
      await jobApplicationServices.searchApplicants(
        jobId,
        status,
        viewedBool,
        searchword
      );

    res.status(200).json({ application: searchedApplications });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


const specificApplicationById=async(req,res)=>{
       try{
          const  apId = req.params.id;
          const application=await jobApplicationServices.specificApplicationById(apId);
          res.status(200).json({specificApplication:application});
       }catch(error){
        res.status(400).json({message:error.message});
       }
}

const applicationsForJobOfSpecificProvider=async(req,res)=>{
       try{
    const jobApplications=await jobApplicationServices.applicationsForJobOfSpecificProvider(req.user.id);
     res.status(200).json({ jobsWithApplication: jobApplications })
    }catch(error){
          res.status(400).json({message:error.message})
    }
}

module.exports={jobApplication,getAllJobapplications,deleteJobApplication,applicationsForSpecificJob,changeApplicationStatus,searchApplicants,specificApplicationById,applicationsForJobOfSpecificProvider};