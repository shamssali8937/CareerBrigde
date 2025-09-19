import { Routes, Route,Navigate } from "react-router-dom";
import './App.css'
import Login from './pages/Login'
import LandPage from "./pages/LandPage";
function App() {

  return (
    <>
      
     <Routes>
      {/* <Route path="/" element={<Navigate to="/login" />} /> */}
      <Route path="/" element={<Navigate to="/landpage" />} />

      <Route path='/login' element={<Login />}/>
      <Route path='/landpage' element={<LandPage />}/>
      </Routes>
    </>
  )
}

export default App
