import Navbar from "../../../components/Navbar";
import { Card, CardContent, Typography, Button, Drawer, Modal, Box, IconButton, Chip, Menu, MenuItem, TextField,InputAdornment, Select, FormControl, InputLabel, } from "@mui/material";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { useState, useEffect } from "react";
import {  FaMapMarkerAlt, FaMoneyBillWave, FaUserTie, FaCalendarAlt, FaFileAlt, FaQuestionCircle, FaBriefcase, FaGraduationCap, FaTasks, FaTools, FaSearch } from "react-icons/fa";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from '@mui/icons-material/Search';
import axios from 'axios';
import { useDispatch, useSelector } from "react-redux";
import { setRole } from "../../../Redux/Slice/signupSlice";
import { setJobs } from "../../../Redux/Slice/appliedJobSlice";
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

function JobApplicants() {
  
      const [openpopup,setopenpopup]=useState(false);
      const [selectedjob,setselectedjob]=useState(null);
      const [selectedapplicant,setselectedapplicant]=useState(null);
      const [opendrawer,setopendrawer]=useState(false); 
      const [anchorEl,setanchorEl]=useState(null);
      const [mailpopup,setmailpopup]=useState(false);
      const [mailmessage,setmailmessage]=useState("");
      const statuses=["Pending","Hired","Shortlisted","Rejected"];
      const [searchterm,setsearchterm]=useState("");
      const [filterstatus,setfilterstatus]=useState("All");
      const [filterview,setfilterview]=useState("All");
      const [filterdapplicants,setFilterApplicants]=useState(null);
      const [loading, setLoading] = useState(true);

      // const  [mailMessage,setMailMessage]=useState("");
      const stateJobs=useSelector((state)=>state.appliedJobs.jobs);

      const dispatch=useDispatch();

      const backendUrl = "http://localhost:4321/";
      
     const [jobs,setjobs]=useState(stateJobs);

      const handleviewapplicants=(job)=>{
        setselectedjob(job);
        setfilterstatus("All");
        setfilterview("All");
         setsearchterm("");
        setopenpopup(true);
      }

      function getFileName(cv) {
        if (!cv) return ""; // handle null/undefined
        const fullFileName = cv.split('/').pop(); // get last part of path
        const nameOnly = fullFileName.replace(/-\d+(?=\.\w+$)/, ''); // remove numeric suffix
        return nameOnly;
      }

      const handleopenapplicant=(applicant)=>{
        if(!applicant.isViewed){
          changeViewedAndStatusInDb(applicant);
        }
        const updatedjobs = jobs.map((job) =>
          job._id === selectedjob._id
            ? {
                ...job,
                applications: job.applications.map((a) =>
                  a._id === applicant._id ? { ...a, isViewed: true } : a
                ),
              }
            : job
        );
      
        setJobs(updatedjobs);
        const updatedselectedjob = updatedjobs.find((job) => job._id === selectedjob._id);
        setselectedjob(updatedselectedjob);
        setselectedapplicant({ ...applicant, isViewed: true });
        // setselectedapplicant(applicant);
        setopenpopup(false);
        setopendrawer(true);
      }

      const handlestatus=(event)=>{
        setanchorEl(event.currentTarget);
      }

      const handlestatuschange=(status)=>{
        if(!selectedjob||!selectedapplicant)
        {
          return;
        }
        changeViewedAndStatusInDb(selectedapplicant,status);
        const updatedjob=jobs.map((job)=>
          job._id===selectedjob._id?{
            ...job,applications:job.applications.map((a)=>a._id===selectedapplicant._id?{...a,status}:a)
          }:job
        );
        setJobs(updatedjob);
        const updatedapllicant={...selectedapplicant,status};
        setselectedapplicant(updatedapllicant);
        const updatedCurrentJob = updatedjob.find((job) => job._id === selectedjob._id);
        setselectedjob(updatedCurrentJob);
        setanchorEl(null);
         let mail="";
         const providerIntro = `**${selectedjob.provider.user.name}, ${selectedjob.provider.positionInCompany} at ${selectedjob.provider.companyname}**`;
        if (status === "Rejected") {
           mail = `Subject: Update on Your Application for ${selectedjob.title}\n\n` +
           `Dear ${selectedapplicant.seeker.user.name},\n\n` +
           `From ${providerIntro}:\n\n` +
           `Thank you for applying for the position of ${selectedjob.title} at ${selectedjob.provider.companyname}. ` +
           `After careful consideration, we regret to inform you that we will not be moving forward with your application at this time.\n\n` +
           `We appreciate your interest in ${selectedjob.provider.companyname} and encourage you to apply for future opportunities. ` +
           `We wish you all the best in your career journey.\n\n` +`Sincerely,\n${selectedjob.provider.user.name}\n${selectedjob.provider.positionInCompany}\n${selectedjob.provider.companyname}`;
        } 
        else if (status === "Hired") {
           mail = `Subject: Job Offer for ${selectedjob.title} at ${selectedjob.provider.companyname}\n\n` +
           `Dear ${selectedapplicant.seeker.user.name},\n\n` +
           `From ${providerIntro}:\n\n` +
           `Congratulations! We are delighted to offer you the position of ${selectedjob.title} at ${selectedjob.provider.companyname}. ` +
           `Our HR team will reach out to you shortly with the onboarding process and further details.\n\n` +
           `For further procedure, you are contacted by ${selectedjob.provider.user.name}, ${selectedjob.provider.positionInCompany}, from ${selectedjob.provider.user.email}.\n\n` +
           `Welcome to ${selectedjob.provider.companyname}! We are excited to have you on board.\n\n` +
           `Best regards,\n${selectedjob.provider.user.name}\n${selectedjob.provider.positionInCompany}\n${selectedjob.provider.companyname}`;
        } 
        else if (status === "Shortlisted") {
           mail = `Subject: Interview Invitation for ${selectedjob.title} at ${selectedjob.provider.companyname}\n\n` +
         `Dear ${selectedapplicant.seeker.user.name},\n\n` +
         `From ${providerIntro}:\n\n` +
         `We are pleased to inform you that you have been shortlisted for the position of ${selectedjob.title} at ${selectedjob.provider.companyname}.\n\n` +
         `Interview Details:\n` +
         `Date: 2025-10-05\n` +
         `Time: 11:00 AM\n` +
         `Venue: Google Meet (link will be shared) OR Head Office, ${selectedjob.location}\n\n` +
         `For further procedure, you are contacted by ${selectedjob.provider.user.name}, ${selectedjob.provider.positionInCompany}, from ${selectedjob.provider.user.email}.\n\n` +
         `We look forward to speaking with you.\n\n` +
         `Sincerely,\n${selectedjob.provider.user.name}\n${selectedjob.provider.positionInCompany}\n${selectedjob.provider.companyname}`;
        }else if(status==="Pending"){
          return;
        }
        setmailmessage(mail);
        setmailpopup(true);
      }

         const getstatuscolor = (status) => {
          switch (status) {
            case "Shortlisted": return "#EF7C34";
            case "Hired": return "green";
            case "Rejected": return "red";
            default: return "blue";
          }
        };

        const handlemailsend=async()=>{
          try{

              let mailMessage={
              to:selectedapplicant.seeker.user.email,
              subject:`Update of your Job Application for ${selectedjob.title}`,
              message:mailmessage
             }
             const response=await axios.post("http://localhost:4321/api/auth/sendMail",mailMessage);
             if(!response.status===200){
                 console.log("failed to send mail");
             }
                console.log("succesfully send mail");
            setmailpopup(false);
          }catch(err){
            console.log("error",err)
          }
          // handleviewapplicants(selectedjob);
          
        }

        // const filterdapplicants=selectedjob?.applications?.filter((applicant)=>{
        //   const term=searchterm.toLowerCase();
        //   const matchsearch=applicant.seeker.user.name.toLowerCase().includes(term)||applicant.seeker.headline.toLowerCase().includes(term)||applicant.skills?.some((skill)=>skill.toLowerCase().includes(term));
        //   const matchstatus=filterstatus==="All"||applicant.status===filterstatus;
        //   const matchview=filterview==="All"?true:filterview==="Viewed"?applicant.isViewed:!applicant.isViewed;
        //   return matchsearch&&matchstatus&&matchview;
        // })||[];

        const serachApplicantsForJob=async()=>{
           try{
               if (!selectedjob) return;
               const filter={
                 jobId:selectedjob.jobId,
                 status: filterstatus === "All" ? "" : filterstatus,
                 searchword:searchterm.toLowerCase()
               }
               if (filterview !== "All") {
                  filter.viewed = filterview;
                }
               console.log(filter);
               const response=await axios.get("http://localhost:4321/api/auth/searchApplicants",{params: filter});
               if(response.status!==200){
                 console.log("error in filtering applicants");
               } 
               setFilterApplicants(response.data.application);
           }catch(err){
            console.log(err);
           }
        }

        const fetchJobsFromDB=async()=>{
             try{
                  setLoading(true);
                 const token=localStorage.getItem("token");
                 axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
                 const response=await axios.get("http://localhost:4321/api/auth/jobsWithApplication");
                 if(response.status===200){
                    // console.log(response.data.jobsWithApplication);
                    dispatch(setRole(response.data.jobsWithApplication[0].provider.user.role));
                  //  dispatch(setJobs(response.data.jobsWithApplication))
                    dispatch(setJobs(response.data.jobsWithApplication))
                    setjobs(response.data.jobsWithApplication);
                 }
             }catch(err){
              console.log(err);
             }finally{
              setLoading(false);
             }
        }

        const changeViewedAndStatusInDb=async(applicant,newStatus)=>{
             try{
                 const status=newStatus !== null ? newStatus : applicant.status;
                 const apId=applicant.apId;
                 const token=localStorage.getItem("token");
                 axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
                 console.log("status before",status);
                 console.log("Id before",apId);
                 const response=await axios.post(`http://localhost:4321/api/auth/changeApplicationStatus/${apId}`, { status });
                 if(response.status===200){
                   console.log("succesfully updated view")
                 }
             }catch(err){
              console.log(err);
             }
        }

        useEffect(()=>{
        if (!stateJobs || stateJobs.length === 0){
          fetchJobsFromDB();
        }else {
         setJobs(stateJobs);
         setLoading(false);
        }
        },[stateJobs])
  
        useEffect(()=>{
         const timeout = setTimeout(() => {
            serachApplicantsForJob()
          }, 300); // 300ms debounce
          return () => clearTimeout(timeout);
        },[filterstatus,searchterm,filterview,selectedjob])
  
  return (
    <>
      <Navbar />
      
      <div className="pt-20 px-6 bg-gray-100 min-h-screen">
          <Typography variant="h5" className="!mb-5 font-bold text-center text-gray text-gray-800">Job Applicants</Typography>
      
      {loading ? (
          <div className="grid gap-6 mb-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="!rounded-2xl shadow-md border-gray-200">
                <CardContent>
                  <Skeleton variant="text" sx={{ fontSize: "1.5rem", width: "60%" }} />
                  <Skeleton variant="rectangular" height={80} className="!mt-4" />
                  <Skeleton variant="rectangular" height={40} className="!mt-4" />
                </CardContent>
              </Card>
            ))}
          </div>
        ):(
      <div className="grid gap-6 mb-4 md:grid-cols-2 lg:grid-cols-3">
            {jobs && jobs.length > 0 ? (
              jobs.map((job) => (
                <Card key={job._id} className="!rounded-2xl shadow-md border-gray-200 hover:shadow-lg transition flex flex-col" sx={{ minHeight: "250px" }}>
                  <CardContent className="flex flex-col flex-1">
                    <div className="pb-2 mb-2 border-b border-gray-300 flex items-center gap-2">
                      <FaBriefcase className="text-blue-600"/>
                      <Typography variant="h6" className="text-gray-900">{job.title}</Typography>
                    </div>
                    <Typography className="text-sm text-gray-600 flex-1 text-justify !mb-3">{job.description}</Typography>
                    <Typography className="text-sm text-gray-800 flex items-center gap-2 mt-3">
                      <FaMapMarkerAlt className="text-blue-600"/>
                      {job.location} || {job.jobType}
                    </Typography>
                    {job.salary && (
                      <Typography className="text-sm text-gray-800 flex items-center gap-2 mt-2">
                        <FaMoneyBillWave className="text-green-600"/>
                        {job.salary}
                      </Typography>
                    )}
                    <div className="mt-4 pt-4 border-t border-gray-300">
                      <Button size="small" variant="outlined" onClick={() => handleviewapplicants(job)} fullWidth className="text-blue-600 border-blue-600 hover:bg-blue-50">View Applicants</Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Typography className="text-gray-500 text-center col-span-full mt-4">
                No jobs have applicants yet.
              </Typography>
            )}
          </div>
        )}
     </div>
     
     <Modal open={openpopup} onClose={()=>{setopenpopup(false);setsearchterm("")}}> 
        <Box className="p-4 absolute top-1/2 left-1/2 w-[90%] max-w-2xl bg-white rounded-lg shadow-lg transform -translate-x-1/2 -translate-y-1/2 h-[90vh] w-[95%] sm:h-[85vh] sm:max-w-2xl" sx={{
           height: "70vh",       
           display: "flex",
           flexDirection: "column",
         }}>
           <div className="flex justify-between items-center mb-4 border-b border-gray-300">
              <Typography variant="h6">Applicants For {selectedjob?.title}</Typography>
              <IconButton onClick={()=>setopenpopup(false)}>
                <CloseIcon/>
              </IconButton>
           </div>
           <div className="p-2 flex flex-col sm:flex-row gap-3 mb-3 mr-2 w-full">
             <TextField placeholder="Serach Applicants Name, Headline, etc" variant="outlined" size="small" fullWidth value={searchterm} onChange={(e)=>setsearchterm(e.target.value)}
              slotProps={{
                input:{
                  startAdornment:(
                      <InputAdornment position="start">
                        {/* <FaSearch className="text-gray-500"/> */}
                        <SearchIcon/>
                      </InputAdornment>
                  )
                }
              }}
              />
              <FormControl size="small" sx={{minWidth:120}}>
                 <InputLabel>Status</InputLabel>    
                 <Select value={filterstatus} label="Status" onChange={(e)=>setfilterstatus(e.target.value)}>
                    <MenuItem value="All">All</MenuItem>
                    {
                      statuses.map((s)=>(
                        <MenuItem key={s} value={s}>{s}</MenuItem>
                      ))
                    }
                 </Select>
              </FormControl>
               <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Viewed</InputLabel>
              <Select
                value={filterview}
                label="Viewed"
                onChange={(e) => setfilterview(e.target.value)}
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value={true}>Viewed</MenuItem>
                <MenuItem value={false}>Not Viewed</MenuItem>
              </Select>
            </FormControl>
           </div>
           <div className="p-2 overflow-y-auto flex-1">
             {
              filterdapplicants?.length>0?(
                filterdapplicants.map((applicant)=>(
                  <div key={applicant._id} onClick={()=>handleopenapplicant(applicant)} className="p-3 border rounded-lg mb-3 hover:shadow cursor-pointer transition flex items-center gap-4">
                     
                    <div className="flex-1">
                     <Typography className="!font-sans">{applicant.seeker.user.name}</Typography>
                     <Typography className="text-sm text-gray-600">{applicant.seeker.headline}</Typography>
                     <Typography className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <FaCalendarAlt className="text-orange-600"/>
                      Applied On {new Date(applicant.applyDate).toLocaleDateString()}
                     </Typography>
                     <div className="flex gap-2 mt-2">
                     <Chip size="small" label={applicant.status||"Pending"} className="!mt-2" sx={{backgroundColor:getstatuscolor(applicant.status),color:"white"}}/>
                      {applicant.isViewed && (
                         <Chip size="small" label="Viewed" className="!mt-2" sx={{ backgroundColor: "gray", color: "white" }} />
                       )}
                     </div>
                    </div>
                    <img 
                       src={`${backendUrl}${applicant.seeker.user.photo}`} 
                       alt={applicant.seeker.name} 
                       className="w-12 h-12 rounded-full object-cover border" 
                     />
                  </div>                  
                ))
              ):(
                <>
                <Typography className="text-gray-500 text-sm">No Applicants yet.</Typography>
                </>
              )
             }
           </div>
        </Box>
     </Modal>

      <SwipeableDrawer anchor="right" open={opendrawer}  onClose={() => { setopendrawer(false); setopenpopup(true) }} disableBackdropTransition={false} disableDiscovery={false}>
      {/* <Drawer anchor="right" open={opendrawer} onClose={()=>{setopendrawer(false);setopenpopup(true)}}> */}
        {
          selectedapplicant&&selectedjob&&(
            <>
              <div className="w-full sm:w-[420px] md:w-[500px] h-full bg-white flex flex-col shadow-lg" style={{maxWidth: "100vw"}}>
                   <div className="p-6 border-b border-gray-200">
                      <Typography variant="h6" className="text-gray-900">{selectedjob.title}</Typography>
                      <div className="flex items-center gap-3 mt-3">
                         <img src={`${backendUrl}${selectedjob.provider.user.photo}`} alt="logo of comapny" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full"/>
                         <div>
                           <Typography className="font-medium">{selectedjob.provider.name}</Typography>
                           <Typography className="text-xs sm:text-sm text-gray-600 flex flex-wrap gap-1 leading-tight">
                            <FaUserTie/>
                            {selectedjob.provider.positionInCompany} at {selectedjob.provider.companyname}</Typography>
                         </div>
                      </div>
                      <div className="flex flex-col mt-3 space-y-1 text-sm text-gray-700">
                         <div className="flex items-center gap-2">
                            <FaMapMarkerAlt className="text-blue-600"/>
                            <span>{selectedjob.location}</span> 
                            ||
                            <FaBriefcase className="text-green-600" /> 
                            <span>{selectedjob.jobType}</span>
                         </div>
                      </div>
                   </div>
                   <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
                      <div className="flex flex-col items-center text-center">
                         <img src={`${backendUrl}${selectedapplicant.seeker.user.photo}`||""} alt="picture" className="w-24 h-24 rounded-full mb-3"/>
                         <Typography variant="h6">{selectedapplicant.seeker.user.name}</Typography>
                          <Typography variant="h6" className="text-sm text-gray-600">{selectedapplicant.headline}</Typography>
                      </div>
                      <div className="flex justify-center">
                         <div className="text-sm text-gray-700 flex items-center gap-2">
                          <FaCalendarAlt className="text-orange-600"/>
                          <Typography variant="body2" className="!font-sans font-semibold">Applied On {new Date(selectedapplicant.applyDate).toLocaleDateString()}</Typography>
                         </div>
                      </div>
                       
                       <div className="border-b border-gray-600">
                      <Typography className="!mt-2 !mb-2 text-gray-900 !text-center">{selectedapplicant.seeker.about}</Typography>
                       </div>
                        
                        <div>
                          <Typography variant="h6" className="!mt-4 flex items-center gap-2 font-medium">
                            <FaGraduationCap className=" text-blue-600"/>
                            Education
                          </Typography>
                          {
                            selectedapplicant.seeker.education?.map((edu)=>(                            
                                <li key={edu._id} className="ml-7 mt-2 text-sm text-gray-600">
                                   <Typography className="font-medium text-justify">{edu.degree}.</Typography>
                                   <Typography className="text-justify">{edu.institute} ({edu.year}).</Typography>
                                   <Typography className="text-xs text-justify">{edu.description}.</Typography>
                                </li>                              
                            ))
                          }
                        </div>

                        <div>
                          <Typography variant="h6" className="!mt-4 flex items-center gap-2 font-medium">
                            <FaTasks className=" text-green-600"/>
                            Experiences
                          </Typography>
                          {
                            selectedapplicant.seeker.experience?.map((exp)=>(
                                   <li key={exp._id} className="ml-7 mt-2 text-sm text-gray-600">
                                   <Typography className="font-medium text-justify">{exp.title} - {exp.company}</Typography>
                                   <Typography className="text-justify !mt-1">{exp.duration}</Typography>
                                   <Typography className="text-xs text-justify">{exp.description}</Typography>
                                   </li>
                            ))
                          }
                        </div>

                        <div>
                           <Typography variant="h6" className="flex items-center gap-2 font-medium !mb-2">
                            <FaTools className="text-orange-600"/>
                            Skills
                           </Typography>
                           <div className="flex flex-wrap gap-2">
                             {
                              selectedapplicant.seeker.skills?.length>0?(
                                  selectedapplicant.seeker.skills.map((skill,index)=>(
                                    <Chip key={index} label={skill} size="small" className="!ml-7 !mt-2 "/>
                                  ))
                              ):(
                                <>
                                <Typography className="!ml-7 !mt-2 text-sm text-gray-600">Not Provided</Typography>
                                </>
                              )
                             }
                           </div>
                        </div>
                        {
                           selectedjob.screeningQuestions?.length > 0 && selectedapplicant.screeningAnswers?.length > 0 && (                             
                               <div>
                                 <div className="flex items-center gap-2 mb-2">
                                   <FaFileAlt className="text-blue-600 text-lg" />
                                   <Typography variant="h6" className="text-gray-800">Screening Questions</Typography>
                                 </div>
                                 {
                                   selectedjob.screeningQuestions.map((question, index) => (
                                     <div key={index} className="mb-4">
                                       <div className="ml-7 mb-1 rounded-lg bg-gray-50">
                                         <div className="flex items-start gap-2 mb-1">
                                           <FaQuestionCircle size={20} className="flex-shrink-0 mt-1 text-orange-600" />
                                           <Typography className="font-medium" sx={{ wordBreak: "break-word" }}> {question}</Typography>
                                         </div>
                                       </div>
                                       <Typography className="!ml-7 !mb-2 text-sm text-gray-600 pl-6" sx={{ wordBreak: "break-word" }}>
                                         {selectedapplicant.screeningAnswers[index] || "No answer provided"}
                                       </Typography>
                                     </div>
                                   ))
                                 }
                               </div>                             
                           )
                         }
                        <div className="mt-4 p-2 bg-gray-100 rounded-md flex items-center gap-2">
                            <FaFileAlt className="text-blue-600"/>
                            {
                              selectedapplicant.cv?(
                                <>
                                <a href={`${backendUrl}${selectedapplicant.cv}`} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline cursor-pointer transition">CV: {getFileName(selectedapplicant.cv)}</a>
                                </>
                              ):(
                                <>
                                <span className="text-sm text-gray-700">CV: {selectedapplicant.seeker.cv|| "No CV Uploaded"}</span>
                                </>
                              )
                            }
                        </div>
                   </div>

                    <div className="p-6 border-t border-gray-200">
                       <Chip label={selectedapplicant.status||"pending"} className="!font-sans w-full !rounded-none justify-center cursor-pointer" sx={{backgroundColor:getstatuscolor(selectedapplicant.status),color:"white"}} onClick={handlestatus}/>
                       <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={()=>setanchorEl(null)}>
                         {
                           statuses.map((status)=>(
                            <MenuItem key={status} onClick={()=>handlestatuschange(status)}>
                              {status}
                            </MenuItem>
                           ))
                         }
                       </Menu>
                    </div>
              </div>
            </>
          )
        }
     {/* </Drawer> */}
     </SwipeableDrawer>

       <Modal open={mailpopup} onClose={()=>setmailpopup(false)}>
          <Box className="absolute top-1/2 left-1/2 w-[90%] max-w-lg bg-white rounded-lg shadow-lg p-6 transform -translate-x-1/2 -translate-y-1/2">
            <div className="flex justify-between items-center mb-4">
              <Typography variant="h6" className="!mb-3">Email Preview</Typography>
              <IconButton onClick={()=>setmailpopup(false)}>
                <CloseIcon/>
              </IconButton>
            </div>
            <Typography className="!mb-2 text-gray-600">To:{selectedapplicant?.seeker.user.email||""}</Typography>
            <div className="border-none rounded p-2 max-h-72 overflow-y-auto mb-4 text-sm sm:text-base text-gray-700 whitespace-pre-wrap bg-gray-50">
            <TextField multiline minRows={8} fullWidth value={mailmessage}  onChange={(e)=>setmailmessage(e.target.value)} InputProps={{className:"border-none"}}/>
            </div>
            <Button className="!mt-4" variant="contained" color="primary" fullWidth onClick={handlemailsend}>Send Mail</Button>
          </Box>
       </Modal>
    </>
  );
}

export default JobApplicants;
