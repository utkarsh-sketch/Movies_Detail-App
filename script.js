const API_KEY = "e0b9c90ad7b1418a7b317896d9c8d178";

const form = document.querySelector("form");
const input = document.querySelector("input");
const movieBox = document.querySelector(".movie_details");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const movieName = input.value.trim();

    if (movieName === "") {
        movieBox.innerHTML = "<h2>Please enter a movie name.</h2>";
        return;
    }

    // SEARCH MOVIE IN TMDB
    const searchUrl = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${movieName}`;
    const searchRes = await fetch(searchUrl);
    const searchData = await searchRes.json();

    if (searchData.results.length === 0) {
        movieBox.innerHTML = "<h2>No movie found.</h2>";
        return;
    }

    const movie = searchData.results[0]; // first match

    // Get Movie Details
    const movieId = movie.id;
    const detailUrl = `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}`;
    const detailRes = await fetch(detailUrl);
    const details = await detailRes.json();

    movieBox.innerHTML = `
        <div class="movie-card">
            <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" class="poster">

            <div class="info">
                <h2>${details.title}</h2>

                <p class="rating">⭐ ${details.vote_average}</p>

                <div class="genres">
                    ${details.genres.map(g => `<span>${g.name}</span>`).join("")}
                </div>

                <p><strong>Release Date:</strong> ${details.release_date}</p>
                <p><strong>Duration:</strong> ${details.runtime} min</p>

                <p><strong>Overview:</strong> ${details.overview}</p>
            </div>
        </div>
    `;
});