const express=require("express");
const router=express.Router();
const userController=require("../controllers/userControllers")


router.post("/createUser",userController.createUser);
router.post("/Addseeker",userController.Addseeker);
router.put("/updateUser/:id",userController.updateUser);


module.exports = router;
