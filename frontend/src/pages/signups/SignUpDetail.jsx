import { Button, Typography, Radio, RadioGroup, FormControlLabel } from "@mui/material";
import TextInput from "../../components/TextInput";
import ProfileAvatar from "../../components/ProfileAvatar";
import { Link,useLocation } from "react-router-dom";
import Layout from "../../Layouts/Layout";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

function SignUpDetail() {
  
  const location = useLocation();
  const role = location.state?.role || "jobseeker";

  return (
     <Layout rightImage="/login.svg">
       <div className="flex flex-col items-center w-full mt-6">
          
           <div className="flex flex-col items-center">
            <ProfileAvatar onChange={(file)=>console.log()} />
           </div>
            <TextInput label="Name" type="text" required />
            <TextInput name="Phone" label="Contact Info" type="text"/>
            <TextInput label="Password" type="password" required /> 
            <TextInput label="Confirm Password" type="password" required />     
         
          <div className="flex justify-evenly w-full mt-10 mb-6">
            <Button
                 variant="contained"
                 color="primary"
                 component={Link}
                 to="/signup"
                 startIcon={<ArrowBackIcon />}
                 className="!mr-6"
                 sx={{
                   background: "#956fe2",
                   py: 1.5,
                   fontSize: "16px",
                   width: "25%",
                 }}>
                 Back
             </Button>    

            <Button
                 variant="contained"
                 color="primary"
                 endIcon={<ArrowForwardIcon/>}
                 component={Link}
                 to={role==="jobseeker"?"/signupseeker":"/signupprovider"}
                 sx={{
                   background: "#956fe2",
                   py: 1.5,
                   fontSize: "16px",
                   width: "25%",
                   }}>
                 Next
             </Button>
          </div>
                 
       </div>
     </Layout>

  );
}

export default SignUpDetail;


