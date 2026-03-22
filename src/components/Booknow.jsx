import React from 'react'
import { Link } from 'react-router-dom'


const Booknow = () => {
  return (
    <div>
        <Link to="/booking">
        <button className=' cursor-pointer fixed z-20 top-6/7 right-4   sm:top-5/6 sm:right-10 w-25 h-7 sm:w-40 sm:h-10 hover:bg-white hover:text-[rgb(67,35,11)] border  text-white bg-[rgb(67,35,11)] text-[12px] sm:text-[18px] rounded-2xl'>Book Now</button>
    
        </Link></div>
  )
}

export default Booknow
