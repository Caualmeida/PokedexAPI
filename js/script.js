const urlAPI = "https://pokeapi.co/api/v2/pokemon?limit=1025&offset=0";

const listarPokemons = document.getElementById("listar-pokemons");

const inputBusca = document.getElementById("txt-busca");

const totalPokemon = document.getElementById("total-pokemon");

const coresTipos = {
    normal: "#A8A77A",
    fire: "#EE8130",
    water: "#6390F0",
    electric: "#F7D02C",
    grass: "#7AC74C",
    ice: "#96D9D6",
    fighting: "#C22E28",
    poison: "#A33EA1",
    ground: "#E2BF65",
    flying: "#A98FF3",
    psychic: "#F95587",
    bug: "#A6B91A",
    rock: "#B6A136",
    ghost: "#735797",
    dragon: "#6F35FC",
    dark: "#705746",
    steel: "#B7B7CE",
    fairy: "#D685AD"
};

async function carregarPokemons() {
    try {
        const resposta = await fetch(urlAPI);
        const dados = await resposta.json();

        totalPokemon.textContent = `#${String(dados.count).padStart(4, "0")}`;

        

        console.log(dados);

        dados.results.forEach(async (pokemon) => {
            const respostaPokemon = await fetch(pokemon.url);
            const dadosPokemon = await respostaPokemon.json();

            const nome = pokemon.name;

            const numero = pokemon.url.split("/").slice(-2, -1)[0];
            const numeroFormatado = `#${String(numero).padStart(4, "0")} `;
            const numeroElemento = document.createElement("strong");
            numeroElemento.textContent = numeroFormatado;

            console.log(dadosPokemon);

            const imagem = dadosPokemon.sprites.front_default;
            const imagemPokemon = document.createElement("img");

            const pokemonDiv = document.createElement("div");

            //adicionar o nome do pokemon na div
            pokemonDiv.setAttribute("class", " text-dark mb-3 p-2 card-pokemon");

            imagemPokemon.setAttribute("src", imagem);
            imagemPokemon.setAttribute("class", "card-img-top");

            const tiposContainer = document.createElement("div");
            tiposContainer.classList.add("mt-2");

            dadosPokemon.types.forEach((item) => {
                const tipoNome = item.type.name;

                const tipoSpan = document.createElement("span");
                tipoSpan.textContent = tipoNome;
                tipoSpan.style.backgroundColor = coresTipos[tipoNome];
                tipoSpan.style.color = "white";
                tipoSpan.style.padding = "4px 8px";
                tipoSpan.style.marginRight = "5px";
                tipoSpan.style.borderRadius = "8px";
                tipoSpan.style.fontSize = "0.8rem";

                tiposContainer.appendChild(tipoSpan);
            });

            pokemonDiv.appendChild(imagemPokemon);
            pokemonDiv.appendChild(numeroElemento);
            pokemonDiv.appendChild(document.createTextNode(nome));
            pokemonDiv.appendChild(tiposContainer);

            listarPokemons.appendChild(pokemonDiv);
        });
    } catch (error) {
        console.error("Erro ao carregar os pokemons:", error);
    }
}

carregarPokemons();

inputBusca.addEventListener("input", () => {
    const termoBusca = inputBusca.value.toLowerCase();
    const todasPokemons = listarPokemons.getElementsByClassName("card-pokemon");

    for (const item of todasPokemons) {
        if (item.textContent.toLowerCase().includes(termoBusca)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    }
});