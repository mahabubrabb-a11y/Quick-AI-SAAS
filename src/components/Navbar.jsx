import React from "react";
import { useNavigate } from "react-router-dom"; 
import { assets } from "../assets/assets"; 
import { ArrowRight } from "lucide-react";

import { SignInButton, UserButton, useUser } from '@clerk/react'; 

const Navbar = () => {
    const navigate = useNavigate();
    const { user } = useUser();

    // 💡 ঝামেলা করা সেই useClerk এর লাইনটা এখান থেকে সম্পূর্ণ ফেলে দেওয়া হয়েছে!

    return (
        <div className="fixed z-5 w-full backdrop-blur-2xl flex justify-between items-center py-3 px-4 sm:px-20 xl:px-32">
            {/* লোগো ক্লিক করলে হোমে যাবে */}
            <img 
                src={assets.logo} 
                alt="logo" 
                className='w-32 sm:w-44 cursor-pointer' 
                onClick={() => navigate('/')} 
            />

            {/* ইউজার লগইন থাকলে প্রোফাইল বাটন দেখাবে, না থাকলে SignInButton দেখাবে */}
            <div>
                {user ? (
                    <UserButton />
                ) : (
                    /* 🎯 Clerk-এর অফিশিয়াল SignInButton যা নিজে থেকেই পপআপ মোডাল ওপেন করবে, কোনো ফাংশন লাগবে না */
                    <SignInButton mode="modal">
                        <button className='flex items-center gap-2 rounded-full text-sm cursor-pointer bg-primary text-white px-10 py-2.5 hover:opacity-90 transition'>
                            Get started <ArrowRight className='w-4 h-4' />
                        </button>
                    </SignInButton>
                )}
            </div>
        </div>
    );
};

export default Navbar;