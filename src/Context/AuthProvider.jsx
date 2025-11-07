// import React, { useState } from 'react';
// import { AuthContext } from './AuthContext';
// import { auth } from '../firebase/firebase.config';
// import { GoogleAuthProvider } from 'firebase/auth/web-extension';
// import { sendPasswordResetEmail, signOut } from 'firebase/auth';
// const googleProvider = new GoogleAuthProvider();
// const AuthProvider = ({ children }) => {
//     const [user, setUser] = useState(null);

//     const createUserEmailAndPasswordFunc = (email, password) => {
//         return createUserWithEmailAndPassword(auth, email, password)
//     }

//     const signInWithEmailAndPasswordFunc = (email, password) => {
//         return signInWithEmailAndPassword(auth, email, password)
//     }

//     const signInWithEmailFunc = () => {
//         return signInWithEmailFunc(auth, googleProvider)
//     }
//     const signoutUserFunc = () => {
//         return signOut(auth)
//     }
//     const sendPasswordResetEmailFunc = (email) => {
//         return sendPasswordResetEmail(auth, email)
//     }


//     const authInfo = {
//         user,
//         setUser,
//         createUserEmailAndPasswordFunc,
//         signInWithEmailAndPasswordFunc,
//         signInWithEmailFunc,
//         signoutUserFunc,
//         sendPasswordResetEmailFunc,
//     };
//     return <AuthContext value={authInfo}>{children}</AuthContext>
// };

// export default AuthProvider;

import React, { useState } from "react";
import { AuthContext } from "./AuthContext";
import {
    GoogleAuthProvider,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    sendPasswordResetEmail,
    signOut,
    updateProfile,
    sendEmailVerification
} from "firebase/auth";
import { auth } from "../firebase/firebase.config";

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const createUserEmailAndPasswordFunc = (email, password) =>
        createUserWithEmailAndPassword(auth, email, password);

    const signInWithEmailAndPasswordFunc = (email, password) =>
        signInWithEmailAndPassword(auth, email, password);

    const signInWithGoogleFunc = () =>
        signInWithPopup(auth, googleProvider);

    const signoutUserFunc = () =>
        signOut(auth);

    const sendPasswordResetEmailFunc = (email) =>
        sendPasswordResetEmail(auth, email);

    const sendEmailVerificationFunc = () =>
        sendEmailVerification(auth.currentUser);


    const updateProfileFunc = (displayName, photoURL) => {
        return updateProfile(auth.user, {
            displayName,
            photoURL,
        })
    }

    const authInfo = {
        user,
        setUser,
        createUserEmailAndPasswordFunc,
        signInWithEmailAndPasswordFunc,
        signInWithGoogleFunc,
        signoutUserFunc,
        sendPasswordResetEmailFunc,
        sendEmailVerificationFunc,
        updateProfileFunc,
    };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
