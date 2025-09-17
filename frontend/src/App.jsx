import { Routes, Route,Navigate } from "react-router-dom";
import './App.css'
import Login from './components/Login'
function App() {

  return (
    <>
      
     <Routes>
      {/* <Route path="/" element={<Navigate to="/login" />} /> */}
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path='/login' element={<Login />}/>
      </Routes>
    </>
  )
}

export default App
