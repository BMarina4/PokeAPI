const listaitems = document.querySelector("#items-list");
let URL = "https://pokeapi.co/api/v2/item/";



fetch(URL)
  .then(res => res.json())
  .then(data => { (mostrarItems(data.results));
   })

function mostrarItems(items){
  const promesas = items.map(item => fetch(item.url).then(res => res.json()));
  Promise.all(promesas).then(itemsCompletos => {
    itemsCompletos.forEach(itemData => obtenerItem(itemData));
  });
}

function obtenerItem(itemData){
let tipos = "";
  if (itemData.attributes) {
tipos = itemData.attributes.map(
    (atribute) => `<p class="${atribute.name} tipoitem">${atribute.name}</p>`,
  ).join("");
}

let ItemId = itemData.id.toString();
  if (ItemId.length === 1) {
    ItemId = "0" + ItemId;
  } 

  const div = document.createElement("div");
  div.classList.add("items");
  div.innerHTML = `          
            <p class="pokemon-id-back">#${ItemId}</p>
            <div class="obj-imagenes">
                <img class="obj-img" src="${itemData.sprites.default}" alt="${itemData.name}">
            </div>
            <div class="pokemon-info">
                <div class="nombre-contenedor">
                    <p class="pokemon-id">#${ItemId}</p>
                    <h2 class=pokemon-nombre>${itemData.name}</h2>
                </div>
                <h2 class=item-category>Category: ${itemData.category.name}</h2>
                <div class="pokemon-tipos">
                    ${tipos}
                </div>

            </div>
       
    `;
  listaitems.append(div);

}