import Navbar from "../../../components/Navbar";
import { Card, CardContent, Typography, Button, Drawer, Chip, colors} from "@mui/material";
import { useState } from "react";
import { FaCalendarAlt, FaFileAlt, FaMapMarkerAlt, FaClock, FaMoneyBillWave, FaListUl, FaUserTie} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addAppliedJobs, hideJob } from "../../../Redux/Slice/appliedJobSlice";

function AppliedJobs() {

   const [selectedapplication,setseleectedapplication]=useState(null);
   const [opendrawer,setopendrawer]=useState(false);
   const stateapplications=useSelector((state)=>state.appliedJobs);
   const dispatch = useDispatch();
   
   const handleviewdetails=(application)=>{
    setseleectedapplication(application);
    setopendrawer(true);
   }

  return (
    <>
       <Navbar/>
       <div className="pt-20 px-6 bg-gray-100 min-h-screen border-2">
          <Typography variant="h5" className="!mb-5 !font-sans text-center font-bld text-gray-800">Applied Jobs</Typography>
          {
            stateapplications.applications.length===0?(
                 <>
                   <Typography variant="h6" className="!mt-3 !font-sans text-center">You haven't applied yet</Typography>
                 </>
            ):(
              <>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {
                      stateapplications.applications.filter(app => !app.ishide).map((application,index)=>(
                        <Card key={index} className="!rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition">
                         <CardContent>
                           <div className="mb-4 border-b text-gray-600">
                            <Typography variant="h6" className="!font-sans text-center !mb-2 text-gray-900">{application.job.title}</Typography>
                           </div>
                           <Typography variant="h6" className="!font-sans text-sm text-gray-800 flex items-center gap-2 mt-2">
                            <FaMapMarkerAlt className="text-blue-600"/>
                            {application.job.location} | {application.job.jobtype}</Typography>
                           <Typography variant="h6" className="!font-sans  text-sm text-gray-800 flex items-center gap-2 mt-2">
                            <FaMoneyBillWave className="text-green-600" />
                            Salary: {application.job.salary}</Typography>
                            <Typography variant="h6" className="!font-sans  text-sm text-gray-800 flex items-center gap-2 mt-2">
                            <FaCalendarAlt className="text-orange-600" />
                            Applied on: {new Date(application.appliedDate).toLocaleDateString()}</Typography>
                             
                             <div className="font-sans mt-4 p-2 bg-gray-100 rounded-md flex items-center gap-2">
                                <FaFileAlt className="text-blue-600"/>
                                {
                                  application.cv.url?(
                                    <>
                                    <a href={application.cv.url} target="_blank" className="text-xs text-blue-600 hover:underline cursor-pointer transition">CV:{application.cv.name}</a>
                                    </>
                                  ):(
                                    <>
                                     <span className="text-xs text-gray-700">
                                         CV:{application.cv.name}   
                                     </span>
                                    </>
                                  )
                                }
                             </div>
                             <div className="flex justify-center">
                             <Button size="small" variant="outlined" onClick={()=>handleviewdetails(application)} className="!mt-4 text-blue-600 border-blue-600 hover:bg-blue-50">
                               View Details
                             </Button>
                             <Button size="small" variant="outlined" color="error" className="!mt-4 !ml-4 text-red-600 border-red-600 hover:bg-red-50"
                               onClick={()=>{
                                dispatch(hideJob(application.appliedID)); 
                                setseleectedapplication(null);
                                setopendrawer(false);
                                
                               }}>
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

       <Drawer anchor="right" open={opendrawer} onClose={()=>setopendrawer(false)}>
           {
             selectedapplication&&(
              <>
                <div className="w-[320px] sm:w-[500px] h-full bg-white flex flex-col shadow-lg">
                   <div className="p-6 border-b border-gray-200">
                       <Typography variant="h6" className="!font-sans !mb-3 text-gray-900">{selectedapplication.job.title}</Typography>
                       {
                        selectedapplication.job.company&&(
                          <>
                          <div className="flex items-center gap-3 mb-3">
                             <img src={selectedapplication.job.company.logo} alt="company-logo" className="w-12 h-12 rounded-full"/>
                             <div>
                                <Typography className="text-gray-900 text-sm !font-sans">{selectedapplication.job.company.name}</Typography>
                                <Typography className="text-gray-900 text-sm !font-sans flex items-center gap-1">
                                  <FaUserTie className="mr-2"/>
                                  {selectedapplication.job.company.representative}</Typography>
                             </div>
                          </div>
                          </>
                        )}
                        <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                           <FaMapMarkerAlt className="text-blue-600"/>
                           <span>{selectedapplication.job.location}</span>
                           <FaClock className="text-green-600"/>
                           <span>{selectedapplication.job.jobtype}</span>                                                          
                        </div>
                      </div>
                      <div className="flex-1 overflow-y-auto p-6 space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
                             <div className="flex items-center gap-2">
                               <FaMoneyBillWave className="text-green-500"/>
                               <span className="font-sans">Salary: {selectedapplication.job.salary}</span>
                             </div>
                             <div className="flex items-center gap-2">
                              <FaCalendarAlt className="text-orange-600" />
                              <span className="font-sans">Applied on: {new Date(selectedapplication.appliedDate).toLocaleDateString()}</span> 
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
                               <Typography variant="h6" className="!font-sans text-gray-900 !mb-4">Job Description</Typography>
                               <Typography  className="!font-sans text-gray-700 leading-relaxed">{selectedapplication.job.description}</Typography>
                            </div>
                            <div className="mt-4 p-2 bg-gray-100 rounded-md flex items-center gap-2">
                                <FaFileAlt className="text-blue-600"/>
                                {
                                  selectedapplication.cv.url?(
                                    <>
                                    <a href={selectedapplication.cv.url} target="_blank" className="text-xs text-blue-600 hover:underline cursor-pointer transition">CV:{selectedapplication.cv.name}</a>
                                    </>
                                  ):(
                                    <>
                                    <span className="text-xs text-gray-700">CV:{selectedapplication.cv.name}</span>
                                    </>
                                  )
                                }  
                            </div>
                             
                      </div>
                             <div className="p-6 border-t border-gray-200">
                                <Chip label="Pending"  className="!font-sans !bg-blue-700 !text-white w-full !rounded-none justify-center"/>      
                             </div>
                </div>
              </>
             )
           }
       </Drawer>

    </>
  );
};

export default AppliedJobs;




