// import React, { useContext, useRef, useState } from 'react';
// import { Link } from "react-router-dom";
// import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
// import { GoogleAuthProvider, ProviderId, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
// import { auth } from '../firebase/firebase.config';
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { AuthContext } from '../Context/AuthContext';




// const Signin = () => {
//     const [user, setUser] = useState(null)
//     const [show, setShow] = useState(false);

//     // const {
//     //     signInWithEmailAndPasswordFunc,
//     //     signInWithEmailFunc,
//     //     sendPasswordResetEmail,
//     // } = useContext(AuthContext)
//     const {
//         signInWithEmailAndPasswordFunc,
//         signInWithGoogleFunc,
//         sendPasswordResetEmailFunc,
//         signoutUserFunc
//     } = useContext(AuthContext);


//     // const [email, setEmail] = useState(null)
//     const emailRef = useRef(null)
//     const handleSignin = (e) => {
//         e.preventDefault();
//         const email = e.target.email?.value;
//         const password = e.target.password?.value;
//         console.log("Email:", email, "Password:", password);


//         signInWithEmailAndPasswordFunc(email, password)

//             .then((res) => {
//                 // if(!res.user?.emailVarified){
//                 //     toast.error("your email is not varified")
//                 //     return;
//                 // }
//                 console.log(res)
//                 setUser(res.user)
//                 toast.success("Signin successful");
//             })
//             .catch((e) => {
//                 console.log(e)
//                 console.log(e.code);
//                 if (e.code == "auth/email-already-in-use") {
//                     toast.error("User already exist in database");
//                 }
//                 else {
//                     toast.error(e.message);
//                     <ToastContainer position="top-right" />
//                 }


//             });


//     }
//     console.log(user)


//     const handleGoogleSignin = () => {
//         signInWithEmailFunc()
//             .then((res) => {
//                 console.log(res)
//                 setUser(res.user)
//                 toast.success("Signin successful");
//             })
//             .catch((e) => {
//                 toast.error(e.message);
//                 <ToastContainer position="top-right" />

//             });
//     };



//     const handleSignOut = () => {
//         signoutUserFunc()
//             .then(() => {
//                 toast.success("signOut successful")
//                 setUser(null)
//             }).catch((e) => {
//                 toast.error(e.message)
//             })

//     }
//     // const handleForgetPassword = () => {
//     //     const email = emailRef.current.value;

//     //     sendPasswordResetEmail(auth, email).then(res => {
//     //         console.log(res)
//     //         toast.success("Check your email to reset password")
//     //     }).catch(e => {
//     //         toast.error(e.message)
//     //     })
//     // }

//     //    forget password

//     const handleForgetPassword = () => {
//         const email = emailRef.current.value.trim();
//         if (!email) return toast.error("Enter your email first");

//         sendPasswordResetEmail(email)
//             .then(() =>
//                 toast.success("Reset link sent! Check inbox/spam"))
//             .catch((e) =>
//                 toast.error(e.message));
//     };








//     return (
//         <div className="min-h-screen flex items-center justify-center bg-gray-100">
//             <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
//                 <h2 className="text-2xl font-semibold text-center mb-6 text-indigo-600">
//                     Sign in
//                 </h2>

//                 {user ? (
//                     <div className='text-center space-y-3'>
//                         <img
//                             src={user?.photoURL || "https://placekitten.com/40/40"}
//                             alt=""
//                             className="w-32 h-32 rounded-full mx-auto"
//                         />

//                         <p>{user.email}</p>
//                         <h2>{user.displayName || "User"}</h2>
//                         <button onClick={handleSignOut} className='border-2'>Sign Out</button>
//                     </div>) :
//                     <form onSubmit={handleSignin}>
//                         {/* Email */}
//                         <div className="mb-4 text-left">
//                             <label className="block text-gray-700 mb-1 font-medium">Email</label>
//                             <input
//                                 name="email"
//                                 type="email"
//                                 ref={emailRef}
//                                 // value={email}
//                                 // onChange={(e) => setEmail(e.target.value)}
//                                 placeholder="Enter your email"
//                                 className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                                 required
//                             />
//                         </div>

//                         {/* Password */}
//                         <div className="mb-4 relative">
//                             <label className="block text-gray-700 mb-1 font-medium text-left">Password</label>
//                             <input
//                                 name="password"
//                                 type={show ? "text" : "password"}
//                                 placeholder="Enter password"
//                                 className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                                 required
//                             />
//                             <span
//                                 onClick={() => setShow(!show)}
//                                 className="absolute right-[8px] top-[40px] cursor-pointer z-50  text-gray-500"
//                             >
//                                 {show ? <IoEyeOffOutline size={20} /> : <IoEyeOutline size={20} />}
//                             </span>
//                         </div>

//                         {/* forget paass */}
//                         <button className='hover:underline
//                          flex text-left mb-2 cursor-pointer'
//                             onClick={handleForgetPassword} type='button'>Forget Password?</button>

//                         {/* Submit Button */}
//                         <button
//                             type="submit"
//                             className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-medium"
//                         >
//                             Sign in
//                         </button>
//                     </form>}

//                 {/* Divider */}
//                 <div className="flex items-center my-6">
//                     <div className="flex-grow h-px bg-gray-300"></div>
//                     <span className="mx-4 text-gray-500 font-medium">or</span>
//                     <div className="flex-grow h-px bg-gray-300"></div>
//                 </div>

//                 {/* Google Button */}
//                 <button onClick={handleGoogleSignin} className="cursor-pointer w-full flex items-center justify-center gap-2 border bg-white text-black border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition">

//                     Continue with Google
//                 </button>

//                 {/* Signup Link */}
//                 <p className="text-sm text-gray-500 mt-4 text-center">
//                     Don't have an account?{" "}
//                     <Link to="/signup" className="text-indigo-600 hover:underline">
//                         Sign Up
//                     </Link>
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default Signin;


import React, { useContext, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthContext } from "../Context/AuthContext";

const Signin = () => {
    const [user, setUser] = useState(null);
    const [show, setShow] = useState(false);

    const {
        signInWithEmailAndPasswordFunc,
        signInWithGoogleFunc,
        sendPasswordResetEmailFunc,
        signoutUserFunc,
    } = useContext(AuthContext);

    const emailRef = useRef(null);

    // 🔹 Handle email/password login
    const handleSignin = (e) => {
        e.preventDefault();
        console.log("Signin function called ✅");
        const email = e.target.email?.value.trim();
        const password = e.target.password?.value.trim();

        if (!email || !password) {
            toast.error("Please fill all fields");
            return;
        }

        signInWithEmailAndPasswordFunc(email, password)
            .then((res) => {
                setUser(res.user);
                console.log("Firebase response:", res);
                toast.success("Signin successful");
            })
            .catch((e) => {
                console.log("Signin error:", e.code, e.message);
                if (e.code === "auth/invalid-credential") {
                    toast.error("Invalid email or password");
                } else {
                    toast.error(e.message);
                }
            });
    };

    // 🔹 Handle Google login
    const handleGoogleSignin = () => {
        signInWithGoogleFunc()
            .then((res) => {
                setUser(res.user);
                toast.success("Signin successful");
            })
            .catch((e) => toast.error(e.message));
    };

    // 🔹 Handle sign out
    const handleSignOut = () => {
        signoutUserFunc()
            .then(() => {
                toast.success("Signout successful");
                setUser(null);
            })
            .catch((e) => toast.error(e.message));
    };

    // 🔹 Handle forgot password
    const handleForgetPassword = () => {
        const email = emailRef.current.value.trim();
        if (!email) return toast.error("Enter your email first");

        sendPasswordResetEmailFunc(email)
            .then(() => toast.success("Reset link sent! Check inbox/spam"))
            .catch((e) => toast.error(e.message));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
                <h2 className="text-2xl font-semibold text-center mb-6 text-indigo-600">
                    Sign in
                </h2>

                {user ? (
                    <div className="text-center space-y-3">
                        <img
                            src={user?.photoURL || "https://placekitten.com/100/100"}
                            alt="user"
                            className="w-32 h-32 rounded-full mx-auto"
                        />
                        <p>{user.email}</p>
                        <h2>{user.displayName || "User"}</h2>
                        <button
                            onClick={handleSignOut}
                            className="border-2 px-4 py-1 rounded-lg text-indigo-600 hover:bg-indigo-50"
                        >
                            Sign Out
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSignin}>
                        {/* Email */}
                        <div className="mb-4 text-left">
                            <label className="block text-gray-700 mb-1 font-medium">
                                Email
                            </label>
                            <input
                                name="email"
                                type="email"
                                ref={emailRef}
                                placeholder="Enter your email"
                                className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div className="mb-4 relative">
                            <label className="block text-gray-700 mb-1 font-medium text-left">
                                Password
                            </label>
                            <input
                                name="password"
                                type={show ? "text" : "password"}
                                placeholder="Enter password"
                                className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                required
                            />
                            <span
                                onClick={() => setShow(!show)}
                                className="absolute right-[8px] top-[40px] cursor-pointer text-gray-500"
                            >
                                {show ? <IoEyeOffOutline size={20} /> : <IoEyeOutline size={20} />}
                            </span>
                        </div>

                        {/* Forget Password */}
                        <button
                            type="button"
                            onClick={handleForgetPassword}
                            className="hover:underline flex text-left mb-2 text-sm text-indigo-600"
                        >
                            Forgot Password?
                        </button>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-medium"
                        >
                            Sign in
                        </button>
                    </form>
                )}

                {/* Divider */}
                <div className="flex items-center my-6">
                    <div className="flex-grow h-px bg-gray-300"></div>
                    <span className="mx-4 text-gray-500 font-medium">or</span>
                    <div className="flex-grow h-px bg-gray-300"></div>
                </div>

                {/* Google Button */}
                <button
                    onClick={handleGoogleSignin}
                    className="cursor-pointer w-full flex items-center justify-center gap-2 border bg-white text-black border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition"
                >
                    Continue with Google
                </button>

                {/* Signup Link */}
                <p className="text-sm text-gray-500 mt-4 text-center">
                    Don't have an account?{" "}
                    <Link to="/signup" className="text-indigo-600 hover:underline">
                        Sign Up
                    </Link>
                </p>

                <ToastContainer position="top-right" />
            </div>
        </div>
    );
};

export default Signin;
