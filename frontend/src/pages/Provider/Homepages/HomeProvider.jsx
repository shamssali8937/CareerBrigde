import Navbar from "../../../components/Navbar";
import { Card, CardContent, CardMedia, CardActions, CardActionArea, Button, Typography, Modal, Box, TextField, MenuItem, Chip, IconButton, Accordion, AccordionSummary, AccordionDetails, Drawer } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { FaEdit, FaInfoCircle } from "react-icons/fa";
import { FaMapMarkerAlt, FaClock, FaMoneyBillWave, FaCalendarAlt, FaListUl,  FaUserTie, FaBuilding, FaFileUpload } from "react-icons/fa"
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProviderForm from "../../../components/ProviderForm";
import ProfileAvatar from "../../../components/ProfileAvatar";
import { setDetails, setProviderInfo } from "../../../Redux/Slice/signupSlice";
import CustomizedSnackbars from "../../../components/CustomizedSnackbars"; 
function HomeProvider() {

  
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");

    const [userimg,setuserimg]=useState("")
    const [data,setdata]=useState({
      title:"",
      jobtype:"",
      location:"",
      salary:"",
      postdate:"",
      lastdate:"",
      description:"",
    });
    const [expanded, setexpanded] = useState(false);
    const [openpopup,setopenpopup]=useState(false);
    const [opendrawer,setopendrawer]=useState(false);
    const [opendrawerleft,setopendrawerleft]=useState(false);
    const [requirements,setrequirements]=useState([]);
    const [screeningquestions,setscreeningquestions]=useState([]);
    const [newrequirement,setnewrequirement]=useState("");
    const [newscreeningques,setnewscreeningques]=useState("");
    const [jobs,setjobs]=useState([]);
    const [editingjob,seteditigjob]=useState(null);
    const [clicked,setclicked]=useState({});
    const statedata=useSelector((state)=>state.signup);
    const stateUserdata=useSelector((state)=>state.userDetail.user);
    const backendUrl = "http://localhost:4321/";
    const dispatch=useDispatch();

    const handlesccordionshange = (panel) => (event,isExpanded) => {
    setexpanded(isExpanded ? panel : false);
   };

   

   const imgpath=statedata.details.img||`${backendUrl}${stateUserdata.photo}`;
  
    const handlechange=(e)=>{
      const {name,value}=e.target;
      setdata((prev)=>({
        ...prev,
        [name]:value
      }));
    }

      const handleupdate = (data) => {
        dispatch(setProviderInfo(data));
        dispatch(setDetails({
          ...statedata.details,
          img: userimg || statedata.details.img,
        }));
        // alert("succesfully updated");
        setSnackbarMessage("Profile updated successfully!");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        setopendrawerleft(false);
        console.log("Final provider data from home:", data);
      };

      const handleeditbtn=()=>{
        setopendrawerleft(true);
      }

    
    
          const handleImageChange = (file) => {
          const url = URL.createObjectURL(file);
           setuserimg(url);
       
     };
 
    
    const handlepopup=(job=null)=>{
      if(job){
        seteditigjob(job);
        setdata(job);
        setrequirements(job.requirements);
        setscreeningquestions(job.screeningquestions);
      }else
      {
        seteditigjob(null);
        setdata({
          title:"",
          jobtype:"Remote",
          location:"",
          salary:"",
          postdate:"",
          lastdate:"",
          description:""
        });
        setrequirements([]);
        setscreeningquestions([]);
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
        setscreeningquestions([...screeningquestions,newscreeningques.trim()])
        setnewscreeningques("");
      }
    }
    
    const removescreeningques=(question)=>{
      setscreeningquestions(screeningquestions.filter((scq)=>scq!==question))
    }
    
    const removerequirements=(requirment)=>{
      setrequirements(requirements.filter((req)=>req!==requirment))
    }

    const handlesubmission=()=>{
      setclicked({
        title:true,
        location:true,
        postdate:true,
        lastdate:true,
        description:true,
        requirements: true,  
      })
      if(data.title&&data.location&&data.postdate&&data.lastdate&&data.description&&requirements.length>=3)
      {
        if(editingjob){
          setjobs(jobs.map((j)=>j.title===editingjob.title?{...data,requirements,screeningquestions}:j))
          setSnackbarMessage("Job Edited successfully!");
          setSnackbarSeverity("success");
          setSnackbarOpen(true);
        }else{
          setjobs([...jobs,{...data,requirements,screeningquestions}]);
          setSnackbarMessage("Job Added successfully!");
          setSnackbarSeverity("success");
          setSnackbarOpen(true);

        }
        setopenpopup(false);
      }
    }

    const deletejob=(job)=>{
      setjobs(jobs.filter((j)=>j.title!==job.title))
      setSnackbarMessage("Job Deleted successfully!");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
    }

  return (
    <>
    <Navbar onProfileClick={()=>setopendrawerleft(true)}/>
      <div className="flex justify-center bg-gray-100 font-sans antialiased min-h-screen pt-14"> 

        <div className="flex flex-col md:flex-row w-full mt-6 md:w-[85%] lg:w-[90%] gap-4 md:gap-6 px-2 md:px-6 py-4">
          <div className="w-full md:w-[25%] md:sticky md:top-20 self-start">
            <Card className="rounded-xl shadow-sm border border-gray-200">
                <CardActionArea>
                   <CardMedia component="img" image="/iconbridge.jpg" alt="profile" sx={{height:80}}/>
                    <CardContent>
                      <Typography variant="h5" className="!font-sans text-gray-900 text-sm">Shams Ali</Typography>
                      <Typography variant="body2" className="text-gray-600">2022-2025 <br /> HR Manager at Evergreen</Typography>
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
                      <Typography variant="h5" className="!mb-2 !font-sans text-gray-900 text-sm">Evergreen</Typography>
                      <Typography variant="body2" className="!mb-2 text-gray-600">2022-Current</Typography>
                      <Typography variant="body2" className="!mb-2 text-gray-600">HR Manager at Evergreen</Typography>
                       <Typography variant="body2" className="!mb-2 text-gray-600">To achive what we are looking for</Typography>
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
                   <Typography variant="h5" className="!font-sans text-gray-900 text-base">Job Feed</Typography>
                   <Button variant="contained" startIcon={<AddIcon/>} onClick={()=>handlepopup()} className="bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-md">
                     Post Job
                   </Button>
              </div>
              <div className="mt-4 space-y-3">
                  {
                    jobs.length===0?(
                      <>
                      <div className="bg-white rounded-xl shadow-sm border-gray-200 p-6 text-center text-gray-500">
                         <p>No Jobs posted yet. Start by posting a new job!</p>
                      </div>
                      </>
                    ):(
                      jobs.map((job,index)=>(
                        <>
                        <Accordion key={index} expanded={expanded===index} onChange={handlesccordionshange(index)} sx={{borderRadius:"12px", boxShadow:"none",border: "1px solid #e5e7eb"}}>
                         <AccordionSummary expandIcon={<ExpandMoreIcon className="texxt-blue-600"/>}>
                            <div className="flex flex-col sm:flex-row w-full sm:items-center justify-between">
                                <Typography className="flex-1 text-sm  !font-sans text-gray-800">{job.title}</Typography>
                                <div className="flex flex-col mr-2 sm:flex-row sm:space-x-4 text-xs text-gray-500">
                                   <span className="hidden xl:block">{job.salary}</span>  
                                   <span className="lg:block md:hidden xl:block">{job.location}-{job.jobtype}</span>
                                   <span>Apply by: {job.lastdate}</span>
                                </div>
                            </div>     
                        </AccordionSummary> 
                        <AccordionDetails className="px-3 pb-3">
                             <Typography className="text-sm text-gray-700 !mb-4">{job.description}</Typography>
                             <div className="flex gap-2">
                                 <Button variant="contained" size="small" startIcon={<FaInfoCircle/>} onClick={()=>{ seteditigjob(job); setopendrawer(true); }} className="bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-md">Details</Button>
                                 <Button variant="contained" size="small" color="error" onClick={()=>deletejob(job)} className="bg-red-600 hover:bg-red-700 text-white text-xs rounded-md">Delete</Button>
                             </div>
                        </AccordionDetails>
                        </Accordion>
                        </>
                      ))
                    )
                  }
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
           <Box className="absolute top-1/2 left-1/2 w-[90%] max-w-2xl -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-xl shadow-lg space-y-4 overflow-y-auto max-h-[90vh]">
             <Typography variant="h6" className="!mb-4 font-bold !font-sans text-gray-800 text-center">Post a New Job</Typography>
             <TextField name="title" label="Job title" size="small" onChange={handlechange} value={data.title} fullWidth className="!mb-4" error={clicked.title&&!data.title} helperText={clicked.title&&!data.title?"Title is required":""}/>
             <TextField name="jobtype" label="Job Type" select size="small" onChange={handlechange} value={data.jobtype} fullWidth className="!mb-4" >
              <MenuItem value="Remote">Remote</MenuItem>
              <MenuItem value="On-site">On-site</MenuItem>
              <MenuItem value="Hybrid">Hybrid</MenuItem>
             </TextField>
             <TextField name="location" label="Location" size="small" onChange={handlechange} value={data.location} fullWidth className="!mb-4" error={clicked.location&&!data.location} helperText={clicked.location&&!data.location?"Location is required":""}/>
             <TextField name="salary" label="Salary" size="small" onChange={handlechange} value={data.salary} fullWidth className="!mb-4"/>
             <TextField name="description" label="Description" multiline rows={3} size="small" onChange={handlechange} value={data.description} fullWidth className="!mb-4" error={clicked.description&&!data.description} helperText={clicked.description&&!data.description?"Description is required":""}/>
             <TextField name="postdate" label="Post Date" type="date" size="small" InputLabelProps={{shrink:true}} onChange={handlechange} value={data.postdate} fullWidth className="!mb-5" error={clicked.postdate&&!data.postdate} helperText={clicked.postdate&&!data.postdate?"Post date is required":""}/>
             <TextField name="lastdate" label="Last Date" type="date" size="small" InputLabelProps={{shrink:true}} onChange={handlechange} value={data.lastdate} fullWidth className="!mb-4" error={clicked.lastdate&&!data.lastdate} helperText={clicked.lastdate&&!data.lastdate?"Last date is required":""}/>
              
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
                       Please add at least 5 requirements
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
                      screeningquestions.map((scq,index)=>(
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

        <Drawer anchor="right" open={opendrawer} onClose={()=>setopendrawer(false)}>
          {
            editingjob&&(
             <div className="w-[310px] sm:w-[500px] h-full bg-white flex flex-col shadow-lg">
               <div className="p-6 border-b border-gray-200">
                     <Typography variant="h6">{editingjob.title}</Typography>
                   <div className="flex items-center gap-3 mb-3">
                      <img src="/iconbridge.jpg"  alt="provider" className="w-12 h-12 rounded-full"/>
                      <div>
                        <Typography className="text-gray-900 text-sm !font-sans">Prvider Name</Typography>
                        <Typography className="text-gray-500 text-xs !font-sans flex items-center gap-1">
                          <FaUserTie className="mr-2"/> Evergreen PvtLtd.
                        </Typography>
                      </div>     
                   </div>
                   <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                    <FaMapMarkerAlt className="text-blue-600"/>
                    <span>{editingjob.location}</span>
                    <FaClock className="!ml-2 text-green-600"/>
                    <span>{editingjob.jobtype}</span>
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
                         <span className="font-medium">Posted: {editingjob.postdate}</span>
                      </div>
                      <div className="flex item-center gap-2">
                         <FaCalendarAlt className="!mt-1  text-red-500"/>
                         <span className="font-medium">Last Date: {editingjob.lastdate}</span>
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
                    editingjob.screeningquestions.length>0&&(
                      <div>
                         <Typography className="!font-sans !font-bold text-gray-800 !mb-2">Screening Question:</Typography>
                         <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                        {
                          editingjob.screeningquestions.map((scq,index)=>(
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
        </Drawer>
       <Drawer anchor="left" open={opendrawerleft} onClose={()=>setopendrawerleft(false)}>
               <div className="flex-1 m-5 p-4 w-[310px] sm:w-[500px]  bg-[#faf4ff] flex flex-col shadow-lg">
                <div className="flex flex-col items-center p-6 m-8 border-b border-gray-400">
                  
                      <ProfileAvatar file={imgpath||userimg} onChange={handleImageChange} className="w-24 h-24  rounded-full object-cover mt-6 border-2 border-gray-300" />
                    
                  <Typography variant="h6" className="!font-sans text-center">Edit Profile</Typography>
                </div>
                    <ProviderForm finishLabel="update" finishPath="/providerpage"  onFinish={handleupdate}/>
                </div>
            </Drawer>
         
         <CustomizedSnackbars
        open={snackbarOpen}
        message={snackbarMessage}
        severity={snackbarSeverity}
        onClose={() => setSnackbarOpen(false)}
      />
       
 
    </>
  );
}

export default HomeProvider;
