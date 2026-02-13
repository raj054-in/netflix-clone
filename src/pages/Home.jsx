import React from 'react'
import Navbar from '../components/Navbar'
import hero_banner from '../assets/hero_banner.jpg'
import hero_title from '../assets/hero_title.png'
import TitleCard from '../components/TitleCard'
import play_icon from '../assets/play_icon.png'
import  info_icon from '../assets/info_icon.png'


const Home = () => {
  return (
    <>
    <div>

    <Navbar/>

   

    <div className=' relative w-full'>

    <img className=' ' src={hero_banner} alt="" />
    <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent"></div>
    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>

    <div className=' absolute w-4/10 left-10 top-1/10 flex flex-col gap-4'>
    <div>
    <img  src={hero_title} alt="" />
    </div>

    
     <div>

      <p >Discovering his ties to a secret ancient order, a young man living in modern Istanbul embarks on a quest to save the city from an immortal enemy.</p>
     </div>

      <div className=' flex gap-2'>
      <button className=' bg-white text-black flex  rounded-xs font-semibold     '> 
        <img className=' h-5 ' src={play_icon} alt="" />
       Play </button>
      <button className='  bg-black  text-white flex  rounded-xs font-semibold    '> 
        <img className=' h-6 ' src={info_icon} alt="" />
       More Info </button>
       
      </div>
   
    </div>

    </div >

  <div className=' relative left-10 '>

    <TitleCard title='Now Playing' type='now_playing' />
    <TitleCard title='Popular' type='popular' />
    <TitleCard title='Top Rated' type='top_rated' />
    <TitleCard title='Upcoming' type='upcoming' />
  </div>

    </div>


    </>
  )
}

export default Home