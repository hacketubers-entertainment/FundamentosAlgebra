const buttonInicio = document.getElementById("buttonUnidad1");
const contButtons = document.getElementById("contButtons");
const main = document.getElementById("main");
const titulo = document.getElementById("titulo");
const rows = document.getElementsByClassName("row");
let inactivo;

let activos = [];
console.log(rows);
function unidad1() {
  contButtons.remove();
  main.style.display = "block";
  titulo.style.fontSize = "50px";
  main.innerHTML = contenidoUnidad1;
  tablaClickeable();
}
function unidad2() {
  contButtons.remove();
  main.style.display = "block";
  titulo.style.fontSize = "50px";
  main.innerHTML = contenidoUnidad2;
  renderizarEntradas(unidad2entradas);
}
function unidad3() {
  contButtons.remove();
  main.style.display = "block";
  titulo.style.fontSize = "50px";
  main.innerHTML = contenidoUnidad3;
  renderizarEntradas(unidad3entradas);
}
function renderizarEntradas(entradas) {
  const contEntradas = document.getElementById("contEntradas");
  if (!entradas.length) {
    contEntradas.innerHTML = "<li>No hay entradas publicadas aún.</li>";
    return;
  }

  entradas.forEach((entrada) => {
    const article = document.createElement("article");
    const href = entrada.href || `entradas.html?id=${entrada.id}`;
    article.innerHTML = `
      <a href="${href}">
        <div class="Entrada">
          <h2 style="view-transition-name: titulo">${entrada.titulo}</h2>
          ${entrada.fecha ? `<span class="fecha-post">${entrada.fecha}</span>` : ""}
          <p class="resumen-post">${entrada.resumen}</p>
        </div>
      </a>
    `;
    contEntradas.appendChild(article);
  });
}
function Reload() {
  location.reload();
}
function tablaClickeable() {
  for (let index = 0; index < rows.length; index++) {
    let row = rows[index];
    row.addEventListener("click", (e) => {
      activos = [];
      console.log("le di click", e.currentTarget.id);
      for (let cont = 0; cont < rows.length; cont++) {
        if (cont == e.currentTarget.id) {
          e.currentTarget.style.background = "#cdbbf7";
          e.currentTarget.style.boxShadow =
            "inset 5px 5px 13px #aa9bcd, inset -5px -5px 13px #f0dbff";
          console.log("encontro", e.currentTarget.id);
          activos.push(1);
        } else {
          inactivo = document.getElementById(cont);
          inactivo.style.background = "transparent";
          inactivo.style.boxShadow =
            "inset 0px 0px 0px #fff, inset 0px 0px 0px #fff";
          activos.push(0);
        }
      }
      console.log("activos fuera for", activos);
    });
    row.id = index;
    console.log(row);
  }
}
