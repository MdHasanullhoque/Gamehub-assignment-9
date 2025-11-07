import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import React, { useContext, useState } from 'react';
import { Link } from "react-router-dom";
import { auth } from '../firebase/firebase.config';
import { toast } from "react-toastify";
import { IoEyeOutline } from "react-icons/io5";
import { FaEyeSlash } from "react-icons/fa";
import { AuthContext } from '../Context/AuthContext';
import { sendEmailVerification } from "firebase/auth";

const SignUp = () => {
    const [show, setShow] = useState(false);
    const { createUserEmailAndPasswordFunc,
        updateProfileFunc,
        sendEmailVerificationFunc,
    } = useContext(AuthContext)

    const handleSignup = (e) => {
        e.preventDefault();
        const displayName = e.target.name.value;
        const photoURL = e.target.photo.value;
        const email = e.target.email.value;
        const password = e.target.password.value;



        console.log("signup enter", { displayName, photoURL, email, password });


        console.log(password.length);
        if (password.length < 6) {
            toast.error("Password should be at least 6 digit")
            return;
        }

        // const regExp = /^(?=.{8,}$)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+={}[\]|\\:;"'<>,.?/~`]).+$/;
        // if (!regExp.test(password)) {
        //     toast.error(
        //         "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character."

        //     )
        // }
        // createUserWithEmailAndPassword(auth, email, password)
        createUserEmailAndPasswordFunc(email, password)
            .then((res) => {

                updateProfileFunc(displayName, photoURL,)

                // .then((res) => {
                //     console.log(res);
                //     toast.success("SignUp Successful")
                // })
                //     .catch((e) => {
                //         toast.error(e.message)
                //     })

                // console.log(res);

                // 
                sendEmailVerificationFunc()

                    .then(() =>
                        toast.success("Verification email sent! Please check your inbox."))
                    .catch((e) => toast.error("Failed to send verification: " + e.message));



                toast.success("SignUp Successful");
            })
            .catch((e) => {
                toast.error(e.message);
            });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
                <h2 className="text-2xl font-semibold text-center mb-6 text-indigo-600">
                    Sign Up
                </h2>

                <form onSubmit={handleSignup}>

                    <div className="mb-4">
                        <label className="block text-gray-700 mb-1 font-medium text-left">
                            Name
                        </label>
                        <input
                            name="name"
                            type="text"
                            placeholder="Your Name"
                            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 mb-1 font-medium text-left">
                            Photo
                        </label>
                        <input
                            name="photo"
                            type="text"
                            placeholder="Your photo url here"
                            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 mb-1 font-medium text-left">
                            Email
                        </label>
                        <input
                            name="email"
                            type="email"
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

                        <span onClick={() => setShow(!show)} className='absolute right-[8px] top-[40px] cursor-pointer z-50'>

                            {show ? <IoEyeOutline /> : <FaEyeSlash />}
                        </span>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-medium"
                    >
                        Sign Up
                    </button>

                    <div className="flex items-center my-6">
                        <div className="flex-grow h-px bg-gray-300"></div>
                        <span className="mx-4 text-gray-500 font-medium">or</span>
                        <div className="flex-grow h-px bg-gray-300"></div>
                    </div>

                    <button
                        type="button"
                        className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition"
                    >
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
                            alt="Google"
                            className="w-5 h-5"
                        />
                        Continue with Google
                    </button>
                </form>

                <p className="text-sm text-gray-500 mt-4 text-center">
                    Already have an account?{" "}
                    <Link to="/signin" className="text-indigo-600 hover:underline">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default SignUp;
