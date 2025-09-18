import { useState } from 'react'
import loginimg from "../Images/login.png"
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Container, InputAdornment, Input,IconButton, TextField, FormControl,InputLabel,Button } from "@mui/material"
function Login() {
   const [showPassword,setShowPassword]=useState(false);

   const handleShowPassword=()=>{
    setShowPassword(!showPassword);
   }
   const handleMouseDownPassword = (event) => event.preventDefault()

  return (
    <>
       {/* <div className="h-screen flex items-center justify-center bg-blue-500">
      <h1 className="text-white text-4xl font-bold">Hello Tailwind v4 🚀</h1>
       </div>  */}
      <div className="flex h-screen">
        <div className="w-1/2 border-2 border-solid border-black">
            <Container maxWidth="sm" className='m-8 w-[80%] h-[80%] border-2 border-solid border-black'> 
                <h2>Welcome Back!</h2>
                 <TextField required id="outlined-required" label="Email"/>
                  <FormControl fullWidth variant="standard" margin="normal">
              <InputLabel htmlFor="standard-adornment-password">Password</InputLabel>
              <Input
                id="standard-adornment-password"
                type={showPassword ? 'text' : 'password'}
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton
                      aria-label={showPassword ? 'hide the password' : 'show the password'}
                      onClick={handleShowPassword}
                      onMouseDown={handleMouseDownPassword}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                }
              />
            </FormControl>
              <Button
                variant="contained" color="primary" fullWidth sx={{ mt: 3, py: 1.5, fontSize: "16px" }}>
                Sign In
              </Button>
            </Container>   
        </div>
        <div className="w-1/2 border-2 border-dashed border-red-500">
        <img src={loginimg} alt="LoginPageImg" className='w-full h-full object-cover' />
        </div>
      </div>


    </>
  )
}

export default Login
