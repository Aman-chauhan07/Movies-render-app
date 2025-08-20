// src/api/moviesApi.js
const API_KEY = "YOUR_API_KEY";   // replace with your real key
const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchPopularMovies() {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
  if (!res.ok) throw new Error("Failed to fetch movies");
  return res.json();
}
