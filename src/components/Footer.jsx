import React from "react";
import { useUser } from '@clerk/react';

const Footer = () => {
  return (
    <>
      {/* 🎨 গুগল ফন্ট ইম্পোর্ট */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
        * {
            font-family: 'Poppins', sans-serif;
        }
      `}</style>
      
      <footer className="px-6 md:px-16 lg:px-24 xl:px-32 w-full text-sm text-slate-500 bg-white pt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14">
          
          {/* 🏷️ লোগো এবং বিবরণ সেকশন (Quick.ai তে পরিবর্তন করা হয়েছে) */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2">
              {/* 🎯 আপনার প্রজেক্টের সুন্দর কিউব লোগো আইকন */}
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="m8.75 11.3 6.75 3.884 6.75-3.885M8.75 34.58v-7.755L2 22.939m27 0-6.75 3.885v7.754M2.405 15.408 15.5 22.954l13.095-7.546M15.5 38V22.939M29 28.915V16.962a2.98 2.98 0 0 0-1.5-2.585L17 8.4a3.01 3.01 0 0 0-3 0L3.5 14.377A3 3 0 0 0 2 16.962v11.953A2.98 2.98 0 0 0 3.5 31.5L14 37.477a3.01 3.01 0 0 0 3 0L27.5 31.5a3 3 0 0 0 1.5-2.585" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-xl font-bold text-gray-900 tracking-tight">Quick<span className="text-indigo-600">.ai</span></span>
            </a>
            <p className="text-sm/7 mt-6 text-slate-400">
              Quick.ai is an advanced AI-powered content generation platform that helps you create articles, generate catchy blog titles, professional images, and optimize your workflows seamlessly.
            </p>
          </div>

          {/* 🏢 কোম্পানি লিঙ্কস সেকশন */}
          <div className="flex flex-col lg:items-center lg:justify-center">
            <div className="flex flex-col text-sm space-y-2.5">
              <h2 className="font-semibold mb-5 text-gray-800">Company</h2>
              <a className="hover:text-slate-600 transition" href="#">About us</a>
              <a className="hover:text-slate-600 transition" href="#">Careers<span className="text-xs text-white bg-indigo-600 rounded-md ml-2 px-2 py-1">We’re hiring!</span></a>
              <a className="hover:text-slate-600 transition" href="#">Contact us</a>
              <a className="hover:text-slate-600 transition" href="#">Privacy policy</a>
            </div>
          </div>

          {/* ✉️ নিউজলেটার সাবস্ক্রিপশন সেকশন */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-5">Subscribe to our newsletter</h2>
            <div className="text-sm space-y-6 max-w-sm">
              <p>The latest news, articles, and resources, sent to your inbox weekly.</p>
              <div className="flex items-center justify-center gap-2 p-2 rounded-md bg-indigo-50">
                <input className="focus:ring-2 bg-white ring-indigo-600 outline-none w-full max-w-64 py-2 rounded px-2" type="email" placeholder="Enter your email" />
                <button className="bg-indigo-600 px-4 py-2 text-white rounded transition hover:bg-indigo-700">Subscribe</button>
              </div>
            </div>
          </div>

        </div>

        {/* 📝 কপিরাইট টেক্সট */}
        <p className="py-6 text-center border-t mt-10 border-slate-100 text-xs text-slate-400">
          Copyright 2026 © <a href="#" className="font-medium text-slate-500 hover:text-indigo-600">Quick.ai</a>. All Rights Reserved.
        </p>
      </footer>
    </>
  );
};

export default Footer;