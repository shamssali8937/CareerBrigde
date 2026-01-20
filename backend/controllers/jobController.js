const postJobServices=require("../services/postJobServices");


const postJob=async(req,res)=>{
    try{
        const isFormdata = req.is('multipart/form-data');

        
        if (isFormdata) {
          if (req.body.requirements) req.body.requirements = JSON.parse(req.body.requirements);
          if (req.body.screeningquestions) req.body.screeningquestions = JSON.parse(req.body.screeningquestions);
        }
        const postedJob=await postJobServices.postJob(req.user.id,req.body);
        res.status(200).json({postedjob:postedJob});

    }catch(error){
          res.status(400).json({message:error.message})
    }
}

const editJob=async(req,res)=>{
    try{
        const isFormdata = req.is('multipart/form-data');

        
        if (isFormdata) {
          if (req.body.requirements) req.body.requirements = JSON.parse(req.body.requirements);
          if (req.body.screeningquestions) req.body.screeningquestions = JSON.parse(req.body.screeningquestions);
        }
        const editedJob=await postJobServices.editJob(req.user.id,req.body);
        res.status(200).json({editedjob:editedJob});

    }catch(error){
          res.status(400).json({message:error.message})
    }
}

const getAllJobs=async(req,res)=>{
     try{
           const allJobs=await postJobServices.getAllJobs(req.user.id);
           res.status(200).json({jobs:allJobs});
     }catch(error){
      res.status(404).json({message:error.message});
     }
}

const allJobs=async(req,res)=>{
     try{
           const allJobs=await postJobServices.allJobs(req.user.id);
           res.status(200).json({jobs:allJobs});
     }catch(error){
      res.status(404).json({message:error.message});
     }
}



const getAllCompanies=async(req,res)=>{
     try{
           const allCompanies=await postJobServices.getAllCompanies();
           res.status(200).json({Companies:allCompanies});
     }catch(error){
      res.status(404).json({message:error.message});
     }
}

const getJobsOfSpecificCompany=async(req,res)=>{
    try{
        const id=req.params.id;
        const jobs=await postJobServices.getJobsOfSpecificCompany(id);
        res.status(200).json({jobs:jobs});
    }catch(error){
       res.status(404).json({message:error.message});
    }
}

const getJobOfSepecifProvider=async(req,res)=>{
    try{
       const specificJobs=await postJobServices.getJobOfSepecifProvider(req.user.id);
       res.status(200).json({jobsOfSpecificProvider:specificJobs});
    }catch(error){
       res.status(404).json({message:error.message});
    }
}

const deleteJob=async(req,res)=>{
    try{
          const jobId=req.params.id;
         const deletedjob=await postJobServices.deleteJob(req.user.id,jobId);
         res.status(200).json({Job:deletedjob})
    }catch(error){
        res.status(404).json({message:error.message});
    }
}

const searchJobsWithJobType=async(req,res)=>{
    try{
        // const { searchword, jobType, salary, location} = req.body;
        const {jobType} = req.body;
        const jobslist = await postJobServices.searchJobsWithJobType(jobType);
         res.status(200).json({jobs:jobslist});
    }catch(error){
       res.status(404).json({message:error.message});   
    }
}

const searchJobs=async(req,res)=>{
    try{
        const { searchword, jobType, salary, location} = req.body;
        const jobslist = await postJobServices.searchJobs(searchword, jobType, salary, location);
         res.status(200).json({jobs:jobslist});
    }catch(error){
       res.status(404).json({message:error.message});   
    }
}

module.exports={postJob,editJob,allJobs,getAllJobs,getAllCompanies,getJobsOfSpecificCompany,getJobOfSepecifProvider,deleteJob,searchJobsWithJobType,searchJobs};