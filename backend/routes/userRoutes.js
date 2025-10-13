const express=require("express");
const router=express.Router();
const userController=require("../controllers/userControllers");
const seekerController=require("../controllers/seekerController");
const providerController=require("../controllers/providerController");
const {auth}=require("../middleware/auth");
const upload=require("../middleware/upload");

router.post("/createUser",upload.single("photo"),userController.createUser);
router.post("/Login",userController.login);
router.get("/getAllUsers",userController.getAllUsers);
router.post("/refreshToken",userController.RefreshToken);



module.exports = router;
