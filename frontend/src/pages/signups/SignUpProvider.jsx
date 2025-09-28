import { Button, Typography,IconButton, TextField, Chip } from "@mui/material";
import TextInput from "../../components/TextInput";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { Link } from "react-router-dom";
import { useState } from "react";
import Layout from "../../Layouts/Layout";
import { useDispatch, useSelector } from "react-redux";
import { resetSignup, setProviderInfo } from "../../Redux/Slice/signupSlice";

function SignUpProvider() {
  
   const dispatch=useDispatch();
   const statedata=useSelector((state)=>state.signup);
   const [clicked,setclicked]=useState({});
   const [data,setdata]=useState({
    comapnyname:statedata.providerInfo.comapnyname,
    companycontact:statedata.providerInfo.companycontact,
    goalofcompany:statedata.providerInfo.goalofcompany,
    aboutcompany:statedata.providerInfo.aboutcompany,
    addressofcompany:statedata.providerInfo.addressofcompany
   });

     const handlechange=(e)=>{
      const {name,value}=e.target;
      setdata((prev)=>({
          ...prev,
          [name]:value
      }));
  }

   const handlefinish=(e)=>{
    setclicked({
    comapnyname:true,
    companycontact:true,
    goalofcompany:true,
    aboutcompany:true,
    addressofcompany:true
    })
    if(!data.comapnyname||!data.aboutcompany||!data.goalofcompany||!data.companycontact||!data.addressofcompany)
    {
      e.preventDefault();
      return;
    }
      dispatch(setProviderInfo({
      comapnyname:data.comapnyname,
      companycontact:data.companycontact,
      goalofcompany:data.goalofcompany,
      aboutcompany:data.aboutcompany,
      addressofcompany:data.addressofcompany
      }))
      
   }
     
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
             <TextInput name="comapnyname" label="Company Name" type="text" value={data.comapnyname} onChange={handlechange} className="!w-[80%]" error={clicked.comapnyname&&!data.comapnyname} helperText={clicked.comapnyname&&!data.comapnyname?"Please Eneter CompanyName":""}/>
             {/* <TextInput name="name" label="Name of Person" type="text" className="!w-[80%]"/> */}
             <TextInput name="companycontact" label="Contact Info" type="text" value={data.companycontact} onChange={handlechange} className="!w-[80%]" error={clicked.companycontact&&!data.companycontact} helperText={clicked.companycontact&&!data.companycontact?"Please Eneter Contact":""}/>
             <TextInput name="goalofcompany" label="Goal Of Company" type="text" value={data.goalofcompany} onChange={handlechange} className="!w-[80%]" error={clicked.goalofcompany&&!data.goalofcompany} helperText={clicked.goalofcompany&&!data.goalofcompany?"Please Eneter Goal":""}/>
             <TextInput name="addressofcompany" label="Address" type="text" value={data.addressofcompany} onChange={handlechange} className="!w-[80%]" error={clicked.addressofcompany&&!data.addressofcompany} helperText={clicked.addressofcompany&&!data.addressofcompany?"Please Eneter Address":""}/>
              <div className="mt-4 md:col-span-2">
               <Typography className="mb-2 font-medium">About Company</Typography>
               <TextField name="aboutcompany" multiline rows={5} placeholder="Write a details about your company" value={data.aboutcompany} onChange={handlechange}   fullWidth error={clicked.aboutcompany&&!data.aboutcompany} helperText={clicked.aboutcompany&&!data.aboutcompany?"Please Eneter Detail":""} />
              </div>
            </div>
                   <div className="mt-8 mb-8 flex justify-end ">
                          <Button type="button" variant="contained" component={Link} to="/signupdetail" onClick={handlefinish}  className="!mr-6 !bg-[#956fe2] !rounded-xl normal-case text-white]">Back  </Button>
                         {/* <Button type="submit" variant="contained" sx={{ backgroundColor: "#956fe2", textTransform: "none" }}>Finish  </Button> */}
                         <Button type="submit" component={Link} to="/providerpage" variant="contained" onClick={handlefinish} className="!bg-[#956fe2] !rounded-xl normal-case text-white]">Finish  </Button>
                    </div>

           </form>

    
    </div>
    </Layout>
    </>
  );
}

export default SignUpProvider;











