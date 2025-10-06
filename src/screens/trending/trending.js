
import React, { useEffect, useState } from "react";
import "./trending.css";

export default function Trending() {
  const [trendingTracks, setTrendingTracks] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);

  // ✅ Replace with your RapidAPI key or use env variable
  const API_KEY = "a66d381677mshca475920377911bp152dbajsnde5e2a37d31c";

  useEffect(() => {
    async function fetchTrending() {
      // You can use a keyword like "top hits" or "chart" to simulate trending tracks
      const url = "https://deezerdevs-deezer.p.rapidapi.com/search?q=top%20hits";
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
        setTrendingTracks(result.data || []);
      } catch (error) {
        console.error("Error fetching trending songs:", error);
      }
    }

    fetchTrending();
  }, []);

  return (
    <div className="trending-container">
      <h2>🔥 Trending Songs</h2>

      <div className="trending-grid">
        {trendingTracks.map((track) => (
          <div
            key={track.id}
            className="trending-card"
            onClick={() => setCurrentTrack(track)}
          >
            <img src={track.album.cover_medium} alt={track.title} />
            <p>{track.title}</p>
            <small>{track.artist.name}</small>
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
