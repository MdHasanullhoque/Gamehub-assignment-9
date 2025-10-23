import { createBrowserRouter } from "react-router";
import Home from "../Layouts/Home";
import HomePageMain from "../Layouts/HomePageMain";
import GamesList from "../Layouts/GamesList";
import GamesDetails from "../Layouts/GamesDetails";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />, 
        children: [
            { index: true, element: <HomePageMain /> }, // homepage


            { path: "/GamesList", element: <GamesList /> },


            { path: "/GamesDetails/:id", element: <GamesDetails /> },


            { path: "/auth", element: <h2>Authentication Layout</h2> },


        ]
    },


    { path: "/*", element: <h2>Error 404</h2> } // unknown URL → homepage


]);

export default router;
