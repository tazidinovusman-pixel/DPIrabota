const animeList = document.querySelector(".anime-list");

const params = new URLSearchParams(window.location.search);
const query = params.get("q");

fetch(`https://api.jikan.moe/v4/anime?q=${query}`)
    .then(res => res.json())
    .then(data => {
        let html = "";

        data.data.forEach(anime => {
            html += `
                <div class="anime-card">
              
                    <img src="${anime.images.jpg.image_url}">
                    <h3>${anime.title}</h3>
                    
                </div>
            `;
        });

        animeList.innerHTML = html;
       
    });


