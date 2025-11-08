


import React, { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import {
    GoogleAuthProvider,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    sendPasswordResetEmail,
    signOut,
    updateProfile,
    sendEmailVerification,
    onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../firebase/firebase.config";

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    //  Track logged-in user automatically
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
            console.log("Auth changed:", currentUser);
        });
        return () => unsubscribe();
    }, []);

    //  Create account
    const createUserEmailAndPasswordFunc = (email, password) =>
        createUserWithEmailAndPassword(auth, email, password);

    //  Email/Password login
    const signInWithEmailAndPasswordFunc = (email, password) =>
        signInWithEmailAndPassword(auth, email, password);

    //  Google login
    const signInWithGoogleFunc = () =>
        signInWithPopup(auth, googleProvider);

    //  Logout
    const signoutUserFunc = () => signOut(auth);

    //  Password reset
    const sendPasswordResetEmailFunc = (email) =>
        sendPasswordResetEmail(auth, email);

    //  Email verification
    const sendEmailVerificationFunc = () =>
        sendEmailVerification(auth.currentUser);

    //  Update user profile
    const updateProfileFunc = (displayName, photoURL) =>
        updateProfile(auth.currentUser, { displayName, photoURL });
    

    const authInfo = {
        user,
        setUser,
        loading,
        createUserEmailAndPasswordFunc,
        signInWithEmailAndPasswordFunc,
        signInWithGoogleFunc,
        signoutUserFunc,
        sendPasswordResetEmailFunc,
        sendEmailVerificationFunc,
        updateProfileFunc,
        loading,
        setLoading,
    };


    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currUser) => {
            console.log(user)
            setUser(currUser)
        })
        return () => {
            unsubscribe();
        }
    }, []);


    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
