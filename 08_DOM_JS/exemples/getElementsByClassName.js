// Selecciona tots els elements amb la classe 'item'
let items = document.getElementsByClassName("item");
for (let i = 0; i < items.length; i++) {
  items[i].style.border = "1px solid red";
}

// Vull canviar el text del segon element
items[1].innerHTML = "Aquest és el segon";

// Vull tatxar el tercer element
items[2].style.textDecoration = "line-through";

//Vull canviar el background del primer element
items[0].style.backgroundColor = "purple";
