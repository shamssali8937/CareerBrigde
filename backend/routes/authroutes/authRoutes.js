const express=require("express");
const router=express.Router();
const userController=require("../../controllers/userControllers");
const seekerController=require("../../controllers/seekerController");
const {auth}=require("../../middleware/auth");
const upload=require("../../middleware/upload");


//protectedrout
router.put("/updateUser/:id",auth,upload.single("photo"),userController.updateUser);
router.delete("/deleteUser/:id",auth,userController.deleteUser);

///seeker update
router.put("/seekerUpdate",auth,upload.single("cv"),seekerController.updateSeeker);



module.exports = router;
