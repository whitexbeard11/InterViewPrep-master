import { Sparkles } from "lucide-react";
import {Link} from "react-router-dom";
import Navbar from "./Navbar";
const HomePage = () => {
  return (
    <>
        <Navbar/>
        <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-yellow-100 text-black px-6 py-10">
        {/* Top Hero Section */}
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Content */}
            <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-200 text-yellow-800 font-medium rounded-full w-fit">
                <Sparkles className="w-4 h-4" />
                AI Powered
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Ace Interviews with <br />
                <span className="text-orange-500">AI-Powered</span> Learning
            </h1>

            <p className="text-gray-700 text-lg max-w-xl">
                Get role-specific questions, expand answers when you need them, dive deeper into concepts, and organize everything your way.
                From preparation to mastery — your ultimate interview toolkit is here.
            </p>


            <Link to="/dashboard">
                <div className="bg-black text-white px-6 py-3 rounded-full font-medium hover:scale-105 transition w-fit text-center">
                    Get Started
                </div>
            </Link>

            </div>

            {/* Right Preview Box */}
            <div className="flex-1 bg-white shadow-lg rounded-xl border border-yellow-300 overflow-hidden">
            {/* Mock browser header */}
            <div className="flex items-center justify-between px-4 py-2 bg-yellow-100 border-b border-yellow-300">
                <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-400 rounded-full" />
                <div className="w-3 h-3 bg-yellow-400 rounded-full" />
                <div className="w-3 h-3 bg-green-400 rounded-full" />
                </div>
            </div>

            {/* Mock content */}
            <div className="p-6 space-y-4">
                <h2 className="text-xl font-semibold">Interview Prep AI</h2>
                <h3 className="text-lg font-bold">Frontend Developer</h3>
                <p className="text-gray-500 text-sm">
                React.js, DOM manipulation, CSS Flexbox
                </p>

                <div className="flex gap-2 text-xs font-medium">
                <span className="bg-black text-white px-3 py-1 rounded-full">
                    Experience: 2 Years
                </span>
                <span className="bg-black text-white px-3 py-1 rounded-full">
                    10 Q&A
                </span>
                <span className="bg-black text-white px-3 py-1 rounded-full">
                    Last Updated: 30th Apr 2025
                </span>
                </div>

                <div className="bg-yellow-50 p-4 rounded-md">
                <h4 className="font-semibold">CSS Flexbox: A Beginner's Guide</h4>
                <p className="text-sm text-gray-700 mt-2">
                    CSS Flexbox is a powerful layout model in CSS. It’s designed to make it easier to build flexible layouts without floats or positioning...
                </p>
                </div>

                {/* User info */}
                <div className="flex justify-between items-center pt-4 border-t">
                <div className="flex items-center gap-3">
                    
                    <div>
                        <p className="font-medium">User</p>
                    </div>
                </div>
                <div className="flex gap-2 text-yellow-600">
                    <button>🔁</button>
                    <button>➕</button>
                    <button>📋</button>
                </div>
                </div>
            </div>
            </div>
        </div>
        </div>
    </>
  );
};

export default HomePage;
