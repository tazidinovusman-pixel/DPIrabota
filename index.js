
const url = "https://api.jikan.moe/v4/top/anime?type=ona";
const searchInput = document.getElementById("search");


    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log("Объект из API:", data);
            console.log("Список аниме:", data.data); 
        })
       
        .catch(error => {
            console.error("Ошибка:", error);
        });
        const animeList = document.querySelector(".anime-list");

fetch("https://api.jikan.moe/v4/top/anime?type=ona")
    .then(res => res.json())
    .then(data => {

        let html = "";

        data.data.forEach(movie => {
            html += `
            
                <div class="anime-card">
                <a href="anime.html?id=${movie.mal_id}">
                    <img src="${movie.images.jpg.image_url}" alt="${movie.title}">
                    <h3>${movie.title}</h3>
                    <p>${movie.source}</p>
                    </a>
                </div>
            `;
        });

        animeList.innerHTML = html;
    })
    .catch(err => console.error(err));
       
    searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    const filtered = allAnime.filter(anime =>
        anime.title.toLowerCase().includes(value)
    );

    renderAnime(filtered);
});
   document.getElementById("btn").addEventListener("click", () => {
    const value = searchInput.value.toLowerCase();
    const filtered = allAnime.filter(anime =>
        anime.title.toLowerCase().includes(value)
    );
    renderAnime(filtered);
});
const btn = document.getElementById("btn");


btn.addEventListener("click", () => {
    const value = searchInput.value.trim();

    if (value === "") return;

    // переход на другую страницу + передаём текст
    window.location.href = `results.html?q=${encodeURIComponent(value)}`;
});
