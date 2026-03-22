import React from 'react'
import Footer from './Footer'
import { Link } from 'react-router-dom'


const Booking = () => {
  return (
    <div className= 'w-screen h-screen flex flex-col  justify-between mt-10 '>
        <div className=' w-screen flex flex-col sm:flex-row  justify-center items-center gap-15 sm:gap-0   '>
            <div className=' w-full sm:w-1/2 flex justify-center'>
                <img src="img/delhicafe11.png" alt="" />
            </div>
            <div className='  w-full sm:w-1/2 flex flex-col justify-center items-center gap-5'>
                <div>
                    <Link to="/cart"><button className=' cursor-pointer    w-35 h-10 sm:w-60 sm:h-10 hover:bg-white hover:text-[rgb(67,35,11)] border  text-white bg-[rgb(67,35,11)] text-[12px] sm:text-[18px] rounded-2xl'>cart</button></Link>
    </div>
    <div>
        <Link to="/booktable"><button className=' cursor-pointer     w-35 h-10 sm:w-60 sm:h-10 hover:bg-white hover:text-[rgb(67,35,11)] border  text-white bg-[rgb(67,35,11)] text-[12px] sm:text-[18px] rounded-2xl'>book table</button>
    </Link>
    </div>
            </div>
        </div>
        <Footer className=""/>
    </div>
  )
}

export default Booking
