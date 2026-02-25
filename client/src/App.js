import './App.css'
import React from "react";
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import Convert from './Pages/Convert';
import Home from './Pages/Home';
import LearnSign from './Pages/LearnSign';
import Community from './Pages/Community';
import Login from './Pages/Login';
import Profile from './Pages/Profile';

import Navbar from './Components/Navbar';
import ProtectedRoute from './Components/ProtectedRoute';
import AnimatedBackground from './Components/AnimatedBackground';


function App() {
  return(
    <Router>
      <div>
        <AnimatedBackground />
        <Navbar />
        <Routes>
          <Route exact path='/sign-kit/home' element={<Home />} />
          <Route exact path='/sign-kit/login' element={<Login />} />
          <Route exact path='/sign-kit/convert' element={<ProtectedRoute><Convert /></ProtectedRoute>} />
          <Route exact path='/sign-kit/learn-sign' element={<ProtectedRoute><LearnSign /></ProtectedRoute>} />
          <Route exact path='/sign-kit/community' element={<ProtectedRoute><Community /></ProtectedRoute>} />
          <Route exact path='/sign-kit/profile' element={<ProtectedRoute><Profile /></ProtectedRoute>} />       
          <Route exact path='*' element={<Home/>} />
        </Routes>

      </div>
    </Router>
  )
}

export default App;