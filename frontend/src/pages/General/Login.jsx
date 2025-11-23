import { Button, Typography } from "@mui/material";
import TextInput from "../../components/TextInput";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../../Layouts/Layout";
import { useDispatch,useSelector } from "react-redux";
import { setEmail } from "../../Redux/Slice/signupSlice";
import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import axios from 'axios';
import CustomizedSnackbars from "../../components/CustomizedSnackbars"; 
import { setProviderDetail, setUser } from "../../Redux/Slice/userDetailSlice";

function Login() {

  const [clicked,setclicked]=useState({});
  const statedata=useSelector((state)=>state.signup);
  const dispatch=useDispatch();
  const [opensnackbar,setopensackbar]=useState(false);
  const [snackbarmessage,setsnackbarmessage]=useState("");
  const [snackbarseverity,setsnackbarseverity]=useState("success");
  const [redirectPath, setRedirectPath] = useState("#");
  const [canGo,SetCanGo]=useState(false);
  const navigate=useNavigate();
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
    axios.post("http://localhost:4321/api/users/Login",data).then((response)=>{
        if(response.status===200){
           const accessToken = response.data.accessToken;
           const refreshToken = response.data.refreshToken;
          localStorage.setItem("token",accessToken);
          localStorage.setItem("refreshtoken",refreshToken);
          console.log(response.data);
          
             axios.defaults.headers.common['Authorization']=`Bearer ${accessToken}`;
             if(response.data.user.role==="jobprovider"){
                //setRedirectPath("/providerpage");
                dispatch(setUser(response.data.user));
                navigate("/providerpage");
               
             }
             else
             {
              //setRedirectPath("/Homepage");
              navigate("/Homepage");
             }
              // SetCanGo(true); 
          
        }else{
          setsnackbarmessage("Invalid Credentials");
          setsnackbarseverity("error");
          setopensackbar(true);
        }
      }).catch((error)=>{
          setsnackbarmessage("Invalid Credentials");
          setsnackbarseverity("error");
          setopensackbar(true);
    })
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
        // component={Link}
        // to={canGo ? redirectPath : "#"}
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
        <CustomizedSnackbars
              open={opensnackbar}
              message={snackbarmessage}
              severity={snackbarseverity}
              onClose={() => setopensackbar(false)}
            />       
    </Layout>
    
  );
}

export default Login;
