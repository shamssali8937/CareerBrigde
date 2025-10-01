import Navbar from "../../components/Navbar";
import { Card, CardContent, Typography, Button, Drawer, Modal, Box, IconButton, Chip, Menu, MenuItem, TextField } from "@mui/material";
import { useState } from "react";
import {  FaMapMarkerAlt, FaMoneyBillWave, FaUserTie, FaCalendarAlt, FaFileAlt, FaQuestionCircle, FaBriefcase, FaGraduationCap, FaTasks, FaTools } from "react-icons/fa";
import CloseIcon from "@mui/icons-material/Close";
function JobApplicants() {
  
      const [openpopup,setopenpopup]=useState(false);
      const [selectedjob,setselectedjob]=useState(null);
      const [selectedapplicant,setselectedapplicant]=useState(null);
      const [opendrawer,setopendrawer]=useState(false); 
      const [anchorEl,setanchorEl]=useState(null);
      const [mailpopup,setmailpopup]=useState(false);
      const [mailmessage,setmailmessage]=useState("");
      const statuses=["Pending","Hired","Shortlisted","Rejected"];
      const handleviewapplicants=(job)=>{
        setselectedjob(job);
        setopenpopup(true);
      }

      const handleopenapplicant=(applicant)=>{
        setselectedapplicant(applicant);
        setopenpopup(false);
        setopendrawer(true);
      }

      const handlestatus=(event)=>{
        setanchorEl(event.currentTarget);
      }

      const handlestatuschange=(status)=>{
        setselectedapplicant({...selectedapplicant,status});
        setanchorEl(null);
        let mail="";
        if(status==="Rejected")
        {
          mail=`Dear ${selectedapplicant.name},\n\nThank you for applying for the position of ${selectedjob.title} at ${selectedjob.company.name}. Unfortunately, we will not be moving forward with your application.\n\nWe wish you the best in your job search.\n\nRegards,\n${selectedjob.company.representative}`;
        }
        else if(status==="Hired"){
          mail= `Congratulations ${selectedapplicant.name}!\n\nWe are pleased to offer you the position of ${selectedjob.title} at ${selectedjob.company.name}. Our HR team will contact you shortly with further details.\n\nWelcome to the team!\n\nRegards,\n${selectedjob.company.representative}`;
        }
        else if(status==="Shortlisted")
        {
          mail = `Dear ${selectedapplicant.name},\n\nWe are pleased to inform you that you have been shortlisted for the position of ${selectedjob.title} at ${selectedjob.company.name}.\n\nInterview Details:\nDate: 2025-10-05\nTime: 11:00 AM\nVenue: Google Meet (link will be shared) OR Head Office, ${selectedjob.location}\n\nRegards,\n${selectedjob.company.representative}`;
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
          setmailpopup(false);
        }

       const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    description: "Build responsive UI with React and modern frameworks.",
    location: "Lahore, PK",
    jobtype: "Full-Time",
    salary: "80,000 PKR",
    company: {
      logo: "/vite.svg",
      name: "TechCorp",
      representative: "Ali Khan",
    },
    applicants: [
      {
        id: 101,
        name: "Sara Ahmed",
        email: "sara.ahmed@example.com",
        headline: "React Developer | UI Specialist",
        about: "Passionate frontend developer with strong focus on UI/UX and accessibility.",
        appliedDate: "2025-09-20",
        cv: { name: "Sara_CV.pdf", url: "https://example.com/sara-cv.pdf" },
        education: "BS Computer Science - LUMS",
        experience: "3 years at ABC Tech",
        skills: ["React", "JavaScript", "UI/UX", "Accessibility",".NET","Redux"],
        picture: "https://i.pravatar.cc/150?img=47",
        answers: [
          { q: "Why should we hire you?", a: "I have 3 years of React experience." },
          { q: "Expected Salary?", a: "75,000 PKR" }
        ]
      },
      {
        id: 102,
        name: "Hassan Raza",
        email: "hassan.raza@example.com",
        headline: "Frontend & Mobile Developer",
        about: "Skilled in React Native, React, and TailwindCSS.",
        appliedDate: "2025-09-22",
        cv: { name: "Hassan_CV.pdf", url: "https://example.com/hassan-cv.pdf" },
        education: "BS Software Engineering - UMT",
        experience: "2 years at MobileSoft",
        skills: ["React Native", "React", "TailwindCSS"],
        picture: "https://i.pravatar.cc/150?img=12",
        answers: []
      }
    ]
  },
  {
    id: 2,
    title: "Backend Engineer",
    description: "Work on APIs, databases, and server-side logic.",
    location: "Karachi, PK",
    jobtype: "Remote",
    salary: "120,000 PKR",
    company: {
      logo: "/vite.svg",
      name: "SoftWorks",
      representative: "Ayesha Noor",
    },
    applicants: [
      {
        id: 201,
        name: "Bilal Ahmed",
        email: "shamssali729@gmail.com",
        headline: "Backend Engineer | Node.js & SQL",
        about: "Specialized in APIs and databases.",
        appliedDate: "2025-09-21",
        cv: { name: "Bilal_CV.pdf", url: "https://example.com/bilal-cv.pdf" },
        education: "BS IT - FAST NUCES",
        experience: "4 years at DataSoft",
        skills: ["Node.js", "Express", "SQL", "MongoDB"],
        picture: "https://i.pravatar.cc/150?img=33",
        answers: []
      }
    ]
  },
  {
    id: 3,
    title: "UI/UX Designer",
    description: "Design user-friendly interfaces and experiences.",
    location: "Islamabad, PK",
    jobtype: "Hybrid",
    salary: "90,000 PKR",
    company: {
      logo: "/vite.svg",
      name: "DesignPro",
      representative: "Usman Tariq",
    },
    applicants: [
      {
        id: 301,
        name: "Mariam Khan",
        email: "mariam.khan@example.com",
        headline: "Creative UI/UX Designer",
        about: "Focused on usability and modern design trends.",
        appliedDate: "2025-09-23",
        cv: { name: "Mariam_CV.pdf", url: "https://example.com/mariam-cv.pdf" },
        education: "BS Design - NCA",
        experience: "2 years at Pixel Studio",
        skills: ["Figma", "Adobe XD", "Wireframing", "Prototyping"],
        picture: "https://i.pravatar.cc/150?img=24",
        answers: [
          { q: "Why UI/UX?", a: "Because I love designing meaningful experiences." },
          { q: "Tools expertise?", a: "Figma, Adobe XD, Photoshop." },
          { q: "Remote work experience?", a: "Yes, 1 year remote for US clients." },
          { q: "Biggest strength?", a: "Empathy-driven design." },
          { q: "Expected Salary?", a: "85,000 PKR" }
        ]
      },
      {
        id: 302,
        name: "Omar Farooq",
        email: "omar.farooq@example.com",
        headline: "UX Researcher & Designer",
        about: "Skilled at conducting user research and usability testing.",
        appliedDate: "2025-09-25",
        cv: { name: "Omar_CV.pdf", url: "https://example.com/omar-cv.pdf" },
        education: "MS Human-Computer Interaction - COMSATS",
        experience: "3 years at UX Labs",
        skills: ["User Research", "Wireframing", "Accessibility"],
        picture: "https://i.pravatar.cc/150?img=15",
        answers: [
          { q: "Why should we hire you?", a: "I combine research and design skills." },
          { q: "What motivates you?", a: "Creating products people love to use." },
          { q: "Experience with teams?", a: "Worked in cross-functional teams." },
          { q: "Biggest challenge faced?", a: "Convincing stakeholders of user feedback." },
          { q: "Expected Salary and what luxieries you ecpect form us and why we dont want to give that?", a: "90,000 PKR" }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Data Scientist",
    description: "Analyze data, build predictive models, and generate insights.",
    location: "Remote, PK",
    jobtype: "Contract",
    salary: "150,000 PKR",
    company: {
      logo: "/vite.svg",
      name: "DataVision",
      representative: "Rizwan Malik",
    },
    applicants: [
      {
        id: 401,
        name: "Nida Sheikh",
        email: "nida.sheikh@example.com",
        headline: "ML Engineer | Data Scientist",
        about: "Passionate about AI and machine learning applications.",
        appliedDate: "2025-09-24",
        cv: { name: "Nida_CV.pdf", url: "https://example.com/nida-cv.pdf" },
        education: "MS Data Science - LUMS",
        experience: "2 years at AI Hub",
        skills: ["Python", "TensorFlow", "Pandas", "SQL"],
        picture: "https://i.pravatar.cc/150?img=28",
        answers: [
          { q: "Why Data Science?", a: "I enjoy finding insights from data." },
          { q: "Favorite ML algorithm?", a: "Random Forest and XGBoost." },
          { q: "Experience with big data?", a: "Used Spark for large datasets." },
          { q: "Biggest project?", a: "Fraud detection system for banks." },
          { q: "Expected Salary?", a: "160,000 PKR" }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "DevOps Engineer",
    description: "Manage CI/CD pipelines, cloud infrastructure, and deployments.",
    location: "Faisalabad, PK",
    jobtype: "Full-Time",
    salary: "110,000 PKR",
    company: {
      logo: "/vite.svg",
      name: "CloudOps",
      representative: "Hamza Yousaf",
    },
    applicants: [
      {
        id: 501,
        name: "Asad Mehmood",
        email: "asad.mehmood@example.com",
        headline: "Cloud & DevOps Specialist",
        about: "Hands-on with AWS, Docker, and Kubernetes.",
        appliedDate: "2025-09-26",
        cv: { name: "Asad_CV.pdf", url: "https://example.com/asad-cv.pdf" },
        education: "BS Software Engineering - GIKI",
        experience: "3 years at Cloudify",
        skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
        picture: "https://i.pravatar.cc/150?img=17",
        answers: [
          { q: "Why DevOps?", a: "I enjoy automating deployments." },
          { q: "Cloud platforms expertise?", a: "AWS and Azure." },
          { q: "Biggest achievement?", a: "Reduced deployment time by 80%." },
          { q: "How do you handle stress?", a: "By automation and monitoring." },
          { q: "Expected Salary?", a: "115,000 PKR" }
        ]
      },
      {
        id: 502,
        name: "Iqra Javed",
        email: "iqra.javed@example.com",
        headline: "DevOps Engineer | Linux Expert",
        about: "Focused on infrastructure automation and security.",
        appliedDate: "2025-09-27",
        cv: { name: "Iqra_CV.pdf", url: "https://example.com/iqra-cv.pdf" },
        education: "BS IT - Punjab University",
        experience: "2 years at NetOps",
        skills: ["Linux", "Ansible", "Docker", "Terraform"],
        picture: "https://i.pravatar.cc/150?img=31",
        answers: [
          { q: "Why do you want this role?", a: "It matches my passion for automation." },
          { q: "Experience with CI/CD?", a: "Set up pipelines using Jenkins & GitHub Actions." },
          { q: "How do you handle downtime?", a: "By monitoring and proactive alerts." },
          { q: "What tools do you use?", a: "Ansible, Docker, Terraform." },
          { q: "Expected Salary?", a: "110,000 PKR" }
        ]
      }
    ]
  }
     ];

  return (
    <>
      <Navbar />
      
      <div className="pt-20 px-6 bg-gray-100 min-h-screen">
          <Typography variant="h5" className="!mb-5 font-bold text-center text-gray text-gray-800">Job Applicants</Typography>
      

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {
            jobs?.map((job)=>(
              <Card key={job.id} className="!rounded-2xl shadow-md border-gray-200 hover:shadow-lg transition flex flex-col" sx={{minHeight:"250px"}}>
                <CardContent className="flex flex-col flex-1">
                  <div className="pb-2 mb-2 border-b border-gray-300 flex items-center gap-2">
                  <FaBriefcase className="text-blue-600"/>
                  <Typography variant="h6" className="text-gray-900">{job.title}</Typography>
                  </div>
                  <Typography className="text-sm text-gray-600 flex-1">{job.description}</Typography>
                  <Typography className="text-sm text-gray-800 flex items-center gap-2 mt-3">
                    <FaMapMarkerAlt className="text-blue-600"/>
                    {job.location} || {job.jobtype}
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
        <Box className="absolute top-1/2 left-1/2 w-[90%] max-w-md bg-white rounded-lg shadow-lg p-6 transform -translate-x-1/2 -translate-y-1/2">
           <div className="flex justify-between items-center mb-4 border-b border-gray-300">
              <Typography variant="h6">Applicants</Typography>
              <IconButton onClick={()=>setopenpopup(false)}>
                <CloseIcon/>
              </IconButton>
           </div>
           <div>
             {
              selectedjob?.applicants.length>0?(
                selectedjob.applicants.map((applicant)=>(
                  <>
                  <div key={applicant.id} onClick={()=>handleopenapplicant(applicant)} className="p-3 border rounded-lg mb-3 hover:shadow cursor-pointer transition">
                     <Typography className="!font-sans">{applicant.name}</Typography>
                     <Typography className="text-sm text-gray-600">{applicant.headline}</Typography>
                     <Typography className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <FaCalendarAlt className="text-orange-600"/>
                      Applied On {new Date(applicant.appliedDate).toLocaleDateString()}
                     </Typography>
                  </div>
                  </>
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

     <Drawer anchor="right" open={opendrawer} onClose={()=>setopendrawer(false)}>
        {
          selectedapplicant&&selectedjob&&(
            <>
              <div className="w-[310px] sm:w-[500px] h-full bg-white flex flex-col shadow-lg">
                   <div className="p-6 border-b border-gray-200">
                      <Typography variant="h6" className="text-gray-900">{selectedjob.title}</Typography>
                      <div className="flex items-center gap-3 mt-3">
                         <img src={selectedjob.company.logo} alt="logo of comapny" className="w-12 h-12 rounded-full"/>
                         <div>
                           <Typography className="font-medium">{selectedjob.company.name}</Typography>
                           <Typography className="text-sm text-gray-600 flex items-center gap-1">
                            <FaUserTie/>
                            {selectedjob.company.representative}</Typography>
                         </div>
                      </div>
                      <div className="flex flex-col mt-3 space-y-1 text-sm text-gray-700">
                         <div className="flex items-center gap-2">
                            <FaMapMarkerAlt className="text-blue-600"/>
                            <span>{selectedjob.location}</span> 
                            ||
                            <FaBriefcase className="text-green-600" /> 
                            <span>{selectedjob.jobtype}</span>
                         </div>
                      </div>
                   </div>
                   <div className="flex-1 overflow-y-auto p-6 space-y-4">
                      <div className="flex flex-col items-center text-center">
                         <img src={selectedapplicant.picture||""} alt="picture" className="w-24 h-24 rounded-full mb-3"/>
                         <Typography variant="h6">{selectedapplicant.name}</Typography>
                          <Typography variant="h6" className="text-sm text-gray-600">{selectedapplicant.headline}</Typography>
                      </div>
                      <div className="flex justify-center">
                         <div className="text-sm text-gray-700 flex items-center gap-2">
                          <FaCalendarAlt className="text-orange-600"/>
                          <Typography variant="body2" className="!font-sans font-semibold">Applied On {new Date(selectedapplicant.appliedDate).toLocaleDateString()}</Typography>
                         </div>
                      </div>
                       
                       <div className="border-b border-gray-600">
                      <Typography className="!mt-2 !mb-2 text-gray-900 !text-center">{selectedapplicant.about}</Typography>
                       </div>
                        
                        <div>
                          <Typography variant="h6" className="!mt-4 flex items-center gap-2 font-medium">
                            <FaGraduationCap className=" text-blue-600"/>
                            Education
                          </Typography>
                          <Typography className="!ml-7 !mt-2 text-sm text-gray-600">{selectedapplicant.education}</Typography>
                        </div>

                        <div>
                          <Typography variant="h6" className="!mt-4 flex items-center gap-2 font-medium">
                            <FaTasks className=" text-green-600"/>
                            Experiences
                          </Typography>
                          <Typography className="!ml-7 !mt-2 text-sm text-gray-600">{selectedapplicant.experience}</Typography>
                        </div>

                        <div>
                           <Typography variant="h6" className="flex items-center gap-2 font-medium !mb-2">
                            <FaTools className="text-orange-600"/>
                            Skills
                           </Typography>
                           <div className="flex flex-wrap gap-2">
                             {
                              selectedapplicant.skills?.length>0?(
                                  selectedapplicant.skills.map((skill,index)=>(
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
                          selectedapplicant.answers?.length>0&&(
                            <>
                            <div>
                               <div className="flex items-center gap-2 mb-2">
                                  <FaFileAlt className="text-blue-600 text-lg"/>
                                  <Typography variant="h6" className="text-gray-800">Screening Questions</Typography>
                               </div>
                               {
                                selectedapplicant.answers.map((ques,index)=>(
                                  <>
                                  <div key={index} className="ml-7 mb-3 rounded-lg bg-gray-50">
                                    <div className="flex items-start gap-2 mb-1">
                                   <FaQuestionCircle size={20} className="flex-shrink-0 mt-1 text-orange-600"/>
                                   <Typography className="font-medium" sx={{ wordBreak: "break-word"}}> {ques.q}</Typography>
                                    </div>
                                  </div>
                                   <Typography className="!ml-7 !mb-2 text-sm text-gray-600 pl-6" sx={{ wordBreak: "break-word"}}>{ques.a}</Typography>
                                  </>
                                ))
                               }
                            </div>
                            </>
                          )
                        }

                        <div className="mt-4 p-2 bg-gray-100 rounded-md flex items-center gap-2">
                            <FaFileAlt className="text-blue-600"/>
                            {
                              selectedapplicant.cv?.url?(
                                <>
                                <a href={selectedapplicant.cv.url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline cursor-pointer transition">CV: {selectedapplicant.cv.name}</a>
                                </>
                              ):(
                                <>
                                <span className="text-sm text-gray-700">CV: {selectedapplicant.cv?.name || "No CV Uploaded"}</span>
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
            <Typography className="!mb-2 text-gray-600">To:{selectedapplicant?.email||""}</Typography>
            <TextField multiline minRows={8} fullWidth value={mailmessage} onChange={(e)=>setmailmessage(e.target.value)}/>
            <Button className="!mt-4" variant="contained" color="primary" fullWidth onClick={handlemailsend}>Send Mail</Button>
          </Box>
       </Modal>
    </>
  );
}

export default JobApplicants;
