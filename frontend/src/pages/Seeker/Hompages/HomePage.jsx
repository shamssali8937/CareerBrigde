import { useState } from "react";
import Navbar from "../../../components/Navbar";
import { Drawer, Typography ,Modal,Box, TextField} from "@mui/material";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import { Accordion, AccordionSummary,AccordionDetails,} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { FaMapMarkerAlt, FaClock, FaMoneyBillWave, FaCalendarAlt, FaListUl,  FaUserTie, FaBuilding, FaFileUpload } from "react-icons/fa"
import SeekerForm from "../../../components/SeekerForm";
import { useDispatch, useSelector } from "react-redux";
import { setDetails, setRole, setSeekerInfo } from "../../../Redux/Slice/signupSlice";
import ProfileAvatar from "../../../components/ProfileAvatar";
import { addAppliedJobs } from "../../../Redux/Slice/appliedJobSlice";
import { FaEdit, FaInfoCircle } from "react-icons/fa";
import SearchIcon from '@mui/icons-material/Search';
import InputAdornment from "@mui/material/InputAdornment";
import CustomizedSnackbars from "../../../components/CustomizedSnackbars";
import axios from "axios";
import { useEffect } from "react";
import { setUser } from "../../../Redux/Slice/userDetailSlice";

function HomePage() {
  
     const dispatch=useDispatch();
     const statedata=useSelector((state)=>state.signup);
     const stateUserdata=useSelector((state)=>state.userDetail.user);

     const [opensnackbar,setopensackbar]=useState(false);
     const [snackbarmessage,setsnackbarmessage]=useState("");
     const [snackbarseverity,setsnackbarseverity]=useState("success");


     const [expanded, setExpanded] = useState(false);
     const [opendrawer,setopendrawer]=useState(false);
     const [apply,setapply]=useState(false);
     const [filename,setfilename]=useState("");
     const [opendrawerleft,setopendrawerleft]=useState(false);

     const [jobs,setJobs]=useState([]);
     const [companies,setcompanies]=useState([]);
     const [allJobs,setAllJobs]=useState([]);// so that when user search it search from all the jobs in db
     const [selectedjob,setselectedjob]=useState(null);
     const [selectedcompany,setselectedcompany]=useState(null);
     const [fileurl, setfileurl] = useState(null);

     const appliedJobs = useSelector((state) => state.appliedJobs.applications);
     const alreadyapplied=appliedJobs.some((application)=>application.job.id===selectedjob?.id)    
     const [searchword,setsearchword]=useState("");
     const backendUrl = "http://localhost:4321/";
     const [img,setImg]=useState({});
     const imgpath=statedata.details.img||`${backendUrl}${stateUserdata.photo}`;


    const handledraweropen=()=>{
      setopendrawerleft(true);
    }

    const handleImageChange = (file) => {
           setImg({
          file: file, //the real image file
          url: URL.createObjectURL(file) //preview link for UI
        });
     };


    const handleupdate=async (formdata)=>{
      try{
        dispatch(setDetails({...statedata.details,name:formdata.name,img:imgpath}));
        dispatch(setSeekerInfo({
          headline:formdata.headline,
          city:formdata.city,
          address:formdata.address,
          phone:formdata.phone,
          country:formdata.country,
          about:formdata.about,
          skills:formdata.skills,
          education:formdata.education,
          experience:formdata.experience,
          socialLinks: formdata.socialLinks,
          cv:formdata.cv
        }));
         console.log("cv before",formdata.cv)
            const data = new FormData();
               data.append("headline", formdata.headline);
               data.append("about", formdata.about);
               data.append("city", formdata.city);
               data.append("phone", formdata.phone);
               data.append("country", formdata.country);
               data.append("skills", JSON.stringify(formdata.skills));
               data.append("education", JSON.stringify(formdata.education));
               data.append("experience", JSON.stringify(formdata.experience));
               data.append("SocialLinks", JSON.stringify(formdata.socialLinks));
              //  data.append("cv", formdata.cv.file);
               if (formdata.cv) {
                if (formdata.cv.file instanceof File) {
                  data.append("cv", formdata.cv.file);
                } 
              }
               for (let [key, value] of data.entries()) {
                 console.log(key, value);
               }
       
              const token=localStorage.getItem("token");
              console.log(token);
              axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

             const response = await axios.post("http://localhost:4321/api/auth/seekerUpdate",data);
             if (response.status === 200) {
               console.log("Profile updated", response.data.seeker);
               dispatch(setSeekerInfo({...response.data.seeker,socialLinks:response.data.seeker.SocialLinks}));
                if(img){
                   const User = new FormData();
                   User.append("photo", img.file);
                  const userUpdateResponse=await axios.put("http://localhost:4321/api/auth/updateUser",User)
                  if(userUpdateResponse===200){
                     console.log("photo is also updated");
                     dispatch(setUser(response.data.seeker.user))
                  }
                }
              }
        setsnackbarmessage("Profile Updated Successfully");
        setsnackbarseverity("success");
        setopensackbar(true);
        setopendrawerleft(false)
      }catch(err){
        console.log("err in updating",err)
      }
     }
      
 
      const handleApplySubmit = () => {
          if (!selectedjob) return;
          const company = companies.find(c => c.id === selectedjob.companyId);
          const application = {
            job:{
            ...selectedjob,
            company:company,
            },  
            cv: {
              name:statedata.seekerInfo?.cv?.name || "No CV uploaded",
              url:statedata.seekerInfo?.cv?.url||null,
            },
            appliedDate: new Date().toISOString(),
            appliedID: crypto.randomUUID(),
            ishide:false
          };
        
          dispatch(addAppliedJobs(application));
          console.log(application)
          setapply(false);
          setsnackbarmessage("Application Submitted Successfully");
          setsnackbarseverity("success");
          setopensackbar(true);
          setopendrawer(false);
        };

      const handleChange = (panel) => (event, isExpanded) => {
           setExpanded(isExpanded ? panel : false);
        };
       
        const handlefile = (e) => {
          const file = e.target.files[0];
          if (file) {
            setfilename(file.name);
            setfileurl(URL.createObjectURL(file))
          }
        };
        
      const  handledetailbtn=(job)=>{
        setselectedjob(job);
        setopendrawer(true);
      }

      const handleeditbtn=()=>{
        setopendrawerleft(true);
      }

       const handleapply=()=>{
             setapply(true);  
       }
        
       const handletoselectjob=(job)=>{
             const fullJob = jobs.find((j) => j.id === job.id);
             setselectedjob(fullJob);
             setopendrawer(true);
             setselectedcompany(null);
       }

       const handlecompany=(company)=>{
        setselectedcompany(company);
       }

     
     const formatDate = (isoString) => {
        if (!isoString) return "";
        const date = new Date(isoString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
      };

       

      //  const companies = [
      //    {
      //      id: "c1",
      //      name: "Evergreen PvtLtd.",
      //      logo: "/login.svg",
      //      representative: "Ali Khan",
      //      position: "HR Manager",
      //      jobs: [
      //        { id: "panel1", title: "Frontend Developer", location: "Karachi" },
      //        { id: "panel5", title: "Data Scientist", location: "Karachi" },
      //      ],
      //    },
      //    {
      //      id: "c2",
      //      name: "TechBridge Solutions",
      //      logo: "/icon.svg",
      //      representative: "Sara Ahmed",
      //      position: "CTO",
      //      jobs: [
      //        { id: "panel2", title: "Backend Engineer", location: "Lahore" },
      //        { id: "panel3", title: "UI/UX Designer", location: "Islamabad" },
      //      ],
      //    },
      //    {
      //      id: "c3",
      //      name: "CloudNova Technologies",
      //      logo: "/vite.svg",
      //      representative: "Bilal Hussain",
      //      position: "Engineering Manager",
      //      jobs: [
      //        { id: "panel6", title: "DevOps Engineer", location: "Karachi" },
      //        { id: "panel7", title: "Mobile App Developer", location: "Lahore" },
      //      ],
      //    },
      //    {
      //      id: "c4",
      //      name: "NextGen Innovations",
      //      logo: "/cube.svg",
      //      representative: "Hina Raza",
      //      position: "Head of Product",
      //      jobs: [
      //        { id: "panel8", title: "AI Research Engineer", location: "Islamabad" },
      //        { id: "panel9", title: "Product Manager", location: "Karachi" },
      //      ],
      //    },
      //  ];

        // const jobs = [
        //   {
        //     id: "panel1",
        //     title: "Frontend Developer",
        //     location: "Karachi · Full-time",
        //     jobtype: "Remote",
        //     salary: "$2500",
        //     companyId: "c1",
        //     description:
        //       "We are looking for a passionate Frontend Developer who can create modern, responsive, and user-friendly interfaces using React, Tailwind CSS, and Material-UI. You will collaborate with designers and backend engineers to deliver scalable applications.",
        //     requirements: [
        //       "Proficiency in React.js and modern JavaScript (ES6+)",
        //       "Experience with Tailwind CSS and Material-UI",
        //       "Understanding of Git workflows and CI/CD pipelines",
        //       "Ability to write clean, reusable, and testable code",
        //       "Good communication and teamwork skills",
        //     ],
        //     postedDate: "2025-09-20",
        //     lastDate: "2025-10-05",
        //   },
        //   {
        //     id: "panel2",
        //     title: "Backend Engineer",
        //     location: "Lahore · Full-time",
        //     jobtype: "On-site",
        //     salary: "$3200",
        //     companyId: "c2",
        //     description:
        //       "Join our backend team to design and build scalable APIs and microservices. You’ll work closely with the frontend and DevOps teams to ensure seamless integration, performance, and reliability of our core applications.",
        //     requirements: [
        //       "Strong knowledge of Node.js and Express.js",
        //       "Experience with databases (PostgreSQL, MongoDB, or MySQL)",
        //       "Familiarity with RESTful APIs and GraphQL",
        //       "Knowledge of Docker, Kubernetes, or cloud platforms (AWS/Azure)",
        //       "Problem-solving and debugging skills",
        //     ],
        //     postedDate: "2025-09-18",
        //     lastDate: "2025-10-10",
        //   },
        //   {
        //     id: "panel3",
        //     title: "UI/UX Designer",
        //     location: "Islamabad · Contract",
        //     jobtype: "Hybrid",
        //     salary: "$2000",
        //     companyId: "c2",
        //     description:
        //       "We are seeking a creative UI/UX Designer to design beautiful, intuitive, and user-centered digital experiences. You will collaborate with product managers and developers to bring concepts to life.",
        //     requirements: [
        //       "Proficiency in Figma, Adobe XD, or Sketch",
        //       "Strong understanding of user-centered design principles",
        //       "Experience conducting user research and usability testing",
        //       "Ability to create wireframes, prototypes, and design systems",
        //       "Portfolio showcasing design projects",
        //     ],
        //     postedDate: "2025-09-22",
        //     lastDate: "2025-10-07",
        //   },
        //   {
        //     id: "panel5",
        //     title: "Data Scientist",
        //     location: "Karachi · Full-time",
        //     jobtype: "On-site",
        //     salary: "$4000",
        //     companyId: "c1",
        //     description:
        //       "We are looking for a Data Scientist to analyze large datasets, build predictive models, and provide actionable insights. You will collaborate with engineers and stakeholders to shape product and business decisions.",
        //     requirements: [
        //       "Strong skills in Python, R, or Julia",
        //       "Experience with data visualization tools (Tableau, PowerBI, matplotlib)",
        //       "Knowledge of machine learning libraries (scikit-learn, TensorFlow, PyTorch)",
        //       "Familiarity with SQL and big data tools (Hadoop, Spark)",
        //       "Excellent analytical and problem-solving abilities",
        //     ],
        //     postedDate: "2025-09-25",
        //     lastDate: "2025-10-15",
        //   },
        //   {
        //     id: "panel6",
        //     title: "DevOps Engineer",
        //     location: "Karachi · Full-time",
        //     jobtype: "Hybrid",
        //     salary: "$3500",
        //     companyId: "c3",
        //     description:
        //       "We are looking for a DevOps Engineer to automate deployments, manage CI/CD pipelines, and optimize cloud infrastructure for performance and reliability.",
        //     requirements: [
        //       "Proficiency with Docker, Kubernetes, and Jenkins",
        //       "Hands-on experience with AWS, GCP, or Azure",
        //       "Strong scripting skills in Bash, Python, or Go",
        //       "Experience in monitoring tools like Prometheus or Grafana",
        //       "Knowledge of networking and security best practices",
        //     ],
        //     postedDate: "2025-09-21",
        //     lastDate: "2025-10-12",
        //   },
        //   {
        //     id: "panel7",
        //     title: "Mobile App Developer",
        //     location: "Lahore · Full-time",
        //     jobtype: "Remote",
        //     salary: "$2800",
        //     companyId: "c3",
        //     description:
        //       "We are seeking a Mobile App Developer with expertise in React Native or Flutter to build cross-platform mobile applications.",
        //     requirements: [
        //       "Strong knowledge of React Native or Flutter",
        //       "Experience with mobile app deployment (App Store/Google Play)",
        //       "Knowledge of REST APIs and GraphQL integration",
        //       "Familiarity with Firebase or AWS Amplify",
        //       "UI/UX awareness for mobile platforms",
        //     ],
        //     postedDate: "2025-09-24",
        //     lastDate: "2025-10-14",
        //   },
        //   {
        //     id: "panel8",
        //     title: "AI Research Engineer",
        //     location: "Islamabad · Full-time",
        //     jobtype: "On-site",
        //     salary: "$5000",
        //     companyId: "c4",
        //     description:
        //       "We are looking for an AI Research Engineer to develop and optimize machine learning models for NLP and computer vision projects.",
        //     requirements: [
        //       "Strong foundation in ML/DL frameworks (TensorFlow, PyTorch)",
        //       "Experience with large language models and transformers",
        //       "Background in NLP and computer vision",
        //       "Proficiency in Python and related libraries",
        //       "Strong mathematical/statistical understanding",
        //     ],
        //     postedDate: "2025-09-23",
        //     lastDate: "2025-10-20",
        //   },
        //   {
        //     id: "panel9",
        //     title: "Product Manager",
        //     location: "Karachi · Contract",
        //     jobtype: "Hybrid",
        //     salary: "$4200",
        //     companyId: "c4",
        //     description:
        //       "We are hiring a Product Manager to oversee product development, coordinate with teams, and ensure timely delivery of product roadmaps.",
        //     requirements: [
        //       "Strong understanding of Agile/Scrum methodologies",
        //       "Experience in stakeholder management",
        //       "Ability to create and manage product roadmaps",
        //       "Excellent communication and leadership skills",
        //       "Prior experience in tech product management",
        //     ],
        //     postedDate: "2025-09-26",
        //     lastDate: "2025-10-18",
        //   },
        // ];

        const searchedjobs=allJobs.filter((job)=>{
          const company=companies.find((c)=>c._id===job.provider._id);
          return(
            job.title.toLowerCase().includes(searchword.toLowerCase())||job.location.toLowerCase().includes(searchword.toLowerCase())||(company&&company.companyname.toLowerCase().includes(searchword.toLowerCase()))
          );
        })


        const fetchSeekerDetails=async()=>{
          try{
            const token=localStorage.getItem("token");
            axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
            const response=await axios.get("http://localhost:4321/api/auth/seekerProfile");
            if(response.status===200){
                console.log("seeker",response.data.seeker);
                dispatch(setRole(response.data.seeker.user.role))
                dispatch(setUser(response.data.seeker.user));
                dispatch(setDetails({...response.data.seeker.user,img:response.data.seeker.user.photo}));
                dispatch(setSeekerInfo({...response.data.seeker,socialLinks:response.data.seeker.SocialLinks}))
            }
          }catch(err){
            console.log("error in fectging seeker",err)
          }
        }


        const fetchJobsForSeeker=async()=>{
          try{
               const response=await axios.get("http://localhost:4321/api/auth/allJobs");
               if(response.status===200){
                 console.log("jobs of seeker",response.data.jobs);
                 setJobs(response.data.jobs);
               }
               const allJobsResponse=await axios.get("http://localhost:4321/api/auth/allJobsForSeeker");
                if(allJobsResponse.status===200){
                 console.log("jobs for seeker to search",allJobsResponse.data.jobs);
                 setAllJobs(allJobsResponse.data.jobs);
               }
          }catch(err){
            console.log(err);
          }
        }

        const fetchCompanies=async()=>{
          try{
               const response=await axios.get("http://localhost:4321/api/auth/allCompanies");
               if(response.status===200){
                 console.log("jobs of seeker",response.data.Companies);
                 setcompanies(response.data.Companies);
               }
          }catch(err){
            console.log(err);
          }
        }

        // useEffect(()=>{
        //    fetchSeekerDetails();
        // },[opendrawerleft]);

           useEffect(()=>{
           fetchSeekerDetails();
           fetchJobsForSeeker();
           fetchCompanies();
        },[]);

    return(
           <>
           <Navbar onProfileClick={()=>setopendrawerleft(true)}/>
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
                    {
                      statedata?.details?.name?(
                        <>
                        <Typography variant="h5" className="font-sans text-gray-900 text-sm font-semibold">
                       {statedata.details.name}
                        </Typography>
                       <Typography variant="body1" className="!mt-2 !mb-2 text-gray-600 text-justify">
                          {statedata.seekerInfo.experience[0].title} - {statedata.seekerInfo.experience[0].company}
                       </Typography>
                        <Typography variant="body1" className=" text-gray-600 text-justify">
                          {statedata.seekerInfo.experience[0].description}
                       </Typography>
                        </>
                      ):(
                        <>
                       <Typography variant="h5" className="font-sans text-gray-900 text-sm font-semibold">
                       Shams ALi Mehdi
                        </Typography>
                       <Typography variant="body1" className="!mt-2 !mb-2 text-gray-600">
                         2022 -2026
                         <br />
                         Manager At Evergreen PvLtd. 
                       </Typography>
                        </>
                      )
                    }
                       
                   </CardContent>
                 </CardActionArea>
                 <CardActions>
                   <Button size="small" startIcon={<FaEdit/>} onClick={handleeditbtn} className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-lg">
                     Edit
                   </Button>
                 </CardActions>
                 </Card>
                    <Card className="mt-4 rounded-xl shadow-sm border border-gray-200">
                  <CardActionArea>
                    
                    <CardContent>
                      {
                        statedata?.details?.name?(
                          <>
                        <Typography variant="h6" className="text-gray-900 text-sm font-semibold text-justify">
                        {statedata.seekerInfo.headline}
                      </Typography>
                      <Typography variant="body1" className="text-gray-600 text-xs text-justify">
                        {statedata.seekerInfo.education[0].degree}
                      </Typography>
                      <Typography variant="body1" className="text-gray-600 text-xs text-justify">
                        {statedata.seekerInfo.education[0].year}
                      </Typography>
                       <Typography variant="body1" className="text-gray-600 text-xs text-justify">
                        {statedata.seekerInfo.education[0].description}
                      </Typography>
                          </>
                        ):(
                          <>
                        <Typography variant="h6" className="text-gray-900 text-sm font-semibold">
                        Headline
                      </Typography>
                      <Typography variant="h6" className="text-gray-600 text-xs">
                        Currently studying
                      </Typography>
                          </>
                        )
                      }
                      
                    </CardContent>
                  </CardActionArea>
                  <CardActions>
                    <Button size="small" onClick={handleeditbtn} startIcon={<FaEdit/>} className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-lg">
                     Edit
                    </Button>
                  </CardActions>
                </Card>
               </div>
           
               <div className="flex-1">
                <div className="flex justify-between bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4 sm:sticky">
                 <Typography variant="h5" className="text-left text-gray-900 !font-sans text-base">Jobs Feed</Typography>
                 <TextField placeholder="Search by job title,company,o ot location" variant="outlined" size="small" value={searchword} onChange={(e)=>setsearchword(e.target.value)} className="w-[60%]"
                  InputProps={{
                    startAdornment:(
                      <InputAdornment position="start">
                      <SearchIcon/>
                      </InputAdornment>
                    )
                  }}
                 />
                </div>
                {
                  searchword?(
                    <>
                    <div className="mt-6 mb-6 bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                      <Typography variant="h6" className="text-gray-800 !fontt-sans text-center !mb-3">Search Results</Typography>
                       {
                        searchedjobs.length>0?(
                          <>
                           <div className="space-y-3">
                            {
                              searchedjobs.map((job)=>{
                                const company=companies.find((c)=>c._id===job.provider._id);
                                return(
                                  <>
                                    <Accordion
                                 key={job._id}
                                 expanded={expanded === job._id}
                                 onChange={handleChange(job._id)}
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
                                    <span>{company?company.companyname:"Unkown Company"}</span>
                                    <span>{job.location}</span>
                                    <span>Apply by:{formatDate(job.lastDate)}</span>
                                   </div>
                                  </div>
                                 </AccordionSummary>
                                 <AccordionDetails className="px-3 pb-3">
                                   <Typography className="text-sm text-gray-700 mb-2">
                                     {job.description}
                                   </Typography>
                                   <Button
                                     variant="contained"
                                     startIcon={<FaInfoCircle/>}
                                     onClick={()=>handledetailbtn(job)}
                                     className="bg-blue-600 !mt-3 hover:bg-blue-700 text-white text-xs rounded-md"
                                   >
                                     Details
                                   </Button>
                                   {/* {
                                    appliedJobs.some((application)=>application.job.id===job.id)&&(
                                      <Button
                                        variant="contained"
                                        disabled
                                        className="!ml-4 bg-gray-400 text-white text-xs rounded-md !mt-3"
                                      >
                                        Applied
                                      </Button>
                                    )
                                   } */}
                                 </AccordionDetails>
                               </Accordion>
                                  </>
                                ) 
                              })
                            }

                           </div>
                          </>
                        ):(
                          <>
                          <Typography className="text-sm text-gray-500">No jobs or company found</Typography>
                          </>
                        )
                       }
                    </div>
                    </>
                  ):(
                 <div className="space-y-3">
                        {jobs.map((job) => {

                          const company=companies.find((c)=>c._id===job.provider._id)
                          return(

                               <Accordion
                                 key={job._id}
                                 expanded={expanded === job._id}
                                 onChange={handleChange(job._id)}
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
                                    <span>{company?company.companyname:"Unkown Company"}</span>
                                    <span>{job.location}</span>
                                    <span>Apply by:{formatDate(job.lastDate)}</span>
                                   </div>
                                  </div>
                                 </AccordionSummary>
                                 <AccordionDetails className="px-3 pb-3">
                                   <Typography className="text-sm text-gray-700 mb-2">
                                     {job.description}
                                   </Typography>
                                   <Button
                                     variant="contained"
                                     startIcon={<FaInfoCircle/>}
                                     onClick={()=>handledetailbtn(job)}
                                     className="bg-blue-600 !mt-3 hover:bg-blue-700 text-white text-xs rounded-md"
                                   >
                                     Details
                                   </Button>
                                   {/* {
                                    appliedJobs.some((application)=>application.job.id===job.id)&&(
                                      <Button
                                        variant="contained"
                                        disabled
                                        className="!ml-4 bg-gray-400 text-white text-xs rounded-md !mt-3"
                                      >
                                        Applied
                                      </Button>
                                    )
                                   } */}
                                 </AccordionDetails>
                               </Accordion>
                          )
                             })}

                 </div>
                  )
                 }
               </div>
           
               <div className="hidden p-2 md:block w-[25%]  top-20 self-start">
                 <Card className="rounded-xl shadow-sm border border-gray-200 p-4">
                   <Typography className="text-gray-600 text-sm text-center">
                    Available company's
                   </Typography>
                   {
                    companies.map((company)=>(
                      <>
                      <div key={company._id} onClick={()=>handlecompany(company)} className="mt-2 p-2 w-full cursor-pointer shadow-lg rounded-lg hover:bg-blue-50 flex items-center gap-2">
                       <img src={`${backendUrl}${company.user.photo}`} alt="pic" className="w-10 h-10 rounded-full object-cover"/>
                       <div>
                        <Typography className="text-gray-900 text-sm !ml-2 !font-sans">{company.companyname}</Typography>
                        <Typography className="text-gray-500 text-xs !ml-2 !font-sans flex items-center gap-1">
                        <FaUserTie className="mr-2 text-justify"/> {company.positionInCompany} at {company.user.name}</Typography>
                       </div>
                      </div>
                      </>
                    ))
                   }
                 </Card>
               </div>
             </div>
           </div>

            <Drawer anchor="right" open={opendrawer} onClose={()=>setopendrawer(false)}>
              {
                selectedjob&&(
                  <div className="w-[310px] sm:w-[500px] h-full bg-white flex flex-col shadow-lg">
                    <div className="p-6 border-b border-gray-200">
                   <Typography variant="h6" className="!font-sans !mb-3">{selectedjob.title}</Typography>
                   {
                    (()=>{
                          const company=companies.find((company)=>company._id===selectedjob.provider._id)
                     return(
                      company&&(
                        <>
                        <div className="flex items-center gap-3 mb-3">
                           <img src={`${backendUrl}${company.user.photo}`} alt="pic" className="w-12 h-12 rounded-full" /> 
                             <div>
                             <Typography className="text-gray-900 text-sm !font-sans">{company.companyname}</Typography>
                             <Typography className="text-gray-500 text-xs !font-sans flex items-center gap-1">
                             <FaUserTie className="mr-2"/> {company.positionInCompany}</Typography>
                            </div>  
                        </div>
                        </>
                      )
                     )     
                    })()
                   }
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                      <FaMapMarkerAlt className="text-blue-600"/>
                       <span>{selectedjob.location}</span> 
                      <FaClock className="text-green-600"/>
                       <span>{selectedjob.jobType}</span> 
                    </div>
                    </div>
                    <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
                        {selectedjob.salary&&(
                           <>
                           <div className="flex items-center gap-2">
                            <FaMoneyBillWave className="text-green-500" /> 
                            <span className="font-medium">Salary: {selectedjob.salary}</span>
                           </div>
                           </>
                        )}
                         <div className="flex items-center gap-2">
                        <FaCalendarAlt className="text-orange-500" /> 
                        <span className="font-medium">Posted: {formatDate(selectedjob.postDate)}</span>
                        </div>
                         <div className="flex items-center gap-2">
                        <FaCalendarAlt className="text-red-500" /> 
                        <span className="font-medium">Last Date: {formatDate(selectedjob.lastDate)}</span>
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
                    {
                       selectedjob.screeningQuestions&&(
                        <>
                        <div>
                        <div className="flex items-center gap-2 mb-2">
                          <FaListUl className="text-purple-600"/>
                         <Typography className="mt-4 font-semibold text-gray-800">Screening Questions: </Typography>
                        </div>
                        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                         {
                          selectedjob.screeningQuestions.map((scq,i)=>(
                            <li key={i}>{scq}</li>
                          ))
                         }
                        </ul>
                    </div>
                        </>
                       )
                    }
                    <div>
                      <Typography variant="h6" className="!font-sans text-gray-900 !mb-4">Job Description</Typography>
                      <Typography className="text-sm text-gray-700 leading-relaxed">{selectedjob.description}</Typography>
                    </div>
                    </div>
                    <div className="p-6 border-t border-gray-200">
                      {/* {alreadyapplied ? (
                          <Button
                            variant="contained"
                            disabled
                            className="bg-gray-400 text-white text-sm rounded-md w-full"
                          >
                            Applied
                          </Button>
                        ) : (
                          <Button
                            variant="contained"
                            onClick={handleapply}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md w-full"
                          >
                            Easy Apply
                          </Button>
                        )}
                           */}
                           <Button
                            variant="contained"
                            onClick={handleapply}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md w-full"
                          >
                            Easy Apply
                          </Button>
                    </div>
                  
                  </div>
                )
              }
            </Drawer>
            <Modal open={apply} onClose={()=>setapply(false)}>
                 <Box className="absolute top-1/2 left-1/2 w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-xl shadow-lg space-y-4">
                     <Typography variant="h6" className="!mb-2 font-bold !font-sans text-gray-800 text-center">Apply for {selectedjob?.title}</Typography> 
                     <TextField label="Full Name" name="name" value={statedata.details?.name} variant="outlined" fullWidth size="small" className="!mb-2"/>
                     <TextField label="Email" name="email" value={statedata?.details.email} variant="outlined" fullWidth size="small" className="!mb-2"/>
                     {selectedjob?.screeningQuestions && selectedjob?.screeningQuestions.length > 0 && (
                           <>
                             <Typography
                               variant="body1" className="!mb-2 font-bold !font-sans text-gray-800 text-center">
                               Screening Questions
                             </Typography>
                     
                             {selectedjob.screeningQuestions.map((q, index) => (
                               <TextField
                                 key={index}
                                 label={q.question}
                                //  value={q.answer || ""}
                                //  onChange={(e) => {
                                //    const updatedQuestions = [...selectedjob.screeningQuestions];
                                //    updatedQuestions[index].answer = e.target.value;
                                //    setselectedjob({ ...selectedjob, screeningQuestions: updatedQuestions });
                                //  }}
                                 variant="outlined"
                                 fullWidth
                                 size="small"
                                 className="!mb-2"
                               />
                             ))}
                           </>
                         )}
                     <div className="flex items-center gap-2 border p-2 rounded-md cursor-pointer hover:bg-gray-50">
                      <FaFileUpload className="text-blue-600"/>
                       <a href={statedata.seekerInfo?.cv||"#"} target="_blank" className="text-xs text-blue-600 hover:underline cursor-pointer transition">CV:{statedata.seekerInfo?.cv||"your profile has no cv"}</a>
                     </div>

                     <Button
                       variant="contained"
                       onClick={handleApplySubmit}
                       className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg"
                     >
                       Submit Application
                     </Button>
                 </Box>
            </Modal>

            <Modal open={!!selectedcompany} onClose={()=>setselectedcompany(null)}>
              <Box className="absolute top-1/2 left-1/2 w-[90%] max-w-lg -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-xl shadow-lg">
                {
                  selectedcompany&&(
                    <>
                    <div className="flex items-center gap-3 border-b pb-3 mb-3">
                       <img src={`${backendUrl}${selectedcompany.user.photo}`} alt={selectedcompany.companyname} className="w-12 h-12 rounded-full" />
                       <div>
                        <Typography className="text-gray-900 text-sm !font-sans">{selectedcompany.companyname}</Typography>
                        <Typography className="text-gray-500 text-xs !font-sans flex items-center gap-1">
                        <FaUserTie className="mr-2"/> {selectedcompany.user.name},{selectedcompany.positionInCompany}</Typography>
                       </div>  
                    </div>
                    <Typography className="!font-sans text-gray-800 !text-center !mb-2">Jobs from this company</Typography>
                    <ul className="space-y-2">
                        {
                          selectedcompany.jobs.map((job)=>(
                            <li key={job._id} onClick={()=>handletoselectjob(job)} className="p-2 border rounded-md cursor-pointer hover:bg-gray-50 flex justify-between">
                              <span className="text-sm">{job.title}</span>
                              <span className="text-xs text-gray-500">{job.location}</span>
                            </li>
                          ))
                        }  
                    </ul>
                    </>
                  )}              
              </Box>
            </Modal>

            <Drawer anchor="left" open={opendrawerleft} onClose={()=>setopendrawerleft(false)}>
               <div className="flex-1 m-5 p-4 w-[310px] sm:w-[500px]  bg-[#faf4ff] flex flex-col shadow-lg">
                <div className="flex flex-col items-center p-6 m-8 border-b border-gray-400">
                  
                    <ProfileAvatar file={`${backendUrl}${imgpath}`||img.url} onChange={handleImageChange} className="w-24 h-24  rounded-full object-cover mt-6 border-2 border-gray-300" />
                        {/* <ProfileAvatar file={statedata.details?.img||imgpath} onChange={handleImageChange} className="w-24 h-24  rounded-full object-cover mt-6 border-2 border-gray-300" /> */}
                    
                  <Typography variant="h6" className="!font-sans text-center">Edit Profile</Typography>
                </div>
                    <SeekerForm initialData={{s:statedata.seekerInfo,d:statedata.details}} onFinish={handleupdate} finishButtonPath={"/Homepage"} finishButtonLabel="Update"/>
                </div>
            </Drawer>
            <CustomizedSnackbars open={opensnackbar} message={snackbarmessage} severity={snackbarseverity} onClose={()=>setopensackbar(false)}/>
           </>
    );

}

export default HomePage;
