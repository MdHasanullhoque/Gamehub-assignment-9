
import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";
import { ClockLoader } from 'react-spinners';

const Header = () => {
    const { user, signoutUserFunc, setUser, loading, setLoading } = useContext(AuthContext);
    const navigate = useNavigate(); // <-- define navigate

    console.log("user info:", user)

    const handleSignOut = () => {
        signoutUserFunc()
            .then(() => {
                toast.success("Signout successful");
                setUser(null);
            })
            .catch((e) => toast.error(e.message));
    };
    console.log(loading)
    return (
        <div className="shadow-md border-b border-gray-200 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-wrap md:flex-nowrap items-center justify-between py-3 gap-3">
            <h2 className="font-bold text-2xl md:text-left w-full md:w-auto">GameHub</h2>

            <div className="flex flex-wrap justify-center md:justify-end gap-4 md:gap-6 w-full md:w-auto">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive ? "text-blue-400 font-bold" : "hover:text-blue-300"
                    }
                >
                    Home
                </NavLink>

                {user && (
                    <NavLink

                        to="/GamesList"
                        className={({ isActive }) =>
                            isActive ? "text-blue-400 font-bold" : "hover:text-blue-300"
                        }
                    >
                        Game List
                    </NavLink>
                )}



            </div>


            {loading ? (
                <ClockLoader color="#e74c3c" />
            ) : user ? (
                <div className="relative">
                    <button
                        className="btn  w-12 h-12 rounded-full p-0 overflow-hidden"
                        popoverTarget="popover-1"
                        style={{ anchorName: "--anchor-1" }}
                    >
                        <img
                            src={user.photoURL || "https://via.placeholder.com/88"}
                            alt="User"
                            className="w-10 h-10 rounded-full object-cover "
                        />


                    </button>

                    <div
                        className="dropdown menu w-52 sm:w-56 md:w-40 rounded-xl bg-white shadow-lg border border-gray-100 p-3 mt-3"
                        popover="auto"
                        id="popover-1"
                        style={{ positionAnchor: "--anchor-1" }}
                    >
                        <h1 className="font-semibold text-left mb-3">My Profile</h1>


                        {/* <div className="text-left mt-5">
                            <p>{user.email}</p>
                            <h2 className="text-lg mb-3">Name: {user.displayName || "User"}</h2>
                        </div> */}

                        {/* Buttons */}
                        <button
                            onClick={() => navigate("/my-profile")}
                            className="w-full text-left text-sm px-3 py-2 rounded-md hover:bg-blue-50 text-blue-600 font-medium transition"
                        >
                            View Profile
                        </button>

                        <button
                            onClick={() => navigate("/update-profile")}
                            className="w-full text-left text-sm px-3 py-2 rounded-md hover:bg-green-50 text-green-600 font-medium transition"
                        >
                            Update Info
                        </button>

                        <button
                            onClick={handleSignOut}
                            className="border-2 px-4 py-1 rounded-lg mt-5 w-full text-indigo-600 hover:bg-indigo-50"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>
            ) : (
                <NavLink to="/signin">Signin</NavLink>
            )}
        </div>
    );
};

export default Header;


