import React, { useContext } from 'react'
import UserProvider, { UserContext } from './context/userContext'
import Navbar from '../components/Navbar'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import HomePage from '../components/HomePage'
import SignUp from '../components/SignUp'
import Login from '../components/Login'
import Dashboard from '../components/Dashboard'
import SessionQuestion from '../components/SessionQuestion'
import DetailedAnswer from '../components/DetailedAnswer'
import AddSession from '../components/AddSession'
const App = () => {

  const userState=useContext(UserContext)
  const {isAuthenticated,setIsAuthenticated}=userState
  console.log("Hi ",userState)
  
  return (
    <Router>
      <div>
        {/* <Navbar/> */}
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/signup' element={<SignUp/>}/> 
          <Route path='/login' element={<Login/>}/> 
          <Route path='/dashboard' element={<Dashboard/>}/> 
          <Route path='/session/:id' element={<SessionQuestion/>}/> 
          <Route path='/session/detailedAnswer/:id' element={<DetailedAnswer/>}/> 
          <Route path='/add-session' element={<AddSession/>}/> 

        </Routes>
      </div>
    </Router>
  )
}

export default App
