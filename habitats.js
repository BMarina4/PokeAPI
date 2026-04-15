const habitatsButtons = document.querySelector("#habitats-buttons");
const habitatsList = document.querySelector("#habitats-list");
let URL = "https://pokeapi.co/api/v2/pokemon-habitat/";



fetch(URL)
  .then(res => res.json())
  .then(data => { mostrarHabitats(data.results);
    obtenerPokemonHabitat("https://pokeapi.co/api/v2/pokemon-habitat/1/", "cave");
   })

function mostrarHabitats(habitats) {
  const contenedor = document.querySelector("#habitats-buttons");
  habitats.forEach(habitat => {
    const btn = document.createElement("button");
    btn.innerText = habitat.name;
    btn.classList.add("btn-habitat");
    btn.classList.add(habitat.name);
    console.log(habitat.name);
    btn.onclick = () => obtenerPokemonHabitat(habitat.url, habitat.name);
    contenedor.append(btn);
  });
}

function obtenerPokemonHabitat(url,nombre){
  document.body.className = ""; 
  document.body.classList.add(`bg-${nombre}`);


  habitatsList.innerHTML = "";
    fetch(url)
    .then(res => res.json())
    .then(data => { 
      const pokemon = data.pokemon_species.slice(0,20);
      const promesas = pokemon.map(poke => {
                const urlPokemon = poke.url.replace("pokemon-species", "pokemon");
                return fetch(urlPokemon).then(res => res.json());
            });
      return Promise.all(promesas);
    })
    .then(pokemons => { pokemons.sort((a, b) => a.id - b.id);
      pokemons.forEach(poke => mostrarPokemon(poke));
        })
}



function mostrarPokemon(poke) {

  let tipos = poke.types.map(
    (type) => `<p class=" ${type.type.name} tipo">${type.type.name}</p>`,
  ).join("");


  let games = poke.game_indices.map((game) => game.version.name).join(", ");

  let pokeId = poke.id.toString().padStart(3, "0");

  const div = document.createElement("div");
  div.classList.add("pokemon");
  div.innerHTML = `          
            <p class="pokemon-id-back">#${pokeId}</p>
            <div class="pokemon-imagenes">
                <img src="${poke.sprites.other["official-artwork"].front_default}" alt="${poke.name}">
            </div>
            <div class="pokemon-info">
                <div class="nombre-contenedor">
                    <p class="pokemon-id">#${pokeId}</p>
                    <h2 class=pokemon-nombre>${poke.name}</h2>
                </div>
                <div class="pokemon-tipos">
                    ${tipos}
                </div>
                <div class="pokemon-audio">
                    <audio id="sonido" src="${poke.cries.legacy}" controls></audio>
                </div>
                <div class="pokemon-juegos">
                    <p><strong>Juegos:</strong> ${games}.</p>
                </div>
            </div>
       
    `;
  habitatsList.append(div);
}