import React, { useEffect } from 'react'
import Home from './pages/Home'
import Player from './pages/Player'
import { Routes,Route, useNavigate } from 'react-router-dom'
import Login_signup from './pages/loginandsignup/Login_signup'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'

const App = () => {
  const navigate=useNavigate()
  useEffect(()=>{

    onAuthStateChanged(auth,async (user)=>{
      if(user){
        navigate('/')
      }
      else{
        navigate('/login')
      }
  
    })
  },[])


  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login_signup/>}/>
    
      <Route path='/player/:id' element={<Player/>}/>
    </Routes>
    
    </>
    
  )
}

export default App