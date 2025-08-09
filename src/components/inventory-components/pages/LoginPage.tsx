import React from 'react';
import { useState } from "react";
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
  
    const handleLogin = (e: React.FormEvent) => {
      e.preventDefault();

      if (password) {
    
        navigate("/home");
      } else {
        alert("Please enter the password");
      }
    };


  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <div className="flex flex-col justify-center items-start w-full lg:w-1/2 p-6 lg:p-10">
        <h2 className="text-2xl font-semibold">Login</h2>
        <p className="mt-2 text-gray-600">See your growth and get support!</p>
        <div>
        <form onSubmit={handleLogin}>
        

          <div className="mb-6 mt-6">
            
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
          onClick={handleLogin} 
          className="mt-6 w-full sm:w-[400px] bg-orange-500 text-white py-2 rounded-md hover:bg-orange-600 transition duration-200"
        >
          Login
        </button>
        </form>
        </div>

      </div>

      <div className="w-full lg:w-1/2 flex justify-center items-center bg-white">
        <div className="inline-block text-center">
          <h1 className="text-[10rem] lg:text-[18rem] font-bold text-orange-500">KBH</h1>
          <p className="text-[20px] lg:text-[31.2px] font-bold text-gray-600">BAKING FRESHNESS, LEADING TASTE</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
