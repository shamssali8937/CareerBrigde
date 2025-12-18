import React, { useState } from 'react'
import { MuiOtpInput } from 'mui-one-time-password-input'
import Layout from '../../Layouts/Layout'
import { Typography } from '@mui/material'
import NewPasswordBox from '../../components/NewPasswordBox'
import { useSelector } from 'react-redux'
import CustomizedSnackbars from '../../components/CustomizedSnackbars'
import axios from 'axios'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Otp() {

  const [opensnackbar,setopensackbar]=useState(false);
  const [snackbarmessage,setsnackbarmessage]=useState("");
  const [snackbarseverity,setsnackbarseverity]=useState("success");  
  const [otp, setOtp] = useState("");
  const [isVerified, setIsVerified] = React.useState(false)
  const [resendEnabled, setResendEnabled] = useState(false);
  const [timer, setTimer] = useState(60);
  const Email=useSelector((state)=>state.signup.email);
  const navigate=useNavigate();
   
  const handleChange = (newValue) => {
    setOtp(newValue)
  }

     const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

     const verifyOtp = async () => {
        if (otp.length !== 4) return;
        const forgetToken=localStorage.getItem("forgetToken")
        axios.defaults.headers.common["Authorization"] = `Bearer ${forgetToken}`;
        try {
          const response = await axios.post(
            "http://localhost:4321/api/users/verify-otp",
            { otp:otp }
          );
          if(response.status!==200){
            setIsVerified(true);
            setsnackbarmessage("OTP verification Failed");
            setsnackbarseverity("error");
            setopensackbar(true);
          }
          setIsVerified(true);
          setsnackbarmessage("OTP verified successfully");
          setsnackbarseverity("success");
          setopensackbar(true);
        } catch (err) {
          if(err.response?.status===401){
            setsnackbarmessage("OTP Expired");
          setsnackbarseverity("error");
          setopensackbar(true);
          return;
          }
          setsnackbarmessage(err.response?.data?.message || "Verification failed");
          setsnackbarseverity("error");
          setopensackbar(true);
        }
      };

      const sendOtpToEmail = async () => {
    try {
      const email = Email;
      console.log(email);
      if (!email) {
        setsnackbarmessage("Please enter your email first");
        setsnackbarseverity("error");
        setopensackbar(true);
        return;
      }

      // 1️⃣ Call backend to generate OTP + token
      const response = await axios.post("http://localhost:4321/api/users/forget-password", { email });

      if (response.status === 200) {
        const { token, message } = response.data; // message contains OTP
        const otp = message;

        localStorage.setItem("forgetToken", token);

        // 2️⃣ Send OTP email
        const mailMessage = {
          to: email,
          subject: "Password Reset OTP – Action Required",
          message: `Dear User,\n\nYour OTP is: ${otp}\nValid for 5 minutes.\n\nSupport Team`
        };

        const mailResponse = await axios.post("http://localhost:4321/api/auth/sendMail", mailMessage);

        if (mailResponse.status === 200) {
          setsnackbarmessage("OTP sent to your email");
          setsnackbarseverity("success");
          setopensackbar(true);
          navigate("/forgetPassword");

          // Reset timer
          setTimer(60);
          setResendEnabled(false);
          console.log("timer",timer)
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

  useEffect(()=>{
    if (timer <= 0) {
      setResendEnabled(true);
      return;
    }
    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  },[timer])

  return (
    <Layout rightImage="/landpagephoto.svg">
      <div className="w-full min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-sm sm:max-w-md p-8 sm:p-10 bg-white rounded-2xl shadow-lg text-center">

          {!isVerified ? (
            <>
              <Typography variant="h5" className="!font-semibold !mb-2">
                Forgot Password
              </Typography>

              <Typography variant="body2" className="text-sm text-gray-500 !mb-6">
                Enter the 4-digit OTP sent to your registered email.
              </Typography>

              <MuiOtpInput
                value={otp}
                onChange={handleChange}
                length={4}
                className="flex justify-center gap-3 mb-8"
              />

              <button
                onClick={verifyOtp}
                disabled={otp.length !== 4}
                className={`w-full py-2.5 rounded-lg font-medium transition mb-4
                  ${otp.length === 4
                    ? 'bg-blue-600 text-white hover:bg-blue-700 animate-bounce  cursor-pointer'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
              >
                Verify OTP
              </button>

              <div className="flex flex-col items-center justify-center space-y-4 mt-8">
                <p className="text-gray-700 font-medium text-lg">
                  Resend OTP in: <span className="font-bold">{formatTime(timer)}</span>
                </p>
          
                <button
                  onClick={sendOtpToEmail}
                  disabled={!resendEnabled}
                  className={`px-6 py-2 rounded-lg text-white font-semibold transition-colors duration-300 
                    ${resendEnabled ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"}`}
                >
                  Resend OTP
                </button>
              </div>
            </>
          ) : (
            <NewPasswordBox />
          )}

        </div>
      </div>
      <CustomizedSnackbars  open={opensnackbar} message={snackbarmessage} severity={snackbarseverity} onClose={() => setopensackbar(false)}/>
    </Layout>
  )
}
