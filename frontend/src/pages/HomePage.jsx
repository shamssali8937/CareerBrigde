import { useState } from "react";
import Navbar from "../components/Navbar";
import { Typography } from "@mui/material";

function HomePage() {

    return(
           <>
           <Navbar/>
            
            <div className=" p-4 h-[calc(100vh-64px)] border-2 border-dashed flex bg-[#faf4ff]">
                <div className="p-2 shadow-lg rounded-4xl w-[25%] bg-white h-full">
                  <Typography variant="h5" fontWeight="bold" className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                      Profile
                    </Typography>
                </div>
                 <div className="ml-4 mr-4 p-2 rounded-4xl shadow-lg w-[50%] bg-white h-full">
                  <Typography variant="h5" fontWeight="bold" className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                    Available jobs
                  </Typography>
                </div>
                <div className="p-2 rounded-4xl shadow-lg w-[25%] bg-white h-full">
                  <Typography variant="h5" fontWeight="bold" className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                      Company's
                     </Typography>
                </div>

            </div>

           </>
    );

}

export default HomePage;


