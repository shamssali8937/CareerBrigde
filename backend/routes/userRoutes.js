const express=require("express");
const router=express.Router();
const userController=require("../controllers/userControllers");
const forgetPasswordController=require("../controllers/forgetPasswordController");
const {auth}=require("../middleware/auth");
const upload=require("../middleware/upload");

router.post("/createUser",upload.single("photo"),userController.createUser);
router.post("/Login",userController.login);
router.get("/getAllUsers",userController.getAllUsers);
router.post("/refreshToken",userController.RefreshToken);
router.post("/forget-password", forgetPasswordController.generateForgetPasswordOtp);
router.post("/verify-otp",auth,forgetPasswordController.verifyForgetOtp);
router.post("/reset-password",auth,forgetPasswordController.resetPassword);





module.exports = router;
