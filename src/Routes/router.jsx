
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
import MyProfile from "../Layouts/MyProfile";
import UpdateProfile from "../Layouts/UpdateProfile";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
        children: [
            { index: true, element: <HomePageMain /> },
            {
                path: "/GamesList",
                element: (
                    <Privateroute>
                        <GamesList />
                    </Privateroute>
                ),
            },
            { path: "/GamesDetails/:id", element: <GamesDetails /> },
            { path: "/PopularGameDetails/:id", element: <PopularGameDetails /> },
            { path: "/top-rated", element: <TopRatedGames /> },
            {
                path: "/my-profile",
                element: (
                    <Privateroute>
                        <MyProfile />
                    </Privateroute>
                ),
            },
            {
                path: "/update-profile",
                element: (
                    <Privateroute>
                        <UpdateProfile />
                    </Privateroute>
                ),
            },
        ],
    },

    //  routes
    { path: "/signup", element: <SignUp /> },
    { path: "/signin", element: <Signin /> },

    // 404 route
    { path: "/*", element: <NotFound /> },
]);

export default router;
