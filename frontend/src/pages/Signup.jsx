import { Container, Button,Typography,Radio,RadioGroup,FormControlLabel } from "@mui/material";
import TextInput from "../components/TextInput";
import ProfileAvatar from "../components/ProfileAvatar";
import { Link } from "react-router-dom";
function Signup() {
  return (
    <div className="flex flex-col md:flex-row h-screen">

      <div className="w-full md:w-1/2 flex flex-col bg-[#faf4ff]">

        <div className="flex items-center mt-4 ml-4">
      
          <img src="/iconpeople.svg" alt="CareerBridge Logo" className="w-10 h-10 mr-2 background-white" />
          <Typography variant="h5" fontWeight="bold" className="text-[#666568] text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            The<span className="text-[#020202]">Career</span>Bridge
          </Typography>
          
        </div>
        
        <Container
          maxWidth="sm"
          className="m-6 md:w-[70%] lg:w-[50%] h-auto p-4 bg-[#faf4ff] rounded-lg flex flex-col items-center justify-center"
        >
          
           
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
              <Typography variant="subtitle1" className="mb-2 font-bold">Select Role</Typography>

              <RadioGroup row defaultValue="jobSeeker">
               <FormControlLabel value="jobSeeker" control={<Radio color="primary" />} label="Job Seeker"/>
               <FormControlLabel value="jobProvider" control={<Radio color="primary" />} label="Job Provider"/>
              </RadioGroup>

             </div>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{background: "#956fe2" ,mt: 3, py: 1.5, fontSize: "16px", width:"70%" }}
          >
            Sign Up
          </Button>
          
         <p className="text-center mt-9 font-bold text-[#A8A8A8]">Already have an Account? <Link to="/login" className="underline text-[#956fe2]">signin</Link></p>

        </Container>
      </div>

      {/* <div className="hidden md:block md:w-1/2"> */}
      <div className="w-full md:w-1/2 h-full md:h-full">
        <img
          src="/login.svg"
          alt="LoginPageImg"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

export default Signup;
