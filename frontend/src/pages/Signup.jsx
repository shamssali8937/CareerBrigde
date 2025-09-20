import { Button, Typography, Radio, RadioGroup, FormControlLabel } from "@mui/material";
import TextInput from "../components/TextInput";
import ProfileAvatar from "../components/ProfileAvatar";
import { Link } from "react-router-dom";
import Layout from "../Layouts/Layout";

function Signup() {
  return (
    <Layout rightImage="/login.svg">
    <form action="" className="w-full flex flex-col items-center">
    <div className="flex flex-col items-center w-full gap-4">   
         <TextInput label="Email" type="email" required />   
      <div className="w-full flex justify-center mt-3">
        <RadioGroup row defaultValue="jobSeeker">
          <FormControlLabel value="jobSeeker" control={<Radio color="primary" />} label="Job Seeker" />
          <FormControlLabel value="jobProvider" control={<Radio color="primary" />} label="Job Provider" />
        </RadioGroup>
      </div>
    </div>
      <Button
        variant="contained"
        color="primary"
        component={Link}
        to="/signupdetail"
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
