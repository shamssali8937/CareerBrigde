import { Button, Typography, Radio, RadioGroup, FormControlLabel } from "@mui/material";
import TextInput from "../../components/TextInput";
import ProfileAvatar from "../../components/ProfileAvatar";
import { Link } from "react-router-dom";
import Layout from "../../Layouts/Layout";

function SignUpSeeker() {
  return (
    <>
     <div className="w-full h-auto md:w-full h-auto flex flex-col bg-[#faf4ff]">
        <div className="flex items-center mt-4 ml-4">
          <img
            src="/iconpeople.svg"
            alt="CareerBridge Logo"
            className="w-10 h-10 mr-2 background-white"
          />
          <Typography variant="h5" fontWeight="bold" className="text-[#666568] text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
             The<span className="text-[#020202]">Career</span>Bridge
           </Typography>
        </div>
       <div className="w-full items-center text-center">
         <Typography variant="h5" fontWeight="bold" className="text-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
             Complete You profile
           </Typography>
           
           <form action="">
             <TextInput label="Name" type="text" />

           </form>

       </div>
    </div>
    </>
  );
}

export default SignUpSeeker;











