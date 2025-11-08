


import React, { useContext, useRef, useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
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
        user: currentUser // 
    } = useContext(AuthContext);

    const location = useLocation();
    const from = location.state?.from || "/";
    const navigate = useNavigate();
    const emailRef = useRef(null);

    // 
    useEffect(() => {
        if (currentUser) {
            navigate("/");
        }
    }, [currentUser, navigate]);

    const handleSignin = (e) => {
        e.preventDefault();
        const email = e.target.email?.value.trim();
        const password = e.target.password?.value.trim();

        if (!email || !password) {
            toast.error("Please fill all fields");
            return;
        }

        signInWithEmailAndPasswordFunc(email, password)
            .then((res) => {
                setUser(res.user);
                toast.success("Signin successful");
                navigate(from);
            })
            .catch((e) => {
                if (e.code === "auth/invalid-credential") {
                    toast.error("Invalid email or password");
                } else {
                    toast.error(e.message);
                }
            });
    };

    const handleGoogleSignin = () => {
        signInWithGoogleFunc()
            .then((res) => {
                setUser(res.user);
                toast.success("Signin successful");
                navigate(from);
            })
            .catch((e) => toast.error(e.message));
    };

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

                <form onSubmit={handleSignin}>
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

                    <button
                        type="button"
                        onClick={handleForgetPassword}
                        className="hover:underline flex text-left mb-2 text-sm text-indigo-600"
                    >
                        Forgot Password?
                    </button>

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-medium"
                    >
                        Sign in
                    </button>
                </form>

                <div className="flex items-center my-6">
                    <div className="flex-grow h-px bg-gray-300"></div>
                    <span className="mx-4 text-gray-500 font-medium">or</span>
                    <div className="flex-grow h-px bg-gray-300"></div>
                </div>

                <button
                    onClick={handleGoogleSignin}
                    className="cursor-pointer w-full flex items-center justify-center gap-2 border bg-white text-black border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition"
                >
                    Continue with Google
                </button>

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
