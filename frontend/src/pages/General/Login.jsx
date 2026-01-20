import { Button, Typography } from "@mui/material";
import TextInput from "../../components/TextInput";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../../Layouts/Layout";
import { useDispatch,useSelector } from "react-redux";
import { setEmail, setRole } from "../../Redux/Slice/signupSlice";
import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import axios from 'axios';
import CustomizedSnackbars from "../../components/CustomizedSnackbars"; 
import { setOtp, setProviderDetail, setUser } from "../../Redux/Slice/userDetailSlice";
import { setJobs } from "../../Redux/Slice/appliedJobSlice";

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
  const stateProviderData=useSelector((state)=>state.userDetail.provider);
  const [data,setdata]=useState({
    email:statedata.email,
    password:""
   });
   
   //handle and reflect change in the fields email and password
     const handleFieldDataChange=(e)=>{
     const {name,value}=e.target;
     setdata((previous)=>({
       ...previous,
      [name]:value
     }))
   };  

       // manage login for user and redirects to homage based on role  
       const handlesignin = async (e) => {
        e.preventDefault();
      
        setclicked({
          email: true,
          password: true,
        });
      
        if (!data.email || !data.password) {
          return;
        }
      
        try {
          const response = await axios.post("http://localhost:4321/api/users/Login",data);
          if (response.status === 200) {
            const accessToken = response.data.accessToken;
            const refreshToken = response.data.refreshToken;
      
            localStorage.setItem("token", accessToken);
            localStorage.setItem("refreshtoken", refreshToken);
            dispatch(setRole(response.data.user.role));
      
            axios.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;
      
            dispatch(setUser(response.data.user));
            console.log(response.data.user);
      
            if (response.data.user.role === "jobprovider") {
              try {
                const providerRes = await axios.get(
                  "http://localhost:4321/api/auth/providerProfile"
                );
      
                if (providerRes.status === 200) {
                  dispatch(setProviderDetail(providerRes.data.provider));
                  console.log("Provider",providerRes.data.provider);
                }
              } catch (err) {
                console.log("Provider fetch error:", err);
              }
      
            navigate("/providerpage");
              await fetchJobsFromDB();
            } else {
              navigate("/Homepage");
            }
      
          } else {
            setsnackbarmessage("Invalid Credentials");
            setsnackbarseverity("error");
            setopensackbar(true);
          }
        } catch (error) {
          console.log(error);
          setsnackbarmessage("Invalid Credentials");
          setsnackbarseverity("error");
          setopensackbar(true);
        }
      
        dispatch(setEmail(data.email));
      };
            const fetchJobsFromDB=async()=>{
                try{
                    const token=localStorage.getItem("token");
                    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
                    const response=await axios.get("http://localhost:4321/api/auth/jobsWithApplication");
                    if(response.status===200){
                       dispatch(setRole(response.data.jobsWithApplication[0].provider.user.role));
                       dispatch(setJobs(response.data.jobsWithApplication))
                    }
                }catch(err){
                 console.log(err);
                }
           }

            const sendOtpToEmail = async () => {
              try {
                const email = data.email;
                if (!email) {
                  setsnackbarmessage("Please enter your email first");
                  setsnackbarseverity("error");
                  setopensackbar(true);
                  return;
                }
            
                dispatch(setEmail(email));
                // 1️⃣ Call backend to generate OTP + token
                const response = await axios.post("http://localhost:4321/api/users/forget-password", { email });
            
                if (response.status === 200) {
                  const { token, message } = response.data; // message contains OTP
                  const otp = message;
            
                  // Store token for later verification
                  localStorage.setItem("forgetToken", token);
            
                  // 2️⃣ Send OTP email via sendMail endpoint
                    const mailMessage = {
                              to: email,
                              subject: "Password Reset OTP – Action Required",
                              message: `Dear User,\n\nWe received a request to reset the password for your account.\n\nPlease use the following One-Time Password (OTP) to proceed with resetting your password:\n\nOTP: ${otp}\n\nThis OTP is valid for the next 5 minutes.\nDo not share this code with anyone for security reasons.\n\nIf you did not request a password reset, please ignore this email.\n\nBest regards,\nSupport Team`
                            };
            
                  const mailResponse = await axios.post("http://localhost:4321/api/auth/sendMail", mailMessage);
            
                  if (mailResponse.status === 200) {
                    const token=localStorage.getItem("forgetToken");
                    setsnackbarmessage("OTP sent to your email");
                    setsnackbarseverity("success");
                    setopensackbar(true);
                    navigate(`/forgetPassword?${token}`); // go to OTP page
                  } else {
                    throw new Error("Mail sending failed");
                  }
                } else {
                  throw new Error("Failed to generate OTP");
                }
              } catch (err) {
                console.log("OTP mail error:", err);
                setsnackbarmessage(err.response?.data?.message || "Failed to send OTP. Try again.");
                setsnackbarseverity("error");
                setopensackbar(true);
              }
            };


     const handlegooglelogin = () => {
       window.location.href = `http://localhost:4321/auth/google/login`;
     };

   
  return (
    <Layout rightImage="/login.svg">
      <h2 className="font-[Open_Sans] text-center font-bold text-2xl mt-2 mb-2">
        Welcome Back!
      </h2>

      <TextInput label="Email" type="email" name="email" value={data.email} onChange={handleFieldDataChange} required error={clicked.email&&!data.email} helperText={clicked.email&&!data.email?"Please Eneter email":""} />
      <TextInput label="Password" type="password" name="password" value={data.password} required onChange={handleFieldDataChange} error={clicked.password&&!data.password} helperText={clicked.password&&!data.password?"Password is required":""}/>
       
        <div className="flex justify-right mt-5">
        <a onClick={sendOtpToEmail} className="text-[#956fe2] font-bold font-medium text-sm underline cursor-pointer">
          Forgot password ?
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
          onClick={handlegooglelogin} 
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
