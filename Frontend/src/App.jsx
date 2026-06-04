import { useState } from 'react'
import SignUp from './pages/SignUp.jsx'
import SignIn from './pages/SignIn.jsx'
import {BrowserRouter ,Routes, Route, Link} from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Predictionform from './pages/Predictionform.jsx'
import Profile from './pages/Profile.jsx'
import OppurtunityHub from './pages/OppurtunityHub.jsx'
import Chatbot from './pages/Chatbot.jsx'
function App() {
 
  return (
    <BrowserRouter>
    <Routes>
    <Route path="/" element= {<SignUp/>}/>
     <Route path="/signin" element= {<SignIn/>}/>
     <Route path="/dashboard" element= {<Dashboard/>}/>
     <Route path="/predictionform" element= {<Predictionform/>}/>
     <Route path="/profile" element = {<Profile/>}/>
     <Route path="/oppurtunityhub" element = {<OppurtunityHub/>}/>
      <Route path="/chatbot" element = {<Chatbot/>}/>
    </Routes>
     
    </BrowserRouter>
  )
}

export default App
