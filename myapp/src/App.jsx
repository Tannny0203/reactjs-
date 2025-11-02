import React from 'react'
import Header from './component/Header'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Footer from './component/Footer'
import Help from './pages/help'

import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Navbar from './component/Navbar'

export default function App() {
  return (
    <div>
       <BrowserRouter>
             <Header/>
             <Navbar/>
          <Routes>
            <Route path="home" element={<Home/>}/>
            <Route path="about" element={<About/>}/>
            <Route path="contact" element={<Contact/>}/>
          </Routes>

              <Footer/>
       
       
       
       </BrowserRouter>








     
    
    
       
    </div>
  )
}
