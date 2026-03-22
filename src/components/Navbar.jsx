import React from 'react'
import { NavLink } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='h-18 sm:h-22 border border-black w-screen sticky top-0 bg-white z-10 '>
      <div className='h-14/22 border border-black nav1 w-screen flex justify-center relative'>
      <img className='absolute left-10 lg:h-full lg:w-20 w-10 ' src="/img/delhicafe11.png" alt="" />
      <h1 className='navh italic lg:text-4xl sm:text-3xl text-2xl'>delhi cafe</h1>
       </div>
      <div className='h-8/22 w-screen'>
      <nav className='w-screen'><ul className='w-screen flex justify-around text-[12px] sm:text-[16px] '> 
          <NavLink className={(e)=>{return e.isActive?"act":""}} to="/"><li className=''>Home</li></NavLink>
          <NavLink className={(e)=>{return e.isActive?"act":""}} to="/menu"><li>Menu</li></NavLink>
          <NavLink className={(e)=>{return e.isActive?"act":""}} to="/Gallery"><li>Gallery</li></NavLink>
          <NavLink className={(e)=>{return e.isActive?"act":""}} to="/About"><li>About</li></NavLink>
          <NavLink className={(e)=>{return e.isActive?"act":""}} to="/Contact"><li>Contact</li></NavLink>
          </ul></nav>
      </div>
    </div>
  )
}

export default Navbar
