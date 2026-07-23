import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { X, Menu } from 'lucide-react'
import Sidebar from '../components/Sidebar'

const Layout = () => {
  const navigate = useNavigate()
  const [sidebar, setSidebar] = useState(false)

  return (
    <div className='flex flex-col items-start justify-start h-screen'>
      
      {/* 🧭 নেভিগেশন বার */}
      <nav className='w-full px-8 min-h-14 flex items-center justify-between border-b border-gray-200'>
        
        {/* লোগো (ক্লিক করলে হোমপেজে নিয়ে যাবে) */}
        <img 
          src={assets.logo} 
          alt="" 
          className='cursor-pointer'
          onClick={() => navigate('/')} 
        />

        {/* 📱 মোবাইল ভিউয়ের জন্য সাইডবার টগল আইকন (X এবং Menu) */}
        {
          sidebar ? (
            <X 
              onClick={() => setSidebar(false)} 
              className='w-6 h-6 text-gray-600 sm:hidden cursor-pointer' 
            />
          ) : (
            <Menu 
              onClick={() => setSidebar(true)} 
              className='w-6 h-6 text-gray-600 sm:hidden cursor-pointer' 
            />
          )
        }

      </nav>


       

      {/* 🔀 চাইল্ড রুট বা পেজগুলো এখানে রেন্ডার হবে */}
      <Outlet />

    </div>
  )
}

export default Layout