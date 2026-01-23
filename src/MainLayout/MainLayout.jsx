import React, { Suspense } from 'react'
import Home from '../Components/Home/Home'
import Footer from '../Components/Footer/Footer'
import { Outlet } from 'react-router-dom'
import Navbar from '../Components/Navbar/Navbar'

const MainLayout = () => {
  return (
    <div>

       <Suspense fallback={<div className='min-h-[calc(100vh-65px-52px)]'>Loading page...</div>}>

    <Navbar/>
   <div className='min-h-[calc(100vh-65px-52px)]'>
    <Outlet/>
   </div>

    <Footer/>
        </Suspense>

    </div>
  )
}

export default MainLayout