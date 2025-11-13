import React, { useState } from 'react';
import { assets } from '../assets/assets';
import axios from 'axios';
import { backendUrl } from '../App';
import { toast } from 'react-toastify';

const Add = ({ token }) => {
  const [image1, setImage1] = useState('');
  const [image2, setImage2] = useState('');
  const [image3, setImage3] = useState('');
  const [image4, setImage4] = useState('');

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [subCategory, setSubCategory] = useState('');
  const [bestseller, setBestSeller] = useState(false); // Changed to boolean
  const [sizes, setSizes] = useState([]); // Changed to array

  const validateForm = () => {
    if (!name.trim()) {
      toast.error('Product name is required');
      return false;
    }
    if (!description.trim()) {
      toast.error('Product description is required');
      return false;
    }
    if (!price || isNaN(price) || parseFloat(price) <= 0) {
      toast.error('Price must be a positive number');
      return false;
    }
    if (!category || category === 'All') {
      toast.error('Category is required');
      return false;
    }
    if (!subCategory || subCategory === 'All') {
      toast.error('Sub-category is required');
      return false;
    }
    if (sizes.length === 0) {
      toast.error('At least one size must be selected');
      return false;
    }
    if (!image1) {
      toast.error('At least one image is required');
      return false;
    }
    return true;
  };


  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if(!validateForm()) return ;
    try {
      const formData = new FormData();

      formData.append('name', name);
      formData.append('description', description );
      formData.append('price', parseFloat(price) ); // Ensure price is a valid number
      formData.append('category', category);
      formData.append('subCategory', subCategory);
      formData.append('bestSeller', bestseller); // Pass as boolean
      formData.append('sizes', JSON.stringify(sizes)); // Pass sizes as JSON string

      image1 && formData.append('image1', image1);
      image2 && formData.append('image2', image2);
      image3 && formData.append('image3', image3);
      image4 && formData.append('image4', image4);

      // Log FormData content
      for (let [key, value] of formData.entries()) {
        console.log(key, value);
      }

      console.log("token from add .js  page in admin", token);

      const response = await axios.post(backendUrl + '/api/product/add', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        toast.success(response.data.message);

        // Reset form data
        setName('');
        setDescription('');
        setPrice('');
        setCategory('');
        setSubCategory('');
        setBestSeller(false);
        setSizes([]);
        setImage1('');
        setImage2('');
        setImage3('');
        setImage4('');
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <div className="max-w-4xl">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Add New Product</h1>
        <p className="text-gray-600">Fill in the details below to add a new product to your store</p>
      </div>

      <form onSubmit={onSubmitHandler} className="space-y-6">
        {/* Image Upload Section */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Product Images
          </h2>
          <p className="text-sm text-gray-500 mb-4">Upload up to 4 images of your product</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((num) => {
              const imageState = num === 1 ? image1 : num === 2 ? image2 : num === 3 ? image3 : image4;
              const setImageState = num === 1 ? setImage1 : num === 2 ? setImage2 : num === 3 ? setImage3 : setImage4;
              
              return (
                <label key={num} htmlFor={`image${num}`} className="group cursor-pointer">
                  <div className="relative aspect-square rounded-lg border-2 border-dashed border-gray-300 group-hover:border-purple-500 transition-all duration-300 overflow-hidden">
                    <img
                      className="w-full h-full object-cover"
                      src={!imageState ? assets.upload_area : URL.createObjectURL(imageState)}
                      alt={`Upload ${num}`}
                    />
                    <div className="absolute inset-0 bg-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <input
                    onChange={(e) => setImageState(e.target.files[0])}
                    type="file"
                    id={`image${num}`}
                    hidden
                  />
                  <p className="text-xs text-center text-gray-500 mt-2">Image {num}</p>
                </label>
              );
            })}
          </div>
        </div>

        {/* Product Details Section */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Product Details
          </h2>

          <div className="space-y-4">
            {/* Product Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Name <span className="text-red-500">*</span>
              </label>
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                placeholder="e.g., Running Shoes - Men's Sport"
                required
              />
            </div>

            {/* Product Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Description <span className="text-red-500">*</span>
              </label>
              <textarea
                onChange={(e) => setDescription(e.target.value)}
                value={description}
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 resize-none"
                placeholder="Describe your product features, materials, and benefits..."
                required
              />
            </div>

            {/* Category, Brand, and Price */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  onChange={(e) => setCategory(e.target.value)}
                  value={category}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 bg-white"
                >
                  <option value="">Select Category</option>
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Kids">Kids</option>
                </select>
              </div>

              {/* Brand */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Brand <span className="text-red-500">*</span>
                </label>
                <select
                  onChange={(e) => setSubCategory(e.target.value)}
                  value={subCategory}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 bg-white"
                >
                  <option value="">Select Brand</option>
                  <option value="Addidas">Addidas</option>
                  <option value="Puma">Puma</option>
                  <option value="Bata">Bata</option>
                  <option value="Reebok">Reebok</option>
                  <option value="Servis">Servis</option>
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  onChange={(e) => setPrice(e.target.value)}
                  value={price}
                  type="number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                  placeholder="999"
                  min="0"
                  step="0.01"
                  required
                />
              </div>
            </div>

            {/* Sizes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Available Sizes <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-wrap gap-3">
                {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() =>
                      setSizes((prev) =>
                        prev.includes(size)
                          ? prev.filter((item) => item !== size)
                          : [...prev, size]
                      )
                    }
                    className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                      sizes.includes(size)
                        ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/25'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Bestseller Checkbox */}
            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-100">
              <input
                onChange={() => setBestSeller((prev) => !prev)}
                checked={bestseller}
                type="checkbox"
                id="bestseller"
                className="w-5 h-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label htmlFor="bestseller" className="text-sm font-medium text-gray-700 cursor-pointer">
                Mark as Bestseller
              </label>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:shadow-purple-500/25 transform hover:scale-[1.02] transition-all duration-300"
          >
            Add Product to Store
          </button>
          <button
            type="button"
            onClick={() => {
              setName('');
              setDescription('');
              setPrice('');
              setCategory('');
              setSubCategory('');
              setBestSeller(false);
              setSizes([]);
              setImage1('');
              setImage2('');
              setImage3('');
              setImage4('');
            }}
            className="px-8 py-4 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-all duration-300"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default Add;
