import React, { useEffect, useState } from "react";
import "./feed.css";

export default function Feed() {
  const [feedItems, setFeedItems] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);

  // ✅ Replace this with your actual RapidAPI key or use .env variable
  const API_KEY = "a66d381677mshca475920377911bp152dbajsnde5e2a37d31c";

  useEffect(() => {
    async function fetchFeed() {
      // Simulate a "personalized feed" using a mixed query
      const url = "https://deezerdevs-deezer.p.rapidapi.com/search?q=new%20music";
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
        setFeedItems(result.data || []);
      } catch (error) {
        console.error("Error fetching feed:", error);
      }
    }

    fetchFeed();
  }, []);

  return (
    <div className="feed-container">
      <h2>📰 Your Music Feed</h2>

      <div className="feed-grid">
        {feedItems.map((item) => (
          <div
            key={item.id}
            className="feed-card"
            onClick={() => setCurrentTrack(item)}
          >
            <img src={item.album.cover_medium} alt={item.title} />
            <div className="feed-info">
              <p className="feed-title">{item.title}</p>
              <small>{item.artist.name}</small>
            </div>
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
