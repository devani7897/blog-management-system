import React from 'react'
import {Route, Routes} from 'react-router-dom'
import Home from './pages/Home.jsx'
import Signup from './pages/Signup.jsx'
import Navbar from './components/Navbar.jsx'
import Login from './pages/Login.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ToastContainer } from 'react-toastify'
function App() {
  return (
    <>
    <AuthProvider>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<h1>About Page</h1>}/>
      <Route path='/signup' element={<Signup />}/>
      <Route path='/login' element={<Login />}/>
      <Route path='*' element={<h1>404 Not Found</h1>}/>
    </Routes>
    <ToastContainer />
    </AuthProvider>
    </>
  )
}

export default App