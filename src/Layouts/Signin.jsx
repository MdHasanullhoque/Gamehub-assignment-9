import React from 'react';
import { Link } from "react-router-dom";
const Signin = () => {
    return (
        <div>
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
                    <h2 className="text-2xl font-semibold text-center mb-6 text-indigo-600">
                        Sign in
                    </h2>

                    <div className="mb-4 text-left">
                        <label className="block text-gray-700 mb-1 font-medium">Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 mb-1 text-left font-medium">Password</label>
                        <input
                            type="password"
                            placeholder="Enter password"
                            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-medium">
                        Sign in
                    </button>

                    {/* Divoider */}
                    <div className="flex items-center my-6">
                        <div className="flex-grow h-px bg-gray-300"></div>
                        <span className="mx-4 text-gray-500 font-medium">or</span>
                        <div className="flex-grow h-px bg-gray-300"></div>
                    </div>

                    {/* Google Button */}
                    <button className="w-full flex items-center justify-center gap-2 border
                   bg-white text-black  border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition">
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
                            alt="Google Logo"
                            className="w-5 h-5"
                        />
                        Continue with Google
                    </button>



                    <p className="text-sm text-gray-500 mt-4 text-center">
                        Don't have an account?{" "}
                        <Link to="/signup" className="text-indigo-600 hover:underline">
                            Sign Up
                        </Link>
                    </p>
                </div>
            </div>

        </div>
    );
};

export default Signin;