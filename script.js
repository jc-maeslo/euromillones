/* function generarCombinacion() {
  const numeros = [];
  while (numeros.length < 5) {
    let n = Math.floor(Math.random() * 50) + 1;
    if (!numeros.includes(n)) numeros.push(n);
  }
  const estrellas = [];
  while (estrellas.length < 2) {
    let e = Math.floor(Math.random() * 12) + 1;
    if (!estrellas.includes(e)) estrellas.push(e);
  }

  numeros.sort((a, b) => a - b);
  estrellas.sort((a, b) => a - b);

  document.getElementById("resultado").innerHTML =
    `<p><strong>Números:</strong> ${numeros.join(', ')}</p>
     <p><strong>Estrellas:</strong> ${estrellas.join(', ')}</p>`;
}
 */
/* function generarNumeros() {
  const nums = [];
  while (nums.length < 5) {
    const n = Math.floor(Math.random() * 50) + 1;
    if (!nums.includes(n)) nums.push(n);
  }
  return nums.sort((a, b) => a - b);
}

function generarEstrellas() {
  const estrellas = [];
  while (estrellas.length < 2) {
    const e = Math.floor(Math.random() * 12) + 1;
    if (!estrellas.includes(e)) estrellas.push(e);
  }
  return estrellas.sort((a, b) => a - b);
}

function generarYGuardar() {
  const numeros = generarNumeros();
  const estrellas = generarEstrellas();
  const combinacion = {
    numeros: numeros,
    estrellas: estrellas,
    fecha: new Date().toLocaleString()
  };

  let historial = JSON.parse(localStorage.getItem("historial")) || [];
  historial.push(combinacion);
  localStorage.setItem("historial", JSON.stringify(historial));

  document.getElementById("resultado").innerHTML = `
    <p><strong>Generado:</strong> ${numeros.join(", ")} ⭐ ${estrellas.join(", ")}</p>
  `;
}

function mostrarGuardadas() {
  const historial = JSON.parse(localStorage.getItem("historial")) || [];
  if (historial.length === 0) {
    document.getElementById("historial").innerHTML = "<p>No hay combinaciones guardadas.</p>";
    return;
  }
  let html = "<h3>Combinaciones Guardadas:</h3><ul>";
  historial.forEach(c => {
    html += `<li>${c.fecha}: ${c.numeros.join(" , ")} ⭐ ${c.estrellas.join(" , ")}</li>`;
  });
  html += "</ul>";
  document.getElementById("historial").innerHTML = html;
}

function borrarHistorial() {
  localStorage.removeItem("historial");
  document.getElementById("historial").innerHTML = "<p>Historial eliminado.</p>";
}
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("generar").addEventListener("click", generarYGuardar);
  document.getElementById("mostrar").addEventListener("click", mostrarGuardadas);
  document.getElementById("borrar").addEventListener("click", borrarHistorial);
}); */
function generarNumeros() {
  const nums = [];
  while (nums.length < 5) {
    const n = Math.floor(Math.random() * 50) + 1;
    if (!nums.includes(n)) nums.push(n);
  }
  return nums.sort((a, b) => a - b);
}

function generarEstrellas() {
  const estrellas = [];
  while (estrellas.length < 2) {
    const e = Math.floor(Math.random() * 12) + 1;
    if (!estrellas.includes(e)) estrellas.push(e);
  }
  return estrellas.sort((a, b) => a - b);
}

function generarYGuardar() {
  const numeros = generarNumeros();
  const estrellas = generarEstrellas();
  const combinacion = {
    numeros: numeros,
    estrellas: estrellas,
    fecha: new Date().toLocaleString()
  };

  let historial = JSON.parse(localStorage.getItem("historial")) || [];
  historial.push(combinacion);
  localStorage.setItem("historial", JSON.stringify(historial));

  document.getElementById("resultado").innerHTML = `
    <p><strong>Generado:</strong> ${numeros.join(", ")} ⭐ ${estrellas.join(", ")}</p>
  `;
}

function mostrarGuardadas() {
  const historial = JSON.parse(localStorage.getItem("historial")) || [];
  if (historial.length === 0) {
    document.getElementById("historial").innerHTML = "<p>No hay combinaciones guardadas.</p>";
    return;
  }
  let html = "<h3>Combinaciones Guardadas:</h3><ul>";
  historial.forEach(c => {
    html += `<li>${c.fecha}: ${c.numeros.join(", ")} ⭐ ${c.estrellas.join(", ")}</li>`;
  });
  html += "</ul>";
  document.getElementById("historial").innerHTML = html;
}

function borrarHistorial() {
  localStorage.removeItem("historial");
  document.getElementById("resultado").remove();
  localStorage.removeItem("resultado");
  document.getElementById("historial").innerHTML = "<p>Historial eliminado.</p>";
}
