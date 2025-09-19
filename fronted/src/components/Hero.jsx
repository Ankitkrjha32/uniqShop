import React from "react";
import { assets } from "../assets/frontend assets/assets";

const Hero = () => {
  return (
    <div className="relative min-h-screen   bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
      
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between min-h-screen px-6 sm:px-12 lg:px-20">
        {/* Hero Left Side */}
        <div className="flex-1 max-w-2xl text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 mb-8">
            <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse"></div>
            <span className="text-white/90 font-medium text-sm tracking-wider uppercase">
              ✨ Our Best Sellers
            </span>
            <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full animate-pulse delay-300"></div>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-blue-200 leading-tight mb-6">
            Latest
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
              Arrivals
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-white/70 mb-10 leading-relaxed max-w-xl">
            Discover our curated collection of premium fashion that defines your unique style and elevates your wardrobe.
          </p>

          {/* CTA Button */}
          <div className="group inline-flex items-center gap-4">
            <button className="relative px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 active:scale-95">
              <span className="relative z-10 flex items-center gap-2">
                SHOP NOW
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-blue-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            
            {/* Animated line */}
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-16 h-[2px] bg-gradient-to-r from-purple-400 to-transparent"></div>
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-ping"></div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex justify-center lg:justify-start gap-8 mt-12 pt-8 border-t border-white/10">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">1000+</div>
              <div className="text-white/60 text-sm">Products</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">50k+</div>
              <div className="text-white/60 text-sm">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">99%</div>
              <div className="text-white/60 text-sm">Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Hero Right Side */}
        <div className="flex-1 flex justify-center lg:justify-end mt-12 lg:mt-0">
          <div className="relative">
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-full h-full bg-gradient-to-br from-purple-500 to-blue-500 rounded-3xl transform rotate-3 opacity-20"></div>
            <div className="absolute -top-2 -left-2 w-full h-full bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl transform rotate-1 opacity-30"></div>
            
            {/* Main image container */}
            <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20 shadow-2xl">
              <img
                src={assets.hero_img}
                alt="Latest Fashion Collection"
                className="w-full max-w-md h-auto object-cover rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-500"
              />
              
              {/* Floating badges */}
              <div className="absolute -top-3 -right-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg animate-bounce">
                NEW
              </div>
              <div className="absolute -bottom-3 -left-3 bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                Trending
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
