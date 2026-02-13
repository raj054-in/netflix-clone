import React, { useState } from 'react'
import logo from '../assets/logo.png'
import search_icon from "../assets/search_icon.svg";
import bell_icon from "../assets/bell_icon.svg";
import caret_icon from "../assets/caret_icon.svg";
import profile_img from "../assets/profile_img.png";
import { logout } from '../firebase';


const Navbar = () => {
    const [showDropdown,setShowDropdown]=useState(false)
  return (
    <div className=' flex pt-1.5 top-6 left-0 justify-between w-full z-20 fixed '>
        <div className="navbar-left  relative left-10 flex gap-10">
            <img className='  w-20 h-5.5 opacity-100' src={logo} alt="" />
            <ul className=' flex gap-4'>
                <li className=' text-sm cursor-pointer hover:text-gray-300'>Home</li>
                <li className=' text-sm cursor-pointer hover:text-gray-300'>Tv Shows</li>
                <li className=' text-sm cursor-pointer hover:text-gray-300'>Movies</li>
                <li className='text-sm cursor-pointer hover:text-gray-300'>New & Popular</li>
                <li className='text-sm cursor-pointer hover:text-gray-300'>My Lists</li>
                <li className=' text-sm cursor-pointer hover:text-gray-300'>Browse by Languages</li>
            </ul>
        </div>
        <div className="navbar-right relative right-15  gap-4  flex align-middle h-9">
            <img className=' h-6 cursor-pointer ' src={search_icon} alt="" />
            <p className=' text-sm cursor-pointer hover:text-gray-300 '>Children</p>
            <img className=' h-6 cursor-pointer ' src={bell_icon} alt="" />
            <div 
              className="relative flex items-center gap-1 cursor-pointer h-6 top-0"
             onMouseEnter={()=>setShowDropdown(true)}
             onMouseLeave={()=>setShowDropdown(false)}
            >
              <img src={profile_img} alt="" className="w-6 h-6 rounded" />
              <img src={caret_icon} alt="" className="w-6 h-6 " />
              {
                showDropdown&&(
                       <div className="absolute right-0 top-full mt-2 w-40  bg-black rounded shadow-lg rounded-1xl">
              <ul className="flex flex-col">
                <li className="px-4 py-2 text-sm hover:underline">Profile</li>
                <li className="px-4 py-2  text-sm hover:underline ">Settings</li>
                <li 
                  className="px-4 py-2  text-sm hover:underline"
                  onClick={(e) => {
                    e.stopPropagation()
                    logout()
                  }}
                >
                  Sign Out
                </li>
              </ul>
            </div>
                )
            }



        </div>
        
        </div>
        </div>
    
  )
}

export default Navbar