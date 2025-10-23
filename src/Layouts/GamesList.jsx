import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ useNavigate import

export default function GamesList() {
    const [games, setGames] = useState([]);
    const navigate = useNavigate(); // ✅ hook

    useEffect(() => {
        fetch("/games.json")
            .then((res) => res.json())
            .then((data) => setGames(data))
            .catch((err) => console.error("Error loading games:", err));
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4">
            <h1 className="text-3xl font-bold text-center mb-10 text-indigo-600">
                Popular Mobile Games
            </h1>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {games.map((game) => (
                    <div
                        key={game.id}
                        className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300"
                    >
                        <img
                            src={game.coverPhoto}
                            alt={game.title}
                            className="w-full h-52 object-cover"
                        />

                        <div className="p-5 text-left">
                            <h2 className="text-xl font-semibold text-gray-800">
                                {game.title}
                            </h2>
                            <p className="text-sm text-gray-500 mb-2">{game.category}</p>
                            <p className="text-gray-700 text-sm mb-3 line-clamp-3">
                                {game.description}
                            </p>
                            <p className="font-medium text-yellow-500 mb-3">
                                Ratings: {game.ratings}
                            </p>

                            {/* ✅ Correct navigation */}
                            <button
                                onClick={() => navigate(`/GamesDetails/${game.id}`)}
                                className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                            >
                                Download
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
