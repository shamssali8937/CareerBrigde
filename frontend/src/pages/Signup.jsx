import { Button, Typography, Radio, RadioGroup, FormControlLabel } from "@mui/material";
import TextInput from "../components/TextInput";
import ProfileAvatar from "../components/ProfileAvatar";
import { Link } from "react-router-dom";
import Layout from "../Layouts/Layout";
import { useState } from "react";


function Signup() {

   const [role, setrole] = useState("jobseeker");

  return (
    <Layout rightImage="/login.svg">
      <h2 className="font-[Open_Sans] text-center font-bold text-2xl mt-2 mb-2">
        Welcome To CarreerBridge!
      </h2>
    <form action="" className="w-full flex flex-col items-center">
    <div className="flex flex-col items-center w-full gap-4">   
         <TextInput label="Email" type="email" required />   
      <div className="w-full flex justify-center mt-3">
        <RadioGroup row defaultValue="jobseeker"  value={role} onChange={(e) => setrole(e.target.value)} className="!flex justify-between w-[60%]">
          <FormControlLabel value="jobseeker" control={<Radio color="primary" />} label="Job Seeker" />
          <FormControlLabel value="jobprovider" control={<Radio color="primary" />} label="Job Provider" />
        </RadioGroup>
      </div>
    </div>
      <Button
        variant="contained"
        color="primary"
        component={Link}
        to="/signupdetail"
        state={{role}}
        fullWidth
        sx={{ background: "#956fe2", mt: 3, py: 1.5, fontSize: "16px", width: "70%" }}
      >
        Sign Up
      </Button>
     </form>
      <p className="text-center mt-9  text-[#A8A8A8]">
        Already have an Account?{" "}
        <Link to="/login" className="underline text-[#956fe2]">
          signin
        </Link>
      </p>
    </Layout>
  );
}

export default Signup;
