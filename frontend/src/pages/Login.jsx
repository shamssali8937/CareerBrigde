import { useState } from 'react'
import loginimg from "../Images/login.png"
import { Container } from "@mui/material"
function Login() {

  return (
    <>
       {/* <div className="h-screen flex items-center justify-center bg-blue-500">
      <h1 className="text-white text-4xl font-bold">Hello Tailwind v4 🚀</h1>
       </div>  */}
      <div className="flex h-screen">
        <div className="w-1/2 border-2 border-solid border-black">
            <Container fixed> 
              </Container>   
        </div>
        <div className="w-1/2 border-2 border-dashed border-red">
        <img src={loginimg} alt="LoginPageImg" className='w-full h-full object-cover' />
        </div>
      </div>


    </>
  )
}

export default Login
