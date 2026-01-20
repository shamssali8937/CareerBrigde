import React, { useState } from 'react'
import { Typography } from '@mui/material'
import TextInput from "../components/TextInput"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function NewPasswordBox() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const navigate=useNavigate();

  const handleSubmit =async () => {
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setError('')
   try {
      const forgetToken = localStorage.getItem("forgetToken");
      if (!forgetToken) {
        // setsnackbarmessage("Token missing. Please try OTP verification again.");
        // setsnackbarseverity("error");
        // setopensnackbar(true);
        return;
      }
     axios.defaults.headers.common["Authorization"] = `Bearer ${forgetToken}`;
      const response = await axios.post(
        "http://localhost:4321/api/users/reset-password",
        { password:password },
      );

      // setsnackbarmessage(response.data.message || "Password reset successfully");
      // setsnackbarseverity("success");
      // setopensnackbar(true);

      localStorage.removeItem("forgetToken");

      navigate("/signin")

    } catch (err) {
      // setsnackbarmessage(err.response?.data?.message || "Password reset failed");
      // setsnackbarseverity("error");
      // setopensnackbar(true);
      console.log(err)
    }
  }

  return (
    <>
      <Typography variant="h5" className="!font-semibold !mb-2">
        Set New Password
      </Typography>

      <Typography variant="body2" className="text-sm text-gray-500 !mb-6">
        Enter and confirm your new password.
      </Typography>

      <div className="space-y-4 mb-8">
        <TextInput
          label="New Password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <TextInput
          label="Confirm Password"
          type="password"
          required
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          helperText={error}
        />
      </div>

      <button
        onClick={handleSubmit}
        className={`w-[70%] py-2.5 rounded-lg font-medium transition ${password && confirmPassword?'bg-blue-600 text-white hover:bg-blue-700':'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
        disabled={!password || !confirmPassword}
      >
        Update Password
      </button>
    </>
  )
}
