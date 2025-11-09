

import React, { useContext, useEffect, useState } from "react";
import { updateProfile } from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";

const UpdateProfile = () => {
    const { user } = useContext(AuthContext);
    const [name, setName] = useState(user?.displayName || "");
    const [photo, setPhoto] = useState(user?.photoURL || "");
    const navigate = useNavigate();

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            await updateProfile(auth.currentUser, {
                displayName: name,
                photoURL: photo,
            });
            toast.success("Profile updated successfully!");
            navigate("/"); //  redirect to Home page
        } catch (error) {
            toast.error("Failed to update profile!");
            console.error(error);
        }
    };
    
    useEffect(() => {
        document.title = "GameHub | Update Profile";
    }, []);

    return (
        <div className="max-w-md mx-auto mt-10 p-5 border rounded-xl shadow">
            <h2 className="text-2xl font-semibold mb-4 text-center">
                Update Your Information
            </h2>

            <form onSubmit={handleUpdate} className="space-y-4">
                <div>
                    <label className="block font-medium mb-1">Photo URL</label>
                    <input
                        type="text"
                        value={photo}
                        onChange={(e) => setPhoto(e.target.value)}
                        className="w-full border rounded-md p-2"
                        placeholder="Enter photo URL"
                    />
                </div>

                <div>
                    <label className="block font-medium mb-1">Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full border rounded-md p-2"
                        placeholder="Enter your name"
                    />
                </div>

                <button
                    type="submit"
                    className="btn bg-green-500 text-white px-4 py-2 rounded-md w-full"
                >
                    Update Information
                </button>
            </form>
        </div>
    );
};

export default UpdateProfile;
