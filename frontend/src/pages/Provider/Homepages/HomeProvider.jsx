import Navbar from "../../../components/Navbar";
import { Card, CardContent, CardMedia, CardActions, CardActionArea, Button, Typography, Modal, Box, TextField, MenuItem, Chip, IconButton, Accordion, AccordionSummary, AccordionDetails, Drawer } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { FaEdit, FaInfoCircle } from "react-icons/fa";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { FaMapMarkerAlt, FaClock, FaMoneyBillWave, FaCalendarAlt, FaListUl,  FaUserTie, FaBuilding, FaFileUpload } from "react-icons/fa"
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProviderForm from "../../../components/ProviderForm";
import ProfileAvatar from "../../../components/ProfileAvatar";
import { setDetails, setProviderInfo, setRole } from "../../../Redux/Slice/signupSlice";
import CustomizedSnackbars from "../../../components/CustomizedSnackbars"; 
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import UpdateUserInfoForm from "../../../components/UpdateUserInfoForm";
import axios from "axios";
import { setProviderDetail, setUser } from "../../../Redux/Slice/userDetailSlice";
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

function HomeProvider() {

  //for notification bar that appear on top right
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");

    const [userimg,setuserimg]=useState(null)
    const [data,setdata]=useState({
      title:"",
      jobType:"Remote",
      location:"",
      salary:"",
      postDate:"",
      lastDate:"",
      description:"",
    });
    const [expanded, setexpanded] = useState(false);
    const [openpopup,setopenpopup]=useState(false);
    const [opendrawer,setopendrawer]=useState(false);
    const [opendrawerleft,setopendrawerleft]=useState(false);
    const [showUserUpdateFields, setShowUserUpdateFields] = useState(false);
    const [requirements,setrequirements]=useState([]);
    const [screeningQuestions,setscreeningQuestions]=useState([]);
    const [newrequirement,setnewrequirement]=useState("");
    const [newscreeningques,setnewscreeningques]=useState("");
    const [jobs,setjobs]=useState([]);
    const [editingjob,seteditigjob]=useState(null);
    const [clicked,setclicked]=useState({});
    const [loading, setLoading] = useState(true);


    //fetching data from redux store
    const statedata=useSelector((state)=>state.signup);
    const stateUserdata=useSelector((state)=>state.userDetail.user);
    const stateProviderData=useSelector((state)=>state.userDetail.provider);

    const backendUrl = "http://localhost:4321/";

    const dispatch=useDispatch();
    const imgpath=statedata.details.img||`${backendUrl}${stateUserdata?.photo}`;

    //handles expansion of job 
    const handlesAccordionshange = (panel) => (event,isExpanded) => {
    setexpanded(isExpanded ? panel : false);
   };

  
    const handlechange=(e)=>{
      const {name,value}=e.target;
      setdata((prev)=>({
        ...prev,
        [name]:value
      }));
    }

      const updateProviderProfile =async (data) => {
         try {
             const provider={
             contact: data.companycontact,
             companyname:data.comapnyname,
             goalOfCompany:data.goalofcompany,
             address: data.addressofcompany,
             positionInCompany: data.position,
             tenureTimePeriod:data.tenuretimeperiod,
             aboutCompany:data.aboutcompany
             }
             console.log("before post",provider);
              const token=localStorage.getItem("token");
              console.log(token);
              axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

             const response = await axios.post("http://localhost:4321/api/auth/updateProvider",provider);
             if (response.status === 200) {
               console.log("Profile updated", response.data);
               dispatch(setProviderInfo(data));
                if(userimg!==null){
                   const User = new FormData();
                User.append("photo", userimg.file);
                const userUpdateResponse=await axios.put("http://localhost:4321/api/auth/updateUser",User)
                  if(userUpdateResponse.status===200){
                     console.log("photo is also updated");
                  }
                }
                 dispatch(setDetails({
                    ...statedata.details,
                    img: userimg.url || statedata.details.img,
                  }));
                setSnackbarMessage("Profile updated successfully!");
                setSnackbarSeverity("success");
                setSnackbarOpen(true);
                setopendrawerleft(false);
             } else {
               console.log("Error in profile updation");
               setSnackbarMessage("Profile updation Unsuccessfull!");
                setSnackbarSeverity("error");
                setSnackbarOpen(true);
                setopendrawerleft(false);
             }
           } catch (err) {
             console.log("Axios error:", err);
           }finally{
            setopendrawerleft(false)
           }
      };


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
                    setSnackbarMessage("User info updated successfully");
                    setSnackbarSeverity("success");
                    setSnackbarOpen(true);
                    setShowUserUpdateFields(false);
                    setopendrawerleft(false); 
                  }
                } catch (err) {
                  console.log(err);
                  setSnackbarMessage("Failed to update user info");
                  setSnackbarSeverity("error");
                  setSnackbarOpen(true);
                }
              };
      

      const handleeditbtn=()=>{
        setopendrawerleft(true);
      }

    
        const handleImageChange = (file) => {
        //  const url = URL.createObjectURL(file);
           setuserimg({
          file: file, //the real image file
          url: URL.createObjectURL(file) //preview link for UI
        });
     };
 
    
    const handlepopup=(job=null)=>{
      if(job){
        seteditigjob(job);
        setdata(job);
        setrequirements(job.requirements);
        setscreeningQuestions(job.screeningQuestions);
      }else
      {
        seteditigjob(null);
        setdata({
          title:"",
          jobType:"Remote",
          location:"",
          salary:"",
          postDate:"",
          lastDate:"",
          description:""
        });
        setrequirements([]);
        setscreeningQuestions([]);
        setclicked({});
      }
      setopenpopup(true);
    };

    const addrequirements=()=>{
      if(newrequirement.trim())
      {
        setrequirements([...requirements,newrequirement.trim()]);
        setnewrequirement("");
      }
    }
    
    const addscreeningques=()=>{
      if(newscreeningques.trim())
      {
        setscreeningQuestions([...screeningQuestions,newscreeningques.trim()])
        setnewscreeningques("");
      }
    }
    
    const removescreeningques=(question)=>{
      setscreeningQuestions(screeningQuestions.filter((scq)=>scq!==question))
    }
    
    const removerequirements=(requirment)=>{
      setrequirements(requirements.filter((req)=>req!==requirment))
    }

    const handlesubmission=()=>{
      setclicked({
        title:true,
        location:true,
        postDate:true,
        lastDate:true,
        description:true,
        requirements: true,  
      })
      if(data.title&&data.location&&data.postDate&&data.lastDate&&data.description&&requirements.length>=3)
      {
        if(editingjob){
          editJobInDb(editingjob);//edit and save job in db and also in the local object jobs
          setSnackbarMessage("Job Edited successfully!");
          setSnackbarSeverity("success");
          setSnackbarOpen(true);
        }else{
          postJob(data);//save job in db and also in the local object jobs
          setSnackbarMessage("Job Added successfully!");
          setSnackbarSeverity("success");
          setSnackbarOpen(true);

        }
        setopenpopup(false);
      }
    }

    //change the datetime store in db to proper date format
    const formatDateForInput = (date) => {
      if (!date) return "";
      const d = new Date(date);
      const month = (d.getMonth() + 1).toString().padStart(2, "0");
      const day = d.getDate().toString().padStart(2, "0");
      return `${d.getFullYear()}-${month}-${day}`;
    };


    const deletejob=async (job)=>{
        try{
          console.log(job);
          const  jobToDelete=job.jobId;
   
          const token=localStorage.getItem("token");

          axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
          
          const response=await axios.delete(`http://localhost:4321/api/auth/deleteJob/${jobToDelete}`);

          if(response.status===200)
          {
             console.log("job is deleted",response.data.Job);
             setjobs(jobs.filter((j)=>j._id!==job._id))      
             setSnackbarMessage("Job Deleted successfully!");
             setSnackbarSeverity("error");
             setSnackbarOpen(true);
          }else{
            console.log("error in deleting job");
          }
      }catch(err){
         console.log(err);
      }
    }

    const fetchJobsFromDb=async(e)=>{  ///fetching the jobs of specific user and set jobs object
      try{

          setLoading(true);
 
          const token=localStorage.getItem("token");

          axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

          const response=await axios.get("http://localhost:4321/api/auth/JobsofSpecifProvider");

          if(response.status===200)
          {
            //  console.log("job",response.data.jobsOfSpecificProvider)
            setjobs(response.data.jobsOfSpecificProvider);
          }else{
            console.log("error",response.status);
          }

      }catch(err){
        console.log(err);
      }finally{
        setLoading(false);
      }
    }

    const editJobInDb=async(editingjobData)=>{
      try{
          const token=localStorage.getItem("token");

          axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

          const payload={jobId: editingjob.jobId ,...data,requirements,screeningQuestions}

          console.log("editingjobbefore",editingjobData);

          const response=await axios.put("http://localhost:4321/api/auth/editJob",payload);

          if(response.status===200)
          {
             console.log("job edited succesfull",response.data.editedjob)
              setjobs(jobs.map((j)=>j._id===editingjob._id?{...data,requirements,screeningQuestions}:j))
          }else{
            console.log("error",response.status);
          }     
      }catch(err){
         console.log(err);
      }
    }

    const postJob=async()=>{
      try{
          const  payload={...data,requirements,screeningQuestions};
          
          const response=await axios.post("http://localhost:4321/api/auth/postJob",payload);

          if(response.status===200)
          {
             console.log("job is posted",response.data.postedjob);
             setjobs([...jobs,{...data,requirements,screeningQuestions}]);
             await fetchJobsFromDb();
          }else{
            console.log("error in posting job");
          }
      }catch(err){
         console.log(err);
      }
    }

    const fetchProviderDetailFromDb=async()=>{
      try{
          const token=localStorage.getItem("token");

          axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

          const response=await axios.get("http://localhost:4321/api/auth/providerProfile");

          if(response.status===200)
          {
            //  console.log("job",response.data.provider);
            dispatch(setProviderDetail(response.data.provider));
             dispatch(setRole(response.data.provider.user.role))
             dispatch(setUser(response.data.provider.user))
          }else{
            console.log("error",response.status);
          }

      }catch(err){
        console.log(err);
      }
    }

    useEffect(()=>{
      fetchProviderDetailFromDb();
      if(!stateProviderData){
          return;
      }
      else{
           fetchJobsFromDb();
      }
    },[]);

    useEffect(()=>{
       fetchProviderDetailFromDb();
    },[opendrawerleft])




  return (
    <>
    <Navbar onProfileClick={()=>setopendrawerleft(true)}/>
      <div className="flex justify-center bg-gray-100 font-sans antialiased min-h-screen pt-14"> 

        <div className="flex flex-col md:flex-row w-full mt-6 gap-4 px-2 sm:px-4 md:w-[85%] lg:w-[90%] md:gap-6 py-4">
          <div className="w-full md:w-[25%] md:sticky md:top-20 self-start space-y-4">
            <Card className="rounded-xl shadow-sm border border-gray-200">
                <CardActionArea>
                   <CardMedia component="img" image="/iconbridge.jpg" alt="profile" sx={{height:80}}/>
                    <CardContent>
                      <Typography variant="h5" className="!font-sans text-gray-900 text-sm">{stateUserdata?.name||"Shams Ali"}</Typography>
                      <Typography variant="body2" className="text-gray-600 !mt-2">{stateProviderData?.tenureTimePeriod||`2022-2025`}</Typography>
                      <Typography variant="body2" className="text-gray-600 !mt-2">{`${stateProviderData?.positionInCompany} At ${stateProviderData.companyname}` || "HR-Manager"}</Typography>
                      <Typography variant="body2" className="!mt-2 text-gray-600 text-justify">{stateProviderData?.goalOfCompany||"to achive Big Things"}</Typography>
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
                      <Typography variant="h5" className="!mb-2 !font-sans text-gray-900 text-sm">{stateProviderData?.companyname||"Evergreen"}</Typography>
                      <Typography variant="body2" className="!mb-2 text-gray-600">{stateProviderData?.contact||"+9237-1776531"}</Typography>
                       <Typography variant="body2" className="!mb-2 text-gray-600 text-justify">{stateProviderData?.aboutCompany||"To achive what we are looking for"}</Typography>
                    </CardContent>
                </CardActionArea>
                <CardActions>
                  <Button size="small" startIcon={<FaEdit/>} className="w-full bg-blue-900 hover:bg-blue-700  text-xs rounded-lg">
                   Edit
                  </Button>
                </CardActions>           
            </Card>
          </div>

          <div className="flex-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex justify-between items-center">
                   <Typography variant="h5" className="!font-sans text-gray-900 text-base sm:text-lg">Job Feed</Typography>
                   <Button variant="contained" startIcon={<AddIcon/>} onClick={()=>handlepopup()} className="bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-md">
                     Post Job
                   </Button>
              </div>
              <div className="mt-4 space-y-3">
                  {loading ? (
                     <Stack spacing={2}>
                       {[1, 2, 3, 4].map((n) => (
                         <Skeleton 
                           key={n} 
                           variant="rectangular" 
                           height={60} 
                           sx={{ borderRadius: "12px" }} 
                         />
                       ))}
                     </Stack>
                   ):(
                    jobs.length===0?(
                      <>
                      <div className="bg-white rounded-xl shadow-sm border-gray-200 p-6 text-center text-gray-500">
                         <p>No Jobs posted yet. Start by posting a new job!</p>
                      </div>
                      </>
                    ):(
                      jobs.map((job)=>(
                      
                        <Accordion key={job._id} expanded={expanded===job._id} onChange={handlesAccordionshange(job._id)} sx={{borderRadius:"12px", boxShadow:"none",border: "1px solid #e5e7eb"}}>
                         <AccordionSummary expandIcon={<ExpandMoreIcon className="texxt-blue-600"/>}>
                            <div className="flex flex-col sm:flex-row w-full sm:items-center justify-between">
                                <Typography className="flex-1 text-xs sm:text-sm !font-sans text-gray-800">{job.title}</Typography>
                                <div className="flex flex-col mr-2 sm:flex-row sm:space-x-4 text-xs text-gray-500">
                                   {/* <span className="hidden xl:block">{job.salary}</span>   */}
                                   <span className="lg:block md:hidden xl:block">{job.location}-{job.jobType}</span>
                                   <span>Apply by: {new Date(job.lastDate).toLocaleDateString("en-GB")}</span>
                                </div>
                            </div>     
                        </AccordionSummary> 
                        <AccordionDetails className="px-3 pb-3">
                             <Typography className="text-sm text-gray-700 !mb-4 text-justify">{job.description}</Typography>
                             <div className="flex gap-2">
                                 <Button variant="contained" size="small" startIcon={<FaInfoCircle/>} onClick={()=>{ seteditigjob(job); setopendrawer(true); }} className="bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-md">Details</Button>
                                 <Button variant="contained" size="small" color="error" onClick={()=>deletejob(job)} className="bg-red-600 hover:bg-red-700 text-white text-xs rounded-md">Delete</Button>
                             </div>
                        </AccordionDetails>
                        </Accordion>
                        
                      ))
                    )
                  )}
              </div>
             
          </div>

          <div className="hidden md:block w-[25%]  top-20 self-start">
              <Card className="rounded-xl shadow-sm border border-gray-200 p-4">
              <Typography className="text-gray-600 text-sm text-center">Hiring Tips</Typography>
              <ul className="text-xs text-gray-500 mt-2 list-disc list-inside space-y-1">
                <li>Write clear job descriptions</li>
                <li>Highlight company culture</li>
                <li>Include salary range</li>
              </ul>
            </Card>
          </div>

        </div>

      </div>
        
        <Modal open={openpopup} onClose={()=>setopenpopup(false)}>
           <Box className="absolute top-1/2 left-1/2 w-[95%] sm:w-[90%] max-w-md sm:max-w-2xl -translate-x-1/2 -translate-y-1/2 bg-white p-4 sm:p-6 rounded-xl shadow-lg space-y-4 overflow-y-auto max-h-[85vh] sm:max-h-[90vh]">
             <Typography variant="h6" className="!mb-4 font-bold !font-sans text-gray-800 text-center">Post a New Job</Typography>
             <TextField name="title" label="Job title" size="small" onChange={handlechange} value={data.title} fullWidth className="!mb-4" error={clicked.title&&!data.title} helperText={clicked.title&&!data.title?"Title is required":""}/>
             <TextField name="jobType" label="Job Type" select size="small" onChange={handlechange} value={data.jobType} fullWidth className="!mb-4" >
              <MenuItem value="Remote">Remote</MenuItem>
              <MenuItem value="On-site">On-site</MenuItem>
              <MenuItem value="Hybrid">Hybrid</MenuItem>
             </TextField>
             <TextField name="location" label="Location" size="small" onChange={handlechange} value={data.location} fullWidth className="!mb-4" error={clicked.location&&!data.location} helperText={clicked.location&&!data.location?"Location is required":""}/>
             <TextField name="salary" label="Salary" size="small" onChange={handlechange} value={data.salary} fullWidth className="!mb-4"/>
             <TextField name="description" label="Description" multiline rows={3} size="small" onChange={handlechange} value={data.description} fullWidth className="!mb-4" error={clicked.description&&!data.description} helperText={clicked.description&&!data.description?"Description is required":""}/>
             <TextField name="postDate" label="Post Date" type="date" size="small" InputLabelProps={{shrink:true}} onChange={handlechange} value={formatDateForInput(data.postDate)} fullWidth className="!mb-5" error={clicked.postDate&&!data.postDate} helperText={clicked.postDate&&!data.postDate?"Post date is required":""}/>
             <TextField name="lastDate" label="Last Date" type="date" size="small" InputLabelProps={{shrink:true}} onChange={handlechange} value={formatDateForInput(data.lastDate)} fullWidth className="!mb-4" error={clicked.lastDate&&!data.lastDate} helperText={clicked.lastDate&&!data.lastDate?"Last date is required":""}/>
              
               <div>
                  <Typography className="text-sm font-medium !mb-3">Requirements (Min 3)</Typography>
                  <div className="flex gap-2 mb-2">
                      <TextField size="small" fullWidth value={newrequirement} onChange={(e)=>setnewrequirement(e.target.value)} placeholder="Add requirment"/>
                        <IconButton onClick={addrequirements} color="primary">
                           <AddIcon/>
                        </IconButton>
                  </div>
                  {clicked.requirements && requirements.length < 3 && (
                     <p className="text-red-500 text-sm">
                       Please add at least 3 requirements
                     </p>
                   )}
                  <div className="flex flex-wrap gap-2">
                     {
                      requirements.map((requirement,index)=>(
                        <Chip key={index} label={requirement} onDelete={()=>removerequirements(requirement)} deleteIcon={<DeleteIcon/>} color="primary" variant="outlined"/>
                      ))
                     }
                  </div>
               </div>
                 
                 <div>
                    <Typography className="text-sm font-medium !mb-3">Screening Questions</Typography>
                  <div className="flex gap-2 mb-2">
                      <TextField size="small" fullWidth value={newscreeningques} onChange={(e)=>setnewscreeningques(e.target.value)} placeholder="Add requirment"/>
                        <IconButton onClick={addscreeningques} color="primary">
                           <AddIcon/>
                        </IconButton>
                  </div>
                  <div className="flex flex-wrap gap-2">
                     {
                      screeningQuestions.map((scq,index)=>(
                        <Chip key={index} label={scq} onDelete={()=>removescreeningques(scq)} deleteIcon={<DeleteIcon/>} color="secondary" variant="outlined"/>
                      ))
                     }
                  </div>
                 </div>
                 <Button variant="contained" onClick={handlesubmission} className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg">
                  {editingjob?"Save Changes":"Post Job"}
                  </Button>
           </Box>
        </Modal>

        <SwipeableDrawer anchor="right" open={opendrawer}  onClose={() => { setopendrawer(false)}} disableBackdropTransition={false} disableDiscovery={false}>
          {
            editingjob&&(
             <div className="w-full sm:w-[420px] md:w-[500px] h-full bg-white flex flex-col shadow-lg">
               <div className="p-6 border-b border-gray-200">
                     <Typography variant="h6">{editingjob.title}</Typography>
                   <div className="flex items-center gap-3 mb-3">
                      <img src={`${backendUrl}${editingjob.provider.user.photo}`}  alt="provider" className="w-20 h-20 rounded-full"/>
                      <div>
                        <Typography className="text-gray-900 text-sm !font-sans">{editingjob.provider.companyname}</Typography>
                        <Typography className="text-gray-900 text-xs !font-sans flex items-center gap-1">
                          <FaUserTie className="mr-2"/> {editingjob.provider.user.name}
                        </Typography>
                      </div>     
                   </div>
                   <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                    <FaMapMarkerAlt className="text-blue-600"/>
                    <span>{editingjob.location}</span>
                    <FaClock className="!ml-2 text-green-600"/>
                    <span>{editingjob.jobType}</span>
                   </div>  
                </div>
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
                    {
                      editingjob.salary&&(
                      <div className="flex item-center gap-2">
                         <FaMoneyBillWave className="!mt-1 text-green-500"/>
                         <span className="font-medium">Salary: {editingjob.salary}</span>
                      </div>

                      )
                    }
                       <div className="flex item-center gap-2">
                         <FaCalendarAlt className="!mt-1  text-orange-500"/>
                         <span className="font-medium">Posted: {formatDateForInput(editingjob.postDate)}</span>
                      </div>
                      <div className="flex item-center gap-2">
                         <FaCalendarAlt className="!mt-1  text-red-500"/>
                         <span className="font-medium">Last Date: {formatDateForInput(editingjob.lastDate)}</span>
                      </div>
                   </div>
                   <div>
                       <div className="flex items-center gap-2 mb-2">
                        <FaListUl className="!mt-2 text-purple-600"/>
                        <Typography className="!mt-2 !font-bold !font-sans text-gray-800">Requirements:</Typography> 
                       </div>
                       <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                        {
                          editingjob.requirements.map((requirement,index)=>(
                            <li key={index}>{requirement}</li>
                          ))
                        }
                       </ul>
                   </div>
                  {
                    editingjob.screeningQuestions.length>0&&(
                      <div>
                         <Typography className="!font-sans !font-bold text-gray-800 !mb-2">Screening Question:</Typography>
                         <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                        {
                          editingjob.screeningQuestions.map((scq,index)=>(
                            <li key={index}>{scq}</li>
                          ))
                        }
                       </ul>
                      </div> 
                    )}
                     <div>
                      <Typography variant="h6" className="!font-sans text-gray-900 !mb-4">Job Description</Typography>
                      <Typography className="text-sm text-gray-700 leading-relaxed">{editingjob.description}</Typography>
                    </div>   
                </div>

                <div className="p-6 border-t border-gray-200">
                  <Button variant="outlined" startIcon={<FaEdit className="!mb-1"/>} onClick={()=>{setopendrawer(false); handlepopup(editingjob)}} className="bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md w-full">
                   Edit Job
                  </Button>
                </div>
            </div>
            )

          }
        </SwipeableDrawer>
       <SwipeableDrawer anchor="left" open={opendrawerleft}  onClose={() => { setopendrawerleft(false)}} disableBackdropTransition={false} disableDiscovery={false} PaperProps={{sx: { width: { xs: '100%', sm: 500 }, maxWidth: '100%' },}}>
               <div className="flex-1 m-1 sm: p-3 w-full sm:w-auto max-w-full bg-[#faf4ff] flex flex-col shadow-lg">
                <div className="flex flex-col items-center p-6 m-8 border-b border-gray-400">
                  
                         <ProfileAvatar file={imgpath||userimg.url} onChange={handleImageChange} className="w-24 h-24  rounded-full object-cover mt-6 border-2 border-gray-300" />
                    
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
                      <UpdateUserInfoForm
                        userData={stateUserdata}
                        onSubmit={handleUserInfoUpdate}
                      />
                    ) : (
                     <ProviderForm finishLabel="Update Profile" finishPath="/providerpage"  onFinish={updateProviderProfile}/>
                    )}
                    
                    {/* <ProviderForm finishLabel="update" finishPath="/providerpage"  onFinish={updateProviderProfile}/> */}
                </div>
            </SwipeableDrawer>
         
      <CustomizedSnackbars open={snackbarOpen} message={snackbarMessage} severity={snackbarSeverity} onClose={() => setSnackbarOpen(false)}/>
       
 
    </>
  );
}

export default HomeProvider;
