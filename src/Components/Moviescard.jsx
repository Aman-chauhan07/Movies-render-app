import React, { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext.jsx";

function Moviescard({ movie }) {
  const { favorites, addFavorite, removeFavorite } = useContext(FavoritesContext);

  const isFav = favorites.some((m) => m.url === movie.url);

  function heartClicked() {
    if (isFav) removeFavorite(movie);
    else addFavorite(movie);
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={movie.url} alt={movie.name} />
      </div>
      <button 
        className={`heart-btn ${isFav ? "active" : ""}`} 
        onClick={heartClicked}
      >
        ♥
      </button>
      <div className="movie-info">
        <h2>{movie.name}</h2>
        <p>{movie.release_date}</p>
      </div>
    </div>
  );
}

export default Moviescard;
