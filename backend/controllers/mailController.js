const mailService = require("../services/mailService")

const sendMailController=async(req,res)=>{
    try{
         const {to,subject,message}=req.body;
         if (!to || !subject || !message) {
           return res.status(400).json({ error: "Missing fields!" });
         }
         const result = await mailService.sendMail(to, subject, message);
          return res.status(200).json("result",result);
    }catch(err){
         return res.status(500).json(err);
    }
}

module.exports={sendMailController}