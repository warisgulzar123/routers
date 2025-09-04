


import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from './pages/Register';
import Login from './pages/Login';


const App = () => {
  return (
<>

<Router>
<Navbar />

<Routes>

        <Route path="/" element={<Home />} />
                <Route path="/Register" element={<Register />} />
                                <Route path="/Login" element={<Login />} />



</Routes>

</Router>


</>




  )
}

export default App
