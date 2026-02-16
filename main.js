const schemes = [

  // 1 - Azul, Amarillo, Rojo
  [6,6,3,5,8,2,1,3],  

  // 2 - Magenta, Cyan, Ámbar
  [8,8,5,3,6,1,2,5],  

  // 3 - Ámbar, Azul, Rosa
  [2,2,6,8,7,5,7,8],  

  // 4 - Rojo, Magenta, Cyan
  [1,1,8,6,2,3,5,2],  

  // 5 - Cyan, Ámbar, Azul
  [5,5,2,1,3,2,6,7],  

  // 6 - Azul, Rosa, Magenta
  [6,6,7,8,5,1,8,3],  

  // 7 - Rosa, Rojo, Ámbar
  [7,7,1,6,2,3,2,2],  

  // 8 - Ámbar, Verde, Cyan
  [2,2,4,3,8,1,5,6],  

  // 9 - Rojo, Cyan, Rosa
  [1,1,5,2,6,8,3,5],  

  //10 - Magenta, Amarillo, Azul
  [8,8,3,6,1,8,6,3],  

  //11 - Azul, Ámbar, Verde
  [6,6,2,8,5,3,4,5],  

  //12 - Magenta, Amarillo, Rojo
  [8,8,3,5,2,1,1,2],  

  //13 - Rosa, Cyan, Azul
  [7,7,5,8,3,6,2,5],  

  //14 - Rojo, Azul, Magenta
  [1,1,6,5,8,2,8,6],  

  //15 - Amarillo, Rosa, Ámbar
  [3,3,7,6,2,1,5,7],  

  //16 - Azul, Ámbar, Rosa
  [6,6,2,8,5,3,7,8],  

  //17 - Cyan, Verde, Rojo
  [5,5,4,3,8,2,1,5],  

  //18 - Magenta, Amarillo, Azul
  [8,8,3,6,2,1,6,3],  

  //19 - Rosa, Ámbar, Magenta
  [7,7,2,5,6,3,8,2],  

  //20 - Rojo, Cyan, Rosa
  [1,1,5,8,3,2,7,6]  

];



const container = document.getElementById("schema-container");
const colors = ["blanco", "rojo", "ámbar", "amarillo", "verde", "cyan", "azul", "rosa", "magenta"];
const lights = ["hexa", "jaula", "pares", "beam stg", "beam ws", "acl", "laser", "spots"];

const cells = [];
for (let i = 0; i < lights.length; i++) {
  for (let j = 0; j < colors.length; j++) {    

    const div = document.createElement("div");
    div.className = "schema-cell";

    div.textContent = `${lights[i]} ${colors[j]}`;

    container.appendChild(div);
    cells.push(div);
  }
}

const colorMap = {
  blanco: "#ffffff",
  rojo: "#ff0000",
  ámbar: "#ffbf00",
  amarillo: "#ffff00",
  verde: "#00ff00",
  cyan: "#00ffff",
  azul: "#0000ff",
  rosa: "#ff66cc",
  magenta: "#ff00ff"
};

const btn = document.getElementById("main-btn");

let currentScheme = 0;

btn.addEventListener("click", function(){

  // Resetear todas las celdas
  cells.forEach(cell => {
    cell.style.backgroundColor = "";
  });

  const scheme = schemes[currentScheme];

  for (let i = 0; i < lights.length; i++) {

    const columnIndex = scheme[i];

    const cellIndex = i * colors.length + columnIndex;

    const colorName = colors[columnIndex];

    cells[cellIndex].style.backgroundColor = colorMap[colorName];
  }

  currentScheme++;
  if (currentScheme >= schemes.length) {
    currentScheme = 0;
  }

});
