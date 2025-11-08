import React, { useEffect, useState } from "react";

const TopRatedGames = () => {
  const [games, setGames] = useState([]);

  useEffect(() => {
    fetch("/games.json")
      .then(res => res.json())
      .then(data => {
        const topRated = data.sort((a,b) => b.ratings - a.ratings).slice(0,5);
        setGames(topRated);
      });
  }, []);


  //additonal routes
  return (
    <div className="max-w-6xl mx-auto my-10">
      <h2 className="text-3xl font-bold mb-5">Top Rated Games</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6">
        {games.map(game => (
          <div key={game.id} className="bg-white shadow-lg rounded-lg p-4">
            <img src={game.coverPhoto} alt={game.title} className="w-full h-48 object-cover rounded mb-3" />
            <h3 className="font-semibold text-lg">{game.title}</h3>
            <p className="text-yellow-500 font-medium">Ratings: {game.ratings}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopRatedGames;
