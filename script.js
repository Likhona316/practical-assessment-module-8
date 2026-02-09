const apiUrl =
  "https://api.themoviedb.org/3/movie/popular?api_key=15d2ea6d0dc1d476efbca3eba2b9bbfb&page=1";

const loadingDiv = document.getElementById("loading");
const movieContainer = document.getElementById("movie-container");

// Fetch popular movies
async function fetchMovies() {
  try {
    loadingDiv.style.display = "block";

    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error("Failed to fetch movie data");
    }

    const data = await response.json();
    displayMovies(data.results);

  } catch (error) {
    movieContainer.innerHTML = "<p>Error loading movie data.</p>";
  } finally {
    loadingDiv.style.display = "none";
  }
}

// Display multiple movies
function displayMovies(movies) {
  movieContainer.innerHTML = "";

  movies.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
      <h2>${movie.title}</h2>
      <p><strong>Release Date:</strong> ${movie.release_date}</p>
      <p><strong>Rating:</strong> ${movie.vote_average}</p>
      <p>${movie.overview}</p>
    `;

    movieContainer.appendChild(card);
  });
}

// Load movies on page load
fetchMovies();
