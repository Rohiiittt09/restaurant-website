import React from 'react'
import Footer from './Footer'
import Booknow from './Booknow'

const About = () => {
  return (
    <div className='w-screen pt-15'>
      <div className='w-screen flex flex-col sm:flex-row justify-center items-center gap-5 sm:gap-0 ' >
        <div className=' sm:w-2/5 w-screen flex justify-center '>
            <img className=' w-3/5 sm:w-4/6' src="/img/delhicafe11.png" alt="" />
        </div>
        <div className=' w-screen  sm:w-2/5 justify-center flex flex-col pl-10 '>
            <h1 className='italic text-[35px] lg:text-7xl text-[rgb(67,35,11)]'>About Us</h1>
            <p className='italic text-[12px] lg:text-[20px] text-[rgb(67,35,11)] '>Fresh coffee, tasty food, and a cozy place to relax.</p>
        </div>
      </div>
      <div className='w-screen flex justify-center items-center italic text-[rgb(67,35,11)] mt-10'>
        <p className='w-3/5 sm:text-[16px] text-[8px] pb-10'>
            Delhi Cafe was founded in 2018 with a simple idea – to create a warm and welcoming place where people can enjoy delicious food and great coffee. Inspired by the vibrant food culture of Delhi, the cafe was designed to bring together traditional flavors and modern café experiences in one place.

The cafe was started by our founder, Rahul Sharma, who always dreamed of opening a place where friends, families, and food lovers could relax and enjoy quality meals. With a passion for hospitality and authentic taste, he created Delhi Cafe as a cozy space that feels like home for every visitor.

Located in the heart of the city, Delhi Cafe quickly became a favorite spot for students, professionals, and travelers looking for a comfortable place to eat and spend time. Our menu offers a mix of classic café dishes, freshly brewed coffee, and flavorful meals inspired by Delhi’s rich street food culture.

Our kitchen is led by Chef Arjun Mehta, who brings creativity and passion to every dish. With years of culinary experience, he focuses on using fresh ingredients and balanced flavors to make every meal memorable for our guests.

At Delhi Cafe, we believe that great food brings people together. Our goal is not just to serve meals, but to create an experience where every guest feels welcomed, relaxed, and satisfied. Whether you come for a quick coffee, a casual lunch, or to spend time with friends, Delhi Cafe is always ready to serve you with warmth and great taste.

        </p>
      </div>
      <Booknow/>
      <Footer/>
    </div>
  )
}

export default About
