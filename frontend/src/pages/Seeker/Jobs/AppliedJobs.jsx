import Navbar from "../../../components/Navbar";
import { Card, CardContent, Typography, Button, Drawer, Chip, colors} from "@mui/material";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { useEffect, useState } from "react";
import { FaCalendarAlt, FaFileAlt, FaMapMarkerAlt, FaClock, FaMoneyBillWave, FaListUl, FaUserTie} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addAppliedJobs, hideJob } from "../../../Redux/Slice/appliedJobSlice";
import axios from "axios";
import { setRole } from "../../../Redux/Slice/signupSlice";

function AppliedJobs() {

   const [selectedapplication,setseleectedapplication]=useState(null);
   const [opendrawer,setopendrawer]=useState(false);
   const stateapplications=useSelector((state)=>state.appliedJobs);
   const dispatch = useDispatch();

    const backendUrl = "http://localhost:4321/";

    const getStatusColor = (status) => {
    switch (status) {
      case "Accepted":
        return "!bg-green-600"; 
      case "Rejected":
        return "!bg-red-600";   
      case "Shortlisted":
        return "!bg-orange-600";   
      default:
        return "!bg-blue-700"; 
    }
  };
   
   const handleviewdetails=(application)=>{
    setseleectedapplication(application);
    setopendrawer(true);
   }

    function getFileName(cv) {
        if (!cv) return ""; // handle null/undefined
        const fullFileName = cv.split('/').pop(); // get last part of path
        const nameOnly = fullFileName.replace(/-\d+(?=\.\w+$)/, ''); // remove numeric suffix
        return nameOnly;
      }

    const fetchAlreadyAppliedJobs=async()=>{
             try{
               const token=localStorage.getItem("token");
               axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
                const response=await axios.get("http://localhost:4321/api/auth/jobApplications");
                if(response.status===200){
                 // console.log("applied jobs",response.data.applications);
                 dispatch(addAppliedJobs(response.data.applications))
                 dispatch(setRole(response.data.applications[0].seeker.user.role))
                }
             }catch(error){
               console.log("eror in fetching already applied jobs",error);
             }
           }


           const setIsdeleteToHideJobApplication=async(applicationId)=>{
               try{
                console.log(applicationId);
                const token=localStorage.getItem("token");
               axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
                  const response=await axios.delete(`http://localhost:4321/api/auth/deleteJobApplication/${applicationId}`);
                if(response.status===200){
                    dispatch(hideJob(applicationId)); 
                    setseleectedapplication(null);
                    setopendrawer(false);
                }
               }catch(error){
                console.log("error",error)
               }
           }

           useEffect(()=>{
            fetchAlreadyAppliedJobs();
           },[])

  return (
    <>
       <Navbar/>
       <div className="pt-20 px-4 sm:px-6 bg-gray-100 min-h-screen">
          <Typography variant="h5" className="!mb-2 !font-sans text-center font-bld text-gray-800">Applied Jobs</Typography>
          {
            stateapplications.applications.length===0?(
                 <>
                   <Typography variant="h6" className="!mt-3 !font-sans text-center">You haven't applied yet</Typography>
                 </>
            ):(
              <>
                <div className="pb-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {
                      stateapplications.applications.filter(app => !app.isdelete).map((application)=>(
                        <Card key={application._id} className="!rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition">
                         <CardContent className="flex flex-col h-full">
                          <div className="flex-1">
                           <div className="mb-4 border-b text-gray-600">
                            <Typography variant="h6" className="!font-sans text-center !mb-2 text-gray-900">{application.job.title}</Typography>
                           </div>
                           <Typography variant="h6" className="!font-sans text-sm text-gray-800 flex items-center gap-2 mt-2">
                            <FaMapMarkerAlt className="text-blue-600"/>
                            {application.job.location} | {application.job.jobType}</Typography>
                            {
                              application.job.salary&&(
                                <>
                                <Typography variant="h6" className="!font-sans  text-sm text-gray-800 flex items-center gap-2 mt-2">
                                <FaMoneyBillWave className="text-green-600" />
                                Salary: {application.job.salary}</Typography>
                               </> 
                              )  
                            }
                            <Typography variant="h6" className="!font-sans  text-sm text-gray-800 flex items-center gap-2 mt-2">
                            <FaCalendarAlt className="text-orange-600" />
                            Applied on: {new Date(application.applyDate).toLocaleDateString()}</Typography>
                             
                             <div className="font-sans mt-4 p-2 bg-gray-100 rounded-md flex items-center gap-2">
                                <FaFileAlt className="text-blue-600"/>
                                {
                                  application.cv?(
                                    <>
                                    <a href={`${backendUrl}${application.cv}`} target="_blank" className="text-blue-600 cursor-pointer hover:underline transition text-xs break-all">CV:{getFileName(application.cv)}</a>
                                    </>
                                  ):(
                                    <>
                                     <span className="text-xs text-gray-700">
                                         CV: No Cv   
                                     </span>
                                    </>
                                  )
                                }
                             </div>
                            </div>
                             <div className="flex flex-col sm:flex-row justify-center gap-2 mt-4">
                             <Button size="small" variant="outlined" onClick={()=>handleviewdetails(application)} className="text-blue-600 border-blue-600 hover:bg-blue-50">
                               View Details
                             </Button>
                             <Button size="small" variant="outlined" color="error" className="text-red-600 border-red-600 hover:bg-red-50"
                               onClick={()=>setIsdeleteToHideJobApplication(application.apId)}>
                               Hide
                             </Button>
                             </div>
                         </CardContent>
                        </Card>
                      ))
                    }
                </div>
              </>
            )
          }
       </div>

        <SwipeableDrawer anchor="right" open={opendrawer}  onClose={() => { setopendrawer(false)}} disableBackdropTransition={false} disableDiscovery={false} PaperProps={{sx: {width: {xs: "100vw",sm: "420px", md: "500px",},maxWidth: "500px",}}}>
       {/* <Drawer anchor="right" open={opendrawer} onClose={()=>setopendrawer(false)}> */}
           {
             selectedapplication&&(
              <>
                <div className="w-full sm:w-[420px] md:w-[500px] h-full bg-white flex flex-col shadow-lg">
                   <div className="p-6 border-b border-gray-200">
                       <Typography variant="h6" className="!font-sans !mb-3 text-gray-900">{selectedapplication.job.title}</Typography>
                       {
                        selectedapplication.job.provider&&(
                          <>
                          <div className="flex items-center gap-3 mb-3">
                             <img src={`${backendUrl}${selectedapplication.job.provider.user.photo}`} alt="company-logo" className="w-12 h-12 rounded-full"/>
                             <div>
                                <Typography className="text-gray-900 text-sm !font-sans">{selectedapplication.job.provider.companyname}</Typography>
                                <Typography className="text-gray-900 text-sm !font-sans flex items-center gap-1">
                                  <FaUserTie className="mr-2"/>
                                  {selectedapplication.job.provider.user.name}</Typography>
                             </div>
                          </div>
                          </>
                        )}
                        <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                           <FaMapMarkerAlt className="text-blue-600"/>
                           <span>{selectedapplication.job.location}</span>
                           <FaClock className="text-green-600"/>
                           <span>{selectedapplication.job.jobType}</span>                                                          
                        </div>
                      </div>
                      <div className="flex-1 overflow-y-auto p-6 space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
                             {selectedapplication.job.salary&&(
                              <>
                              <div className="flex items-center gap-2">
                               <FaMoneyBillWave className="text-green-500" /> 
                               <span className="font-medium">Salary: {selectedapplication.job.salary}</span>
                              </div>
                              </>
                              )}
                              
                             <div className="flex items-center gap-2">
                              <FaCalendarAlt className="text-orange-600" />
                              <span className="font-sans">Applied on: {new Date(selectedapplication.applyDate).toLocaleDateString()}</span> 
                             </div>
                          </div>
                           {
                            selectedapplication.job.requirements &&(
                              <>
                              <div>
                                 <div className="flex items-center gap-2 mb-2">
                                   <FaListUl className="mt-4 text-purple-600"/>
                                   <Typography variant="h6"  className="!mt-4 !font-sans text-gray-800">Requirements:</Typography>
                                 </div>
                                 <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                                     {
                                      selectedapplication.job.requirements.map((requirement,i)=>(
                                        <li key={i}>{requirement}</li>
                                      ))
                                     }
                                 </ul>
                              </div>
                              </>
                            )}
                            <div>
                             {
                                selectedapplication.job.screeningQuestions&&(
                                 <>
                                 <div>
                                 <div className="flex items-center gap-2 mb-2">
                                   <FaListUl className="text-purple-600"/>
                                  <Typography className="mt-4 font-semibold text-gray-800">Screening Questions: </Typography>
                                 </div>
                                 <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                                  {
                                   selectedapplication.job.screeningQuestions.map((scq,i)=>(
                                     <li key={i}>{scq}</li>
                                   ))
                                  }
                                 </ul>
                             </div>
                                 </>
                                )
                             }
                            </div>
                            <div>
                               <Typography variant="h6" className="!font-sans text-gray-900 !mb-4">Job Description</Typography>
                               <Typography  className="!font-sans text-gray-700 leading-relaxed">{selectedapplication.job.description}</Typography>
                            </div>
                            <div className="mt-4 p-2 bg-gray-100 rounded-md flex items-center gap-2">
                                <FaFileAlt className="text-blue-600"/>
                                {
                                  selectedapplication.cv?(
                                    <>
                                    <a href={`${backendUrl}${selectedapplication.cv}`} target="_blank" className="text-xs text-blue-600 hover:underline cursor-pointer transition">CV:{getFileName(selectedapplication.cv)}</a>
                                    </>
                                  ):(
                                    <>
                                    <span className="text-xs text-gray-700">CV: No Cv</span>
                                    </>
                                  )
                                }  
                            </div>
                             
                      </div>
                             <div className="p-6 border-t border-gray-200">
                                <Chip label={selectedapplication.status || "Pending"} className={`... ${getStatusColor(selectedapplication.status)} !font-sans  !text-white w-full !rounded-none justify-center`}/>      
                             </div>
                </div>
              </>
             )
           }
       </SwipeableDrawer>

    </>
  );
};

export default AppliedJobs;




