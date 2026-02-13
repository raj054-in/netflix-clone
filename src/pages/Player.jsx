import React, { useEffect, useState } from 'react'
import back_arrow_icon from '../assets/back_arrow_icon.png'
import { useParams,useNavigate } from 'react-router-dom'
import axios from 'axios'


const Player = () => { 
   const navigate=useNavigate()
  
  const {id}=useParams()
  const [key,setKey]=useState()
  const fetchKey=async ()=>{
    try {
      const response=await axios.get(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,{
          params:{language:'en-US',page:1 },
            headers:{
                accept:'application/json',
                authorization:'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0YWYwZGFjYTEyN2NjZTkwNzRkNDE2NGMzNmFiMWI5YiIsIm5iZiI6MTc2NzY5MzIzMS40ODQsInN1YiI6IjY5NWNkYmFmMmIyZTNhNGQ3OTI0ZDBiYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.OPBsFX07TmjJEUdFRGPP6M3yT9UgTXPHK1MR8bEgYZc'            
        }
      })
      console.log(response.data.results[0].key)
      setKey(response.data.results[0].key)

      
      
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(()=>{
    fetchKey()
  },[])
  console.log(id)
  return (
    <div>
      <img className=' absolute h-10' onClick={()=>{
        navigate('/')
      }} src={back_arrow_icon} alt="" />
      <iframe  className='h-screen w-full'
        src={'https://www.youtube.com/embed/'+key}
        frameBorder="0"
        allowFullScreen
      ></iframe>
    </div>
  )
}

export default Player