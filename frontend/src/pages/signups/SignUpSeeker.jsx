import { Button, Typography,IconButton, TextField, Chip } from "@mui/material";
import TextInput from "../../components/TextInput";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { Link } from "react-router-dom";
import { useState } from "react";

function SignUpSeeker() {
      
       const [skillinput,setskillinput]=useState("");
       const [skills,setskills]=useState([]);
       const [experiences, setexperiences] = useState([]);
        const [educations, seteducations] = useState([]);
        const [newexperience, setnewexperience] = useState(null);
         const [neweducation, setneweducation] = useState(null);
       

        //add skill,education and experience 
       const addskill=()=>{
        const skill=skillinput.trim();
        if(!skill)
        {
            return;
        }
        else if(skills.includes(skill))
        {
                 setskillinput("");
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

       const removeexperience = (id) =>setexperiences((ex) => ex.filter((e) => e.id !== id)); 
       const removeskill=(skill)=>setskills((s)=>s.filter((x)=>x!==skill))
       const removeeducation = (id) =>seteducations((ed) => ed.filter((e) => e.id !== id));

       

  return (
    <>
     <div className="w-full min-h-screen flex flex-col bg-[#faf4ff] p-6 md:p-6">
        <div className="flex items-center mt-4 ml-4">
          <img
            src="/iconpeople.svg"
            alt="CareerBridge Logo"
            className="w-10 h-10 mr-2 background-white"
          />
          <Typography variant="h5" fontWeight="bold" className="text-[#666568] text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
             The<span className="text-[#020202]">Career</span>Bridge
           </Typography>
        </div>
         <Typography variant="h5" fontWeight="bold" className="text-black text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
             Complete You profile
           </Typography>
               
           <form action="" className="flex flex-col flex-grow">

            <div className="grid grid-cols-1 md:grid-cols-2">
             <TextInput name="name" label="Name" type="text" />
             <TextInput name="headline" label="Headline" type="text" />
             <TextInput name="city" label="City" type="text" />
             <TextInput name="address" label="Address" type="text" />
              <div className="mt-4 md:col-span-2">
               <Typography className="mb-2 font-medium">About</Typography>
               <TextField name="about" multiline rows={5} placeholder="Write a details about yourself" fullwidth />
              </div>
            </div>
            {/* skill */}
            <div className="mt-8">
                <div className="flex items-center gap-2 mb-3">
                    <Typography variant="h6">Skills</Typography>
                    <TextField name="skills" placeholder="React, SQL" size="small" value={skillinput} onChange={(e)=>setskillinput(e.target.value)}/>
                    <IconButton onClick={addskill} aria-label="adds skill" disabled={!skillinput.trim()||skills.length>=4}><AddIcon/></IconButton>
                </div>
              <div className="flex flex-wrap gap-2">
                {
                    skills.map((s)=>(
                    <Chip key={s} label={s} onDelete={()=>removeskill(s)}/>
                    ))}
              </div>

            </div>
            <div className="mt-8">
                 <div className="flex items-center justify-between mb-3">
                  <Typography className="font-medium">Experience</Typography> 
                    {
                        !newexperience&&(
                            <Button size="small" onClick={addnewexperience}>+ Add Experince</Button>
                        )}
                 </div>
                 {
                    newexperience&&(
                        <>
                        <div className="border p-3 bg-white shadow-sm mb-4">
                               <TextField label="Title" value={newexperience.title} onChange={(e)=>setnewexperience(
                                {...newexperience,title:e.target.value}
                               )}
                               fullWidth
                               className="mb-4"
                               />
                                <TextField label="Company" value={newexperience.company} onChange={(e)=>setnewexperience(
                                {...newexperience,company:e.target.value}
                               )}
                               fullWidth
                               className="mb-3"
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
               
                <div className="mt-8">
                    <div className="flex items-center justify-between mb-3">
                       <Typography className="font-medium">Education</Typography>
                       {!neweducation && (
                           <Button size="small" onClick={addeducation}>+ Add Education</Button>
                          )}
                    </div>
                    {
                        neweducation&&(
                            <div className="border p-3 rounded bg-white shadow-sm mb-4">
                            <TextField label="Degree" value={neweducation.degree} onChange={(e)=>setneweducation({...neweducation,degree:e.target.value})}
                               fullWidth
                               className="mb-3" 
                               />
                               <TextField label="Institution" value={neweducation.institution} onChange={(e)=>setneweducation({...neweducation,institution:e.target.value})}
                               fullWidth
                               className="mb-3" 
                               />
                               <TextField label="Year" value={neweducation.year} onChange={(e)=>setneweducation({...neweducation,year:e.target.value})}
                               fullWidth
                               className="mb-3" 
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
                     <div className="mt-8">
                     <Typography className="mb-1 font-medium">Upload CV</Typography>
                     <input type="file" accept=".pdf,.doc,.docx" className="cursor-pointer" />
               
                    </div>
                        
                </div>                

           </form>

    
    </div>
    </>
  );
}

export default SignUpSeeker;











