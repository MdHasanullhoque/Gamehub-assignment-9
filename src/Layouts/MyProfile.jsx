import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

const MyProfile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto mt-10 p-5 border rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-4 text-center">My Profile</h2>

      <img
        src={user?.photoURL || "https://via.placeholder.com/100"}
        alt="User"
        className="w-24 h-24 rounded-full mx-auto border"
      />
      <h3 className="text-xl text-center mt-3">
        {user?.displayName || "No Name"}
      </h3>
      <p className="text-center text-gray-600">{user?.email}</p>

      <button
        onClick={() => navigate("/update-profile")}
        className="btn mt-5 bg-blue-500 text-white px-4 py-2 rounded-md w-full"
      >
        Update Information
      </button>
    </div>
  );
};

export default MyProfile;
