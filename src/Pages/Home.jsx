import React, { useEffect, useState } from "react";
import Moviescard from "../Components/Moviescard";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const response = await fetch("https://api.sampleapis.com/movies/action");
        const data = await response.json();
        setMovies(
          data.map((movie) => ({
            url: movie.posterURL || "https://via.placeholder.com/300x450",
            name: movie.title,
            release_date: movie.year,
          }))
        );
      } catch (err) {
        console.error("Failed to fetch movies:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  if (loading) return <p style={{ padding: "20px", color: "#fff" }}>Loading movies...</p>;
  if (movies.length === 0) return <p style={{ padding: "20px", color: "#fff" }}>No movies found 😢</p>;

  return (
    <div className="movies-grid">
      {movies.map((movie, index) => (
        <Moviescard key={index} movie={movie} />
      ))}
    </div>
  );
}

export default Home;
