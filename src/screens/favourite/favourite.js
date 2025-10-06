import React, { useEffect, useState } from "react";
import "./favourite.css";

export default function Favourite() {
  const [favoriteTracks, setFavoriteTracks] = useState([]);

  useEffect(() => {
    // Load favorites from localStorage on mount
    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavoriteTracks(storedFavorites);
  }, []);

  const removeFavorite = (trackId) => {
    const updatedFavorites = favoriteTracks.filter((track) => track.id !== trackId);
    setFavoriteTracks(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  return (
    <div className="favourite-container">
      <h2>❤️ Your Favourite Songs</h2>

      {favoriteTracks.length === 0 ? (
        <p>No favorite songs yet. Add some from your library!</p>
      ) : (
        <div className="grid">
          {favoriteTracks.map((track) => (
            <div key={track.id} className="song-card">
              <img src={track.album.cover_medium} alt={track.title} />
              <p>{track.title}</p>
              <small>{track.artist.name}</small>
              
              {/* Remove from favorites button */}
              <span
                className="favorite-icon favorited"
                onClick={() => removeFavorite(track.id)}
              >
                ❌
              </span>

              <audio controls src={track.preview}></audio>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
