import { useState } from "react";
import { FaHome, FaBriefcase, FaUserCircle } from "react-icons/fa";
import { Typography } from "@mui/material";

function Navbar() {

    return(
       <>
       <div className="bg-white shadow-lg">
          <div className="m-2 p-2">
               {/* <img src="/iconpeople.svg" alt="CareerBridge Logo" className="w-10 h-10 mr-2"/> */}
               <Typography variant="h5" fontWeight="bold" className="text-[#666568] text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                  The<span className="text-[#020202]">Career</span>Bridge
                </Typography>

          </div>
       </div>
       </>
    );
}

export default Navbar;
