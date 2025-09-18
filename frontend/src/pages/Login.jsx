import { Container, Button,Typography } from "@mui/material";
import TextInput from "../components/TextInput";

function Login() {
  return (
    <div className="flex flex-col md:flex-row h-screen">

      <div className="w-full md:w-1/2 flex flex-col">

        <div className="flex items-center mt-4 ml-4">
      
          <img src="/icon.svg" alt="CareerBridge Logo" className="w-15 h-15 mr-2" />
          <Typography variant="h5" fontWeight="bold" className="text-[#666568] text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            The<span className="text-[#020202]">Career</span>Bridge
          </Typography>
          
        </div>
        
        <Container
          maxWidth="sm"
          className="m-6 md:w-[70%] lg:w-[50%] h-auto p-4 bg-white rounded-lg flex flex-col items-center justify-center"
        >
          <h2 className="text-center font-bold text-2xl mt-2 mb-2">Welcome Back!</h2>

          {/* Email Input */}
          <TextInput label="Email" type="email" required/>

          {/* <TextInput label="Name" type="text" required /> */}
          {/* Password Input */}
          <TextInput label="Password" type="password" required  />

          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{background: "#956fe2" ,mt: 3, py: 1.5, fontSize: "16px", width:"70%" }}
          >
            Sign In
          </Button>
          <div className="flex justify-end mt-5">
            <a href="#" className="text-[#956fe2] font-bold font-medium text-sm underline ">
              Forgot password
            </a>
          </div>
         <p className="text-center mt-9 font-bold text-[#A8A8A8]">Dont have an Account? <a href="" className="underline text-[#956fe2]">signup</a></p>

        </Container>
      </div>

      <div className="hidden md:block md:w-1/2">
        <img
          src="/login.svg"
          alt="LoginPageImg"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

export default Login;
