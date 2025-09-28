import Navbar from "../../components/Navbar";
import { Card, CardContent, CardMedia, CardActions, CardActionArea, Button, Typography, Modal, Box, TextField, MenuItem, Chip, IconButton, Accordion, AccordionSummary, AccordionDetails, Drawer } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { FaEdit, FaInfoCircle } from "react-icons/fa";
import { FaMapMarkerAlt, FaClock, FaMoneyBillWave, FaCalendarAlt, FaListUl,  FaUserTie, FaBuilding, FaFileUpload } from "react-icons/fa"
import { useState } from "react";
function HomeProvider() {
    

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
    const [requirements,setrequirements]=useState([]);
    const [screeningquestions,setscreeningquestions]=useState([]);
    const [newrequirement,setnewrequirement]=useState("");
    const [newscreeningques,setnewscreeningques]=useState("");
    const [jobs,setjobs]=useState([]);

    const handlesccordionshange = (panel) => (event,isExpanded) => {
    setexpanded(isExpanded ? panel : false);
   };


    const handlechange=(e)=>{
      const {name,value}=e.target;
      setdata((prev)=>({
        ...prev,
        [name]:value
      }));
    }
    
    const handlepopup=()=>{
      setopenpopup(true);
    }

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
      setjobs([...jobs,{...data,requirements,screeningquestions}]);
      setopenpopup(false);
    }

    const deletejob=(job)=>{
      setjobs(jobs.filter((j)=>j.title!==job.title))
    }

  return (
    <>
    <Navbar/>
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
                  <Button size="small" startIcon={<FaEdit/>} className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-lg">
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
                   <Button variant="contained" startIcon={<AddIcon/>} onClick={handlepopup} className="bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-md">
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
                                   <span className="hidden xl:block">{job.salary}/-</span>  
                                   <span className="lg:block md:hidden xl:block">{job.location}-{job.jobtype}</span>
                                   <span>Apply by: {job.lastdate}</span>
                                </div>
                            </div>     
                        </AccordionSummary> 
                        <AccordionDetails className="px-3 pb-3">
                             <Typography className="text-sm text-gray-700 !mb-4">{job.description}</Typography>
                             <div className="flex gap-2">
                                 <Button variant="contained" size="small" startIcon={<FaInfoCircle/>} onClick={()=>setopendrawer(true)} className="bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-md">Details</Button>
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
             <TextField name="title" label="Job title" size="small" onChange={handlechange} value={data.title} fullWidth className="!mb-4"/>
             <TextField name="jobtype" label="Job Type" select size="small" onChange={handlechange} value={data.jobtype} fullWidth className="!mb-4">
              <MenuItem value="Remote">Remote</MenuItem>
              <MenuItem value="On-site">On-site</MenuItem>
              <MenuItem value="Hybrid">Hybrid</MenuItem>
             </TextField>
             <TextField name="location" label="Location" size="small" onChange={handlechange} value={data.location} fullWidth className="!mb-4"/>
             <TextField name="salary" label="Salary" size="small" onChange={handlechange} value={data.salary} fullWidth className="!mb-4"/>
             <TextField name="description" label="Description" multiline rows={3} size="small" onChange={handlechange} value={data.description} fullWidth className="!mb-4"/>
             <TextField name="postdate" label="Post Date" type="date" size="small" InputLabelProps={{shrink:true}} onChange={handlechange} value={data.postdate} fullWidth className="!mb-4"/>
             <TextField name="lastdate" label="Last Date" type="date" size="small" InputLabelProps={{shrink:true}} onChange={handlechange} value={data.lastdate} fullWidth className="!mb-4"/>
              
               <div>
                  <Typography className="text-sm font-medium !mb-3">Requirements (Min 5)</Typography>
                  <div className="flex gap-2 mb-2">
                      <TextField size="small" fullWidth value={newrequirement} onChange={(e)=>setnewrequirement(e.target.value)} placeholder="Add requirment"/>
                        <IconButton onClick={addrequirements} color="primary">
                           <AddIcon/>
                        </IconButton>
                  </div>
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
                  Post Job
                  </Button>
           </Box>
        </Modal>

        <Drawer anchor="right" open={opendrawer} onClose={()=>setopendrawer(false)}>
             <div className="m-5 p-4 w-[310px] sm:w-[500px] shadow-lg">
                     <Typography variant="h3">shams</Typography>
             </div>
        </Drawer>
       
    </>
  );
}

export default HomeProvider;
