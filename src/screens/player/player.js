import React, { useEffect, useState } from "react";
import "./player.css";

export default function Player() {
  const [playlistTracks, setPlaylistTracks] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);

  // ✅ Replace this with your RapidAPI key or use environment variable
  const API_KEY = "a66d381677mshca475920377911bp152dbajsnde5e2a37d31c";

  useEffect(() => {
    async function fetchPlaylist() {
      const url = "https://deezerdevs-deezer.p.rapidapi.com/search?q=party"; 
      // you can change 'party' to 'pop', 'lofi', etc.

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
        setPlaylistTracks(result.data || []);
      } catch (error) {
        console.error("Error fetching playlist:", error);
      }
    }

    fetchPlaylist();
  }, []);

  return (
    <div className="player-page">
      <h2>🔥 Featured Playlist</h2>

      <div className="playlist-grid">
        {playlistTracks.map((track) => (
          <div
            key={track.id}
            className="track-card"
            onClick={() => setCurrentTrack(track)}
          >
            <img src={track.album.cover_medium} alt={track.title} />
            <p className="track-title">{track.title}</p>
            <small>{track.artist.name}</small>
          </div>
        ))}
      </div>

      {currentTrack && (
        <div className="audio-player">
          <h3>Now Playing: {currentTrack.title}</h3>
          <audio controls autoPlay src={currentTrack.preview}>
            Your browser does not support the audio element.
          </audio>
        </div>
      )}
    </div>
  );
}
