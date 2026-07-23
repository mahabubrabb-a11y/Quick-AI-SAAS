import React from "react"
import { Routes, Route } from 'react-router-dom';
import Home from "./pages/Home"
import Layout from "./pages/Layout"
import DashBoard from "./pages/DeshBoard"
import WriteArtical from "./pages/WriteArtical"
import BlogTitle from "./pages/BlogTitle"
import GeneralImage from "./pages/GeneralImage"
import RemoveObject from "./pages/removeObject"
import ReviewResume from "./pages/ReviewResume"
import Community from "./pages/Community"

const App = () => {
  return (
    <div>
      <Routes>
        {/* 🏠 হোম পেজ রাউট */}
        <Route path='/' element={<Home />} />
        
        {/* 🚀 /ai হচ্ছে প্যারেন্ট রাউট (ট্যাগটি এখানে শুরু হয়েছে কিন্তু শেষ হয়নি) */}
        <Route path='/ai' element={<Layout />}>
          {/* 🎯 এইগুলো হলো চাইল্ড রাউট, যা assets.jsx এর পাথের সাথে ম্যাচ করা হয়েছে */}
          <Route path='write-article' element={<WriteArtical />} /> {/* 👈 artical থেকে article করা হলো */}
          <Route path='blog-titles' element={<BlogTitle />} />     {/* 👈 title থেকে titles করা হলো */}
          <Route path='dashboard' element={<DashBoard />} />
          <Route path='generate-images' element={<GeneralImage />} /> 
          <Route path='remove-background' element={<RemoveObject />} /> 
          <Route path='remove-object' element={<RemoveObject />} />
          <Route path='review-resume' element={<ReviewResume />} />
          <Route path='community' element={<Community />} />
        </Route> {/* 👈 প্যারেন্ট রাউটের ট্যাগ এখানে শেষ হলো */}
      </Routes>
    </div>
  )
}

export default App
