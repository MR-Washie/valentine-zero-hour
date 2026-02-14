import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom";


import Navbar from './components/Navbar'
import Home from './pages/Home';
import Explore from './map/Explore';
import Upload from './map/Upload';
import Timeline from './map/Timeline';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import About from './pages/About';

const App = () => {
  return (
    <BrowserRouter>
      <Navbar/>

        <Routes>

          {/* all navbar routes */}
          <Route path="/" element={<Home />}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/join" element={<Signup/>}/>
          <Route path="/profile" element={<Profile/>}/>
          <Route path='/about' element={<About/>}/>



          {/* all map routes  */}
          <Route path="/explore" element={<Explore/>}/>
          <Route path="/upload" element={<Upload/>}/>
          <Route path="/timeline" element={<Timeline/>}/>
        </Routes>

    </BrowserRouter>
  )
}

export default App