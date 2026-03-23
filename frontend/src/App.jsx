import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './pages/Register'
import './App.css'
import Login from './pages/Login'
function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
   

      <Routes>
        <Route path="/" element={<Register/>}/> 
        <Route path="/login" element={<Login/>}/>
      </Routes>

      
    </BrowserRouter>
  )
}

export default App
