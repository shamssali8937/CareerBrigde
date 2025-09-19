import { Container, Button,Typography } from "@mui/material";
import TextInput from "../components/TextInput";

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
        <Typography variant="h5" fontWeight="bold" className="text-[#666568] text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            The<span className="text-[#020202]">Discover Your</span>Bridge
          </Typography>
      </div>

      <div className="hidden md:block md:w-1/2">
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
