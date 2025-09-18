import { Container, Button } from "@mui/material";
import TextInput from "../components/TextInput";

function Login() {
  return (
    <div className="flex h-screen">
      <div className="w-1/2 ">
        <h2 className="font-bold text-3xl mt-6 ml-9 justify-left">CareerBridge</h2>
        <Container
          maxWidth="sm"
          className="m-8 w-[80%] h-[80%] shadow-[0_0_10px_rgba(0,0,0,0.3)] p-6 bg-white rounded-lg"
        >
          <h2 className="text-center font-bold text-2xl mt-6 justify-center">Welcome Back!</h2>

          {/* Email Input */}
          <TextInput label="Email" type="email" required />

          {/* <TextInput label="Name" type="text" required /> */}
          {/* Password Input */}
          <TextInput label="Password" type="password" required />

          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 3, py: 1.5, fontSize: "16px" }}
          >
            Sign In
          </Button>
 
         <p className="text-center mt-9 font-bold text-[#A8A8A8]">Dont have an Account? <a href="" className="underline text-[#660099]">signup</a></p>

        </Container>
      </div>

      <div className="w-1/2 ">
        <img
          src="/login.svg"
          alt="LoginPageImg"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

export default Login;
