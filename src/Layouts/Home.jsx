import React from 'react';
// import { Outlet } from 'react-router';
import { Outlet } from 'react-router-dom';

import Header from '../Components/header';
import Footer from '../Components/Footer';
import HomePageMain from './HomePageMain';

const Home = () => {
    return (

        <div>

            <Header />   




            <Outlet />  



            <Footer />    

        </div>
    );
};

export default Home;