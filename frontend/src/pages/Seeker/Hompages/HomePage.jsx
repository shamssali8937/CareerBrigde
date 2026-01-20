import { useState } from "react";
import Navbar from "../../../components/Navbar";
import { Drawer, Typography ,Modal,Box, TextField,Skeleton, Stack, MenuItem} from "@mui/material";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import { Accordion, AccordionSummary,AccordionDetails,} from "@mui/material";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { FaMapMarkerAlt, FaClock, FaMoneyBillWave, FaCalendarAlt, FaListUl,  FaUserTie, FaBuilding, FaFileUpload } from "react-icons/fa"
import SeekerForm from "../../../components/SeekerForm";
import { useDispatch, useSelector } from "react-redux";
import { setDetails, setRole, setSeekerInfo } from "../../../Redux/Slice/signupSlice";
import ProfileAvatar from "../../../components/ProfileAvatar";
import { addAppliedJobs, resetJobs } from "../../../Redux/Slice/appliedJobSlice";
import { FaEdit, FaInfoCircle } from "react-icons/fa";
import SearchIcon from '@mui/icons-material/Search';
import InputAdornment from "@mui/material/InputAdornment";
import CustomizedSnackbars from "../../../components/CustomizedSnackbars";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import UpdateUserInfoForm from "../../../components/UpdateUserInfoForm";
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

     const [loading, setLoading] = useState(true);

     const [expanded, setExpanded] = useState(false);
     const [opendrawer,setopendrawer]=useState(false);
     const [apply,setapply]=useState(false);
     const [showUserUpdateFields, setShowUserUpdateFields] = useState(false);
     const [filename,setfilename]=useState("");
     const [opendrawerleft,setopendrawerleft]=useState(false);

     const [jobs,setJobs]=useState([]);
     const [companies,setcompanies]=useState([]);
     const [allJobs,setAllJobs]=useState([]);// so that when user search it search from all the jobs in db
     const [selectedjob,setselectedjob]=useState(null);
     const [selectedcompany,setselectedcompany]=useState(null);
     const [screeningAnswers,setScreeningAnswers]=useState([]);
     const [jobTypeFilter, setJobTypeFilter] = useState("all");


     const appliedJobs = useSelector((state) => state.appliedJobs.applications);
     const alreadyapplied=appliedJobs.some((application)=>application.job._id===selectedjob?._id)  

     const [searchword,setsearchword]=useState("");
     const backendUrl = "http://localhost:4321/";
     const [img,setImg]=useState(null);
     const imgpath=`${backendUrl}${stateUserdata?.photo}`||`${backendUrl}${statedata.details.img}`;

     const jobsToDisplay = searchword || jobTypeFilter !== "all" ? allJobs : jobs;



   
    const handleImageChange = (file) => {
           setImg({
          file: file, //the real image file
          url: URL.createObjectURL(file) //preview link for UI
        });
     };

     function getFileName(cv) {
        if (!cv) return "";
      
        // If cv is a string (from backend)
        if (typeof cv === "string") {
          return cv.split("/").pop();
        }
      
        // If cv is an object (new upload)
        if (cv?.name) return cv.name;
        if (cv?.file?.name) return cv.file.name;
      
        return "";
      }

     const handleScreeningQuestionAnswerchange=(index, value)=>{
      setScreeningAnswers(prev => ({
        ...prev,
       [index]: value
      }));
     }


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
               data.append("address", formdata.address);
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
                if(img!==null){
                   const User = new FormData();
                   User.append("photo", img.file);
                  const userUpdateResponse=await axios.put("http://localhost:4321/api/auth/updateUser",User)
                  if(userUpdateResponse.status===200){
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

     const handleUserInfoUpdate = async (formData) => {
          try {

            const dataToSend={};

            if (formData.name) dataToSend.name = formData.name;
            if (formData.email) dataToSend.email = formData.email
        
            const token = localStorage.getItem("token");
            axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
            console.log(formData);
            const response = await axios.put("http://localhost:4321/api/auth/updateUser",dataToSend);
            if (response.status === 200) {
              dispatch(setUser(response.data.user));
              if(formData.password && formData.password.trim() !== ""){
                const response = await axios.post("http://localhost:4321/api/users/reset-password",{ password:formData.password });
                if(response.status===200){
                  console.log("profile updated");
                }
              }
              setsnackbarmessage("User info updated successfully");
              setsnackbarseverity("success");
              setopensackbar(true);
              setShowUserUpdateFields(false);
              setopendrawerleft(false); 
            }
          } catch (err) {
            console.log(err);
            setsnackbarmessage("Failed to update user info");
            setsnackbarseverity("error");
            setopensackbar(true);
          }
        };

      
 
      const handleApplySubmit = () => {
          if (!selectedjob) return;
          postApplicationForJob(selectedjob);
          setapply(false);
          setsnackbarmessage("Application Submitted Successfully");
          setsnackbarseverity("success");
          setopensackbar(true);
          setopendrawer(false);
        };

      const handleChange = (panel) => (event, isExpanded) => {
           setExpanded(isExpanded ? panel : false);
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

     const isJobClosed = (lastDate) => {
  if (!lastDate) return false;
  
  const today = new Date();
  const jobLastDate = new Date(lastDate);

  // Set both to midnight to ignore time differences
  today.setHours(0, 0, 0, 0);
  jobLastDate.setHours(0, 0, 0, 0);

  // If today is after the last date, the job is closed
  return today > jobLastDate;
};



        const searchJobsThroughSearchBar=async()=>{
          try{
                let jobTypeToSend = jobTypeFilter === "all" ? "" : jobTypeFilter;
                if (!searchword.trim() && jobTypeFilter === "all") {
                     setAllJobs(jobs); // Revert to original list
                     return;
                 }
                                  
               const response=await axios.post("http://localhost:4321/api/auth/searchJobs",{searchword:searchword,jobType:jobTypeToSend})
               if(response.status!==200){
                  console.log("unable to get jobs");
                  return;
               }
               setAllJobs(response.data.jobs);
              
          }catch(err){
            console.log("error",err)
          }
        }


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

        const fetchAlreadyAppliedJobs=async()=>{
          try{
            const token=localStorage.getItem("token");
            axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
             const response=await axios.get("http://localhost:4321/api/auth/jobApplications");
             if(response.status===200){
              // console.log("applied jobs",response.data.applications);
              dispatch(addAppliedJobs(response.data.applications))
             }
          }catch(error){
            console.log("eror in fetching already applied jobs",error);
          }
        }

        const postApplicationForJob=async(jobApplication)=>{
          try{
            console.log("job application",jobApplication)
            console.log("answers",{screeningAnswers:screeningAnswers});
            let answersToSend = [];
            if (jobApplication.screeningQuestions && jobApplication.screeningQuestions.length > 0) {
              answersToSend = jobApplication.screeningQuestions.map((_, index) => {
                return screeningAnswers[index] || ""; 
              });
            }
            const token = localStorage.getItem("token");
            axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
            const response=await axios.post(`http://localhost:4321/api/auth/postJobApplication/${jobApplication.jobId}`,{screeningAnswers:answersToSend});
            if(response.status===200)
            {
              console.log("job appliction is posted",response.data.jobApplication);
              dispatch(resetJobs());
            }
          }catch(error){
            console.log(error)
          }
        }

        useEffect(()=>{
           fetchSeekerDetails();
        },[opendrawerleft]);

           useEffect(() => {
             const loadData=async()=>{
               try{
                 setLoading(true);
                 await Promise.all([
                   fetchSeekerDetails(),
                   fetchJobsForSeeker(),
                   fetchCompanies(),
                   fetchAlreadyAppliedJobs()
                 ]);
               }catch(err){
                 console.log(err);
               }finally {
                 setLoading(false);
               }
             };
             loadData();
           }, []);

           useEffect(()=>{
             //  serachJobsWithJobType(jobTypeFilter);
            const timeout = setTimeout(() => {
               searchJobsThroughSearchBar();
             }, 300); // 300ms debounce
             return () => clearTimeout(timeout);
           },[jobTypeFilter,searchword])

        
    return(
           <>
           <Navbar onProfileClick={()=>setopendrawerleft(true)}/>
            <div className="flex justify-center bg-gray-100 font-sans antialiased min-h-screen pt-14">
             <div className="flex flex-col md:flex-row w-full mt-6 md:w-[85%] lg:w-[90%] gap-4 md:gap-6 px-2 md:px-6 py-4">
               <div className="hidden md:block w-full md:w-[25%] md:sticky md:top-20 self-start">
               <Card className="rounded-xl shadow-sm border border-gray-200 w-full">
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
                        <Typography variant="h5" className="text-gray-900 text-xs sm:text-sm font-semibold">
                       {statedata.details.name}
                        </Typography>
                       <Typography variant="body1" className="text-gray-600 text-xs sm:text-sm text-justify">
                          {statedata.seekerInfo.experience[0].title} - {statedata.seekerInfo.experience[0].company}
                       </Typography>
                        <Typography variant="body1" className="text-gray-600 text-xs sm:text-sm text-justify">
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
                    <Card className="mt-4 rounded-xl shadow-sm border border-gray-200 w-full">
                  <CardActionArea>
                    
                    <CardContent>
                      {
                        statedata?.details?.name?(
                          <>
                        <Typography variant="h6" className="text-gray-900 text-xs sm:text-sm font-semibold">
                        {statedata.seekerInfo.headline}
                      </Typography>
                      <Typography variant="body1" className="text-gray-600 text-xs sm:text-sm text-justify">
                        {statedata.seekerInfo.education[0].degree} -  {statedata.seekerInfo.education[0].year}
                      </Typography>
                       <Typography variant="body1" className="text-gray-600 text-xs sm:text-sm text-justify">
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
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 justify-between bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4">
                 <Typography variant="h5" className="text-center text-gray-900 !font-sans text-base">Jobs Feed</Typography>
                 <div className="flex gap-2 w-full sm:w-[70%]">
                          <TextField
                            placeholder="Search by job title, company or location"
                            variant="outlined"
                            size="small"
                            value={searchword}
                            onChange={(e) => setsearchword(e.target.value)}
                            className="flex-1"
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <SearchIcon />
                                </InputAdornment>
                              ),
                            }}
                          />
                      
                          {/* Job Type Filter */}
                          <TextField
                            select
                            size="small"
                            value={jobTypeFilter}
                            onChange={(e) => setJobTypeFilter(e.target.value)}
                            className="w-[150px]" >
                            <MenuItem value="all">All</MenuItem>
                            <MenuItem value="Full-Time">Full-Time</MenuItem>
                            <MenuItem value="On-site">On-Site</MenuItem>
                            <MenuItem value="Contract">Contract</MenuItem>
                            <MenuItem value="Remote">Remote</MenuItem>
                            <MenuItem value="Hybrid">Hybrid</MenuItem>
                          </TextField>
                      
                        </div>
                </div>
                {
                  loading ? (
                    <Stack spacing={2}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Skeleton 
                          key={n} 
                          variant="rectangular" 
                          height={60} 
                          sx={{ borderRadius: "12px" }} 
                        />
                      ))}
                    </Stack>
                  ):(
                    <>
                    {searchword && (
                     <div className="mt-6 mb-6 bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                            <Typography variant="h6" className="text-gray-800 !font-sans text-center !mb-3">
                               Search Results
                            </Typography>
                    
                            {jobsToDisplay.length > 0 ? (
                              <div className="space-y-3">
                                {jobsToDisplay.map((job) => {
                                  const company = companies.find((c) => c._id === job.provider._id);
                                  return (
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
                                          <div className="flex flex-col mr-2 sm:flex-row sm:space-x-4 text-xs text-gray-500">
                                            <span>{job.location}</span>
                                            <span>Apply by: {formatDate(job.lastDate)}</span>
                                          </div>
                                        </div>
                                      </AccordionSummary>
                    
                                      <AccordionDetails className="px-3 pb-3">
                                        <Typography className="text-sm text-gray-700 mb-2">{job.description}</Typography>
                                        {isJobClosed(job.lastDate) ? (
                                              <Button
                                                variant="contained"
                                                disabled
                                                className="!bg-red-600 !mt-3 !hover:bg-red-700 !text-white text-xs rounded-md"
                                              >
                                                Closed
                                              </Button>
                                            ) : (
                                              <Button
                                                variant="contained"
                                                startIcon={<FaInfoCircle />}
                                                onClick={() => handledetailbtn(job)}
                                                className="bg-blue-600 !mt-3 hover:bg-blue-700 text-white text-xs rounded-md"
                                              >
                                                Details
                                              </Button>
                                            )}
                                        {appliedJobs.some((application) => application.job._id === job._id) && (
                                          <Button
                                            variant="contained"
                                            disabled
                                            className="!ml-4 bg-gray-400 text-white text-xs rounded-md !mt-3"
                                          >
                                            Applied
                                          </Button>
                                        )}
                                      </AccordionDetails>
                                    </Accordion>
                                  );
                                })}
                              </div>
                            ) : (
                              <Typography className="text-sm text-gray-500">No jobs or company found</Typography>
                            )}
                                         </div>
                                       )}
                                   
                                       
                                       {!searchword && (
                          <div className="space-y-3">
                            {jobsToDisplay.length > 0 ? (
                              jobsToDisplay.map((job) => {
                                const company = companies.find((c) => c._id === job.provider._id);
                                return (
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
                                        <Typography className="flex-1 text-sm font-semibold text-gray-800">{job.title}</Typography>
                                        <div className="flex flex-col mr-2 sm:flex-row sm:space-x-4 text-xs text-gray-500">
                                          <span>{job.location}</span>
                                          <span>Apply by: {formatDate(job.lastDate)}</span>
                                        </div>
                                      </div>
                                    </AccordionSummary>
                    
                                    <AccordionDetails className="px-3 pb-3">
                                      <Typography className="text-sm text-gray-700 mb-2">{job.description}</Typography>
                                       {isJobClosed(job.lastDate) ? (
                                              <Button
                                                variant="contained"
                                                disabled
                                                className="!bg-red-600 !mt-3 !hover:bg-red-700 !text-white text-xs rounded-md"
                                              >
                                                Closed
                                              </Button>
                                            ) : (
                                              <Button
                                                variant="contained"
                                                startIcon={<FaInfoCircle />}
                                                onClick={() => handledetailbtn(job)}
                                                className="bg-blue-600 !mt-3 hover:bg-blue-700 text-white text-xs rounded-md"
                                              >
                                                Details
                                              </Button>
                                            )}
                                      {appliedJobs.some((application) => application.job._id === job._id) && (
                                        <Button
                                          variant="contained"
                                          disabled
                                          className="!ml-4 bg-gray-400 text-white text-xs rounded-md !mt-3"
                                        >
                                          Applied
                                        </Button>
                                      )}
                                    </AccordionDetails>
                                  </Accordion>
                                );
                              })
                            ) : (
                              <Typography className="text-center text-sm text-gray-500">No jobs or company found</Typography>
                            )}
                          </div>
                   )}
                   </>
                 )}
               </div>
           
               <div className="hidden min-[1170px]:block w-[25%] mt-0 self-start">
                 <Card className="rounded-xl shadow-sm border border-gray-200 p-4">
                   <Typography className="text-gray-600 text-sm text-center mb-2">
                    Available company's
                   </Typography>
                   <div className="flex flex-col gap-2">
                   {loading ? (
                       <Stack spacing={2}>
                          {[1, 2, 3].map((n) => (
                            <div key={n} className="flex items-center gap-2">
                               <Skeleton variant="circular" width={40} height={40} />
                               <div className="flex-1">
                                  <Skeleton variant="text" width="80%" height={20} />
                                  <Skeleton variant="text" width="60%" height={15} />
                               </div>
                            </div>
                          ))}
                       </Stack>
                     ):(
                    companies.map((company)=>(
                      <>
                      <div key={company._id} onClick={()=>handlecompany(company)} className="p-2 w-full cursor-pointer shadow-lg rounded-lg hover:bg-blue-50 flex items-center gap-2">
                       <img src={`${backendUrl}${company.user.photo}`} alt="pic" className="w-10 h-10 rounded-full object-cover"/>
                       <div>
                        <Typography className="text-gray-900 text-sm !ml-2 !font-sans">{company.companyname}</Typography>
                        <Typography className="text-gray-500 text-xs !ml-2 !font-sans flex items-center gap-1">
                        <FaUserTie className="mr-2 text-justify"/> {company.positionInCompany} at {company.user.name}</Typography>
                       </div>
                      </div>
                      </>
                    ))
                   )}
                   </div>
                 </Card>
               </div>
             </div>
           </div>

          <SwipeableDrawer anchor="right" open={opendrawer}  onClose={() => { setopendrawer(false)}} disableBackdropTransition={false} disableDiscovery={false} >
            {/* <Drawer anchor="right" open={opendrawer} onClose={()=>setopendrawer(false)}> */}
              {
                selectedjob&&(
                  <div className="w-full sm:w-[420px] md:w-[500px] h-full bg-white flex flex-col shadow-lg">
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
                             <Typography className="text-gray-900 text-xs !font-sans flex items-center gap-1">
                             <FaUserTie className="mr-2"/>{company.user.name}</Typography>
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
                       {alreadyapplied ? (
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
                           {/* <Button
                            variant="contained"
                            onClick={handleapply}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md w-full"
                          >
                            Easy Apply
                          </Button> */}
                    </div>
                  
                  </div>
                )
              }
            </SwipeableDrawer>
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
                                 label={q}
                                 value={screeningAnswers[index]|| ""}
                                 onChange={(e) => handleScreeningQuestionAnswerchange(index, e.target.value)}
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
                       <a href={statedata.seekerInfo?.cv||"#"} target="_blank" className="text-xs text-blue-600 hover:underline cursor-pointer transition">CV:{getFileName(statedata.seekerInfo?.cv)||"your profile has no cv"}</a>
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
              <Box className="absolute top-1/2 left-1/2 w-[95%] sm:w-[400px] md:w-[500px] max-h-[90vh] overflow-y-auto -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-xl shadow-lg space-y-4">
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

             <SwipeableDrawer anchor="left" open={opendrawerleft}  onClose={() => { setopendrawerleft(false)}} disableBackdropTransition={false} disableDiscovery={false} PaperProps={{sx: {width: { xs: '100vw', sm: 400, md: 500 },maxWidth: '100vw'}}}>
            {/* <Drawer anchor="left" open={opendrawerleft} onClose={()=>setopendrawerleft(false)}> */}
               <div className="flex-1 m-1 sm: p-3 w-full sm:w-auto max-w-full bg-[#faf4ff] flex flex-col shadow-lg">
                <div className="flex flex-col items-center p-6 m-8 border-b border-gray-400">
                  
                    <ProfileAvatar file={img?.url||imgpath} onChange={handleImageChange} className="w-24 h-24  rounded-full object-cover mt-6 border-2 border-gray-300" />
                        {/* <ProfileAvatar file={statedata.details?.img||imgpath} onChange={handleImageChange} className="w-24 h-24  rounded-full object-cover mt-6 border-2 border-gray-300" /> */}
                    
                  <Typography variant="h6" className="!font-sans text-center">Edit Profile</Typography>
                </div>
               <div className="px-2 mb-4 flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                       <Typography variant="body1" className="!font-sans text-gray-700 !font-bold">Change Account Info?</Typography>
                       <FormControlLabel
                          control={
                            <Switch
                              checked={showUserUpdateFields}
                              onChange={(e) => setShowUserUpdateFields(e.target.checked)}
                              color="secondary"
                            />
                          }
                          className="!m-0"
                        />
                    </div>
                
                    {/* Render Forms */}
                    {showUserUpdateFields ? (
                      <UpdateUserInfoForm userData={stateUserdata} onSubmit={handleUserInfoUpdate}/>
                    ) : (
                      <SeekerForm initialData={{s:statedata.seekerInfo, d:statedata.details}} onFinish={handleupdate} finishButtonLabel="Update Profile"/>
                    )}
                    
                  </div>
                    {/* <SeekerForm initialData={{s:statedata.seekerInfo,d:statedata.details}} onFinish={handleupdate} finishButtonPath={"/Homepage"} finishButtonLabel="Update"/>
                </div> */}
            </SwipeableDrawer>
            <CustomizedSnackbars open={opensnackbar} message={snackbarmessage} severity={snackbarseverity} onClose={()=>setopensackbar(false)}/>
           </>
    );

}

export default HomePage;
