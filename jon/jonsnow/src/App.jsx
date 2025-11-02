import Home from './pages/Home'
import Header from './components/Header'
import Pagefooter from './components/Pagefooter'
import About from './pages/About'
import Advantages from './pages/Advantages'
import Contact from './pages/Contact'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/home" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/advantages" element={<Advantages/>}/>
          <Route path="/contact" element={<Contact/>}/>
        </Routes>
        <Pagefooter />
      </BrowserRouter>
    </>
  )
}

export default App
