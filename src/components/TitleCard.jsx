import React, { useEffect, useState } from 'react'

import axios from 'axios'
import { Link,useNavigate } from 'react-router-dom'


const TitleCard = (props) => {

    const [apiData,setApiData]=useState([])
    const fetchData=async ()=>{
        try {
            const response=await axios.get(`https://api.themoviedb.org/3/movie/${props.type}?language=en-US&page=1`,{
            params:{language:'en-US',page:1 },
            headers:{
                accept:'application/json',
                authorization:'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0YWYwZGFjYTEyN2NjZTkwNzRkNDE2NGMzNmFiMWI5YiIsIm5iZiI6MTc2NzY5MzIzMS40ODQsInN1YiI6IjY5NWNkYmFmMmIyZTNhNGQ3OTI0ZDBiYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.OPBsFX07TmjJEUdFRGPP6M3yT9UgTXPHK1MR8bEgYZc'            
        }
        })
        console.log(response.data.results)
        setApiData(response.data.results)
    }catch(error){
        console.log(error)
    }


}
useEffect(()=>{
    fetchData()
},[])
  return (
    <div className=' flex flex-col gap-4 hide-scrollbar'>
        <h1 className=' text-3xl font-bold '>{props.title} </h1>

        <div className=' flex overflow-x-auto gap-4 hide-scrollbar'>
            
            { 
                apiData.map((card,index)=>{
                    return (  
                        
                        <Link  to={'/player/'+card.id}  key={index}>
                        <div className=' w-50'>
                        <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" />
                        <h2>{card.title} </h2>
    
                        </div>
                    </Link>
                    )
                })
            }
    
        </div>
    </div>
      )
    
}

export default TitleCard