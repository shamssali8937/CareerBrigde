const express=require("express");
const router=express.Router();
const userController=require("../../controllers/userControllers");
const {auth}=require("../../middleware/auth");


//protectedrout
router.put("/updateUser/:id",auth,userController.updateUser);
router.delete("/deleteUser/:id",auth,userController.deleteUser);


module.exports = router;
