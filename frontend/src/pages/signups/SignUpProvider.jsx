import { Button, Typography,IconButton, TextField, Chip } from "@mui/material";
import TextInput from "../../components/TextInput";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { Link } from "react-router-dom";
import { useState } from "react";
import Layout from "../../Layouts/Layout";
import { useDispatch } from "react-redux";
import { resetSignup } from "../../Redux/signupSlice";

function SignUpProvider() {
  
  //  const dispatch=useDispatch();

  //  const handlefinish=()=>{
  //   dispatch(resetSignup)
  //  }
     
  return (
    <>
    <Layout rightImage="/login.svg">
     <div className="w-full min-h-screen flex flex-col bg-[#faf4ff] p-4 md:p-8">
     
         <div className="mt-4 mb-4">
         {/* <Typography variant="h5" sx={{fontFamily: "Helvetica, Arial, sans-serif",fontWeight: "bold", color: "#4a4b4b"}} fontWeight="bold" className="  text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
             Complete You profile last step to dashboard
           </Typography> */}
         </div>
               
           <form action="" className="flex flex-col flex-grow">

                
            <div className="grid grid-cols-1 bg-white p-6 rounded-4xl shadow-lg md:grid-cols-2 ">
             <TextInput name="comapnyname" label="Company Name" type="text" className="!w-[80%]"/>
             {/* <TextInput name="name" label="Name of Person" type="text" className="!w-[80%]"/> */}
             <TextInput name="Phone" label="Contact Info" type="text" className="!w-[80%]"/>
             <TextInput name="goal" label="Goal Of Company" type="text" className="!w-[80%]"/>
             <TextInput name="address" label="Address" type="text" className="!w-[80%]"/>
              <div className="mt-4 md:col-span-2">
               <Typography className="mb-2 font-medium">About Company</Typography>
               <TextField name="Companydetails" multiline rows={5} placeholder="Write a details about your company"   fullWidth />
              </div>
            </div>
                   <div className="mt-8 mb-8 flex justify-end ">
                         {/* <Button type="submit" variant="contained" sx={{ backgroundColor: "#956fe2", textTransform: "none" }}>Finish  </Button> */}
                         <Button type="submit" variant="contained" className="!bg-[#956fe2] !rounded-xl normal-case text-white]">Finish  </Button>
                    </div>

           </form>

    
    </div>
    </Layout>
    </>
  );
}

export default SignUpProvider;











