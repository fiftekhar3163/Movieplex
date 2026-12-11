import movies from "./movies.js";

document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");
  const searchButton = document.getElementById("searchButton");
  const autocompleteResults = document.getElementById("autocompleteResults");
  const movieDetails = document.getElementById("movieDetails");
  const datalist = document.getElementById("movieTitles");

  const normalize = (text) => text.trim().toLowerCase();

  // 1. Pressing Enter in the search bar
  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      showBestMatch();
    }
  });

  // 2. Clicking the search button
  searchButton.addEventListener("click", showBestMatch);

  // 3. Typing updates the dropdown; picking a title from it shows that movie
  searchInput.addEventListener("input", function (e) {
    const query = normalize(searchInput.value);
    const exact = movies.find((movie) => normalize(movie.title) === query);
    // A pick from the dropdown arrives without an inputType (or as a replacement).
    const pickedFromList = !e.inputType || e.inputType === "insertReplacementText";
    if (exact && pickedFromList) {
      displayMovieDetails(exact);
      return;
    }
    updateDropdown(findMatches(query));
    autocompleteResults.textContent = "";
  });

  function findMatches(query) {
    if (!query) return movies;
    return movies.filter((movie) => normalize(movie.title).includes(query));
  }

  function updateDropdown(matchedMovies) {
    datalist.innerHTML = "";
    matchedMovies.forEach((movie) => {
      const option = document.createElement("option");
      option.value = movie.title;
      datalist.appendChild(option);
    });
  }

  function showBestMatch() {
    const query = normalize(searchInput.value);
    if (!query) {
      autocompleteResults.textContent = "Type a movie name to search.";
      return;
    }
    const matches = findMatches(query);
    const exact = matches.find((movie) => normalize(movie.title) === query);
    const movie = exact || matches[0];
    if (!movie) {
      movieDetails.innerHTML = "";
      autocompleteResults.textContent = `No movie found for "${searchInput.value.trim()}".`;
      return;
    }
    autocompleteResults.textContent =
      !exact && matches.length > 1
        ? `${matches.length} movies match. Showing ${movie.title}.`
        : "";
    displayMovieDetails(movie);
  }

  function displayMovieDetails(movie) {
    movieDetails.innerHTML = `
            <div class="movie-details-container">
                <div class="poster-container">
                    <img alt="${movie.title} poster">
                </div>
                <div class="info-container">
                    <h3></h3>
                    <p class="year-duration">
                  <span class="year"></span>    <i class="fa-solid fa-circle fa-beat fa-2xs" style="color: #0213f7;"> </i>    <span class="running-time"></span>
                  </p>
                    <p class="description"></p>
                    <p class="genres flex"></p>
                </div>
            </div>
        `;
    const img = movieDetails.querySelector("img");
    img.src = movie.poster;
    img.addEventListener("error", () => {
      img.replaceWith(
        Object.assign(document.createElement("div"), {
          className: "poster-missing",
          textContent: movie.title,
        })
      );
    });
    movieDetails.querySelector("h3").textContent = movie.title;
    movieDetails.querySelector(".year").textContent = movie.year;
    movieDetails.querySelector(".running-time").textContent = movie.runningTime;
    movieDetails.querySelector(".description").textContent = movie.description;
    const genres = movieDetails.querySelector(".genres");
    movie.genre.forEach((singleGenre) => {
      const span = document.createElement("span");
      span.textContent = singleGenre;
      genres.appendChild(span);
    });
    searchInput.value = movie.title;
    updateDropdown(movies);
  }

  // Fill the dropdown with every title to start with.
  updateDropdown(movies);
});
