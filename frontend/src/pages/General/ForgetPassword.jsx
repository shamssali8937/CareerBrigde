import React, { useState } from 'react'
import { MuiOtpInput } from 'mui-one-time-password-input'
import Layout from '../../Layouts/Layout'
import { Typography } from '@mui/material'
import NewPasswordBox from '../../components/NewPasswordBox'
import { useSelector } from 'react-redux'
import CustomizedSnackbars from '../../components/CustomizedSnackbars'
import axios from 'axios'

export default function Otp() {

  const [opensnackbar,setopensackbar]=useState(false);
  const [snackbarmessage,setsnackbarmessage]=useState("");
  const [snackbarseverity,setsnackbarseverity]=useState("success");  
  const [otp, setOtp] = useState("");
  const [isVerified, setIsVerified] = React.useState(false)
  const genratedOtp=useSelector((state)=>state.userDetail.otp);
   
  const handleChange = (newValue) => {
    setOtp(newValue)
  }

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
          setsnackbarmessage(err.response?.data?.message || "Verification failed");
          setsnackbarseverity("error");
          setopensackbar(true);
        }
      };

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

              <button className="text-sm text-blue-600 hover:underline transition">
                Resend OTP
              </button>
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
