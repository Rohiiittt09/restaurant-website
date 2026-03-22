import React from 'react'
import Form from './Form'
import { useForm } from "react-hook-form"
import Footer from './Footer'
import { Link } from 'react-router-dom'
const Tablebooking = () => {
    const onsubmit =(data)=>{
            const msg =`
            table booking:\n

            name:${data.name}
            phone no.:${data.tel}
            date:${data.date}
            time:${data.time}
            number of guest:${data.number}`
            const url = `https://wa.me/9953524978?text=${encodeURIComponent(msg)}`
            window.open(url)
            reset()
        }
    
        const {
        register,
        handleSubmit,
        setError,
        reset,
        formState: { errors,isSubmitting},
      } = useForm()
  return (
    <div className=' w-screen  flex flex-col justify-center gap-5'>
        <div className="  w-screen flex justify-center items-center">
        <img className=" w-3/5 sm:w-1/5" src="/img/delhicafe11.png " alt="" />
      </div>
        <div>
            <form className=' flex-col flex justify-center items-center gap-5 mt-10' action="" onSubmit={handleSubmit(onsubmit)}>
                <div className=' w-5/6 flex gap-1  sm:w-3/5 '><h1 className='w-1/5 text-[rgb(67,35,11)] text-[8px] sm:text-[16px] '>Name :</h1><input className='border-2 border-[rgb(67,35,11)] w-4/5 text-[rgb(67,35,11)] text-[8px] sm:text-[16px] ' placeholder=' Enter Your Name' type="text" {...register("name",{required:true,minLength:{value:2,message:"please enter correct name "}})} /></div>
                {errors.name&&<div className=' text-[8px] sm:text-[14px] italic text-red-600'>{ errors.name.message}</div>}
                <div className='flex w-5/6 gap-1  sm:w-3/5'><h1 className='w-1/5 text-[rgb(67,35,11)] text-[8px] sm:text-[16px]  '>Phone No. :</h1><input className='border-2 border-[rgb(67,35,11)] w-4/5 text-[rgb(67,35,11)] text-[8px] sm:text-[16px]  ' placeholder='Enter Your Phone Number' type="tel"{...register("tel",{required:true,minLength:{value:9,message:"please enter correct number"},maxLength:{value:10,message:"please enter correct number"}})} /></div>   
                     {errors.tel&&<div className=' text-[8px] sm:text-[14px] italic text-red-600'>{ errors.tel.message}</div>}
                <div className='flex w-5/6 gap-1  sm:w-3/5'><h1 className='w-1/5 text-[rgb(67,35,11)] text-[8px] sm:text-[16px]  '>date :</h1><input className='border-2 border-[rgb(67,35,11)] w-4/5 text-[rgb(67,35,11)] text-[8px] sm:text-[16px]  ' placeholder='Enter Date' type="date"{...register("date",{required:true})} /></div>
                <div className='flex w-5/6 gap-1  sm:w-3/5'><h1 className='w-1/5 text-[rgb(67,35,11)] text-[8px] sm:text-[16px]  '>Number of Guests:</h1><input className='border-2 border-[rgb(67,35,11)] w-4/5 text-[rgb(67,35,11)] text-[8px] sm:text-[16px]  ' placeholder='Enter Number of Guests' type="number"{...register("number",{required:true})} /></div>
                <div className='flex w-5/6 gap-1  sm:w-3/5'><h1 className='w-1/5 text-[rgb(67,35,11)] text-[8px] sm:text-[16px]  '>Time:</h1><input className='border-2 border-[rgb(67,35,11)] w-4/5 text-[rgb(67,35,11)] text-[8px] sm:text-[16px]  ' placeholder='' type="time"{...register("time",{required:true})} /></div>
        <input className=' w-50 h-7 sm:w-80 sm:h-10 hover:bg-white hover:text-[rgb(67,35,11)] border  text-white bg-[rgb(67,35,11)] text-[12px] sm:text-[18px] rounded-2xl' disabled={isSubmitting} type="submit" value="Send Message on WhatsApp " />
        <div className="">
            <Link to="/">
            <button className=" cursor-pointer    w-50 h-7 sm:w-80 sm:h-10 hover:bg-white hover:text-[rgb(67,35,11)] border  text-white bg-[rgb(67,35,11)] text-[12px] sm:text-[18px] rounded-2xl">
                Go Back To Home
              </button>
            </Link>
          </div>
      </form>
        </div>
        <Footer/>
    </div>
  )
}

export default Tablebooking
