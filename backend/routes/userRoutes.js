const express=require("express");
const router=express.Router();
const userController=require("../controllers/userControllers")
const seekerController=require("../controllers/seekerController");
const {auth}=require("../middleware/auth");

router.post("/createUser",userController.createUser);
router.post("/Addseeker",seekerController.Addseeker);
router.post("/Login",userController.login);

//protectedrout
router.put("/updateUser/:id",auth,userController.updateUser);
router.delete("/deleteUser/:id",auth,userController.deleteUser);


module.exports = router;
