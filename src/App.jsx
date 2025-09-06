


import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from './pages/Register';
import Login from './pages/Login';
import NotFound from './pages/NotFound';


const App = () => {
  return (
<>

<Router>
<Navbar />

<Routes>

        <Route path="/" element={<Home />} />
                <Route path="/Register" element={<Register />} />
                                <Route path="/Login" element={<Login />} />
                                                                <Route path="*" element={<NotFound />} />




</Routes>

</Router>


</>




  )
}

export default App
