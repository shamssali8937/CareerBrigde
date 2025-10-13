const express=require("express");
const router=express.Router();
const providerController=require("../../controllers/providerController");
const userController=require("../../controllers/userControllers");
const seekerController=require("../../controllers/seekerController");
const jobController=require("../../controllers/jobController");
const {auth}=require("../../middleware/auth");
const upload=require("../../middleware/upload");


//protectedrout
router.put("/updateUser/:id",auth,upload.single("photo"),userController.updateUser);
router.delete("/deleteUser/:id",auth,userController.deleteUser);

///seeker update
router.post("/seekerUpdate",auth,upload.single("cv"),seekerController.updateSeeker);

///provider
router.post("/updateProvider",auth,providerController.updateProvider);

//postjob
router.post("/postJob",auth,jobController.postJob);
router.put("/editJob",auth,jobController.editJob);



module.exports = router;
