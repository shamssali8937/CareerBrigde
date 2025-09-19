import { Button, Typography, Radio, RadioGroup, FormControlLabel } from "@mui/material";
import TextInput from "../components/TextInput";
import ProfileAvatar from "../components/ProfileAvatar";
import { Link } from "react-router-dom";
import Layout from "../Layouts/Layout";

function Signup() {
  return (
    <Layout rightImage="/login.svg">
      <div className="flex items-start justify-center w-full gap-1">
        <div className="flex flex-col gap-2 w-2/3">
          <TextInput label="Name" type="text" required />
          <TextInput label="Email" type="email" required />
        </div>
        <div className="flex flex-col items-center mt-4">
          <ProfileAvatar onChange={(file) => console.log(file)} />
        </div>
      </div>

      <div className="w-full mt-2 ml-15">
        <TextInput label="Password" type="password" required />
      </div>

      <div className="w-full mt-3 ml-15">
        <Typography variant="subtitle1" className="mb-2 font-bold">
          Select Role
        </Typography>

        <RadioGroup row defaultValue="jobSeeker">
          <FormControlLabel value="jobSeeker" control={<Radio color="primary" />} label="Job Seeker" />
          <FormControlLabel value="jobProvider" control={<Radio color="primary" />} label="Job Provider" />
        </RadioGroup>
      </div>

      <Button
        variant="contained"
        color="primary"
        fullWidth
        sx={{ background: "#956fe2", mt: 3, py: 1.5, fontSize: "16px", width: "70%" }}
      >
        Sign Up
      </Button>

      <p className="text-center mt-9 font-bold text-[#A8A8A8]">
        Already have an Account?{" "}
        <Link to="/login" className="underline text-[#956fe2]">
          signin
        </Link>
      </p>
    </Layout>
  );
}

export default Signup;
