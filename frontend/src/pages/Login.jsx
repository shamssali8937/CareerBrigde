import { Button, Typography } from "@mui/material";
import TextInput from "../components/TextInput";
import { Link } from "react-router-dom";
import Layout from "../Layouts/Layout";
import { useDispatch,useSelector } from "react-redux";
import { setEmail } from "../Redux/Slice/signupSlice";
import { useState } from "react";

function Login() {


  const statedata=useSelector((state)=>state.signup);
   const dispatch=useDispatch();
   const [data,setdata]=useState({
    email:statedata.email,
    password:""
   });
   
     const handlechange=(e)=>{
     const {name,value}=e.target;
     setdata((previous)=>({
       ...previous,
      [name]:value
     }))
   };  

   const handlesignin=()=>{
     dispatch(setEmail(data.email));
     console.log(statedata);
   }
   
  return (
    <Layout rightImage="/login.svg">
      <h2 className="font-[Open_Sans] text-center font-bold text-2xl mt-2 mb-2">
        Welcome Back!
      </h2>

      <TextInput label="Email" type="email" name="email" value={data.email} onChange={handlechange} required />
      <TextInput label="Password" type="password" name="password" required />

      <Button
        variant="contained"
        color="primary"
        fullWidth
        // component={Link}
        // to="/landpage"
        onClick={handlesignin}
        sx={{ background: "#956fe2", mt: 3, py: 1.5, fontSize: "16px", width: "70%" }}
      >
        Sign In
      </Button>

      <div className="flex justify-end mt-5">
        <a href="#" className="text-[#956fe2] font-bold font-medium text-sm underline">
          Forgot password
        </a>
      </div>

      <p className="text-center mt-9 font-bold text-[#A8A8A8]">
        Dont have an Account?{" "}
        <Link to="/signup" className="underline text-[#956fe2]">
          signup
        </Link>
      </p>
    </Layout>
  );
}

export default Login;
