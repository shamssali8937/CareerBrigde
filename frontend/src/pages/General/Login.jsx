import { Button, Typography } from "@mui/material";
import TextInput from "../../components/TextInput";
import { Link } from "react-router-dom";
import Layout from "../../Layouts/Layout";
import { useDispatch,useSelector } from "react-redux";
import { setEmail } from "../../Redux/Slice/signupSlice";
import { useState } from "react";
import { FaGoogle } from "react-icons/fa";

function Login() {

  const [clicked,setclicked]=useState({});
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

   const handlesignin=(e)=>{
    setclicked({
      email:true,
      password:true,
    })
    if(!data.password||!data.email)
    {
      e.preventDefault();
      return;
    }
      dispatch(setEmail(data.email));
      console.log(statedata);
   }
   
  return (
    <Layout rightImage="/login.svg">
      <h2 className="font-[Open_Sans] text-center font-bold text-2xl mt-2 mb-2">
        Welcome Back!
      </h2>

      <TextInput label="Email" type="email" name="email" value={data.email} onChange={handlechange} required error={clicked.email&&!data.email} helperText={clicked.email&&!data.email?"Please Eneter email":""} />
      <TextInput label="Password" type="password" name="password" value={data.password} required onChange={handlechange} error={clicked.password&&!data.password} helperText={clicked.password&&!data.password?"Password is required":""}/>
       
        <div className="flex justify-right mt-5">
        <a href="#" className="text-[#956fe2] font-bold font-medium text-sm underline">
          Forgot password
        </a>
      </div>

      <Button
       type="button"
        variant="contained"
        color="primary"
        fullWidth
        onClick={handlesignin}
        component={Link}
        to="/Homepage"
        sx={{ background: "#956fe2", mt: 3, py: 1.5, fontSize: "16px", width: "70%" }}
      >
        Sign In
      </Button>

     

      <div className="flex justify-center mt-4 w-[70%]">
        <Button
          variant="outlined"
          startIcon={<img
              src="/google.svg"
              alt="Google Logo"
              style={{ width: 20, height: 20 }}
            />}
          // onClick={handlesignin}
          component={Link}
          to="/Homepage"  
          sx={{
            textTransform: "none",
            borderColor: "#ccc",
            color: "#555",
            width: "100%",
            py: 1.2,
            fontSize: "15px",
            fontWeight: 500,
          }}
        >
          Continue with Google
        </Button>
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
