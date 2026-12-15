const movieForm = document.querySelector("#movie-form");
const movieTitleInput = document.querySelector("#movie-title");
const movieGenreInput = document.querySelector("#movie-genre");
const movieList = document.querySelector("#movie-list");
const emptyMessage = document.querySelector("#empty-message");

movieForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = movieTitleInput.value.trim();
  const genre = movieGenreInput.value.trim();

  if (!title || !genre) {
    return;
  }

  emptyMessage?.remove();

  const movieItem = document.createElement("li");
  movieItem.className = "list-group-item";

  const row = document.createElement("div");
  row.className = "d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3";

  const details = document.createElement("div");
  details.className = "movie-details";

  const movieName = document.createElement("h3");
  movieName.className = "h6 mb-1";
  movieName.textContent = title;

  const movieGenre = document.createElement("p");
  movieGenre.className = "text-secondary mb-0";
  movieGenre.textContent = genre;

  const controls = document.createElement("div");
  controls.className = "d-flex flex-wrap align-items-center gap-2";

  const watchedLabel = document.createElement("label");
  watchedLabel.className = "form-check d-flex align-items-center gap-2 mb-0";
  const watchedCheckbox = document.createElement("input");
  watchedCheckbox.type = "checkbox";
  watchedCheckbox.className = "form-check-input mt-0";
  const watchedText = document.createElement("span");
  watchedText.className = "small";
  watchedText.textContent = "Watched";
  watchedLabel.append(watchedCheckbox, watchedText);

  const ratingLabel = document.createElement("label");
  ratingLabel.className = "visually-hidden";
  ratingLabel.textContent = `Rating for ${title}`;
  const ratingSelect = document.createElement("select");
  ratingSelect.className = "form-select form-select-sm";
  ratingSelect.setAttribute("aria-label", ratingLabel.textContent);

  const unratedOption = document.createElement("option");
  unratedOption.value = "";
  unratedOption.textContent = "Rating";
  ratingSelect.append(unratedOption);

  for (let rating = 1; rating <= 5; rating += 1) {
    const option = document.createElement("option");
    option.value = String(rating);
    option.textContent = `${rating} / 5`;
    ratingSelect.append(option);
  }

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "btn btn-outline-danger btn-sm";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", `Delete ${title}`);
  deleteButton.addEventListener("click", () => {
    movieItem.remove();
    if (movieList.children.length === 0) {
      movieList.append(emptyMessage);
    }
  });

  details.append(movieName, movieGenre);
  controls.append(watchedLabel, ratingSelect, deleteButton);
  row.append(details, controls);
  movieItem.append(row);
  movieList.append(movieItem);

  movieForm.reset();
  movieTitleInput.focus();
});