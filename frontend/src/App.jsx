import { Routes, Route,Navigate } from "react-router-dom";
import './App.css'
import Login from './pages/Login'
import LandPage from "./pages/LandPage";
import Signup from "./pages/Signup";
import SignUpDetail from "./pages/signups/SignUpDetail";
import SignUpSeeker from "./pages/signups/SignUpSeeker";
import SignUpProvider from "./pages/signups/SignUpProvider";
import HomePage from "./pages/HomePage";
import AppliedJobs from "./pages/AppliedJobs";
import HomeProvider from "./pages/Homepages/HomeProvider";
import JobApplicants from "./pages/Homepages/JobApllicants";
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
    </Routes>
    </>
  )
}

export default App
