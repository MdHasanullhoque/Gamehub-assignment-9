import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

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
            <section className="my-10">
                <h2 className="text-3xl font-bold text-center mb-5"> Featured Games</h2>
                <div className="flex justify-center gap-5">
                    <img src="https://placehold.co/300x180?text=Game+Banner+1" alt="Banner 1" />
                    <img src="https://placehold.co/300x180?text=Game+Banner+2" alt="Banner 2" />
                    <img src="https://placehold.co/300x180?text=Game+Banner+3" alt="Banner 3" />
                </div>
            </section>

            {/* Popular Games Section */}
            <section className="my-10 text-center">
                <h3 className="text-3xl font-bold mb-10">Popular Games</h3>

                <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {games.map((game) => (
                        <div
                            key={game.id}
                            className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300"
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
                    ))}
                </div>

                {/* Show All Button */}
                <div className="mt-6">
                    <button
                        onClick={() => navigate("/GamesList")} 
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
                    >
                        Show All Games
                    </button>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="my-10 text-center bg-gray-100 py-6">
                <h3 className="text-2xl font-semibold mb-3">Subscribe to our Newsletter</h3>
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="border px-3 py-2 rounded w-64 mr-2"
                />
                <button className="bg-blue-500 text-white px-4 py-2 rounded">Subscribe</button>
            </section>
        </div>
    );
};

export default HomePageMain;
