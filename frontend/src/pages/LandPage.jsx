import { Container, Button,Typography } from "@mui/material";
import {  Link } from "react-router-dom";
function LandPage() {
    
  return (
    <div className="flex flex-col md:flex-row h-screen">

      <div className="bg-[#f5f5f5] w-full md:w-1/2 flex flex-col ">

        <div className="flex items-center mt-4 ml-4">
      
          <img src="/iconpeople.svg" alt="CareerBridge Logo" className="w-10 h-10 mr-2 background-white" />
          <Typography variant="h5" fontWeight="bold" className="text-[#666568] text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            The<span className="text-[#020202]">Career</span>Bridge
          </Typography>
          
        </div>
        <Container
          maxWidth={false}
        // className="mt-10 md:w-[70%] lg:w-[50%] h-auto p-4 bg-[#faf4ff] rounded-lg flex flex-col item-left justify-center"
        className="flex-grow m-4 p-6 bg-[#faf4ff] rounded-lg flex flex-col justify-center"
        
        >
        <Typography variant="h3" fontWeight="bold" className="text-[#666568] text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
        <span className="text-[#020202]">Discover Your </span></Typography>
        {/* <br /> */}
        <Typography variant="h3" fontWeight="bold" className="text-[#666568] animate-bounce  text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
        <span className="text-[#956fe2]">Dream Career.</span></Typography>
         <br />
        <Typography variant="h5" fontWeight="" className="text-[#666568] text-sm sm:text-base md:text-lg lg:text-xl">
        {/* <span className="text-black">Get started on your path to ensure succsess <br />To get your dream job on our platform <br />This is where dreams comes true.</span>*/}
         <span className="text-black">
           Get started on your path to ensure success. To get your dream job on our platform, this is where dreams come true.
         </span>
        </Typography> 
         <Link to="/login" className="mt-3 w-40">
            <Button
              variant="contained"
              color="primary"
              sx={{
                background: "#956fe2",
                borderRadius: "40px",
                py: 1.5,
                fontSize: "14px",
                width: "100%",
              }}
              className="animate-bounce"
            >
              Get Started
            </Button>
          </Link>
          
        </Container>
        
      </div>

      {/* <div className="hidden md:block md:w-1/2"> */}
      <div className="w-full md:w-1/2 h-full md:h-full">
        <img
          src="/landpagephoto.svg"
          alt="LandPageImg"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

export default LandPage;
