const movieForm = document.querySelector("#movie-form");
const movieTitleInput = document.querySelector("#movie-title");
const movieGenreInput = document.querySelector("#movie-genre");
const movieList = document.querySelector("#movie-list");
const movieSearchInput = document.querySelector("#movie-search");
const movieFilterSelect = document.querySelector("#movie-filter");
const totalCount = document.querySelector("#total-count");
const watchedCount = document.querySelector("#watched-count");
const unwatchedCount = document.querySelector("#unwatched-count");
const appMessage = document.querySelector("#app-message");
let movies = [];

// Send a request to the movie API and show server errors clearly.
async function requestMoviesApi(path, options = {}) {
  const response = await fetch(path, options);
  if (response.status === 204) {
    return null;
  }

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "The request failed.");
  }
  return result;
}

function showMovieListMessage(message) {
  const messageItem = document.createElement("li");
  messageItem.className = "list-group-item text-secondary";
  messageItem.textContent = message;
  movieList.replaceChildren(messageItem);
}

function showAppMessage(message) {
  appMessage.className = "alert alert-danger mb-4";
  appMessage.textContent = message;
}

function showRequestError(error) {
  console.error(error);
  showAppMessage(error.message || "Something went wrong. Please try again.");
}

function clearAppMessage() {
  appMessage.className = "alert d-none mb-4";
  appMessage.textContent = "";
}

// Build one movie row, including its watched, rating, and delete controls.
function createMovieItem(movie) {
  const movieItem = document.createElement("li");
  movieItem.className = "list-group-item";

  const row = document.createElement("div");
  row.className =
    "d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3";

  const details = document.createElement("div");
  details.className = "movie-details";

  const movieName = document.createElement("h3");
  movieName.className = "h6 mb-1";
  movieName.textContent = movie.title;

  const movieGenre = document.createElement("p");
  movieGenre.className = "text-secondary mb-0";
  movieGenre.textContent = movie.genre;

  const controls = document.createElement("div");
  controls.className = "d-flex flex-wrap align-items-center gap-2";

  const watchedLabel = document.createElement("label");
  watchedLabel.className = "form-check d-flex align-items-center gap-2 mb-0";
  const watchedCheckbox = document.createElement("input");
  watchedCheckbox.type = "checkbox";
  watchedCheckbox.className = "form-check-input mt-0";
  watchedCheckbox.checked = movie.watched;
  const watchedText = document.createElement("span");
  watchedText.className = "small";
  watchedText.textContent = "Watched";
  watchedLabel.append(watchedCheckbox, watchedText);

  const ratingSelect = document.createElement("select");
  ratingSelect.className = "form-select form-select-sm";
  ratingSelect.setAttribute("aria-label", `Rating for ${movie.title}`);

  const unratedOption = document.createElement("option");
  unratedOption.value = "0";
  unratedOption.textContent = "Rating";
  ratingSelect.append(unratedOption);
  for (let rating = 1; rating <= 5; rating += 1) {
    const option = document.createElement("option");
    option.value = String(rating);
    option.textContent = `${rating} / 5`;
    ratingSelect.append(option);
  }
  ratingSelect.value = String(movie.rating);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "btn btn-outline-danger btn-sm";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", `Delete ${movie.title}`);

  watchedCheckbox.addEventListener("change", async () => {
    const previousValue = movie.watched;
    try {
      const updatedMovie = await requestMoviesApi(`/api/movies/${movie._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ watched: watchedCheckbox.checked }),
      });
      movie.watched = updatedMovie.watched;
      clearAppMessage();
      renderMovies();
    } catch (error) {
      watchedCheckbox.checked = previousValue;
      showRequestError(error);
    }
  });

  ratingSelect.addEventListener("change", async () => {
    const previousValue = movie.rating;
    try {
      const updatedMovie = await requestMoviesApi(`/api/movies/${movie._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: Number(ratingSelect.value) }),
      });
      movie.rating = updatedMovie.rating;
      clearAppMessage();
      renderMovies();
    } catch (error) {
      ratingSelect.value = String(previousValue);
      showRequestError(error);
    }
  });

  deleteButton.addEventListener("click", async () => {
    try {
      await requestMoviesApi(`/api/movies/${movie._id}`, { method: "DELETE" });
      movies = movies.filter((savedMovie) => savedMovie._id !== movie._id);
      clearAppMessage();
      renderMovies();
    } catch (error) {
      showRequestError(error);
    }
  });

  details.append(movieName, movieGenre);
  controls.append(watchedLabel, ratingSelect, deleteButton);
  row.append(details, controls);
  movieItem.append(row);
  return movieItem;
}

// AI-generated section: calculate live counts and apply title search/status filters.
function renderMovies() {
  const watchedMovies = movies.filter((movie) => movie.watched).length;
  totalCount.textContent = String(movies.length);
  watchedCount.textContent = String(watchedMovies);
  unwatchedCount.textContent = String(movies.length - watchedMovies);

  if (movies.length === 0) {
    showMovieListMessage("No movies added yet.");
    return;
  }

  const searchTerm = movieSearchInput.value.trim().toLowerCase();
  const selectedFilter = movieFilterSelect.value;
  const visibleMovies = movies.filter((movie) => {
    const matchesTitle = movie.title.toLowerCase().includes(searchTerm);
    const matchesStatus =
      selectedFilter === "all" ||
      (selectedFilter === "watched" && movie.watched) ||
      (selectedFilter === "unwatched" && !movie.watched);
    return matchesTitle && matchesStatus;
  });

  if (visibleMovies.length === 0) {
    showMovieListMessage("No movies match your search and filter.");
    return;
  }
  movieList.replaceChildren(...visibleMovies.map(createMovieItem));
}

// Load saved movies when the page opens or refreshes.
async function loadMovies() {
  try {
    movies = await requestMoviesApi("/api/movies");
    renderMovies();
  } catch (error) {
    showRequestError(error);
    showMovieListMessage("Could not load movies. Please refresh to try again.");
  }
}

movieSearchInput.addEventListener("input", renderMovies);
movieFilterSelect.addEventListener("change", renderMovies);

movieForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = movieTitleInput.value.trim();
  const genre = movieGenreInput.value.trim();

  if (!title || !genre) {
    showAppMessage("Please enter both a movie title and genre.");
    return;
  }

  try {
    const movie = await requestMoviesApi("/api/movies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, genre }),
    });
    movies.push(movie);
    movieForm.reset();
    clearAppMessage();
    renderMovies();
    movieTitleInput.focus();
  } catch (error) {
    showRequestError(error);
  }
});

loadMovies();