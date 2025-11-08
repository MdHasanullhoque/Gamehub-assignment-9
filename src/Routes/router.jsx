import { createBrowserRouter } from "react-router";

import Home from "../Layouts/Home";
import HomePageMain from "../Layouts/HomePageMain";
import GamesList from "../Layouts/GamesList";
import GamesDetails from "../Layouts/GamesDetails";
import SignUp from "../Layouts/SignUp";
import Signin from "../Layouts/Signin";
import Privateroute from "../PrivateRoute/Privateroute";
import PopularGameDetails from "../Layouts/PopularGameDetails";
import NotFound from "../Layouts/NotFound";
import TopRatedGames from "../Layouts/TopRatedGames";
const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
        children: [
            {
                index: true,
                element: <HomePageMain />
            }, // homepage


            {
                path: "/GamesList",
                element:
                    (
                        <Privateroute>
                            <GamesList />
                        </Privateroute>
                    )
            },




            { path: "/GamesDetails/:id", element: <GamesDetails /> },

            { path: "/PopularGameDetails/:id", element: <PopularGameDetails /> },

            {
                path: "/top-rated",
                element: <TopRatedGames /> //additional routes
            },

            { path: "/signup", element: <SignUp /> },

            { path: "/signin", element: <Signin /> },



        ]
    },


    { path: "/*", element: <NotFound /> } // unknown URL → homepage


]);

export default router;



