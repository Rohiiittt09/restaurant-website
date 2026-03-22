import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { useState,useEffect } from 'react'
import Cart from './Cart'
import { useContext } from 'react'
import { CartContext } from './Context'
import Contact from './Contact'
import Footer from './Footer'

const Itemcard = ({allData}) => {
    const [num, setnum] = useState(1)
    const p = useParams()
    const {cart,setCart}=useContext(CartContext)
    const [ad, setad] = useState(false)
    
    
    const sendata =(price,type,name,id,btn)=>{

        if(cart.length==0){
            setCart([...cart,{"id":id,"name":name,"price":price,"type":type,"qty":1}])

        }else{
            const num = cart.find(item=>item.id==id)
        if(num){

        }else{
            setCart([...cart,{"id":id,"name":name,"price":price,"type":type,"qty":1}])
        }
        }
        btn.target.style.backgroundColor="green"
        btn.target.innerText="Added"
        

    }
    
    
  return (
    <div className=' flex flex-col'>
        <div className='flex flex-col justify-center sm:flex-row   w-screen mt-10 '>
            {allData.map((e)=>{
        if(e.id==Number(p.id)){
            return (<div className='sm:flex-row  w-screen flex flex-col justify-around items-center' key={e.id}>
                <div className='p-5 border-2 rounded-2xl border-[rgb(67,35,11)] sm:w-fit w-4/5 '><img className='sm:70 sm:h-60 lg:w-100 rounded-2xl lg:h-90 w-full '  src={e.image} alt="" /></div>

                <div className='sm:w-70 sm:h-full lg:w-1/3 border-2 border-[rgb(67,35,11)] rounded-2xl h-70 lg:h-full p-5 flex flex-col w-4/5 mt-5 sm:mt-0 '>

                    <div className=' w-full   p-5 flex justify-between'>
                    <h1 className=' text-[20px]   lg:text-4xl italic text-[rgb(67,35,11)] underline'>{e.name}</h1>
                    <h1 className='text-[16px]  lg:text-3xl italic text-[rgb(67,35,11)] '>Rs{e.price}</h1>
                </div>
                <div className='w-full    p-5 flex flex-col text-[12px] sm:gap-0 lg:gap-2 sm:text-[16px]  lg:text-2xl text-[rgb(67,35,11)] italic'>
                    {(()=>{
                        if(e.pricehalf=="_"&&e.pricefull=="_"&&e.pricemedium=="_"&&e.pricesmall=="_"&&e.pricelarge=="_"){
                            return <div className=' w-full flex justify-center'><button className='cursor-pointer  w-30 h-8 sm:w-40 sm:h-9 lg:w-50 lg:h-10 hover:bg-white hover:text-[rgb(67,35,11)] border  text-white bg-[rgb(67,35,11)] text-[12px] sm:text-[18px] rounded-2xl' onClick={(x)=>{sendata(e.price,"",e.name,e.id+"no",x)}}>Add</button></div>
                        }else{
                            return (
                                <div>
                                    <div className='flex  w-full justify-between'><h3>half : Rs{e.pricehalf}</h3>{e.pricehalf !== "_" && <button className='cursor-pointer  w-16 h-4 sm:w-20 sm:h-7 lg:w-40 lg:h-10 hover:bg-white hover:text-[rgb(67,35,11)] border  text-white bg-[rgb(67,35,11)] text-[12px] sm:text-[18px] rounded-2xl' onClick={(x)=>{sendata(e.pricehalf,"half",e.name,e.id+"h",x)}}>Add</button>}</div>
                    <div className='flex  w-full justify-between'><h3>full : Rs{e.pricefull}</h3>{e.pricefull !== "_" && <button className='cursor-pointer  w-16 h-4 sm:w-20 sm:h-7 lg:w-40 lg:h-10 hover:bg-white hover:text-[rgb(67,35,11)] border  text-white bg-[rgb(67,35,11)] text-[12px] sm:text-[18px] rounded-2xl' onClick={(x)=>{sendata(e.pricefull,"full",e.name,e.id+"f",x)
                    }} >Add</button>}</div>
                    <div className='flex  w-full justify-between'><h3>medium : Rs{e.pricemedium}</h3>{e.pricemedium !== "_" && <button className='cursor-pointer  w-16 h-4 sm:w-20 sm:h-7 lg:w-40 lg:h-10 hover:bg-white hover:text-[rgb(67,35,11)] border  text-white bg-[rgb(67,35,11)] text-[12px] sm:text-[18px] rounded-2xl' onClick={(x)=>{sendata(e.pricemedium,"medium",e.name,e.id+"m",x)
                    }} >Add</button>}</div>
                    <div className='flex  w-full justify-between'><h3>small : Rs{e.pricesmall}</h3>{e.pricesmall !== "_" && <button className='cursor-pointer  w-16 h-4 sm:w-20 sm:h-7 lg:w-40 lg:h-10 hover:bg-white hover:text-[rgb(67,35,11)] border  text-white bg-[rgb(67,35,11)] text-[12px] sm:text-[18px] rounded-2xl' onClick={(x)=>{sendata(e.pricesmall,"small",e.name,e.id+"s",x)
                    }} >Add</button>}</div>
                    <div className='flex  w-full justify-between '><h3>large : Rs{e.pricelarge}</h3>{e.pricelarge !== "_" && <button className='cursor-pointer  w-16 h-4 sm:w-20 sm:h-7 lg:w-40 lg:h-10 hover:bg-white hover:text-[rgb(67,35,11)] border  text-white bg-[rgb(67,35,11)] text-[12px] sm:text-[18px] rounded-2xl' onClick={(x)=>{sendata(e.pricelarge,"large",e.name,e.id+"l",x)
                    }}>Add</button>}</div>
                                </div>
                            )
                        }
                    })()
                    }
                </div>
                </div>
            </div>)
        }
      })}
        </div>
      <div className=' w-screen flex flex-col justify-center items-center gap-5  mt-5'>
        <div><Link to="/menu"><button className='cursor-pointer   w-30 h-7 sm:w-40 sm:h-10 hover:bg-white hover:text-[rgb(67,35,11)] border italic text-white bg-[rgb(67,35,11)] text-[12px] sm:text-[18px] rounded-2xl'><div><h1>Add More Items</h1></div></button></Link></div>
      <div><Link to='/cart'><button className='cursor-pointer  w-30 h-7 sm:w-40 sm:h-10 hover:bg-white hover:text-[rgb(67,35,11)] border italic   text-white bg-[rgb(67,35,11)] text-[12px] sm:text-[18px] rounded-2xl'><div><h1>cart</h1></div></button></Link></div>
    
      </div>
      <Footer/>
      </div>
  )
}

export default Itemcard
