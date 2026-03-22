import React from 'react'
import { useState,useEffect } from 'react'
import Menucard from './Menucard'
import Footer from './Footer'
import Booknow from './Booknow'

const Menu = () => {

   const [allData, setallData] = useState([])
    
    useEffect(() => {
      const fetchdata=async ()=>{
        const res = await fetch("/data/allmenu.json")
        const data = await res.json()
        setallData(data)
      }
      fetchdata()
    }, [])
  return (
    <div>
      <div className='mt-10 grid sm:grid-cols-3  grid-cols-2 lg:grid-cols-4 place-items-center gap-5'>
     {allData.map((e)=>{
      return <Menucard  id={e.id}/>
     })}
    </div>
    <div>
      <Booknow/>
      <Footer/></div>
    </div>  
  )
}

export default Menu
