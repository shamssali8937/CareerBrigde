import { useState } from "react";
import Navbar from "../components/Navbar";
import { Typography } from "@mui/material";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";


function HomePage() {

     const [expanded, setExpanded] = useState(false);

      const handleChange = (panel) => (event, isExpanded) => {
           setExpanded(isExpanded ? panel : false);
            };
      const jobs = [
             {
               id: "panel1",
               title: "Frontend Developer",
               location: "Karachi · Full-time",
               description: "Build modern UIs with React, Tailwind, and MUI.",
             },
             {
               id: "panel2",
               title: "Backend Developer",
               location: "Lahore · Full-time",
               description: "Work on APIs, authentication, and database integration.",
             },
             {
               id: "panel3",
               title: "UI/UX Designer",
               location: "Islamabad · Remote",
               description: "Design clean and intuitive user interfaces and experiences.",
             },
             {
               id: "panel4",
               title: "Mobile App Developer",
               location: "Karachi · Full-time",
               description: "Build cross-platform mobile apps using React Native or Flutter.",
             },
             {
               id: "panel5",
               title: "Data Scientist",
               location: "Lahore · Full-time",
               description: "Analyze data, build models, and deliver AI-driven insights.",
             },
             {
               id: "panel6",
               title: "DevOps Engineer",
               location: "Karachi · On-site",
               description: "Automate deployments, CI/CD pipelines, and cloud infrastructure.",
             },
             {
               id: "panel7",
               title: "Digital Marketing Specialist",
               location: "Islamabad · Full-time",
               description: "Plan and execute digital campaigns on social media & search engines.",
             },
             {
               id: "panel8",
               title: "QA Engineer",
               location: "Lahore · Full-time",
               description: "Write and run automated/manual tests to ensure product quality.",
             },
             {
               id: "panel9",
               title: "Product Manager",
               location: "Karachi · Hybrid",
               description: "Lead product strategy, roadmap, and coordination with teams.",
             },
             {
               id: "panel10",
               title: "Cloud Engineer",
               location: "Islamabad · Remote",
               description: "Design, deploy, and maintain scalable cloud infrastructure on AWS/Azure.",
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
                        Shams Ali
                      </Typography>
                      <Typography className="text-gray-600 text-xs">
                        Manager at shamspvtltd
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
                                   <Typography className="flex-1 text-sm font-semibold text-gray-800">
                                     {job.title}
                                   </Typography>
                                   <Typography className="hidden sm:block text-xs text-gray-500">
                                     {job.location}
                                   </Typography>
                                 </AccordionSummary>
                                 <AccordionDetails className="px-3 pb-3">
                                   <Typography className="text-sm text-gray-700 mb-2">
                                     {job.description}
                                   </Typography>
                                   <Button
                                     variant="contained"
                                     className="bg-blue-600 !mt-3 hover:bg-blue-700 text-white text-xs rounded-md"
                                   >
                                     Easy Apply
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

           </>
    );

}

export default HomePage;


