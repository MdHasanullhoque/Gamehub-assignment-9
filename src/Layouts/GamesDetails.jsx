import React, { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";

const GamesDetails = () => {
    const { id } = useParams(); 
    const [game, setGame] = useState(null);

    useEffect(() => {
        fetch("/games.json")
            .then((res) => res.json())
            .then((data) => {
                const selectedGame = data.find((g) => g.id === id);
                setGame(selectedGame);
            })
            .catch((err) => console.error(err));
    }, [id]);

    if (!game) return <p className="text-center mt-10">Loading...</p>;

    return (

        <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.3 }}>

            <div className="min-h-screen bg-gray-100 py-10 px-4 max-w-4xl mx-auto text-left ">
                <h1 className="text-3xl font-bold mb-5">{game.title}</h1>
                <img
                    src={game.coverPhoto}
                    alt={game.title}
                    className="w-full h-64 object-cover rounded-lg mb-5"
                />
                <p className="text-gray-700 mb-3">
                    <strong>Category:</strong> {game.category}
                </p>
                <p className="text-gray-700 mb-3">{game.description}</p>
                <p className="font-medium text-yellow-500 mb-3">Ratings: {game.ratings}</p>

                <button className="btn btn-primary">Click to Install</button>

            </div>

        </motion.div>


    );
};

export default GamesDetails;
