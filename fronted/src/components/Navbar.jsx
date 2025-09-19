import React, { useContext, useState,useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { assets } from '../assets/frontend assets/assets'; 
import { ShopContext } from '../context/ShopContext';
import {jwtDecode} from 'jwt-decode';
import axios from 'axios';
import { toast } from 'react-toastify';
const backendUrl = import.meta.env.VITE_BACKEND_URL||'http://localhost:4000';

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const [userName, setUserName] = useState('');
  const { setShowSearch, getCartCount, navigate, token, setToken, setCartItem } = useContext(ShopContext);
 

  useEffect(() => {
    if (token) {
      try {
        
        // Decode the JWT to get the user ID
        const decodedToken = jwtDecode(token);
         
        const userId = decodedToken.id;
       
        

        // Fetch user name from the backend using the user ID
        axios
          .get(`${backendUrl}/api/user/${userId}`, { headers: { Authorization: `Bearer ${token}` } })
          .then((response) => {
            
            
            if (response.data.success && response.data.name) {
              setUserName(response.data.name); 
             
              toast.success(`Welcome! ${ response.data.name}`, {
                autoClose: 2000, // Set time for auto-close (in ms)
                position: "top-right", // Set the position of the toast
                hideProgressBar: true, // Hide the progress bar
                closeOnClick: true, // Toast closes when clicked
              });
             
            } else {
              console.log('User not found');
            }

            
          })
          .catch((error) => {
        
            console.error('Error fetching user data:', error);
      
          });
      } catch (error) {
        console.error('Invalid token:', error);
       
      }
    }
  }, [token]);

  const logout = () => {
    navigate('/login');
    toast.success("Logout");
    localStorage.removeItem('token');
    setToken('');
    setUserName('');
    setCartItem({});
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/10 border-b border-white/20 shadow-lg">
      <div className="flex items-center justify-between py-4 px-6 sm:px-12 lg:px-20">
        {/* Logo Section */}
        <Link to="/" className="group">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img 
                src={assets.logo} 
                alt="UniqShop  Logo" 
                className="w-32 sm:w-36 transform group-hover:scale-105 transition-transform duration-300" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
            </div>
          </div>
        </Link>
        
        {/* Desktop Navigation Menu */}
        <ul className="hidden lg:flex items-center gap-8">
          {[
            { to: "/", label: "HOME" },
            { to: "/collection", label: "COLLECTION" },
            { to: "/about", label: "ABOUT" },
            { to: "/contact", label: "CONTACT" }
          ].map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `relative group px-4 py-2 text-sm font-semibold tracking-wider transition-all duration-300 ${
                    isActive 
                      ? ' bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400' 
                      : 'text-gray-700  hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-blue-400'
                  }`
                }
              >
                <span className="relative z-10">{item.label}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 transform origin-left transition-transform duration-300 ${
                  ({ isActive }) => isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}></div>
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right Section - Icons and User */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Search Icon */}
          <button
            onClick={() => setShowSearch(true)}
            className="group relative p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110"
          >
            <img
              src={assets.search_icon}
              alt="Search"
              className="w-4 h-4 sm:w-5 sm:h-5 filter group-hover:brightness-125 transition-all duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>

          {/* Profile Section */}
          <div className="group relative">
            <Link to={token ? "#" : "/login"}>
              <div className="relative p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110">
                <img
                  src={assets.profile_icon}
                  alt="Profile"
                  className="w-4 h-4 sm:w-5 sm:h-5 filter group-hover:brightness-125 transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </Link>

            {/* Profile Dropdown */}
            {token && (
              <div className="group-hover:block hidden absolute dropdown-menu right-0 top-full pt-2 z-50">
                <div className="w-48 py-3 px-4 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl border border-white/20">
                  <div className="space-y-2">
                    <div className="px-3 py-2 text-center border-b border-gray-200/50">
                      <p className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                        {userName.split(" ")[0]} {userName.split(" ")[1] || ''}
                      </p>
                    </div>
                    <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 rounded-lg transition-all duration-300">
                      My Profile
                    </button>
                    <button
                      onClick={() => navigate('/orders')}
                      className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 rounded-lg transition-all duration-300"
                    >
                      Orders
                    </button>
                    <button
                      onClick={logout}
                      className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-all duration-300"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Name Display */}
          {token && (
            <div className="hidden md:block">
              <div className="px-3 py-1.5 bg-gradient-to-r from-purple-500/10 to-blue-500/10 backdrop-blur-sm rounded-full border border-white/20">
                <span className="text-sm font-medium text-gray-700 capitalize">
                  {userName}
                </span>
              </div>
            </div>
          )}

          {/* Sign In Text */}
          {!token && (
            <div className="hidden sm:block">
              <Link 
                to="/login" 
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-blue-400 transition-all duration-300"
              >
                Sign In
              </Link>
            </div>
          )}

          {/* Cart Icon */}
          <Link to="/cart" className="group relative">
            <div className="relative p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110">
              <img
                src={assets.cart_icon}
                alt="Shopping Cart"
                className="w-4 h-4 sm:w-5 sm:h-5 filter group-hover:brightness-125 transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Cart Count Badge */}
              {getCartCount() > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg animate-pulse">
                  {getCartCount()}
                </div>
              )}
            </div>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setVisible(true)}
            className="lg:hidden group relative p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110"
          >
            <img
              src={assets.menu_icon}
              alt="Menu"
              className="w-4 h-4 sm:w-5 sm:h-5 filter group-hover:brightness-125 transition-all duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Menu */}
      <div className={`fixed top-0 right-0 h-full bg-white/95 backdrop-blur-md shadow-2xl transition-all duration-300 z-50 ${
        visible ? 'w-80' : 'w-0'
      } overflow-hidden`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-6 border-b border-gray-200/50 bg-gradient-to-r from-purple-50 to-blue-50">
            <button
              onClick={() => setVisible(false)}
              className="flex items-center gap-3 text-gray-600 hover:text-gray-800 transition-colors duration-300"
            >
              <img
                src={assets.dropdown_icon}
                alt="Close"
                className="h-4 rotate-180"
              />
              <span className="font-medium">Close Menu</span>
            </button>
          </div>

          {/* User Welcome Section */}
          {token && (
            <div className="p-6 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-b border-gray-200/50">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                  Welcome, {userName}
                </h3>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <div className="flex-1 py-6">
            {[
              { to: "/", label: "Home" },
              { to: "/collection", label: "Collection" },
              { to: "/about", label: "About" },
              { to: "/contact", label: "Contact" }
            ].map((item) => (
              <NavLink
                key={item.to}
                onClick={() => setVisible(false)}
                to={item.to}
                className={({ isActive }) =>
                  `block px-6 py-4 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 transition-all duration-300 border-b border-gray-100/50 ${
                    isActive ? 'bg-gradient-to-r from-purple-50 to-blue-50 border-l-4 border-purple-500' : ''
                  }`
                }
              >
                <span className={`font-medium ${({ isActive }) => isActive ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600' : ''}`}>
                  {item.label}
                </span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      {/* Backdrop for mobile menu */}
      {visible && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setVisible(false)}
        ></div>
      )}
    </nav>
  );
};

export default Navbar;
