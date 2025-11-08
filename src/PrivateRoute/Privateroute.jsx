

import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';
import { Navigate, useLocation } from 'react-router-dom';
import { ClimbingBoxLoader } from 'react-spinners';

const Privateroute = ({ children }) => {
    const { user, loading } = useContext(AuthContext); // 
    const location = useLocation();
    console.log(location);

    if (loading) {
        return (
            <div className='h-[67vh] flex items-center justify-center'>
                <ClimbingBoxLoader color='#e74c3c' />
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/signin" state={{ from: location.pathname }} replace />;
    }

    return children;
};

export default Privateroute;
