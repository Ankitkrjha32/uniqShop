import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {
    const { products } = useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState([]);

    useEffect(() => {
        // Ensure products exist before slicing
        if (products && products.length > 0) {
            setLatestProducts(products.slice(0, 15));
        }
    }, [products]);

    return (
        <section className="relative py-20 px-6 sm:px-12 lg:px-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-100/30 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    {/* Main Title */}
                    <div className="mb-6">
                        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
                            <span className="text-gray-800">LATEST</span>
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600">
                                COLLECTIONS
                            </span>
                        </h2>
                        
                        {/* Decorative line */}
                        <div className="flex items-center justify-center mt-6">
                            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
                            <div className="w-3 h-3 bg-purple-500 rounded-full mx-4 animate-pulse"></div>
                            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="max-w-3xl mx-auto">
                        <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                            Explore our latest collection designed for both men and women. Discover a range of 
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 font-semibold"> stylish, comfortable, and trendsetting </span>
                            outfits crafted to suit every occasion and preference.
                        </p>
                    </div>

                    {/* Stats or Features */}
                    <div className="flex flex-wrap justify-center gap-8 mt-12">
                        <div className="group">
                            <div className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="text-sm font-semibold text-gray-700">New Arrivals</span>
                            </div>
                        </div>
                        <div className="group">
                            <div className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300">
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                                <span className="text-sm font-semibold text-gray-700">Premium Quality</span>
                            </div>
                        </div>
                        <div className="group">
                            <div className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300">
                                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                                <span className="text-sm font-semibold text-gray-700">Trending Styles</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="relative">
                    {/* Grid Background Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-50/20 via-transparent to-blue-50/20 rounded-3xl"></div>
                    
                    {/* Products Container */}
                    <div className="relative bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50">
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8">
                            {latestProducts.map((item, index) => (
                                <div 
                                    key={item._id || index}
                                    className="group transform hover:scale-105 transition-all duration-300"
                                    style={{
                                        animationDelay: `${index * 50}ms`
                                    }}
                                >
                                    <div className="relative">
                                        {/* Hover overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-purple-500/10 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none"></div>
                                        
                                        <ProductItem 
                                            id={item._id} 
                                            image={item.image} 
                                            name={item.name} 
                                            price={item.price} 
                                        />
                                        
                                        {/* New badge for first few items */}
                                        {index < 3 && (
                                            <div className="absolute top-2 left-2 z-20">
                                                <span className="px-2 py-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full shadow-lg animate-pulse">
                                                    NEW
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="text-center mt-16">
                    <div className="inline-flex items-center gap-4">
                        <div className="w-16 h-[2px] bg-gradient-to-r from-transparent to-purple-400"></div>
                        <div className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300 cursor-pointer">
                            <span className="flex items-center gap-2">
                                View All Collections
                                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </span>
                        </div>
                        <div className="w-16 h-[2px] bg-gradient-to-r from-blue-400 to-transparent"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LatestCollection;
