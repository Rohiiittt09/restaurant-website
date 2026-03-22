import React from 'react'
import Footer from './Footer'
Footer
const Gallery = () => {
  return (
    <div className='w-screen  flex flex-col justify-center items-center gap-10 mt-10'>
      <div className='w-screen flex justify-center items-center' >
        <div className=' w-3/5 flex justify-center hover:cursor-zoom-in p-5 rounded-2xl border-[rgb(67,35,11)] border-4  '><img className='w-full' src="img/restro1.jpg" alt="" /></div>
      </div>
      <div className='w-screen flex justify-center items-center' >
        <div className=' w-3/5 flex justify-center hover:cursor-zoom-in p-5 rounded-2xl border-[rgb(67,35,11)] border-4  '><img className='w-full' src="img/restro2.jpg" alt="" /></div>
      </div>
      <div className='w-screen flex justify-center items-center' >
        <div className=' w-3/5 flex justify-center hover:cursor-zoom-in p-5 rounded-2xl border-[rgb(67,35,11)] border-4  '><img className='w-full' src="img/restro3.jpg" alt="" /></div>
      </div>
      <Footer/>
    </div>
  )
}

export default Gallery
