import React, { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import Moviescard from "../Components/Moviescard";
import { Link } from "react-router-dom";
import "./Favorites.css"; // create this CSS file

const Favorites = () => {
  const { favorites } = useContext(FavoritesContext);

  return (
    <div className="favorites-page">
      <h1 className="favorites-title">Favorites</h1>

      {favorites.length === 0 ? (
        <div className="empty-message">
          <p>No favorite movies yet 😢</p>
          <p>
            Go add some from <Link to="/" className="home-link">Home</Link>!
          </p>
        </div>
      ) : (
        <div className="movies-grid">
          {favorites.map((movie) => (
            <Moviescard key={movie.url} movie={movie} />
          ))}
        </div>
      )}

      <div className="back-button-container">
        <Link to="/">
          <button className="back-button">⬅ Back to Home</button>
        </Link>
      </div>
    </div>
  );
};

export default Favorites;
