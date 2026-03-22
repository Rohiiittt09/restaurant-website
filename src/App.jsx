import { useState,useEffect } from 'react'

import './App.css'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Menu from './components/Menu'
import Contact from './components/Contact'
import About from './components/About'
import Gallery from './components/Gallery'
import Itemcard from './components/Itemcard'
import Cart from './components/Cart'
import { CartProvider } from './components/Context'
import Booking from './components/Booking'
import Tablebooking from './components/Tablebooking'

function App() {
  const [allData, setallData] = useState([])
        useEffect(() => {
            const fetchdata=async ()=>{
              const res = await fetch("/data/allmenu.json")
              const data = await res.json()
              setallData(data)
              
            }
            fetchdata()
            
          }, [])
  const route =createBrowserRouter([
    {path:"/",
      element:<><Navbar/><Home/></>
    },
    {path:"/menu",
      element:<><Navbar/><Menu/></>
    },
    {path:"/gallery",
      element:<><Navbar/><Gallery/></>
    },
    {path:"/about",
      element:<><Navbar/><About/></>
    },
    {path:"/contact",
      element:<><Navbar/><Contact/></>
    },
    {path:"/item/:id",
      element:<><Itemcard allData={allData} /></>
    },
    {path:"/cart",
      element:<><Cart/></>
    },
    {path:"/booking",
      element:<><Booking/></>
    },
    {path:"/booktable",
      element:<><Tablebooking/></>
    }
  ])
  return (
    <>
    <CartProvider><RouterProvider router={route}/></CartProvider>
    </>
  )
}

export default App
