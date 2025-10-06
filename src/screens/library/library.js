import React, { useEffect, useState } from "react";
import "./library.css";

export default function Library() {
  const [libraryTracks, setLibraryTracks] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const API_KEY = "a66d381677mshca475920377911bp152dbajsnde5e2a37d31c";

  useEffect(() => {
    // Load favorites from localStorage on mount
    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(storedFavorites);

    // Fetch library tracks
    async function fetchLibrary() {
      const url = "https://deezerdevs-deezer.p.rapidapi.com/search?q=chill";
      const options = {
        method: "GET",
        headers: {
          "x-rapidapi-key": API_KEY,
          "x-rapidapi-host": "deezerdevs-deezer.p.rapidapi.com",
        },
      };

      try {
        const response = await fetch(url, options);
        const result = await response.json();
        setLibraryTracks(result.data || []);
      } catch (error) {
        console.error("Error fetching library:", error);
      }
    }

    fetchLibrary();
  }, []);

  // Toggle favorite song
  const toggleFavorite = (track, e) => {
    e.stopPropagation(); // Prevent playing track when clicking heart

    let updatedFavorites;
    if (favorites.some((t) => t.id === track.id)) {
      updatedFavorites = favorites.filter((t) => t.id !== track.id);
    } else {
      updatedFavorites = [...favorites, track];
    }

    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  return (
    <div className="library-container">
      <h2>🎵 Your Music Library</h2>

      <div className="grid">
        {libraryTracks.map((track) => (
          <div
            key={track.id}
            className="song-card"
            onClick={() => setCurrentTrack(track)}
          >
            <img src={track.album.cover_medium} alt={track.title} />
            <p>{track.title}</p>
            <small>{track.artist.name}</small>

            <span
              className={`favorite-icon ${
                favorites.some((t) => t.id === track.id) ? "favorited" : ""
              }`}
              onClick={(e) => toggleFavorite(track, e)}
            >
              {favorites.some((t) => t.id === track.id) ? "❤️" : "🤍"}
            </span>
          </div>
        ))}
      </div>

      {currentTrack && (
        <div className="player">
          <h3>Now Playing: {currentTrack.title}</h3>
          <audio controls autoPlay src={currentTrack.preview}>
            Your browser does not support the audio element.
          </audio>
        </div>
      )}
    </div>
  );
}
