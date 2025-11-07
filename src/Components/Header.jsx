// import React, { useEffect } from 'react';
import { use, useContext, useEffect } from "react";

// import { NavLink } from 'react-router';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from "../Context/AuthContext";


const Header = () => {
    // const result = useContext(AuthContext)
    // console.log(result)
    const { user } = use(AuthContext)
    console.log(user)

    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {

        if (location.pathname !== "/") {
            navigate("/", { replace: true });
        }
    }, []);


    return (
        <div className='flex justify-items-center justify-between border-gray-400 h-20 items-center p-2 shadow-md'>

            <h2 className="font-bold text-2xl ">GameHub</h2>

            <div className='flex gap-5'>

                <NavLink
                    to=""
                    className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "hover:text-blue-300"}
                >
                    Home
                </NavLink>

                <NavLink
                    to="/GamesList"
                    className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "hover:text-blue-300"}
                >
                    Game List
                </NavLink>

                {/* <NavLink
                    to="/GamesDetails"
                    className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "hover:text-blue-300"}
                >
                    Game Details
                </NavLink> */}







            </div>

            {/* Right Side: Login */}
            <NavLink
                to="/signup"
                className="hover:text-blue-300"
            >
                Login
            </NavLink>
        </div>
    );
};

export default Header;


