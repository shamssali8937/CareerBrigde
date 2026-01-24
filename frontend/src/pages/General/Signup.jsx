import { Button, Typography, Radio, RadioGroup, FormControlLabel } from "@mui/material";
import TextInput from "../../components/TextInput";
import ProfileAvatar from "../../components/ProfileAvatar";
import { Link } from "react-router-dom";
import Layout from "../../Layouts/Layout";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setEmail, setRole } from "../../Redux/Slice/signupSlice";
import CustomizedSnackbars from "../../components/CustomizedSnackbars";

function Signup() {

  const [clicked,setclicked]=useState({});
  const [isValid, setIsValid] = useState(false);
   const statedata=useSelector((state)=>state.signup);
   const dispatch=useDispatch();


  const [opensnackbar,setopensackbar]=useState(false);
  const [snackbarmessage,setsnackbarmessage]=useState("");
  const [snackbarseverity,setsnackbarseverity]=useState("success");

   const [data,setdata]=useState({
          email:statedata.email,
          role:statedata.role
      }) 

   const handlechange=(e)=>{
     const {name,value}=e.target;
     setdata((previous)=>({
       ...previous,
      [name]:value
     }))
   };  

   const handlesubmit=()=>{
        setclicked({ email: true, role: true });
         const emailValid = /\S+@\S+\.com/.test(data.email);
     
         if (!data.email || !emailValid || !data.role) {
           setIsValid(false);
           return;
         }
         else
         {
             dispatch(setEmail(data.email));
             dispatch(setRole(data.role));
             setIsValid(true);
         }
   }
   
   const handlegooglesignup=(e)=>{
      e.preventDefault();
      if (!data.role) {
         setsnackbarmessage("Please enter your Role");
         setsnackbarseverity("error");
         setopensackbar(true);
         return;
      }
  // redirect to backend Google OAuth route
  window.location.href = `http://localhost:4321/auth/google/signup?role=${data.role}`;
  console.log("loc",window.location.href);
  dispatch(setRole(data.role));
   }

  return (
    <Layout rightImage="/login.svg">
      <h2 className="font-[Open_Sans] text-center font-bold text-2xl mt-2 mb-2">
        Welcome To CarreerBridge!
      </h2>
    <form  action="" className="w-full flex flex-col items-center">
    <div className="flex flex-col items-center w-full gap-4">   
         <TextInput label="Email" name="email" type="email" value={data.email} required onChange={handlechange} error={clicked.email&&!data.email} helperText={clicked.email&&!data.email?"Please Eneter email":""}/>   
      <div className="w-full flex flex-col items-center mt-3">
        <RadioGroup row defaultValue="jobseeker" name="role"  value={data.role} onChange={handlechange} className="!flex justify-between w-[60%]">
          <FormControlLabel value="jobseeker" control={<Radio color="primary" />} label="Job Seeker" />
          <FormControlLabel value="jobprovider" control={<Radio color="primary" />} label="Job Provider" />
        </RadioGroup>
        {clicked.role && !data.role && (
              <Typography
                variant="body2"
                sx={{ color: "error.main", fontSize: "13px", mt: 1 }}
              >
                Please select a role
              </Typography>
            )}
      </div>
    </div>
      <Button
        variant="contained"
        color="primary"
        
        component={Link}
        to={isValid?"/signupdetail":"/signup"}
        onClick={handlesubmit}
        fullWidth
        sx={{ background: "#956fe2", mt: 3, py: 1.5, fontSize: "16px", width: "70%" }}
      >
        Sign Up
      </Button>
      <div className="flex justify-center mt-4 w-[70%]">
        <Button
          variant="outlined"
          startIcon={<img
              src="/google.svg"
              alt="Google Logo"
              style={{ width: 20, height: 20 }}
            />}
          onClick={handlegooglesignup}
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

     </form>
      <p className="text-center mt-9  text-[#A8A8A8]">
        Already have an Account?{" "}
        <Link to="/signin" className="underline text-[#956fe2]">
          signin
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

export default Signup;

















