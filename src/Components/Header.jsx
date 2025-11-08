// // import React, { useEffect } from 'react';
// import { use, useContext, useEffect } from "react";

// // import { NavLink } from 'react-router';
// import { NavLink, useLocation, useNavigate } from 'react-router-dom';
// import { AuthContext } from "../Context/AuthContext";
// import toast from "daisyui/components/toast";


// const Header = () => {




//     // const result = useContext(AuthContext)
//     // console.log(result)

//     // const { user, signoutUserFunc, setUser } = use(AuthContext)
//     const { user, signoutUserFunc, setUser } = useContext(AuthContext);


//     console.log(user)





//     const location = useLocation();
//     const navigate = useNavigate();


//     // 🔹 Handle sign out
//     const handleSignOut = () => {
//         signoutUserFunc()
//             .then(() => {
//                 toast.success("Signout successful");
//                 setUser(null);
//             })
//             .catch((e) => toast.error(e.message));
//     };

//     // useEffect(() => {

//     //     if (location.pathname !== "/") {
//     //         navigate("/", { replace: true });
//     //     }
//     // }, []);


//     return (
//         <div className='flex justify-items-center justify-between border-gray-400 h-20 items-center p-2 shadow-md'>

//             <h2 className="font-bold text-2xl ">GameHub</h2>

//             <div className='flex gap-5'>

//                 <NavLink
//                     to=""
//                     className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "hover:text-blue-300"}
//                 >
//                     Home
//                 </NavLink>

//                 <NavLink
//                     to="/GamesList"
//                     className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "hover:text-blue-300"}
//                 >
//                     Game List
//                 </NavLink>

//                 {/* <NavLink
//                     to="/GamesDetails"
//                     className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "hover:text-blue-300"}
//                 >
//                     Game Details
//                 </NavLink> */}


//             </div>




//             {user ?

//                 (
//                     <div className="text-center space-y-3">

//                         {/* change popover-1 and --anchor-1 names. Use unique names for each dropdown */}
//                         {/* For TSX uncomment the commented types below */}
//                         <button className="btn" popoverTarget="popover-1"
//                             style={{ anchorName: "--anchor-1" } /* as React.CSSProperties */}
//                         >
//                             <img
//                                 src={user?.photoURL || "https://via.placeholder.com/88"}
//                                 className="w-10 h-10 rounded-full mx-auto"
//                                 alt=""
//                             />
//                         </button>

//                         <div className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm"

//                             popover="auto" id="popover-1"
//                             style={{ positionAnchor: "--anchor-1" } /* as React.CSSProperties */}>

//                             <p>{user.email}</p>
//                             <h2>{user.displayName || "User"}</h2>
//                             <button
//                                 onClick={handleSignOut}
//                                 className="border-2 px-4 py-1 rounded-lg text-indigo-600 hover:bg-indigo-50"
//                             >
//                                 Sign Out
//                             </button>

//                         </div>

//                     </div>



//                 )

//                 :

//                 (

//                     <NavLink to="/signin">Signin</NavLink>



//                 )}





//         </div >
//     );
// };

// export default Header;


// // {
// //                 user ?

// //                     (
// //                         <div className="text-center space-y-3">

// //                             {/* <img
// //                                 src={user?.photoURL || "https://placekitten.com/100/100"}
// //                                 alt="user"
// //                                 className="w-32 h-32 rounded-full mx-auto"
// //                             />
// //
// //                              */}




// //                             {/* change popover-1 and --anchor-1 names. Use unique names for each dropdown */}
// //                             {/* For TSX uncomment the commented types below */}
// //                             <button className="btn" popoverTarget="popover-1" style={{ anchorName: "--anchor-1" } /* as React.CSSProperties */}
// //                             >
// //                                 <img
// //                                     src={user?.photoURL || "https://placekitten.com/100/100"}
// //                                     alt="user"
// //                                     className="w-32 h-32 rounded-full mx-auto"
// //                                 />
// //                             </button>

// //                             <div className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm"

// //                                 popover="auto" id="popover-1" style={{ positionAnchor: "--anchor-1" } /* as React.CSSProperties */}>


// //                             </div>

// //                         </div>



// //                     ) :

// //                     (
// //                         <NavLink to="/signin" className="hover:text-blue-300">Login</NavLink>
// //                     )

// //             }



import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";

const Header = () => {
    const { user, signoutUserFunc, setUser } = useContext(AuthContext);
    console.log("user info:", user)

    const handleSignOut = () => {
        signoutUserFunc()
            .then(() => {
                toast.success("Signout successful");
                setUser(null);
            })
            .catch((e) => toast.error(e.message));
    };

    return (
        <div className="flex justify-between items-center h-20 p-4 shadow-md border-b">
            <h2 className="font-bold text-2xl">GameHub</h2>

            <div className="flex gap-6">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive ? "text-blue-400 font-bold" : "hover:text-blue-300"
                    }
                >
                    Home
                </NavLink>
                <NavLink
                    to="/GamesList"
                    className={({ isActive }) =>
                        isActive ? "text-blue-400 font-bold" : "hover:text-blue-300"
                    }
                >
                    Game List
                </NavLink>
            </div>

            {user ? (
                <div className="relative">
                    <button
                        className="btn"
                        popoverTarget="popover-1"
                        style={{ anchorName: "--anchor-1" }}
                    >
                        <img
                            src={user.photoURL || "https://via.placeholder.com/88"}
                            alt="User"
                            className="w-10 h-10 rounded-full object-cover border"
                        />
                        

                    </button>

                    <div
                        className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm p-2"
                        popover="auto"
                        id="popover-1"
                        style={{ positionAnchor: "--anchor-1" }}
                    >
                        <p>{user.email}</p>
                        <h2>{user.displayName || "User"}</h2>


                        <button
                            onClick={handleSignOut}
                            className="border-2 px-4 py-1 rounded-lg text-indigo-600 hover:bg-indigo-50"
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


