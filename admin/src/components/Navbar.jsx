import React from 'react'
import { assets } from '../assets/assets'

const Navbar = ({setToken}) => {
  
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200">
      <div className="flex items-center justify-between py-4 px-6 lg:px-12">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <img className="w-32 sm:w-36" src={assets.logo} alt="UniqShop Logo" />
          <div className="hidden sm:block">
            <span className="px-3 py-1 bg-gradient-to-r from-purple-50 to-blue-50 text-xs font-semibold rounded-full border border-purple-200">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                Admin Panel
              </span>
            </span>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Admin Info */}
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-100">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-gray-700">Admin</span>
          </div>

          {/* Logout Button */}
          <button 
            onClick={() => {setToken('')}} 
            className="px-5 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar