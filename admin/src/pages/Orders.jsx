// import React from "react";
// import { useState } from "react";
// import axios from "axios";
// import { backendUrl, currency } from "../App";
// import { useEffect } from "react";
// import { assets } from "../assets/assets";

// const Orders = ({ token }) => {
//   const [orders, setOrders] = useState([]);
  

//   const fetchAllOrders = async () => {
//     // console.log(backendUrl);
    
//     if (!token) {
//       return null;
//     }
//     try {
//       const response = await axios.post(backendUrl + '/api/order/list', {}, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       if (response.data.success) {
       
//         setOrders(response.data.orders);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   useEffect(() => {
//     fetchAllOrders();
//     console.log(orders.items);
//   }, [token]);

//   const statusHandler = async (event, orderId) => {
//     try {
//       const response = await axios.post(backendUrl + '/api/order/status',{orderId, status: event.target.value},{headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });
//       if(response.data.success){
//         await fetchAllOrders();
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     }
//   }

//   return (
//     <div>
//       <h1>Order Page</h1>
//       <div>
//         {orders.map((order, index) => (
//           <div className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-800 bg-pink-100" key={index}>
//             <img className="w-12" src={assets.parcel_icon} alt="" />
//             <div>
//               <div>
//                 {order.items.map((item, index) => {
//                   if (index === order.items.length - 1) {
//                     return (
//                       <>
//                       <img className="w-12 my-2" src={item.image[0]} alt="" />
//                       <p className="py-0.5 border-b-2 border-pink-400" key={index}>
//                         *{item.name} X {item.quantity} <span>{item.size}</span>
//                       </p>
//                       </>
//                     );
//                   } else {
//                     return (
//                       <>
//                       <img className="w-12 my-2" src={item.image[0]} alt="" />
//                       <p className="py-0.5 border-b-2 border-pink-400" key={index}>
//                         *{item.name} X {item.quantity} <span>{item.size}</span>
//                       </p>
//                       </>
//                     );
//                   }
//                 })}
//               </div>
//               <p className="mt-3 mb-2 font-medium">{order.address.firstName + " " + order.address.lastName}</p>
//               <div>
//                 <p>{order.address.street + ", "}</p>
//                 <p>
//                   {order.address.city +
//                     ", " +
//                     order.address.state +
//                     ", " +
//                     order.address.country +
//                     ", " +
//                     order.address.zipcode}
//                 </p>
//               </div>
//               <p>{order.address.phone}</p>
        
//             </div>
//             <div>
//                 <p className="text-sm sm:text-[15px]">Items : {order.items.length}</p>
//                 <p className="mt-3">Method : {order.paymentMethod}</p>
//                 <p>Payment : {order.payment ? "Done" : "Pending"}</p>
//                 <p>Date : {new Date(order.date).toLocaleDateString()}</p>
//               </div>
//               <p className="text-sm sm:text-[15px]">
//                 {currency}
//                 {order.amount}
                
//               </p>
          
//            <select onChange={(event)=> statusHandler(event, order._id)} defaultValue={order.status} className="p-2 font-semibold cursor-pointer">
//                 <option value="Order Placed">Order Placed</option>
//                 <option value="Packing">Packing</option>
//                 <option value="Shipped">Shipped</option>
//                 <option value="Out for delivery">Out for delivery</option>
//                 <option value="Delivered">Delivered</option>
//               </select>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Orders;
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { backendUrl, currency } from "../App";
// import { assets } from "../assets/assets";

// const Orders = ({ token }) => {
//   const [orders, setOrders] = useState([]);

//   const fetchAllOrders = async () => {
//     if (!token) {
//       return null;
//     }
//     try {
//       const response = await axios.post(
//         `${backendUrl}/api/order/list`,
//         {},
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       if (response.data.success) {
//         // Sort orders by date (latest first)
//         const sortedOrders = response.data.orders.sort((a, b) => new Date(b.date) - new Date(a.date));
//         setOrders(sortedOrders);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     fetchAllOrders();
//   }, [token]);

//   const statusHandler = async (event, orderId) => {
//     try {
//       const response = await axios.post(
//         `${backendUrl}/api/order/status`,
//         { orderId, status: event.target.value },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       if (response.data.success) {
//         await fetchAllOrders();
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // Helper function to check if the order is from today
//   const isToday = (date) => {
//     const today = new Date();
//     const orderDate = new Date(date);
//     return (
//       today.getFullYear() === orderDate.getFullYear() &&
//       today.getMonth() === orderDate.getMonth() &&
//       today.getDate() === orderDate.getDate()
//     );
//   };

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-5">Order Page</h1>
//       <div>
//         {orders.length === 0 ? (
//           <p className="text-gray-500">No orders found.</p>
//         ) : (
//           <>
//             {/* Current Date Orders */}
//             {orders.some((order) => isToday(order.date)) && (
//               <>
//                 <h2 className="text-lg font-semibold mb-3">Today</h2>
//                 {orders
//                   .filter((order) => isToday(order.date))
//                   .map((order, index) => (
//                     <OrderItem
//                       key={index}
//                       order={order}
//                       currency={currency}
//                       statusHandler={statusHandler}
//                     />
//                   ))}
//                 <hr className="my-5 border-gray-300" />
//               </>
//             )}

//             {/* Earlier Orders */}
//             <h2 className="text-lg font-semibold mb-3">Earlier</h2>
//             {orders
//               .filter((order) => !isToday(order.date))
//               .map((order, index) => (
//                 <OrderItem
//                   key={index}
//                   order={order}
//                   currency={currency}
//                   statusHandler={statusHandler}
//                 />
//               ))}
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// // OrderItem Component for rendering a single order
// const OrderItem = ({ order, currency, statusHandler }) => (
//   <div className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-800 bg-pink-100">
//     <img className="w-12" src={assets.parcel_icon} alt="" />
//     <div>
//       <div>
//         {order.items.map((item, index) => (
//           <div key={index}>
//             <img className="w-12 my-2" src={item.image[0]} alt="" />
//             <p className="py-0.5 border-b-2 border-pink-400">
//               *{item.name} X {item.quantity} <span>{item.size}</span>
//             </p>
//           </div>
//         ))}
//       </div>
//       <p className="mt-3 mb-2 font-medium">
//         {order.address.firstName + " " + order.address.lastName}
//       </p>
//       <div>
//         <p>{order.address.street + ", "}</p>
//         <p>
//           {order.address.city +
//             ", " +
//             order.address.state +
//             ", " +
//             order.address.country +
//             ", " +
//             order.address.zipcode}
//         </p>
//       </div>
//       <p>{order.address.phone}</p>
//     </div>
//     <div>
//       <p className="text-sm sm:text-[15px]">Items : {order.items.length}</p>
//       <p className="mt-3">Method : {order.paymentMethod}</p>
//       <p>Payment : {order.payment ? "Done" : "Pending"}</p>
//       <p>Date : {new Date(order.date).toLocaleDateString()}</p>
//     </div>
//     <p className="text-sm sm:text-[15px]">
//       {currency}
//       {order.amount}
//     </p>
//     <select
//       onChange={(event) => statusHandler(event, order._id)}
//       defaultValue={order.status}
//       className="p-2 font-semibold cursor-pointer"
//     >
//       <option value="Order Placed">Order Placed</option>
//       <option value="Packing">Packing</option>
//       <option value="Shipped">Shipped</option>
//       <option value="Out for delivery">Out for delivery</option>
//       <option value="Delivered">Delivered</option>
//     </select>
//   </div>
// );

// export default Orders;
import React, { useState, useEffect } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { assets } from "../assets/assets";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    if (!token) return null;

    try {
      const response = await axios.post(
        backendUrl + "/api/order/list",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.data.success) {
        setOrders(response.data.orders);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/order/status",
        { orderId, status: event.target.value },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.data.success) {
        await fetchAllOrders();
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Helper function to group orders by date
  const groupOrdersByDate = (orders) => {
    const grouped = {};
    orders.forEach((order) => {
      const date = new Date(order.date).toLocaleDateString();
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(order);
    });
    return grouped;
  };

  // Sort orders by date (most recent first)
  const sortedOrders = [...orders].sort((a, b) => new Date(b.date) - new Date(a.date));
  const groupedOrders = groupOrdersByDate(sortedOrders);

  // Status color mapping
  const getStatusColor = (status) => {
    const statusColors = {
      "Order Placed": "bg-blue-100 text-blue-700 border-blue-200",
      "Packing": "bg-yellow-100 text-yellow-700 border-yellow-200",
      "Shipped": "bg-purple-100 text-purple-700 border-purple-200",
      "Out for delivery": "bg-orange-100 text-orange-700 border-orange-200",
      "Delivered": "bg-green-100 text-green-700 border-green-200",
    };
    return statusColors[status] || "bg-gray-100 text-gray-700 border-gray-200";
  };

  return (
    <div className="max-w-7xl">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Orders Management</h1>
        <p className="text-gray-600">Track and manage all customer orders</p>
      </div>

      {/* Orders List */}
      {orders.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-12 text-center border border-gray-200">
          <div className="mb-4">
            <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <p className="text-gray-500 text-lg">No orders found</p>
          <p className="text-gray-400 text-sm mt-2">Orders will appear here once customers make purchases</p>
        </div>
      ) : (
        <div className="space-y-8">
          {Object.keys(groupedOrders).map((date, dateIndex) => (
            <div key={dateIndex}>
              {/* Date Header */}
              <div className="flex items-center gap-4 mb-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  {date === new Date().toLocaleDateString() ? "Today" : date}
                </h2>
                <div className="flex-1 h-px bg-gradient-to-r from-gray-300 to-transparent"></div>
              </div>

              {/* Orders for this date */}
              <div className="space-y-4">
                {groupedOrders[date].map((order, orderIndex) => (
                  <div
                    key={orderIndex}
                    className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-[auto_2fr_1fr_1fr_1fr] gap-6 p-6">
                      {/* Order Icon */}
                      <div className="flex lg:items-start items-center">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg flex items-center justify-center">
                          <img className="w-7 h-7" src={assets.parcel_icon} alt="Order" />
                        </div>
                      </div>

                      {/* Order Items & Customer Info */}
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-3">Order Items</h3>
                        <div className="space-y-2 mb-4">
                          {order.items.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex items-center gap-3 pb-2 border-b border-gray-100 last:border-0">
                              <img
                                className="w-12 h-12 rounded-lg object-cover border border-gray-200"
                                src={item.image[0]}
                                alt={item.name}
                              />
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-800 line-clamp-1">
                                  {item.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                  Qty: {item.quantity} × Size: {item.size}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Customer Details */}
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <h4 className="font-medium text-gray-700 mb-2">Customer Details</h4>
                          <p className="text-sm text-gray-800 font-medium">
                            {order.address.firstName} {order.address.lastName}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            {order.address.street}, {order.address.city}, {order.address.state}, {order.address.country} - {order.address.zipcode}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            📞 {order.address.phone}
                          </p>
                        </div>
                      </div>

                      {/* Order Details */}
                      <div className="space-y-2">
                        <div>
                          <p className="text-xs text-gray-500">Items</p>
                          <p className="text-sm font-semibold text-gray-800">{order.items.length}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Payment Method</p>
                          <p className="text-sm font-medium text-gray-800">{order.paymentMethod}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Payment Status</p>
                          <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                            order.payment ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                          }`}>
                            {order.payment ? "Paid" : "Pending"}
                          </span>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Date</p>
                          <p className="text-sm font-medium text-gray-800">
                            {new Date(order.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      {/* Order Amount */}
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Total Amount</p>
                        <p className="text-2xl font-bold text-gray-800">
                          {currency}{order.amount}
                        </p>
                      </div>

                      {/* Status Selector */}
                      <div>
                        <p className="text-xs text-gray-500 mb-2">Order Status</p>
                        <select
                          onChange={(event) => statusHandler(event, order._id)}
                          value={order.status}
                          className={`w-full px-3 py-2 rounded-lg font-medium text-sm border-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 ${getStatusColor(order.status)}`}
                        >
                          <option value="Order Placed">Order Placed</option>
                          <option value="Packing">Packing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Out for delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;

