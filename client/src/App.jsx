import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Courses from './pages/Courses'
import Navbar from './components/Navbar'

const App = () => {

  return <>
  <BrowserRouter>
  <Navbar/>
  <Routes>
    <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About msg="okk" />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
        <Route path='/courses' element={<Courses />}></Route>
  </Routes>
  
  </BrowserRouter>

  </>
}

export default App