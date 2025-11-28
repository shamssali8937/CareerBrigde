import Navbar from "../../../components/Navbar";
import { Card, CardContent, Typography, Button, Drawer, Modal, Box, IconButton, Chip, Menu, MenuItem, TextField,InputAdornment, Select, FormControl, InputLabel, } from "@mui/material";
import { useState, useEffect } from "react";
import {  FaMapMarkerAlt, FaMoneyBillWave, FaUserTie, FaCalendarAlt, FaFileAlt, FaQuestionCircle, FaBriefcase, FaGraduationCap, FaTasks, FaTools, FaSearch } from "react-icons/fa";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from '@mui/icons-material/Search';
import axios from 'axios';
import { useDispatch } from "react-redux";
import { setRole } from "../../../Redux/Slice/signupSlice";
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

      const dispatch=useDispatch();

      const backendUrl = "http://localhost:4321/";
      
       
//   const [jobs, setjobs] = useState([
//   {
//     id: 1,
//     title: "Frontend Developer",
//     description: "Build responsive UI with React and modern frameworks.",
//     location: "Lahore, PK",
//     jobtype: "Full-Time",
//     salary: "80,000 PKR",
//     company: {
//       logo: "/vite.svg",
//       name: "TechCorp",
//       representative: "Ali Khan",
//     },
//     applicants: [
//       {
//         id: 101,
//         name: "Sara Ahmed",
//         email: "sara.ahmed@example.com",
//         headline: "React Developer | UI Specialist",
//         about: "Passionate frontend developer with strong focus on UI/UX and accessibility.",
//         appliedDate: "2025-09-20",
//         cv: { name: "Sara_CV.pdf", url: "https://example.com/sara-cv.pdf" },
//         education: [
//           {
//             degree: "BS Computer Science",
//             institute: "LUMS",
//             year: "2021-2022",
//             description: "Focused on software engineering and web technologies.",
//           },
//         ],
//         experience: [
//           {
//             title: "Frontend Developer",
//             company: "ABC Tech",
//             years: "2020-2-Cruent",
//             duration: "2019-2022",
//             description: "Worked on building responsive React applications and improving performance.",
//           },
//         ],
//         skills: ["React", "JavaScript", "UI/UX", "Accessibility", ".NET", "Redux"],
//         picture: "https://i.pravatar.cc/150?img=47",
//         status: "Pending",
//         isviewed: false,
//         answers: [
//           { q: "Why should we hire you?", a: "I have 3 years of React experience." },
//           { q: "Expected Salary?", a: "75,000 PKR" },
//         ],
//       },
//       {
//         id: 102,
//         name: "Usman Ali",
//         email: "usman.ali@example.com",
//         headline: "Frontend Engineer | Angular & React",
//         about: "Skilled in modern frameworks with experience in scalable applications.",
//         appliedDate: "2025-09-21",
//         cv: { name: "Usman_CV.pdf", url: "https://example.com/ayesha-cv.pdf" },
//         education: [
//           { degree: "BS Software Engineering", institute: "FAST NUCES", year: "2020", description: "Specialized in frontend frameworks." },
//         ],
//         experience: [
//           { title: "Frontend Engineer", company: "XYZ Solutions", years: "2", duration: "2020-2022", description: "Developed Angular and React apps." },
//         ],
//         skills: ["React", "Angular", "TypeScript", "Tailwind"],
//         picture: "https://i.pravatar.cc/150?img=48",
//         status: "Shortlisted",
//         isviewed: false,
//         answers: [
//           { q: "Why should we hire you?", a: "Strong problem-solving and framework expertise." },
//         ],
//       },
//       {
//         id: 103,
//         name: "Ayesha Khan",
//         email: "ayesha.k@example.com",
//         headline: "Junior React Developer",
//         about: "Entry-level frontend developer eager to grow with a team.",
//         appliedDate: "2025-09-22",
//         cv: { name: "Ayesha_CV.pdf", url: "https://example.com/ayesha-cv.pdf" },
//         education: [
//           { degree: "BS IT", institute: "PUCIT", year: "2023", description: "Focused on frontend and database systems." },
//         ],
//         experience: [
//           { title: "Intern Developer", company: "StartUp PK", years: "1", duration: "2022-2023", description: "Worked on small React projects." },
//         ],
//         skills: ["JavaScript", "React", "HTML", "CSS"],
//         picture: "https://i.pravatar.cc/150?img=49",
//         status: "Rejected",
//         isviewed: false,
//         answers: [
//           { q: "Why should we hire you?", a: "Motivated and willing to learn quickly." },
//         ],
//       },
//     ],
//   },
//   {
//     id: 2,
//     title: "Backend Developer",
//     description: "Work with Node.js and databases to build scalable APIs.",
//     location: "Karachi, PK",
//     jobtype: "Full-Time",
//     salary: "100,000 PKR",
//     company: {
//       logo: "/vite.svg",
//       name: "CodeWorks",
//       representative: "Bilal Ahmed",
//     },
//     applicants: [
//       {
//         id: 201,
//         name: "Hamza Malik",
//         email: "hamza.m@example.com",
//         headline: "Node.js & Express Backend Developer",
//         about: "Strong backend skills with focus on scalable APIs.",
//         appliedDate: "2025-09-19",
//         cv: { name: "Hamza_CV.pdf", url: "https://example.com/ayesha-cv.pdf" },
//         education: [
//           { degree: "BS Computer Engineering", institute: "NUST", year: "2019", description: "Learned distributed systems and databases." },
//         ],
//         experience: [
//           { title: "Backend Developer", company: "TechX", years: "4", duration: "2019-2023", description: "Built REST APIs and integrated MongoDB." },
//         ],
//         skills: ["Node.js", "Express", "MongoDB", "SQL"],
//         picture: "https://i.pravatar.cc/150?img=50",
//         status: "Pending",
//         isviewed: false,
//       },
//       {
//         id: 202,
//         name: "Maryam Noor",
//         email: "maryam.noor@example.com",
//         headline: "Full Stack Developer",
//         about: "Experience in both frontend and backend, eager to work in challenging environments.",
//         appliedDate: "2025-09-20",
//         cv: { name: "Maryam_CV.pdf", url: "https://example.com/ayesha-cv.pdf" },
//         education: [
//           { degree: "BS Computer Science", institute: "IBA", year: "2020", description: "Focused on full stack web dev." },
//         ],
//         experience: [
//           { title: "Full Stack Developer", company: "NextGen Tech", years: "3", duration: "2020-2023", description: "Worked with MERN stack apps." },
//         ],
//         skills: ["React", "Node.js", "GraphQL", "PostgreSQL"],
//         picture: "https://i.pravatar.cc/150?img=51",
//         status: "Shortlisted",
//         isviewed: false,
//       },
//       {
//         id: 203,
//         name: "Ali Raza",
//         email: "ali.raza@example.com",
//         headline: "Backend Developer | Python & Django",
//         about: "Specialized in Django APIs, with experience in PostgreSQL.",
//         appliedDate: "2025-09-22",
//         cv: { name: "AliRaza_CV.pdf", url: "https://example.com/ayesha-cv.pdf" },
//         education: [
//           { degree: "BS IT", institute: "UET", year: "2018", description: "Backend development focus." },
//         ],
//         experience: [
//           { title: "Backend Developer", company: "DataFlow Ltd", years: "5", duration: "2018-2023", description: "Built secure Django REST APIs." },
//         ],
//         skills: ["Python", "Django", "PostgreSQL", "REST"],
//         picture: "https://i.pravatar.cc/150?img=52",
//         status: "Hired",
//         isviewed: false,
//       },
//     ],
//   },
//   {
//     id: 3,
//     title: "UI/UX Designer",
//     description: "Design intuitive user interfaces and experiences for mobile/web.",
//     location: "Islamabad, PK",
//     jobtype: "Contract",
//     salary: "60,000 PKR",
//     company: {
//       logo: "/vite.svg",
//       name: "Designify",
//       representative: "Zainab Sheikh",
//     },
//     applicants: [
//       {
//         id: 301,
//         name: "Fatima Tariq",
//         email: "fatima.t@example.com",
//         headline: "Creative UI/UX Designer",
//         about: "Skilled in Figma and Adobe XD with a portfolio of mobile app designs.",
//         appliedDate: "2025-09-18",
//         cv: { name: "Fatima_CV.pdf", url: "https://example.com/ayesha-cv.pdf" },
//         education: [
//           { degree: "BS Graphic Design", institute: "NCA", year: "2020", description: "Focus on digital design." },
//         ],
//         experience: [
//           { title: "UI Designer", company: "Creative Studio", years: "2", duration: "2020-2022", description: "Designed mobile app UIs." },
//         ],
//         skills: ["Figma", "Adobe XD", "Wireframing", "Prototyping"],
//         picture: "https://i.pravatar.cc/150?img=53",
//         status: "Pending",
//         isviewed: false,
//       },
//       {
//         id: 302,
//         name: "Ahmed Khan",
//         email: "ahmed.khan@example.com",
//         headline: "UX Researcher & Designer",
//         about: "Expert in user research, usability testing, and prototyping.",
//         appliedDate: "2025-09-19",
//         cv: { name: "Ahmed_CV.pdf", url: "https://example.com/ayesha-cv.pdf" },
//         education: [
//           { degree: "MS Human-Computer Interaction", institute: "FAST", year: "2022", description: "Specialization in user research." },
//         ],
//         experience: [
//           { title: "UX Designer", company: "UXLab", years: "3", duration: "2019-2022", description: "Conducted user research and improved UX." },
//         ],
//         skills: ["UX Research", "Usability Testing", "Wireframing", "Sketch"],
//         picture: "https://i.pravatar.cc/150?img=54",
//         status: "Shortlisted",
//       },
//       {
//         id: 303,
//         name: "Sana Javed",
//         email: "sana.j@example.com",
//         headline: "UI Designer | Illustrator",
//         about: "Blend of illustration and interface design for engaging visuals.",
//         appliedDate: "2025-09-20",
//         cv: { name: "Sana_CV.pdf", url: "https://example.com/ayesha-cv.pdf" },
//         education: [
//           { degree: "BS Design", institute: "SZABIST", year: "2021", description: "Illustration and graphic design focus." },
//         ],
//         experience: [
//           { title: "Visual Designer", company: "PixArt", years: "2", duration: "2021-2023", description: "Designed illustrations and UI graphics." },
//           { title: "Visual Designertwo", company: "PixArt", years: "2", duration: "2021-2023", description: "Designed illustrations and UI graphics." }
//         ],
//         skills: ["Illustrator", "Figma", "Adobe XD"],
//         picture: "https://i.pravatar.cc/150?img=55",
//         status: "Rejected",
//         isviewed: false,
//       },
//       {
//         id: 304,
//         name: "Sana Mukhtar",
//         email: "sana.j@example.com",
//         headline: "UI Designer | Illustrator",
//         about: "Blend of illustration and interface design for engaging visuals.",
//         appliedDate: "2025-09-20",
//         cv: { name: "Sana_CV.pdf", url: "https://example.com/ayesha-cv.pdf" },
//         education: [
//           { degree: "BS Design", institute: "SZABIST", year: "2021", description: "Illustration and graphic design focus." },
//         ],
//         experience: [
//           { title: "Visual Designer", company: "PixArt", years: "2", duration: "2021-2023", description: "Designed illustrations and UI graphics." },
//           { title: "Visual Designertwo", company: "PixArt", years: "2", duration: "2021-2023", description: "Designed illustrations and UI graphics." }
//         ],
//         skills: ["Illustrator", "Figma", "Adobe XD"],
//         picture: "https://i.pravatar.cc/150?img=55",
//         status: "Rejected",
//         isviewed: false,
//       },
//       {
//         id: 306,
//         name: "Sana Javed",
//         email: "sana.j@example.com",
//         headline: "UI Designer | Illustrator",
//         about: "Blend of illustration and interface design for engaging visuals.",
//         appliedDate: "2025-09-20",
//         cv: { name: "Sana_CV.pdf", url: "https://example.com/ayesha-cv.pdf" },
//         education: [
//           { degree: "BS Design", institute: "SZABIST", year: "2021", description: "Illustration and graphic design focus." },
//         ],
//         experience: [
//           { title: "Visual Designer", company: "PixArt", years: "2", duration: "2021-2023", description: "Designed illustrations and UI graphics." },
//           { title: "Visual Designertwo", company: "PixArt", years: "2", duration: "2021-2023", description: "Designed illustrations and UI graphics." }
//         ],
//         skills: ["Illustrator", "Figma", "Adobe XD"],
//         picture: "https://i.pravatar.cc/150?img=55",
//         status: "Rejected",
//         isviewed: false,
//       }
//     ],
//   },
// ]);

     const [jobs,setJobs]=useState([]);

      const handleviewapplicants=(job)=>{
        setselectedjob(job);
        setfilterstatus("All");
        setfilterview("All");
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
        setanchorEl(null);
        let mail="";
        if(status==="Rejected")
        {
          mail=`Dear ${selectedapplicant.seeker.user.name},\n\nThank you for applying for the position of ${selectedjob.title} at ${selectedjob.provider.user.name}. Unfortunately, we will not be moving forward with your application.\n\nWe wish you the best in your job search.\n\nRegards,\n${selectedjob.provider.positionInCompany}`;
        }
        else if(status==="Hired"){
          mail= `Congratulations ${selectedapplicant.seeker.user.name}!\n\nWe are pleased to offer you the position of ${selectedjob.title} at ${selectedjob.provider.user.name}. Our HR team will contact you shortly with further details.\n\nWelcome to the team!\n\nRegards,\n${selectedjob.provider.positionInCompany}`;
        }
        else if(status==="Shortlisted")
        {
          mail = `Dear ${selectedapplicant.seeker.user.name},\n\nWe are pleased to inform you that you have been shortlisted for the position of ${selectedjob.title} at ${selectedjob.provider.user.name}.\n\nInterview Details:\nDate: 2025-10-05\nTime: 11:00 AM\nVenue: Google Meet (link will be shared) OR Head Office, ${selectedjob.location}\n\nRegards,\n${selectedjob.provider.positionInCompany}`;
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

        const handlemailsend=()=>{
          // handleviewapplicants(selectedjob);
          setmailpopup(false);
        }

        const filterdapplicants=selectedjob?.applications?.filter((applicant)=>{
          const term=searchterm.toLowerCase();
          const matchsearch=applicant.seeker.user.name.toLowerCase().includes(term)||applicant.seeker.headline.toLowerCase().includes(term)||applicant.skills?.some((skill)=>skill.toLowerCase().includes(term));
          const matchstatus=filterstatus==="All"||applicant.status===filterstatus;
          const matchview=filterview==="All"?true:filterview==="Viewed"?applicant.isViewed:!applicant.isViewed;
          return matchsearch&&matchstatus&&matchview;
        })||[];

        const fetchJobsFromDB=async()=>{
             try{
                 const token=localStorage.getItem("token");
                 axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
                 const response=await axios.get("http://localhost:4321/api/auth/jobsWithApplication");
                 if(response.status===200){
                    console.log(response.data.jobsWithApplication);
                    dispatch(setRole(response.data.jobsWithApplication[0].provider.user.role));
                    setJobs(response.data.jobsWithApplication);
                 }
             }catch(err){
              console.log(err);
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
         fetchJobsFromDB();
        },[])
  
  
  return (
    <>
      <Navbar />
      
      <div className="pt-20 px-6 bg-gray-100 min-h-screen mb-10">
          <Typography variant="h5" className="!mb-5 font-bold text-center text-gray text-gray-800">Job Applicants</Typography>
      

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {
            jobs?.map((job)=>(
              <Card key={job._id} className="!rounded-2xl shadow-md border-gray-200 hover:shadow-lg transition flex flex-col" sx={{minHeight:"250px"}}>
                <CardContent className="flex flex-col flex-1">
                  <div className="pb-2 mb-2 border-b border-gray-300 flex items-center gap-2">
                  <FaBriefcase className="text-blue-600"/>
                  <Typography variant="h6" className="text-gray-900">{job.title}</Typography>
                  </div>
                  <Typography className="text-sm text-gray-600 flex-1">{job.description}</Typography>
                  <Typography className="text-sm text-gray-800 flex items-center gap-2 mt-3">
                    <FaMapMarkerAlt className="text-blue-600"/>
                    {job.location} || {job.jobType}
                  </Typography>
                  {
                    job.salary&&(
                      <Typography className="text-sm text-gray-800 flex items-center gap-2 mt-2">
                        <FaMoneyBillWave className="text-green-600"/>
                        {job.salary}
                      </Typography>
                    )
                  }
                  <div className="mt-4 pt-4 border-t border-gray-300">
                    <Button size="small" variant="outlined" onClick={()=>handleviewapplicants(job)} fullWidth className="text-blue-600 border-blue-600 hover:bg-blue-50">View Applicants</Button>
                  </div>
                </CardContent>    
              </Card>
            ))
          } 
      </div>
     </div>

     <Modal open={openpopup} onClose={()=>setopenpopup(false)}> 
        <Box className="p-4 absolute top-1/2 left-1/2 w-[90%] max-w-2xl bg-white rounded-lg shadow-lg transform -translate-x-1/2 -translate-y-1/2" sx={{
           height: "70vh",       
           display: "flex",
           flexDirection: "column",
         }}>
           <div className="flex justify-between items-center mb-4 border-b border-gray-300">
              <Typography variant="h6">Applicants</Typography>
              <IconButton onClick={()=>setopenpopup(false)}>
                <CloseIcon/>
              </IconButton>
           </div>
           <div className="p-2 flex gap-3 mb-3 mr-2">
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
                <MenuItem value="Viewed">Viewed</MenuItem>
                <MenuItem value="Not Viewed">Not Viewed</MenuItem>
              </Select>
            </FormControl>
           </div>
           <div className="p-2 overflow-y-auto flex-1">
             {
              filterdapplicants.length>0?(
                filterdapplicants.map((applicant)=>(
                  <div key={applicant._id} onClick={()=>handleopenapplicant(applicant)} className="p-3 border rounded-lg mb-3 hover:shadow cursor-pointer transition flex items-center gap-4">
                     
                    <div className="flex-1">
                     <Typography className="!font-sans">{applicant.seeker.name}</Typography>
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

     <Drawer anchor="right" open={opendrawer} onClose={()=>{setopendrawer(false);setopenpopup(true)}}>
        {
          selectedapplicant&&selectedjob&&(
            <>
              <div className="w-[310px] sm:w-[500px] h-full bg-white flex flex-col shadow-lg">
                   <div className="p-6 border-b border-gray-200">
                      <Typography variant="h6" className="text-gray-900">{selectedjob.title}</Typography>
                      <div className="flex items-center gap-3 mt-3">
                         <img src={`${backendUrl}${selectedjob.provider.user.photo}`} alt="logo of comapny" className="w-12 h-12 rounded-full"/>
                         <div>
                           <Typography className="font-medium">{selectedjob.provider.name}</Typography>
                           <Typography className="text-sm text-gray-600 flex items-center gap-1">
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
                   <div className="flex-1 overflow-y-auto p-6 space-y-4">
                      <div className="flex flex-col items-center text-center">
                         <img src={`${backendUrl}${selectedapplicant.seeker.user.photo}`||""} alt="picture" className="w-24 h-24 rounded-full mb-3"/>
                         <Typography variant="h6">{selectedapplicant.seeker.user.name}</Typography>
                          <Typography variant="h6" className="text-sm text-gray-600">{selectedapplicant.headline}</Typography>
                      </div>
                      <div className="flex justify-center">
                         <div className="text-sm text-gray-700 flex items-center gap-2">
                          <FaCalendarAlt className="text-orange-600"/>
                          <Typography variant="body2" className="!font-sans font-semibold">Applied On {new Date(selectedapplicant.appliedDate).toLocaleDateString()}</Typography>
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
     </Drawer>

       <Modal open={mailpopup} onClose={()=>setmailpopup(false)}>
          <Box className="absolute top-1/2 left-1/2 w-[90%] max-w-lg bg-white rounded-lg shadow-lg p-6 transform -translate-x-1/2 -translate-y-1/2">
            <div className="flex justify-between items-center mb-4">
              <Typography variant="h6" className="!mb-3">Email Preview</Typography>
              <IconButton onClick={()=>setmailpopup(false)}>
                <CloseIcon/>
              </IconButton>
            </div>
            <Typography className="!mb-2 text-gray-600">To:{selectedapplicant?.seeker.user.email||""}</Typography>
            <TextField multiline minRows={8} fullWidth value={mailmessage} onChange={(e)=>setmailmessage(e.target.value)}/>
            <Button className="!mt-4" variant="contained" color="primary" fullWidth onClick={handlemailsend}>Send Mail</Button>
          </Box>
       </Modal>
    </>
  );
}

export default JobApplicants;
