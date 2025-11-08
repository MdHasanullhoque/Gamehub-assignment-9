
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const PopularGameDetails = () => {
    const { id } = useParams();
    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/games.json")
            .then((res) => res.json())
            .then((data) => {

                const foundGame = data.find((g) => g.id == id);
                setGame(foundGame || null);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <p className="text-center mt-10 text-lg font-medium">Loading...</p>;
    }

    if (!game) {
        return <p className="text-center mt-10 text-lg font-medium">Game not found</p>;
    }

    return (
        <div className="max-w-4xl mx-auto my-10 p-5 bg-white rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold mb-5">{game.title}</h2>
            <img
                src={game.coverPhoto}
                alt={game.title}
                className="w-full h-80 object-cover rounded-lg mb-5"
            />
            <p className="text-gray-700 mb-3">{game.description}</p>
            <p className="text-gray-500 mb-1">Category: {game.category}</p>
            <p className="text-yellow-500 font-semibold">Ratings: {game.ratings}</p>
        </div>
    );
};

export default PopularGameDetails;
