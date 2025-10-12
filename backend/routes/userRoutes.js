const express=require("express");
const router=express.Router();
const userController=require("../controllers/userControllers");
const seekerController=require("../controllers/seekerController");
const providerController=require("../controllers/providerController");
const {auth}=require("../middleware/auth");
const upload=require("../middleware/upload");

router.post("/createUser",upload.single("photo"),userController.createUser);
router.post("/Addseeker",upload.single("cv"),seekerController.Addseeker);
router.post("/Login",userController.login);
router.get("/getAllUsers",userController.getAllUsers);
router.post("/Addprovider",providerController.addProviderProfile);
router.post("/refreshToken",userController.RefreshToken);
//protectedrout
// router.put("/updateUser/:id",auth,userController.updateUser);
// router.delete("/deleteUser/:id",auth,userController.deleteUser);



module.exports = router;
