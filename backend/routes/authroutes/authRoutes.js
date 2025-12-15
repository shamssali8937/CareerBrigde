const express=require("express");
const router=express.Router();
const providerController=require("../../controllers/providerController");
const userController=require("../../controllers/userControllers");
const seekerController=require("../../controllers/seekerController");
const jobController=require("../../controllers/jobController");
const jobApplicationController=require("../../controllers/jobApplicationController");
const {auth}=require("../../middleware/auth");
const upload=require("../../middleware/upload");
const mailController = require("../../controllers/mailController");


//protectedrout
router.put("/updateUser",auth,upload.single("photo"),userController.updateUser);
router.delete("/deleteUser/:id",auth,userController.deleteUser);

//getspecificuser
router.get("/specificUser",auth,userController.getSpecificUser);

///seeker update
router.post("/seekerUpdate",auth,upload.single("cv"),seekerController.updateSeeker);

///provider
router.post("/updateProvider",auth,providerController.updateProvider);

//postjob
router.post("/postJob",auth,jobController.postJob);
router.put("/editJob",auth,jobController.editJob);

//jobapplication
router.post("/postJobApplication/:id",auth,jobApplicationController.jobApplication);

//getalljobapplication
router.get("/jobApplications",auth,jobApplicationController.getAllJobapplications);

//deletejobapplication
router.delete("/deleteJobApplication/:id",auth,jobApplicationController.deleteJobApplication);

//getalljobs
router.get("/allJobs",auth,jobController.getAllJobs);
router.get("/allJobsForSeeker",auth,jobController.allJobs);
//getallcompanies
router.get("/allCompanies",auth,jobController.getAllCompanies);
//jobs of specific companies
router.get("/companiesJobs/:id",auth,jobController.getJobsOfSpecificCompany);

//get jobs of specifc provider
router.get("/JobsofSpecifProvider",auth,jobController.getJobOfSepecifProvider);

//application for specific job
router.get("/jobSpecificApplications/:id",auth,jobApplicationController.applicationsForSpecificJob);

//change application status
router.post("/changeApplicationStatus/:id",auth,jobApplicationController.changeApplicationStatus);

//search applicant as provider
router.get("/searchApplicants",auth,jobApplicationController.searchApplicants);

//get specific application by id
router.get("/specificApplicationById/:id",auth,jobApplicationController.specificApplicationById);

//delete job so that all application also deleted
router.delete("/deleteJob/:id",auth,jobController.deleteJob);

//search jobs
router.post("/searchJobsWithJobType",auth,jobController.searchJobsWithJobType);
router.post("/searchJobs",auth,jobController.searchJobs);

//get seekerprofile
router.get("/seekerProfile",auth,seekerController.getSeekerProfile);

//getproviderProfile
router.get("/providerProfile",auth,providerController.getProviderProfile);

router.get("/jobsWithApplication",auth,jobApplicationController.applicationsForJobOfSpecificProvider);

router.post("/sendMail",mailController.sendMailController)


module.exports = router;
