import React from 'react'
import { useEffect,useState } from 'react'
import Card from './Card'
import {NavLink } from 'react-router-dom'
import Footer from './Footer'
import Booknow from './Booknow'

const Home = () => {

  const [allData, setallData] = useState([])
  
  useEffect(() => {
    const fetchdata=async ()=>{
      const res = await fetch("data/allmenu.json")
      const data = await res.json()
      setallData(data)
    }
    fetchdata()
  }, [])
  
  
  return (
   <div className='  w-screen  top-15'>
    <div className=' w-screen flex  flex-col sm:flex-row pt-5 sm:pt-1   ' >
       <div className=' w-screen sm:w-2/5 sm:pt-10 pl-5  flex justify-center items-center  text-center   '>
      <img className='sm:w-fit w-50 '  src="/img/delhicafe11.png" alt="" />
    </div>
    <div className='w-screen sm:w-3/5  flex justify-center items-center text-center pt-15 sm:pt-0   '>
      <div className='  flex-col justify-center text-center text-[rgb(67,35,11)] '><h1 className='navh lg:text-9xl text-3xl sm:text-4xl italic font-light'>welcome</h1>
      <p className='  lg:w-3/5 w- h-full lg:text-2xl text-[10px] italic m-auto p-3 text-[rgb(67,35,11)]'>“Where every cup tells a story and every moment feels special. Enjoy the taste of freshly brewed happiness.”</p>
      
      </div>
    </div>
    </div>

    <div></div>

    <div className='  w-screen  '>
      <div className=' sm:w-3/8  lg:w-2/11 w-3/6   '>
        <h1 className='text-white pl-4 italic text-[18px] sm:text-2xl bg-[rgb(67,35,11)] '>Popular Dishes</h1>
      </div>
      <div className='  w-screen overflow-x-scroll mt-10 scro'>
        <div className=' flex justify-around gap-5 sm:gap-20 w-fit'>{allData.map((e)=>{
          if(e.id==101||e.id==105||e.id==106||e.id==102||e.id==110||e.id==107||e.id==112||e.id==111||e.id==104){
            return <Card id={e.id}/>
          }
        

       
      })}</div>
      </div>
      <div className=' w-screen mt-5  flex  justify-end mr-100  '>
        <div className=' w-3/5 flex justify-center italic text-[rgb(67,35,11)]   sm:text-3xl'><NavLink className="flex items-center justify-center italic " to="/menu"><h1>view all menu</h1>

        <svg 
  xmlns="http://www.w3.org/2000/svg" 
  width="70" 
  height="40" 
  viewBox="0 0 24 24" 
  fill="none" 
  stroke="rgb(67,35,11)" 
  stroke-width="1" 
  stroke-linecap="round" 
  stroke-linejoin="round"
>
  <path d="M5 12h14"></path>
  <path d="M13 6l6 6-6 6"></path>
</svg>
        </NavLink>
      </div></div>
      <div className='  w-screen  mb-10  '>
        <div className='sm:w-3/8  lg:w-2/11 w-3/6   w-fit  '> <h1 className='text-white pl-3 sm:pl-4 italic text-[18px] sm:text-2xl bg-[rgb(67,35,11)]'>Why Choose Us?</h1></div>
        <div className='mt-10 flex w-screen  justify-around text-[rgb(67,35,11)] overflow-x-scroll scro '>
          <div className='w-1/2  flex flex-col gap-3 lg:flex-row lg:justify-around  items-center justify-center'>
            <div className='sm:h-70 sm:w-50 h-40 w-30 border-3 border-[rgb(67,35,11)]  p-2 rounded-2xl   text-[rgb(67,35,11)] '>
            <div className='h-4/6 w-full + overflow-hidden'><img className='rounded-2xl' src="/img/fresh.webp" alt="" /></div>
            <div><h1 className='text-[12px] sm:text-[16px]'>Fresh Ingredients</h1>
            <p className='sm:text-[10px] text-[5px]'>We use only fresh and high-quality ingredients to prepare every dish with authentic taste.</p></div>
          </div>
          <div className='sm:h-70 sm:w-50 h-40 w-30 border-3 border-[rgb(67,35,11)] p-2 rounded-2xl  '>
            <div className='h-4/6 w-full  overflow-hidden'><img className='rounded-2xl' src="/img/chef.webp" alt="" /></div>
            <div><h1 className='text-[12px] sm:text-[16px]'  >Experienced Chefs</h1>
            <p className='sm:text-[10px] text-[5px]'>Our experienced chefs bring years of expertise to create delicious and memorable meals.</p></div>
          </div>
          </div>
          <div className='w-1/2 flex lg:flex-row lg:justify-around flex-col gap-3 justify-center items-center'>
            <div className='sm:h-70 sm:w-50 h-40 w-30 border-3 border-[rgb(67,35,11)] p-2 rounded-2xl  '>
            <div className='h-4/6 w-full  overflow-hidden'><img className='rounded-2xl' src="/img/fast.webp" alt="" /></div>
            <div><h1 className='text-[12px] sm:text-[16px]'>Fast Service</h1>
            <p className='sm:text-[10px] text-[5px]'>We value your time and ensure fast service with the same great quality.</p></div>
          </div>
          <div className='sm:h-70 sm:w-50 h-40 w-30 border-3 border-[rgb(67,35,11)] p-2 rounded-2xl  '>
            <div className='h-4/6 w-full overflow-hidden '><img className='rounded-2xl' src="/img/restroimage.jpg " alt="" /></div>
            <div><h1 className='text-[12px] sm:text-[16px]'>Cozy Environment</h1>
            <p className='sm:text-[10px] text-[5px]'>Relax in a warm and comfortable atmosphere perfect for friends, family, and coffee lovers.</p></div>
          </div>
          </div>
        </div>
        
        
      </div>
      <div className='sm:h-100  w-screen  '>
       <div className='sm:w-3/8  lg:w-2/11 w-3/6   w-fit '> <h1 className='text-white pl-3 sm:pl-4 italic text-[18px] sm:text-2xl bg-[rgb(67,35,11)]'>Special Offer </h1></div>
        <div className=' mt-10 flex flex-col sm:flex-row sm:justify-around text-[rgb(67,35,11)] h-fit w-screen justify-center items-center gap-5'>
          <div className='h-60 w-50  text-[rgb(67,35,11)] border-3 border-[rgb(67,35,11)] p-2 rounded-2xl  '>
            <div className='h-4/6 w-full overflow-hidden'><img className='rounded-2xl' src="/img/15per.png" alt="" /></div>
            <div><h1>Weekend Offer</h1>
            <p className='text-[10px]'>Make your weekend special with exciting offers and delicious treats.</p>
            </div>
          </div>
          <div className='h-60 w-50 border-3 border-[rgb(67,35,11)] p-2 rounded-2xl  '>
            <div className='h-4/6 w-full overflow-hidden'><img className='rounded-2xl' src="/img/hotcoffee.jpg" alt="" /></div>
            <div><h1>Free Coffee</h1>
            <p className='text-[10px]'>Spend Rs499 and get a free coffee with your order.</p>
            </div>
          </div>
          <div className='h-60 w-50 border-3 border-[rgb(67,35,11)] p-2 rounded-2xl '>
            <div className='h-4/6 w-full overflow-hidden'><img className='rounded-2xl' src="/img/special.jpg" alt="" /></div>
            <div><h1>Above ₹999 Order Offer</h1>
            <p className='text-[10px]'>Get a special discount on orders above ₹999. Enjoy more, pay less!</p>
            </div>
          </div>
        </div  >
        
      </div>


    </div>
    <div className='mt-5'>
      <div className='sm:w-3/8  lg:w-2/11   w-1/3 '> <h1 className='text-white pl-3 sm:pl-4 italic text-[18px] sm:text-2xl bg-[rgb(67,35,11)]'>Find Us</h1></div>
      <div className=' w-screen h-72 items-center sm:h-100   flex justify-center'>
      <iframe className='sm:h-full  rounded-2xl h-4/5 ' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.8944698064!2d76.9588050753008!3d28.63292477566455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d0e4d87bb0899%3A0x8913feaf130ca5d5!2sGali%20Number%207%2C%20Vinoba%20Enclave%20Extn%2C%20Block%20A1%2C%20Naveen%20Palace%2C%20Jharoda%20Kalan%2C%20Delhi%2C%20110072!5e0!3m2!1sen!2sin!4v1773939131327!5m2!1sen!2sin" width="600" height="450"  allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>
    </div>
    <Booknow/>
    <Footer/>
   </div>
  )
}

export default Home
