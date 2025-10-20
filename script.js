const apiKey = "8a72f4c0"; // 🔑 Replace with your OMDb API key
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const movieContainer = document.getElementById("movieContainer");
const reviewModal = document.getElementById("reviewModal");
const movieTitle = document.getElementById("movieTitle");
const reviewText = document.getElementById("reviewText");
const submitReview = document.getElementById("submitReview");
const closeModal = document.getElementById("closeModal");

let currentMovie = null;

searchBtn.addEventListener("click", fetchMovies);

function fetchMovies() {
    const query = searchInput.value.trim();
    if (!query) return;
    movieContainer.innerHTML = "<p>Loading...</p>";

    fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`)
        .then(res => res.json())
        .then(data => {
            movieContainer.innerHTML = "";
            if (data.Search) {
                data.Search.forEach(movie => {
                    const card = document.createElement("div");
                    card.className = "movie-card";
                    card.innerHTML = `
                        <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/200x300'}" alt="${movie.Title}">
                        <h3>${movie.Title}</h3>
                        <button onclick="openReviewModal('${movie.Title}')">Add Review</button>
                    `;
                    movieContainer.appendChild(card);
                });
            } else {
                movieContainer.innerHTML = "<p>No movies found.</p>";
            }
        });
}

function openReviewModal(title) {
    currentMovie = title;
    movieTitle.textContent = `Review: ${title}`;
    reviewModal.style.display = "flex";
}

closeModal.addEventListener("click", () => {
    reviewModal.style.display = "none";
    reviewText.value = "";
});

submitReview.addEventListener("click", () => {
    const review = reviewText.value.trim();
    if (review === "") {
        alert("Please write a review before submitting!");
        return;
    }
    alert(`✅ Review for "${currentMovie}" submitted: \n\n"${review}"`);
    reviewModal.style.display = "none";
    reviewText.value = "";
});
