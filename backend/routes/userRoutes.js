const express=require("express");
const router=express.Router();
const userController=require("../controllers/userControllers")
const {auth}=require("../middleware/auth");

router.post("/createUser",userController.createUser);
router.post("/Addseeker",userController.Addseeker);
router.post("/Login",userController.login);

//protectedrout
router.put("/updateUser/:id",auth,userController.updateUser);


module.exports = router;
