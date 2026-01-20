import { Routes, Route,Navigate } from "react-router-dom";
import './App.css'
import Login from './pages/General/Login'
import LandPage from "./pages/General/LandPage";
import Signup from "./pages/General/Signup";
import SignUpDetail from "./pages/General/SignUpDetail";
import SignUpSeeker from "./pages/Seeker/signup/SignUpSeeker";
import SignUpProvider from "./pages/Provider/Signup/SignUpProvider";
import HomePage from "./pages/Seeker/Hompages/HomePage";
import AppliedJobs from "./pages/Seeker/Jobs/AppliedJobs";
import HomeProvider from "./pages/Provider/Homepages/HomeProvider";
import JobApplicants from "./pages/Provider/JobsApplicant/JobApllicants";
import ForgetPassword from "./pages/General/ForgetPassword"
import GoogleSuccess from "./components/googleSuccess";
function App() {

  return (
    <>
      
     <Routes>
      <Route path="/" element={<Navigate to="/landpage" />} />

      <Route path='/signin' element={<Login />}/>
      <Route path='/landpage' element={<LandPage />}/>
      <Route path='/signup' element={<Signup />}/>
      <Route path='/signupdetail' element={<SignUpDetail />}/>
      <Route path='/signupseeker' element={<SignUpSeeker />}/>
      <Route path='/signupprovider' element={<SignUpProvider />}/>
      <Route path='/Homepage' element={<HomePage />}/>
      <Route path='/appliedjobs' element={<AppliedJobs />}/>
      <Route path='/providerpage' element={<HomeProvider />}/>
      <Route path='/jobapplicants' element={<JobApplicants />}/>
      <Route path='/forgetPassword' element={<ForgetPassword />}/>
      <Route path='/google-success' element={<GoogleSuccess />}/>
    </Routes>
    </>
  )
}

export default App
