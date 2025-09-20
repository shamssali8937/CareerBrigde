import { Button, Typography, Radio, RadioGroup, FormControlLabel } from "@mui/material";
import TextInput from "../../components/TextInput";
import ProfileAvatar from "../../components/ProfileAvatar";
import { Link } from "react-router-dom";
import Layout from "../../Layouts/Layout";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

function SignUpSeeker() {
  return (
     <Layout rightImage="/login.svg">
       <div className="flex flex-col items-center w-full">
          
           <div className="flex flex-col items-center">
            <ProfileAvatar onChange={(file)=>console.log()} />
           </div>
            <TextInput label="Name" type="text" required />
            <TextInput label="Password" type="password" required /> 
            <TextInput label="Confirm Password" type="password" required />     
         
          <div className="flex justify-between w-full mt-6">
            <Button
                 variant="contained"
                 color="primary"
                 component={Link}
                 to="/signup"
                 startIcon={<ArrowBackIcon />}
                 sx={{
                   background: "#956fe2",
                   py: 1.5,
                   fontSize: "16px",
                   width: "30%",
                 }}>
                 Back
             </Button>    

            <Button
                 variant="contained"
                 color="primary"
                 endIcon={<ArrowForwardIcon/>}
                 sx={{
                   background: "#956fe2",
                   py: 1.5,
                   fontSize: "16px",
                   width: "30%",
                   }}>
                 Next
             </Button>
          </div>
                 
       </div>
     </Layout>

  );
}

export default SignUpSeeker;


// import { Button, Radio, RadioGroup, FormControlLabel } from "@mui/material";
// import TextInput from "../../components/TextInput";
// import ProfileAvatar from "../../components/ProfileAvatar";
// import { Link } from "react-router-dom";
// import Layout from "../../Layouts/Layout";

// function SignUpSeeker() {
//   return (
//     <Layout rightImage="/login.svg">
//       <div className="flex flex-col items-center w-full gap-4">
        
//         {/* Profile Avatar Upload */}
//         <div className="flex flex-col items-center">
//           <ProfileAvatar onChange={(file) => console.log(file)} />
//         </div>

//         {/* Name */}
//         <TextInput label="Name" type="text" required />

//         {/* Password */}
//         <TextInput label="Password" type="password" required />

//         {/* CV Upload */}
//         <div className="w-full">
//           <label className="block text-sm text-gray-600 mb-1">Upload CV</label>
//           <input
//             type="file"
//             accept=".pdf,.doc,.docx"
//             className="w-full border border-gray-300 rounded px-3 py-2"
//           />
//         </div>

//         {/* About */}
//         <div className="w-full">
//           <label className="block text-sm text-gray-600 mb-1">About</label>
//           <textarea
//             className="w-full border border-gray-300 rounded px-3 py-2"
//             rows="4"
//             placeholder="Tell us about yourself..."
//           ></textarea>
//         </div>

//       </div>

//       {/* Sign Up Button */}
//       <Button
//         variant="contained"
//         color="primary"
//         fullWidth
//         sx={{
//           background: "#956fe2",
//           mt: 3,
//           py: 1.5,
//           fontSize: "16px",
//           width: "70%",
//           mx: "auto",
//           display: "block",
//         }}
//       >
//         Sign Up
//       </Button>

//       {/* Already have account link */}
//       <p className="text-center mt-9 text-[#A8A8A8]">
//         Already have an Account?{" "}
//         <Link to="/login" className="underline text-[#956fe2]">
//           signin
//         </Link>
//       </p>
//     </Layout>
//   );
// }

// export default SignUpSeeker;


// {/*  <div className="flex flex-col gap-2 w-2/3">
//           <TextInput label="Name" type="text" required />
//           <TextInput label="Email" type="email" required />
//         </div>
//         <div className="flex flex-col items-center mt-4">
//           <ProfileAvatar onChange={(file) => console.log(file)} />
//         </div>
//       </div>

//       <div className="w-full mt-2 ml-15">
//         <TextInput label="Password" type="password" required />
//       </div> */}
