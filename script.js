const listaPokemon = document.querySelector("#pokemon-list");
const botonesSiguiente = document.querySelectorAll(".btnSiguiente");
const botonesAnterior = document.querySelectorAll(".btnAnterior");
let URL = "https://pokeapi.co/api/v2/pokemon/";

let pokemoninicial = 1;
const cantidad = 30;

botonesSiguiente.forEach(boton => {
    boton.addEventListener("click", sumarPokemon);
});

botonesAnterior.forEach(boton => {
    boton.addEventListener("click", restarPokemon);
});

function sumarPokemon() {
  pokemoninicial += cantidad;
  cargarPokemon();
  
}
function restarPokemon() {
    pokemoninicial -= cantidad;
  if ((pokemoninicial < 1)) {
    pokemoninicial = 1;
  }
  cargarPokemon();
 
}

cargarPokemon();

function cargarPokemon() {
listaPokemon.innerHTML = "";
  const promesas = [];
  for (let i = pokemoninicial; i < pokemoninicial + cantidad; i++) {
    if (i <= 1025) {
            promesas.push(fetch(URL + i).then((res) => res.json()));
        }
  }

  Promise.all(promesas).then((pokemons) => {
    pokemons.forEach((poke) => mostrarPokemon(poke));
  });
}

function mostrarPokemon(poke) {
  let tipos = poke.types.map(
    (type) => `<p class=" ${type.type.name} tipo">${type.type.name}</p>`,
  );
  tipos = tipos.join("");

  let games = poke.game_indices.map((game) => game.version.name).join(", ");

  let pokeId = poke.id.toString();
  if (pokeId.length === 1) {
    pokeId = "00" + pokeId;
  } else if (pokeId.length === 2) {
    pokeId = "0" + pokeId;
  }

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
  listaPokemon.append(div);
}
