
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const titleEl = document.getElementById("title");
const imageEl = document.getElementById("image");
const synopsisEl = document.getElementById("synopsis");
const ratingEl = document.getElementById("rating");
const genresEl = document.getElementById("genres");

fetch(`https://api.jikan.moe/v4/anime/${id}`)
    .then(res => res.json())
    .then(data => {
        const anime = data.data;

        titleEl.textContent = anime.title;
        imageEl.src = anime.images.jpg.image_url;
        imageEl.alt = anime.title;
        synopsisEl.textContent = anime.synopsis;
        ratingEl.textContent = `Рейтинг: ${anime.rating || "нет"}`;
        genresEl.textContent = "Жанры: " + anime.genres.map(g => g.name).join(", ");
    })
    .catch(err => {
        titleEl.textContent = "Ошибка загрузки аниме";
        console.error(err);
    });
const animeList = document.querySelector(".anime-list");

fetch("https://api.jikan.moe/v4/top/anime?type=ona")
    .then(res => res.json())
    .then(data => {
        let html = "";

        data.data.forEach(anime => {
            html += `
                <div class="anime-card">
                    <a href="anime.html?id=${anime.mal_id}">
                        <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
                        <h3>${anime.title}</h3>
                    </a>
                </div>
            `;
        });

        animeList.innerHTML = html;
    });
const backBtn = document.getElementById("backBtn");

backBtn.addEventListener("click", () => {
    window.location.href = "index.html";
});
