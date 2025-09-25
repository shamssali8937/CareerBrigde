import { useState } from "react";
import Navbar from "../components/Navbar";
import { Drawer, Typography } from "@mui/material";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import { Accordion, AccordionSummary,AccordionDetails,} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { FaMapMarkerAlt, FaClock, FaMoneyBillWave, FaCalendarAlt, FaListUl } from "react-icons/fa"


function HomePage() {

     const [expanded, setExpanded] = useState(false);
     const [selectedjob,setselectedjob]=useState(null);
     const [opendrawer,setopendrawer]=useState(false);
      const handleChange = (panel) => (event, isExpanded) => {
           setExpanded(isExpanded ? panel : false);
            };
      const  handledetailbtn=(job)=>{
        setselectedjob(job);
        setopendrawer(true);
      }

      const jobs = [
             {
               id: "panel1",
               title: "Frontend Developer",
               location: "Karachi · Full-time",
               jobtype: "Remote",
               salary: "$2500",
               description: "Build modern UIs with React, Tailwind, and MUI. and has a proven experience of 6 months.",
               requirements: [
                 "Proficiency in React.js",
                 "Knowledge of Tailwind CSS and MUI",
                 "Understanding of Git workflows",
               ],
               postedDate: "2025-09-20",
               lastDate: "2025-10-05",
             }
            
      ];

    return(
           <>
           <Navbar/>
            <div className="flex justify-center bg-gray-100 font-sans antialiased min-h-screen pt-14">
             <div className="flex flex-col md:flex-row w-full mt-6 md:w-[85%] lg:w-[90%] gap-4 md:gap-6 px-2 md:px-6 py-4">
               <div className="w-full md:w-[25%] md:sticky md:top-20 self-start">
               <Card className="rounded-xl shadow-sm border border-gray-200">
                 <CardActionArea>
                   <CardMedia
                     component="img"
                     image="/iconbridge.jpg"
                     alt="profile"
                     sx={{height:80}}
                   />
                   <CardContent>
                     <Typography variant="h5" className="font-sans text-gray-900 text-sm font-semibold">
                       Shams Ali
                     </Typography>
                     <Typography variant="body2" className="text-gray-600">
                       2022-2025
                       <br />
                       Manager at shamspvtltd.
                    </Typography>
                   </CardContent>
                 </CardActionArea>
                 <CardActions>
                   <Button size="small" className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-lg">
                     Edit
                   </Button>
                 </CardActions>
                 </Card>
                    <Card className="mt-4 rounded-xl shadow-sm border border-gray-200">
                  <CardActionArea>
                    
                    <CardContent>
                      <Typography variant="h6" className="text-gray-900 text-sm font-semibold">
                        Headline
                      </Typography>
                      <Typography className="text-gray-600 text-xs">
                        Bachelors in InformationTechnology
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                  <CardActions>
                    <Button
                      size="small"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-lg"
                    >
                      Edit Profile
                    </Button>
                  </CardActions>
                </Card>
               </div>
           
               <div className="flex-1">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4 sm:sticky">
                 <Typography variant="h5" className="text-center text-gray-900 !font-sans text-base">Jobs Feed</Typography>
                </div>
                 <div className="space-y-3">
                        {jobs.map((job) => (
                               <Accordion
                                 key={job.id}
                                 expanded={expanded === job.id}
                                 onChange={handleChange(job.id)}
                                 sx={{
                                   borderRadius: "12px",
                                   boxShadow: "none",
                                   border: "1px solid #e5e7eb",
                                   "&:before": { display: "none" },
                                 }}
                               >
                                 <AccordionSummary
                                   expandIcon={<ExpandMoreIcon className="text-blue-600" />}
                                   className="hover:bg-gray-50 px-3"
                                 >
                                  <div className="flex flex-col sm:flex-row w-full sm:items-center justify-between">
                                   <Typography className="flex-1 text-sm font-semibold text-gray-800">
                                     {job.title}
                                   </Typography>
                                   <div className="flex flex-col mr-2 sm:flex-row sm:space-x-4 text-xs text-gray-500" >
                                    <span>{job.salary}/-</span>
                                    <span>{job.location}</span>
                                    <span>Apply by:{job.lastDate}</span>
                                   </div>
                                  </div>
                                 </AccordionSummary>
                                 <AccordionDetails className="px-3 pb-3">
                                   <Typography className="text-sm text-gray-700 mb-2">
                                     {job.description}
                                   </Typography>
                                   <Button
                                     variant="contained"
                                     onClick={()=>handledetailbtn(job)}
                                     className="bg-blue-600 !mt-3 hover:bg-blue-700 text-white text-xs rounded-md"
                                   >
                                     Details
                                   </Button>
                                 </AccordionDetails>
                               </Accordion>
                             ))}

                 </div>
               </div>
           
               <div className="hidden p-2 md:block w-[25%]  top-20 self-start">
                 <Card className="rounded-xl shadow-sm border border-gray-200 p-4">
                   <Typography className="text-gray-600 text-sm text-center">
                    Available company's
                   </Typography>

                   <div className="mt-2 p-1 w-full cursor-pointer shadow-lg hover:bg-blue-50">
                    <Typography className="text-gray-600 text-sm text-center">
                    Evergreen PvtLtd.
                   </Typography>
                   </div>
                 </Card>
               </div>
             </div>
           </div>

            <Drawer anchor="right" open={opendrawer} onClose={()=>setopendrawer(false)}>
              {
                selectedjob&&(
                  <div className="w-[400px] sm:w-[500px] h-full bg-white flex flex-col shadow-lg">
                    <div className="p-6 border-b border-gray-200">
                   <Typography variant="h6" className="!font-sans mb-3">{selectedjob.title}</Typography>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                      <FaMapMarkerAlt className="text-blue-600"/>
                       <span>{selectedjob.location}</span> 
                      <FaClock className="text-green-600"/>
                       <span>{selectedjob.jobtype}</span> 
                    </div>
                    </div>
                    <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
                        <div className="flex items-center gap-2">
                        <FaMoneyBillWave className="text-green-500" /> 
                        <span className="font-medium">Salary: {selectedjob.salary}</span>
                        </div>
                         <div className="flex items-center gap-2">
                        <FaCalendarAlt className="text-orange-500" /> 
                        <span className="font-medium">Posted: {selectedjob.postedDate}</span>
                        </div>
                         <div className="flex items-center gap-2">
                        <FaCalendarAlt className="text-red-500" /> 
                        <span className="font-medium">Last Date: {selectedjob.lastDate}</span>
                        </div> 
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                          <FaListUl className="text-purple-600"/>
                         <Typography className="mt-4 font-semibold text-gray-800">Requirements: </Typography>
                        </div>
                        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                         {
                          selectedjob.requirements.map((req,i)=>(
                            <li key={i}>{req}</li>
                          ))
                         }
                        </ul>
                    </div>
                    <div>
                      <Typography variant="h6" className="!font-sans text-gray-900 !mb-4">Job Description</Typography>
                      <Typography className="text-sm text-gray-700 leading-relaxed">{selectedjob.description}</Typography>
                    </div>
                    </div>
                    <div className="p-6 border-t border-gray-200">
                    <Button
                      variant="contained"
                      className="bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md w-full"
                    >
                      Easy Apply
                    </Button>
                    </div>
                  
                  </div>
                )
              }
            </Drawer>

           </>
    );

}

export default HomePage;


