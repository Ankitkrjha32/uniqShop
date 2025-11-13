import React from 'react'
import {NavLink} from 'react-router-dom'
import { assets } from '../assets/assets'

const Sidebar = () => {
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 shadow-sm">
      <div className="flex flex-col gap-3 pt-8 px-4">
        {/* Section Title */}
        <div className="mb-4 px-3">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Management
          </h3>
        </div>

        {/* Add Items Link */}
        <NavLink 
          className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
            isActive 
              ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/25' 
              : 'text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 hover:text-purple-700'
          }`}
          to={'/add'}
        >
          <img className="w-5 h-5" src={assets.add_icon} alt="Add" />
          <span className="font-medium">Add Items</span>
        </NavLink>

        {/* List Items Link */}
        <NavLink 
          className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
            isActive 
              ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/25' 
              : 'text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 hover:text-purple-700'
          }`}
          to={'/list'}
        >
          <img className="w-5 h-5" src={assets.order_icon} alt="List" />
          <span className="font-medium">List Items</span>
        </NavLink>

        {/* Orders Link */}
        <NavLink 
          className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
            isActive 
              ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/25' 
              : 'text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 hover:text-purple-700'
          }`}
          to={'/orders'}
        >
          <img className="w-5 h-5" src={assets.order_icon} alt="Orders" />
          <span className="font-medium">Orders</span>
        </NavLink>

        {/* Divider */}
        <div className="my-4 border-t border-gray-200"></div>

        {/* Quick Stats */}
        <div className="px-4 py-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-100">
          <p className="text-xs font-semibold text-gray-600 mb-2">Quick Access</p>
          <div className="space-y-1">
            <p className="text-xs text-gray-500">Manage your products and orders efficiently</p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar