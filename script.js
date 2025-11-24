let cardContainer = document.querySelector(".card-container");
let filmes = [];

async function iniciarProjeto() {
    try {
        // Carrega os filmes apenas uma vez
        try {
            let resposta = await fetch("data.json");
            filmes = await resposta.json();
        } catch (error) {
            console.error("Falha ao buscar filmes:", error);
            return;
        }

        // Renderiza todos os filmes inicialmente
        renderizarCards(filmes);

        // Adiciona o "escutador" de eventos ao botão de busca
        const searchButton = document.getElementById("botao-busca");
        const searchInput = document.getElementById("searchInput");

        searchButton.addEventListener("click", () => {
            buscarFilmes(searchInput.value);
        });
    } catch (error) {
        console.error("Erro ao iniciar o projeto:", error);
    }
}

function buscarFilmes(termo) {
    const termoBusca = termo.toLowerCase();
    const filmesFiltrados = filmes.filter(filme => 
        filme.nome.toLowerCase().includes(termoBusca) ||
        filme.descrição.toLowerCase().includes(termoBusca)
    );
    renderizarCards(filmesFiltrados);
}

function renderizarCards(filmes) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes
    for (let filme of filmes) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${filme.nome}</h2>
        <p>${filme.ano}</p>
        <p class="descricao">${filme.descrição}</p>
        <a href="${filme.link}" target="_blank">Saiba mais</a>
        `
        cardContainer.appendChild(article);
    }
}

// Inicia tudo quando o script é carregado
iniciarProjeto();
