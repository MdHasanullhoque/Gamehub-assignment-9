import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
            <h1 className="text-9xl font-bold text-red-500 mb-5">404</h1>
            <h2 className="text-3xl font-semibold mb-5">Page Not Found</h2>
            <p className="text-gray-600 mb-5">
                Oops! The page you are looking for does not exist.
            </p>
            <button
                onClick={() => navigate("/")}
                className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition"
            >
                Go to Homepage
            </button>
        </div>
    );
};

export default NotFound;
