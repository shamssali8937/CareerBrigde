// import { Button, Typography,IconButton, TextField, Chip } from "@mui/material";
// import TextInput from "../../components/TextInput";
// import AddIcon from "@mui/icons-material/Add";
// import DeleteIcon from "@mui/icons-material/Delete";
// import { Link } from "react-router-dom";
// import { useState } from "react";
// import Layout from "../../Layouts/Layout";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// function SignUpSeeker() {
      
//        const [skillinput,setskillinput]=useState("");
//        const [newexperience, setnewexperience] = useState(null);
//        const [neweducation, setneweducation] = useState(null);
//        const [skills,setskills]=useState([]);
//        const [experiences, setexperiences] = useState([]);
//        const [educations, seteducations] = useState([]);
//        const [fileName, setFileName] = useState("");

//         //add skill,education and experience 
//        const addskill=()=>{
//         const skill=skillinput.trim();
//         if(!skill)
//         {
//             return;
//         }
//         else if(skills.includes(skill))
//         {
//                   return;
//         }
//         else
//         {
//             if(skills.length>=4)
//             {
//                 return;
//             }
//             else
//             {
//                 setskills((s)=>[...s,skill])
//                 setskillinput("");
//             }
//         }
//        };
       
//         const addnewexperience=()=>{
//              setnewexperience({
//                 title:"",
//                 company:"",
//                 description:""
//              });
//         }

//         const saveexperience=()=>{
//             if(!newexperience.title.trim())
//             {
//                 return;
//             }
//             else
//             {
//                 setexperiences((exper)=>[...exper,{id:Date.now(),...newexperience}]);
//                 setnewexperience(null);
//             }
//         }

//         const addeducation=()=>{
//             setneweducation({
//                 degree:"",
//                 institution:"",
//                 year:"",
//                 description:""
//             });
//         }

//         const saveeducation=()=>{
//             if(!neweducation.degree.trim()){
//                 return;
//             }
//             else
//             {
//                 seteducations((edu)=>[...edu,{id:Date.now(),...neweducation}]);
//                 setneweducation(null);
//             }
//         }
        
//         const handleFileChange = (e) => {
//             const file = e.target.files[0];
//             if (file) {
//               setFileName(file.name);
//             }
//           };
         
//        const removeexperience = (id) =>setexperiences((ex) => ex.filter((e) => e.id !== id)); 
//        const removeskill=(skill)=>setskills((s)=>s.filter((x)=>x!==skill))
//        const removeeducation = (id) =>seteducations((ed) => ed.filter((e) => e.id !== id));

       

//   return (
//     <>
//     <Layout rightImage="/login.svg">
//      <div className="w-full min-h-screen flex flex-col bg-[#faf4ff] p-4 md:p-8 overflow-y-auto">
//          <div className="mt-4 mb-6">
//          {/* <Typography variant="h6" sx={{fontFamily: "Helvetica, Arial, sans-serif",fontWeight: "bold", color: "#4a4b4b"}} fontWeight="bold" className="  text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
//              Complete You profile last step to dashboard
//            </Typography> */}
//          </div>
               
//            <form action="" className="flex flex-col flex-grow">

                
//             <div className="grid grid-cols-1 bg-white p-6 rounded-4xl shadow-lg md:grid-cols-2 ">
//              <TextInput name="name" label="Name" type="text" className="!w-[80%]"/>
//              <TextInput name="headline" label="Headline" type="text" className="!w-[80%]"/>
//              <TextInput name="city" label="City" type="text" className="!w-[80%]"/>
//              <TextInput name="address" label="Address" type="text" className="!w-[80%]"/>
//               <div className="mt-4 md:col-span-2">
//                <Typography className="mb-2 font-medium">About</Typography>
//                <TextField name="about" multiline rows={5} placeholder="Write a details about yourself"   fullWidth />
//               </div>
//             </div>
        
//             <div className="mt-8 bg-white p-6 rounded-4xl shadow-lg">
//                 <div className="flex items-center justify-between gap-2 mb-3 ">
//                     <Typography variant="h6">Skills</Typography>
//                     {/* <div className="border-2 border-dashed border-indigo-500 rounded-4xl"> */}
//                     <div>
//                     <TextField name="skills" placeholder="React, SQL" size="small" value={skillinput} onChange={(e)=>setskillinput(e.target.value)}  className="!w-[80%]" />
//                     <IconButton onClick={addskill} aria-label="adds skill" disabled={!skillinput.trim()||skills.length>=4}><AddIcon/></IconButton>
//                     </div>
//                 </div>
//               <div className="flex flex-wrap gap-2">
//                 {
//                     skills.map((s)=>(
//                     <Chip key={s} label={s} onDelete={()=>removeskill(s)}/>
//                     ))}
//               </div>

//             </div>
//             <div className="mt-8 bg-white p-6 rounded-4xl shadow-lg">
//                  <div className="flex items-center justify-between mb-3">
//                   <Typography className="font-medium">Experience</Typography> 
//                     {
//                         !newexperience&&(
//                             <Button size="small" onClick={addnewexperience} className="!border-2 border-dashed !rounded-4xl">+ Add Experince</Button>
//                         )}
//                  </div>
//                  {
//                     newexperience&&(
//                         <>
//                         <div className="bg-white  mb-4">
//                                <TextField label="Title" value={newexperience.title} onChange={(e)=>setnewexperience(
//                                 {...newexperience,title:e.target.value}
//                                )}
//                                fullWidth
//                                className="!mb-4"
//                                />
//                                 <TextField label="Company" value={newexperience.company} onChange={(e)=>setnewexperience(
//                                 {...newexperience,company:e.target.value}
//                                )}
//                                fullWidth
//                                className="!mb-3"
//                                />
//                                <TextField label="Description" value={newexperience.description} onChange={(e)=>setnewexperience(
//                                 {...newexperience,description:e.target.value}
//                                )}
//                                fullWidth
//                                multiline
//                                className="mb-3"
//                                />
//                                <div className="flex justify-end gap-2 mt-3">
//                                    <Button onClick={() => setnewexperience(null)}>Cancel</Button>
//                                    <Button variant="contained" onClick={saveexperience}>Save</Button>
//                                </div>
//                         </div>
//                         </>
//                     )}
//                     {
//                         experiences.map((exper)=>(
//                             <>
//                             <div key={exper.id} className="border p-3 rounded bg-white shadow-sm mb-3">
//                                   <div className="flex justify-between items-center">
//                                     <div>
//                                         <Typography className="font-medium">{exper.title}</Typography>
//                                        <Typography variant="body2" color="text.secondary">{exper.company}</Typography>
//                                        <Typography variant="body2">{exper.description}</Typography>
//                                     </div> 
//                                         <IconButton onClick={() => removeexperience(exper.id)}>
//                                          <DeleteIcon fontSize="small" /></IconButton>  
//                                   </div>
//                             </div>
//                             </>
//                         ))}
//                 </div>
               
//                 <div className="mt-8 bg-white p-6 rounded-4xl shadow-lg">
//                     <div className="flex items-center justify-between mb-3">
//                        <Typography className="font-medium">Education</Typography>
//                        {!neweducation && (
//                            <Button size="small" onClick={addeducation} className="!border-2 border-dashed !rounded-4xl">+ Add Education</Button>
//                           )}
//                     </div>
//                     {
//                         neweducation&&(
//                             <div className="rounded bg-white  mb-4">
//                             <TextField label="Degree" value={neweducation.degree} onChange={(e)=>setneweducation({...neweducation,degree:e.target.value})}
//                                fullWidth
//                                className="!mb-3" 
//                                />
//                                <TextField label="Institution" value={neweducation.institution} onChange={(e)=>setneweducation({...neweducation,institution:e.target.value})}
//                                fullWidth
//                                className="!mb-3" 
//                                />
//                                <TextField label="Year" value={neweducation.year} onChange={(e)=>setneweducation({...neweducation,year:e.target.value})}
//                                fullWidth
//                                className="!mb-3" 
//                                />
//                                <TextField label="Description" value={neweducation.description} onChange={(e)=>setneweducation({...neweducation,description:e.target.value})}
//                                fullWidth
//                                multiline
//                                className="mb-3" 
//                                />
//                              <div className="flex justify-end gap-2 mt-3">
//                               <Button onClick={() => setneweducation(null)}>Cancel</Button>
//                               <Button variant="contained" onClick={saveeducation}>Save</Button>
//                              </div>
//                             </div>
//                         )}
//                         {educations.map((ed) => (
//                          <div key={ed.id} className="border p-3 rounded bg-white shadow-sm mb-3">
//                               <div className="flex justify-between items-center">
//                                 <div>
//                                  <Typography className="font-medium">{ed.degree}</Typography>
//                                  <Typography variant="body2" color="text.secondary">
//                                    {ed.institution} — {ed.year}
//                                  </Typography>
//                                  <Typography variant="body2">{ed.description}</Typography>
//                                   </div>
//                                    <IconButton onClick={() => removeeducation(ed.id)}>
//                                    <DeleteIcon fontSize="small" />
//                                    </IconButton>
//                                     </div>
//                                   </div>
//                               ))}

                        
//                 </div>                
//                      <div className="mt-8 bg-white p-6 rounded-4xl shadow-lg">
//                          <div className="flex items-center justify-between mb-3">
//                        <Typography className="font-medium">Upload CV</Typography>
//                           <Button size="small" component="label" className="!border-2 border-dashed !rounded-4xl">+ Add CV
//                           <input type="file" accept=".pdf,.doc,.docx" hidden onChange={handleFileChange} /></Button>
//                         </div>
//                         {fileName && (
//                            <Typography variant="body2" color="text.secondary" className="mt-2">
//                              Selected file: {fileName}
//                            </Typography>
//                          )}
                    
//                     </div>
//                     <div className="mt-8 mb-8 flex justify-end ">
//                         <Button variant="contained" component={Link} to="/signupdetail" className="!mr-6 !bg-[#956fe2] normal-case text-white]">Back  </Button>   
//                          <Button  variant="contained" className="!bg-[#956fe2] normal-case text-white]">Finish  </Button>
//                     </div>

//            </form>

    
//     </div>
//     </Layout>
//     </>
//   );
// }

// export default SignUpSeeker;









import { Button, Typography,IconButton, TextField, Chip } from "@mui/material";
import TextInput from "../../components/TextInput";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Layout from "../../Layouts/Layout";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useDispatch, useSelector } from "react-redux";
import { setDetails, setSeekerInfo } from "../../Redux/Slice/signupSlice";
function SignUpSeeker() {
      
        const dispatch=useDispatch();   
        const statedata = useSelector((state) => state.signup);
       const [skillinput,setskillinput]=useState("");
       const [newexperience, setnewexperience] = useState(null);
       const [neweducation, setneweducation] = useState(null);
       const [skills,setskills]=useState([]);
       const [experiences, setexperiences] = useState([]);
       const [educations, seteducations] = useState([]);
       const [fileName, setFileName] = useState("");

       const [data, setdata] = useState({
           name: "",
           headline: "",
           city: "",
           address: "",
           about: "",
         });
       
        //add skill,education and experience 
       const addskill=()=>{
        const skill=skillinput.trim();
        if(!skill)
        {
            return;
        }
        else if(skills.includes(skill))
        {
                  return;
        }
        else
        {
            if(skills.length>=4)
            {
                return;
            }
            else
            {
                setskills((s)=>[...s,skill])
                setskillinput("");
            }
        }
       };
       
        const addnewexperience=()=>{
             setnewexperience({
                title:"",
                company:"",
                description:""
             });
        }

        const saveexperience=()=>{
            if(!newexperience.title.trim())
            {
                return;
            }
            else
            {
                setexperiences((exper)=>[...exper,{id:Date.now(),...newexperience}]);
                setnewexperience(null);
            }
        }

        const addeducation=()=>{
            setneweducation({
                degree:"",
                institution:"",
                year:"",
                description:""
            });
        }

        const saveeducation=()=>{
            if(!neweducation.degree.trim()){
                return;
            }
            else
            {
                seteducations((edu)=>[...edu,{id:Date.now(),...neweducation}]);
                setneweducation(null);
            }
        }
        
        const handlechange=(e)=>{
            const {name,value}=e.target;
            setdata((prev)=>({
                ...prev,
                [name]:value
            }));
        }

        const handleFileChange = (e) => {
            const file = e.target.files[0];
            if (file) {
              setFileName(file.name);
              setdata((prev)=>({...prev,cv:file.name}));
            }
          };
         
       const removeexperience = (id) =>setexperiences((ex) => ex.filter((e) => e.id !== id)); 
       const removeskill=(skill)=>setskills((s)=>s.filter((x)=>x!==skill))
       const removeeducation = (id) =>seteducations((ed) => ed.filter((e) => e.id !== id));

       const handlfinish=()=>{
            dispatch(setDetails({...statedata.details}));
            dispatch(setSeekerInfo({
                headline:data.headline,
                city: data.city,
                address: data.address,
                about: data.about,
                skills,
                education: educations,
                experience: experiences,
                cv: fileName,
            }));
       }
       
       useEffect(() => {
             const s = statedata.seekerInfo || {};
             const d= statedata.details || {};
             setdata({
               name: d.name || "",
               headline: s.headline || "",
               city: s.city || "",
               address: s.address || "",
               about: s.about || ""
             });
             setskills(s.skills || []);
             seteducations(s.education || []);
             setexperiences(s.experience || []);
             setFileName(s.cv ? s.cv.split("/").pop() : "");
           }, [statedata.seekerInfo, statedata.details]);


  return (
    <>
    <Layout rightImage="/login.svg">
     <div className="w-full min-h-screen flex flex-col bg-[#faf4ff] p-4 md:p-8 overflow-y-auto">
         <div className="mt-4 mb-6">
         {/* <Typography variant="h6" sx={{fontFamily: "Helvetica, Arial, sans-serif",fontWeight: "bold", color: "#4a4b4b"}} fontWeight="bold" className="  text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
             Complete You profile last step to dashboard
           </Typography> */}
         </div>
               
           <form action="" className="flex flex-col flex-grow">

                
            <div className="grid grid-cols-1 bg-white p-6 rounded-4xl shadow-lg md:grid-cols-2 ">
             <TextInput name="name" label="Name" type="text" value={data.name} onChange={handlechange} className="!w-[80%]"/>
             <TextInput name="headline" label="Headline" type="text" value={data.headline} onChange={handlechange} className="!w-[80%]"/>
             <TextInput name="city" label="City" type="text" value={data.city} onChange={handlechange} className="!w-[80%]"/>
             <TextInput name="address" label="Address" type="text" value={data.address} onChange={handlechange} className="!w-[80%]"/>
              <div className="mt-4 md:col-span-2">
               <Typography className="mb-2 font-medium">About</Typography>
               <TextField name="about" multiline rows={5} value={data.about} onChange={handlechange} placeholder="Write a details about yourself"   fullWidth />
              </div>
            </div>
        
            <div className="mt-8 bg-white p-6 rounded-4xl shadow-lg">
                <div className="flex items-center justify-between gap-2 mb-3 ">
                    <Typography variant="h6">Skills</Typography>
                    {/* <div className="border-2 border-dashed border-indigo-500 rounded-4xl"> */}
                    <div>
                    <TextField name="skills" placeholder="React, SQL" size="small" value={skillinput} onChange={(e)=>setskillinput(e.target.value)}  className="!w-[80%]" />
                    <IconButton onClick={addskill} aria-label="adds skill" disabled={!skillinput.trim()||skills.length>=4}><AddIcon/></IconButton>
                    </div>
                </div>
              <div className="flex flex-wrap gap-2">
                {
                    skills.map((s)=>(
                    <Chip key={s} label={s} onDelete={()=>removeskill(s)}/>
                    ))}
              </div>

            </div>
            <div className="mt-8 bg-white p-6 rounded-4xl shadow-lg">
                 <div className="flex items-center justify-between mb-3">
                  <Typography className="font-medium">Experience</Typography> 
                    {
                        !newexperience&&(
                            <Button size="small" onClick={addnewexperience} className="!border-2 border-dashed !rounded-4xl">+ Add Experince</Button>
                        )}
                 </div>
                 {
                    newexperience&&(
                        <>
                        <div className="bg-white  mb-4">
                               <TextField label="Title" value={newexperience.title} onChange={(e)=>setnewexperience(
                                {...newexperience,title:e.target.value}
                               )}
                               fullWidth
                               className="!mb-4"
                               />
                                <TextField label="Company" value={newexperience.company} onChange={(e)=>setnewexperience(
                                {...newexperience,company:e.target.value}
                               )}
                               fullWidth
                               className="!mb-3"
                               />
                               <TextField label="Description" value={newexperience.description} onChange={(e)=>setnewexperience(
                                {...newexperience,description:e.target.value}
                               )}
                               fullWidth
                               multiline
                               className="mb-3"
                               />
                               <div className="flex justify-end gap-2 mt-3">
                                   <Button onClick={() => setnewexperience(null)}>Cancel</Button>
                                   <Button variant="contained" onClick={saveexperience}>Save</Button>
                               </div>
                        </div>
                        </>
                    )}
                    {
                        experiences.map((exper)=>(
                            <>
                            <div key={exper.id} className="border p-3 rounded bg-white shadow-sm mb-3">
                                  <div className="flex justify-between items-center">
                                    <div>
                                        <Typography className="font-medium">{exper.title}</Typography>
                                       <Typography variant="body2" color="text.secondary">{exper.company}</Typography>
                                       <Typography variant="body2">{exper.description}</Typography>
                                    </div> 
                                        <IconButton onClick={() => removeexperience(exper.id)}>
                                         <DeleteIcon fontSize="small" /></IconButton>  
                                  </div>
                            </div>
                            </>
                        ))}
                </div>
               
                <div className="mt-8 bg-white p-6 rounded-4xl shadow-lg">
                    <div className="flex items-center justify-between mb-3">
                       <Typography className="font-medium">Education</Typography>
                       {!neweducation && (
                           <Button size="small" onClick={addeducation} className="!border-2 border-dashed !rounded-4xl">+ Add Education</Button>
                          )}
                    </div>
                    {
                        neweducation&&(
                            <div className="rounded bg-white  mb-4">
                            <TextField label="Degree" value={neweducation.degree} onChange={(e)=>setneweducation({...neweducation,degree:e.target.value})}
                               fullWidth
                               className="!mb-3" 
                               />
                               <TextField label="Institution" value={neweducation.institution} onChange={(e)=>setneweducation({...neweducation,institution:e.target.value})}
                               fullWidth
                               className="!mb-3" 
                               />
                               <TextField label="Year" value={neweducation.year} onChange={(e)=>setneweducation({...neweducation,year:e.target.value})}
                               fullWidth
                               className="!mb-3" 
                               />
                               <TextField label="Description" value={neweducation.description} onChange={(e)=>setneweducation({...neweducation,description:e.target.value})}
                               fullWidth
                               multiline
                               className="mb-3" 
                               />
                             <div className="flex justify-end gap-2 mt-3">
                              <Button onClick={() => setneweducation(null)}>Cancel</Button>
                              <Button variant="contained" onClick={saveeducation}>Save</Button>
                             </div>
                            </div>
                        )}
                        {educations.map((ed) => (
                         <div key={ed.id} className="border p-3 rounded bg-white shadow-sm mb-3">
                              <div className="flex justify-between items-center">
                                <div>
                                 <Typography className="font-medium">{ed.degree}</Typography>
                                 <Typography variant="body2" color="text.secondary">
                                   {ed.institution} — {ed.year}
                                 </Typography>
                                 <Typography variant="body2">{ed.description}</Typography>
                                  </div>
                                   <IconButton onClick={() => removeeducation(ed.id)}>
                                   <DeleteIcon fontSize="small" />
                                   </IconButton>
                                    </div>
                                  </div>
                              ))}

                        
                </div>                
                     <div className="mt-8 bg-white p-6 rounded-4xl shadow-lg">
                         <div className="flex items-center justify-between mb-3">
                       <Typography className="font-medium">Upload CV</Typography>
                          <Button size="small" component="label" className="!border-2 border-dashed !rounded-4xl">+ Add CV
                          <input type="file" accept=".pdf,.doc,.docx" hidden onChange={handleFileChange} /></Button>
                        </div>
                        {fileName && (
                           <Typography variant="body2" color="text.secondary" className="mt-2">
                             Selected file: {fileName}
                           </Typography>
                         )}
                    
                    </div>
                    <div className="mt-8 mb-8 flex justify-end ">
                        <Button variant="contained" component={Link} to="/signupdetail" onClick={handlfinish} className="!mr-6 !bg-[#956fe2] normal-case text-white]">Back  </Button>   
                         <Button  variant="contained" onClick={handlfinish} className="!bg-[#956fe2] normal-case text-white]">Finish  </Button>
                    </div>

           </form>

    
    </div>
    </Layout>
    </>
  );
}

export default SignUpSeeker;













