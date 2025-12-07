const nodeemailer=require("nodemailer");
const dotenv=require("dotenv")

const sendMail=async(to,subject,message)=>{
  try{
      const transporter=nodeemailer.createTransport({
             service:"gmail",
             auth:{
              user:process.env.Mail,
              pass:process.env.PassCode
             }
      });
  
      await transporter.sendMail({
          from:process.env.Mail,
          to,
          subject:subject,
          text:message
      })
  return { success: true, message: "Email sent!" };
  } catch (error) {
    console.log("Email error: ", error);
    return { success: false, error };
  }
}

module.exports={sendMail}