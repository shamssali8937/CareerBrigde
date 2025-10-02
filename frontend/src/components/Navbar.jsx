// import { useState } from "react";
// import { FaHome, FaBriefcase, FaUserCircle } from "react-icons/fa";
// import { Typography } from "@mui/material";
// import { Link } from "react-router-dom";
// import { useSelector } from "react-redux";
// function Navbar() {
    
//     const role=useSelector((state)=>state.signup.role);

//     return(
//        <>
//        <div className="fixed top-0 left-0 right-0  bg-white shadow-lg flex  justify-between items -center z-100">
//           <div className="m-2 p-2">
//                {/* <img src="/iconpeople.svg" alt="CareerBridge Logo" className="w-10 h-10 mr-2"/> */}
//                <Typography variant="h5" fontWeight="bold" className="!font-[Open_Sans] text-[#666568] text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
//                   The<span className="text-[#020202]">Career</span>Bridge
//                 </Typography>
//           </div>
//           <div className="flex items-center mr-10">
//             <Link to={role==="jobprovider"?"/providerpage":"/homepage"} className="mr-10 flex flex-col items-center text-gray-700 cursor-pointer hover:text-blue-600">
//                 <FaHome className="text-xl" />
//                 <span className="text-xs">Home</span>
//             </Link>
//             {
//                 role==="jobprovider"?(
//                   <Link to="/jobapplicants" className="mr-10 flex flex-col items-center text-gray-700 cursor-pointer hover:text-blue-600">
//                       <FaBriefcase className="text-xl" />
//                       <span className="text-xs">Job Applicants</span>
//                   </Link>        
//                 ):role==="jobseeker"?(
//                <Link to="/appliedjobs" className="mr-10 flex flex-col items-center text-gray-700 cursor-pointer hover:text-blue-600">
//                 <FaBriefcase className="text-xl" />
//                 <span className="text-xs">Applied Jobs</span>
//                </Link>
//                 ):null
//             }
            
//             <a className="flex flex-col items-center text-gray-700 cursor-pointer hover:text-blue-600">
//                 <FaUserCircle className="text-xl" />
//                 <span className="text-xs">Profile</span>
//             </a>
//           </div>
//        </div>
//        </>
//     );
// }

// export default Navbar;

import { FaHome, FaBriefcase } from "react-icons/fa";
import { Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import AccountMenu from "./AccountMenu"; // import AccountMenu

function Navbar({ onProfileClick }) {
  const role = useSelector((state) => state.signup.role);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 bg-white shadow-lg flex justify-between items-center z-100">
        <div className="m-2 p-2">
          <Typography
            variant="h5"
            fontWeight="bold"
            className="!font-[Open_Sans] text-[#666568] text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
          >
            The<span className="text-[#020202]">Career</span>Bridge
          </Typography>
        </div>

        <div className="flex items-center mr-10">
          {/* Home */}
          <Link
            to={role === "jobprovider" ? "/providerpage" : "/homepage"}
            className="mr-10 flex flex-col items-center text-gray-700 cursor-pointer hover:text-blue-600"
          >
            <FaHome className="text-xl" />
            <span className="text-xs">Home</span>
          </Link>

          {/* Job Applicants / Applied Jobs */}
          {role === "jobprovider" ? (
            <Link
              to="/jobapplicants"
              className="mr-7 flex flex-col items-center text-gray-700 cursor-pointer hover:text-blue-600"
            >
              <FaBriefcase className="text-xl" />
              <span className="text-xs">Job Applicants</span>
            </Link>
          ) : role === "jobseeker" ? (
            <Link
              to="/appliedjobs"
              className="mr-7 flex flex-col items-center text-gray-700 cursor-pointer hover:text-blue-600"
            >
              <FaBriefcase className="text-xl" />
              <span className="text-xs">Applied Jobs</span>
            </Link>
          ) : null}

          {/* Profile Menu */}
          <AccountMenu onProfileClick={onProfileClick} />
        </div>
      </div>
    </>
  );
}

export default Navbar;
