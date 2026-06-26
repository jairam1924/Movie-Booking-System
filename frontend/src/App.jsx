// import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Movies from './Pages/Movies'
import Theaters from './Pages/Theaters'
import Bookings from './Pages/Bookings'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  return (
   <>
   <BrowserRouter>
    <Navbar/>

    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/movies' element={<Movies/>}/>
      <Route path='/theaters' element={<Theaters/>}/>
      <Route path='/bookings' element={<Bookings/>}/>
    </Routes>


   </BrowserRouter>
   </>
  )
}

export default App
