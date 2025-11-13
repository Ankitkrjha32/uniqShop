import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import hide from "../assets/frontend assets/hide.png"
import show from "../assets/frontend assets/show.png"
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const [currentState, setCurrentState] = useState("Sign Up"); // "Sign Up", "Login", "Verify OTP"
  const { token, setToken, navigate, backendUrl } = useContext(ShopContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");  // Email state
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState(""); // OTP state
  const [demoCredentialsSet, setDemoCredentialsSet] = useState(false); 
  const [showPassword, setShowPassword] = useState(false); // Show password state

  // Handle form submit for Sign Up or Login
  const handleSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      if (currentState === "Sign Up") {
        // Sign-up logic
        const response = await axios.post(`${backendUrl}/api/user/register`, {
          name,
          email,
          password,
        });

        if (response.data.success) {
          toast.success("OTP sent to your email");
          setCurrentState("Verify OTP"); // Move to OTP verification after successful signup
          // toast.success(response.data.message);
        } else {
          toast.error(response.data.message);
        }
      }
      else if (currentState === "Login") {
        // Login logic
        const response = await axios.post(`${backendUrl}/api/user/login`, {
          email,
          password,
        });

        if (response.data.success) {
          localStorage.setItem("token", response.data.token);
          setToken(response.data.token);
          navigate("/"); // Redirect on successful login
        } else {
          toast.error(response.data.message);
          console.log(response.data.message)
          console.log(error)
        }
      } else if (currentState === "Verify OTP") {
        // OTP verification logic
        const response = await axios.post(`${backendUrl}/api/user/verifyEmail`, {
          email,
          otp,
        });
        console.log(response.data);

        if (response.data.success) {
          toast.success("Account Created Sucessfully", {
            autoClose: 3000, // Set time for auto-close (in ms)
            position: "top-right", // Set the position of the toast
            hideProgressBar: true, // Hide the progress bar
            closeOnClick: true, // Toast closes when clicked
          });
          // setCurrentState("Login"); // After OTP verification, allow login
          navigate("/"); // Redirect on successful OTP verification
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Something went wrong!");
    }
  };

  useEffect(() => {
    if (currentState === "Login" && !demoCredentialsSet) {
      // Show toast and set demo credentials for Login
     
      toast.success("Demo credentials filled for testing", {
        autoClose: 2000, // Set time for auto-close (in ms)
        position: "top-right", // Set the position of the toast
        hideProgressBar: true, // Hide the progress bar
        closeOnClick: true, // Toast closes when clicked
      });
      setEmail("test@example.com");
      setPassword("Password@56");
      setDemoCredentialsSet(true); // Set flag to prevent demo credentials from being set again
    } else if (currentState === "Verify OTP") {
      // In Verify OTP, preserve email value for OTP verification
      setDemoCredentialsSet(false); // Ensure demo credentials are not used for OTP
      setPassword(""); // Clear password for OTP verification stage
    } else if (currentState === "Sign Up") {
      // Prevent demo credentials from being auto-filled during Sign Up
      setEmail(""); // Clear email when switching to Sign Up
      setPassword(""); // Reset password field for Sign Up
      setDemoCredentialsSet(false); // Ensure demo credentials are not used for Sign Up
    }
  }, [currentState, demoCredentialsSet]);
  

  useEffect(() => {
    if (token) {
      navigate("/"); // Redirect to home if token is available
    }
  }, [token, navigate]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">{currentState}</h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full"></div>
            <p className="text-gray-600 mt-4">
              {currentState === "Sign Up" 
                ? "Create your account to get started" 
                : currentState === "Verify OTP" 
                ? "Enter the code sent to your email"
                : "Welcome back! Sign in to continue"
              }
            </p>
          </div>

          <form onSubmit={handleSubmitHandler} className="space-y-6">
            {/* Name Field */}
            {currentState === "Sign Up" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                  type="text"
                  placeholder="Enter your full name"
                  required
                />
              </div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                className={`w-full px-4 py-3 border-2 rounded-lg transition-colors ${
                  currentState === "Verify OTP" 
                    ? "border-gray-200 bg-gray-100 cursor-not-allowed" 
                    : "border-gray-300 focus:border-blue-500 focus:outline-none"
                }`}
                type="email"
                value={email}
                placeholder="Enter your email"
                required
                readOnly={currentState === "Verify OTP"}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password Field */}
            {currentState !== "Verify OTP" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <input
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 pr-12 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded transition-colors"
                  >
                    <img
                      src={showPassword ? show : hide}
                      alt={showPassword ? "Hide Password" : "Show Password"}
                      className="w-5 h-5"
                    />
                  </button>
                </div>
              </div>
            )}

            {/* OTP Field */}
            {currentState === "Verify OTP" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Verification Code</label>
                <input
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-colors text-center text-lg tracking-wider"
                  type="text"
                  value={otp}
                  placeholder="Enter 6-digit code"
                  required
                  maxLength="6"
                />
              </div>
            )}

            {/* Action Links */}
            <div className="flex justify-between items-center text-sm">
              <button
                type="button"
                className="text-blue-600 hover:text-blue-800 hover:underline transition-colors"
              >
                Forgot Password?
              </button>
              
              <button
                type="button"
                onClick={() => setCurrentState(currentState === "Login" ? "Sign Up" : "Login")}
                className="text-blue-600 hover:text-blue-800 hover:underline transition-colors font-medium"
              >
                {currentState === "Login" ? "Create Account" : "Sign In Instead"}
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors shadow-lg hover:shadow-xl"
            >
              {currentState === "Sign Up"
                ? "Create Account"
                : currentState === "Verify OTP"
                ? "Verify Code"
                : "Sign In"}
            </button>

            
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Powered by <span className="text-blue-600 font-semibold">UniqShop </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
