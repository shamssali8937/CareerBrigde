import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Box, Typography, CircularProgress, Button, Container} from "@mui/material";
import Grid from '@mui/material/Grid';
import Layout from "../Layouts/Layout";
import CircularProgressWithLabel from "./CircularProgressWithLabel";


function GoogleSuccess() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("Signing you in...");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const role = params.get("role"); // optional if role comes from backend

    if (!token) {
      setMessage("Failed to sign in. Redirecting to login...");
      setTimeout(() => navigate("/signin"), 3000);
      return;
    }

    // Save token
    localStorage.setItem("token", token);

    // Optional: fetch user details from backend
    // For now, we will assume backend sends role in token payload
    const decodedRole = localStorage.getItem("role"); // fallback
    let redirectPath = "/Homepage"; // default for jobseeker

    try {
      const payload = JSON.parse(atob(token.split(".")[1])); // decode JWT payload
      redirectPath = payload.role === "jobprovider" ? "/providerpage" : "/Homepage";
      localStorage.setItem("role", payload.role);
    } catch {
      redirectPath = "/Homepage";
    }

    // Animate progress bar
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          navigate(redirectPath);
          return 100;
        }
        return oldProgress + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col md:flex-row h-screen">
      
      <div className="w-full md:w-1/2 flex flex-col bg-[#faf4ff] ">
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

        <Container maxWidth="lg" className="flex-grow m-4 p-6 bg-[#faf4ff] rounded-lg flex flex-col justify-center items-center overflow-y-hidden">
             <div className="w-full flex flex-col items-start">
               {/* Left side content */}
               <div className="mb-2">
                    <Typography variant="h2" fontWeight="bold" className="!font-sans text-[#020202] text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl mb-2">Google Sign-In</Typography>
               </div>
           
                <div className="mb-2">
                   <Typography variant="h2" fontWeight="bold" className="text-[#956fe2] animate-bounce text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl mb-4">Successfull.</Typography>
                </div>
          
                <div className="mb-2">
               <Typography variant="h4" className="text-black text-sm sm:text-base md:text-lg lg:text-xl mb-6">
                 Signing you in... <br />
                 Redirecting you to your Dasboard.
               </Typography>
                </div>
                <div className="mt-4"> 
               <Link to="/signin" className="w-40">
                 <Button
                   variant="contained"
                   sx={{
                     background: "none",
                     borderRadius: "5px",
                     py: 1.5,
                     fontSize: "14px",
                     width: "100%",
                     border:"2px solid #956fe2",
                     color:"black"
                   }}
                   className="animate-bounce"
                 >
                   Go to HomePage Now
                 </Button>
               </Link>
               </div>
             </div>
        </Container>
      </div>

      {/* <div className="hidden bg-[#956fe2] md:block md:w-1/2 h-full"> */}
        <div className="bg-[#956fe2] w-full md:w-1/2 h-full flex justify-center items-center">
            <CircularProgressWithLabel value={progress}/>
     
      </div>

    </div>
  );
}

export default GoogleSuccess;
