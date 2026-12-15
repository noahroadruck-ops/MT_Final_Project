const movieForm = document.querySelector("#movie-form");
const movieTitleInput = document.querySelector("#movie-title");
const movieGenreInput = document.querySelector("#movie-genre");
const movieList = document.querySelector("#movie-list");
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

function showRequestError(error) {
  console.error(error);
  window.alert(error.message || "Something went wrong. Please try again.");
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
    } catch (error) {
      ratingSelect.value = String(previousValue);
      showRequestError(error);
    }
  });

  deleteButton.addEventListener("click", async () => {
    try {
      await requestMoviesApi(`/api/movies/${movie._id}`, { method: "DELETE" });
      movies = movies.filter((savedMovie) => savedMovie._id !== movie._id);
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

function renderMovies() {
  if (movies.length === 0) {
    showMovieListMessage("No movies added yet.");
    return;
  }
  movieList.replaceChildren(...movies.map(createMovieItem));
}

// Load saved movies when the page opens or refreshes.
async function loadMovies() {
  try {
    movies = await requestMoviesApi("/api/movies");
    renderMovies();
  } catch (error) {
    console.error(error);
    showMovieListMessage("Could not load movies. Please refresh to try again.");
  }
}

movieForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = movieTitleInput.value.trim();
  const genre = movieGenreInput.value.trim();

  if (!title || !genre) {
    window.alert("Please enter both a movie title and genre.");
    return;
  }

  try {
    const movie = await requestMoviesApi("/api/movies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, genre }),
    });
    movies.push(movie);
    renderMovies();
    movieForm.reset();
    movieTitleInput.focus();
  } catch (error) {
    showRequestError(error);
  }
});

loadMovies();