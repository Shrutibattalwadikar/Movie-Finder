import React, { useState } from "react";
import "../App.css";

function MovieSearch() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const API_KEY = "thewdb"; // Demo key

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) {
      alert("Please enter a movie name!");
      return;
    }
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
      );
      const data = await response.json();

      if (data.Response === "True") {
        const detailedMovies = await Promise.all(
          data.Search.map(async (movie) => {
            const res = await fetch(
              `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}&plot=short`
            );
            const movieData = await res.json();
            // Ensure poster exists
            if (!movieData.Poster || movieData.Poster === "N/A") {
              movieData.Poster = "https://via.placeholder.com/150?text=No+Image";
            }
            return movieData;
          })
        );
        setMovies(detailedMovies);
        setError("");
      } else {
        setMovies([]);
        setError(data.Error);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch movies");
    }
  };

  return (
    <div className="container">
      <h2>Movie Search</h2>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter movie name..."
          value={query}
          onChange={handleChange}
        />
        <button type="submit">Search</button>
      </form>

      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

      <div className="movie-list">
        {movies.map((movie) => (
          <div key={movie.imdbID} className="movie-card">
            <img src={movie.Poster} alt={movie.Title} />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
            <p>{movie.Type}</p>
            <div className="details">
              <p><strong>Genre:</strong> {movie.Genre}</p>
              <p><strong>Director:</strong> {movie.Director}</p>
              <p><strong>Actors:</strong> {movie.Actors}</p>
              <p><strong>Plot:</strong> {movie.Plot}</p>
              <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieSearch;
