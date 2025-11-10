import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BannerSlider from "./BannerSlider";
import { motion } from "framer-motion";




const HomePageMain = () => {
    const [games, setGames] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("/games.json")
            .then((res) => res.json())
            .then((data) => setGames(data.slice(0, 3)))
            .catch((err) => console.error(err));
    }, []);

    return (
        <div>

            {/* Banner Section */}
            <section className="my-10 px-3 sm:px-6 lg:px-10">


                {/* <h2 className="text-3xl font-bold text-center mb-5"> Featured Games</h2> */}

                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <BannerSlider />
                </motion.div>




            </section>

            {/* Popular Games Section */}
            <section className="my-10 text-center px-3 sm:px-6 lg:px-10">
                <h3 className="text-3xl font-bold mb-10 ">Popular Games</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {games.map((game) => (

                        <motion.div
                            key={game.id}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: game.id * 0.2 }} // stagger effect
                            className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300"
                        >
                            {/* game content */}
                            <div
                                key={game.id}
                                className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl 
                            transition-all duration-300"
                                onClick={() => navigate(`/PopularGameDetails/${game.id}`)}
                            >
                                <img
                                    src={game.coverPhoto}
                                    alt={game.title}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-4">
                                    <h4 className="text-lg font-semibold">{game.title}</h4>
                                    <p className="text-sm text-gray-500 mb-2">{game.category}</p>
                                    <p className="text-gray-700 text-sm mb-3 line-clamp-3">
                                        {game.description}
                                    </p>
                                    <p className="font-medium text-yellow-500 mb-3">Rattings: {game.ratings}</p>

                                </div>
                            </div>
                        </motion.div>


                    ))}
                </div>

                {/* Show All Button */}

                <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6 items-center">

                    <button
                        onClick={() => navigate("/GamesList")}
                        className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition w-48"
                    >
                        Show All Games
                    </button>

                    <button
                        onClick={() => navigate("/top-rated")}
                        className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 transition w-48"
                    >
                        Top Rated Games
                    </button>
                </div>



            </section>

            {/* Newsletter Section */}
            <section className="my-10 text-center bg-gray-100 py-6">
                <h3 className="text-2xl font-semibold mb-3">Subscribe to our Newsletter</h3>
                <p className="mb-5 text-sm sm:text-base leading-relaxed ">“To get the latest game updates, exclusive offers,
                    and exciting news straight to your inbox.<br></br> Stay ahead and never
                    miss out on new releases and promotions!”</p>
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="border px-3 py-2 rounded w-64 mr-2 mb-2"
                />
                <button className="bg-blue-500 text-white px-4 py-2 rounded">Subscribe</button>
            </section>
        </div>
    );
};

export default HomePageMain;
