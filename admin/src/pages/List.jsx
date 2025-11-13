import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {backendUrl} from '../App'
import { toast } from 'react-toastify';

const List = ({token}) => {
  const [list,setList] = useState([]);
  console.log(token)

  const fetchList =async () => {
    try {
      const response = await axios.get(backendUrl + '/api/product/list');
      
      if(response.data.success){
        console.log("fetch list data", response);
        setList(response.data.products);
        
      
      }else{
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message); 
    }
  }
  console.log(list);
  useEffect(() => {
    fetchList();
  } ,[])

  const removeProduct =async (id) => {
    try {
    const response = await axios.post(backendUrl + '/api/product/remove', {
      id
    }, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
      if(response.data.success){
        toast.success(response.data.message);
        
        fetchList()
      }else{
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }
  
  return (
    <div className="max-w-6xl">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Product List</h1>
        <p className="text-gray-600">Manage all your products in one place</p>
      </div>

      {/* Products Container */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        {/* Table Header */}
        <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center bg-gradient-to-r from-purple-50 to-blue-50 px-6 py-4 border-b border-gray-200">
          <p className="font-semibold text-gray-700">Image</p>
          <p className="font-semibold text-gray-700">Name</p>
          <p className="font-semibold text-gray-700">Category</p>
          <p className="font-semibold text-gray-700">Price</p>
          <p className="font-semibold text-gray-700 text-center">Action</p>
        </div>

        {/* Product List */}
        <div className="divide-y divide-gray-200">
          {list.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No products found. Add your first product!</p>
            </div>
          ) : (
            list.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] gap-4 px-6 py-4 hover:bg-gray-50 transition-colors duration-200"
              >
                {/* Product Image */}
                <div className="flex items-center">
                  <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                    <img
                      className="w-full h-full object-cover"
                      src={item.image[0]}
                      alt={item.name}
                    />
                  </div>
                </div>

                {/* Product Name */}
                <div className="flex items-center">
                  <div>
                    <p className="font-medium text-gray-800 line-clamp-1">{item.name}</p>
                    <p className="text-sm text-gray-500 md:hidden mt-1">
                      {item.category} • ₹{item.price}
                    </p>
                  </div>
                </div>

                {/* Category */}
                <div className="hidden md:flex items-center">
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm font-medium rounded-full">
                    {item.category}
                  </span>
                </div>

                {/* Price */}
                <div className="hidden md:flex items-center">
                  <p className="font-semibold text-gray-800">₹{item.price}</p>
                </div>

                {/* Action */}
                <div className="flex items-center justify-center">
                  <button
                    onClick={() => removeProduct(item._id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200 group"
                    title="Delete product"
                  >
                    <svg
                      className="w-5 h-5 group-hover:scale-110 transition-transform duration-200"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Footer Info */}
      {list.length > 0 && (
        <div className="mt-4 px-2">
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-700">{list.length}</span> products
          </p>
        </div>
      )}
    </div>
  );
}

export default List