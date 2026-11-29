// Convierte el contenido de un CV (contenido.mjs) en la página HTML que Chromium imprime a PDF.
// Es una función pura para poder probarla sin navegador (plantilla.test.mjs).
//
// El diseño copia el de los PDF originales: nombre en Noto Sans, títulos de sección en serif azul con
// una línea debajo, texto en Liberation Sans 10.5 pt. Las fuentes se piden por nombre local, así que
// el PDF sale igual solo en una máquina que las tenga (en Ubuntu vienen con fonts-liberation y
// fonts-noto); si falta alguna, Chromium usa la de respaldo y el PDF cambia de aspecto, no de texto.

const AZUL = "#1a3c6e"
const TEXTO = "#222222"

export function escapar(texto) {
  return String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

// `**negritas**` → <strong>. Se escapa antes, así que los asteriscos son lo único con significado.
export function enLinea(texto) {
  return escapar(texto).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
}

// Un fragmento es texto (con negritas) o un enlace { texto, url }; un punto puede mezclar varios.
function fragmento(parte) {
  if (typeof parte === "string") return enLinea(parte)
  return `<a href="${escapar(parte.url)}">${escapar(parte.texto)}</a>`
}

function contenidoDe(partes) {
  return (Array.isArray(partes) ? partes : [partes]).map(fragmento).join("")
}

function lista(puntos) {
  return `<ul>${puntos.map((p) => `<li>${contenidoDe(p)}</li>`).join("")}</ul>`
}

function puesto(p) {
  const enlace = p.enlace ? ` <span class="sep">·</span> ${fragmento(p.enlace)}` : ""
  return [
    `<div class="puesto${p.grupos ? "" : " corto"}">`,
    `<h3>${enLinea(p.titulo)}${enlace}</h3>`,
    p.fechas ? `<p class="fechas">${escapar(p.fechas)}</p>` : "",
    p.destacado ? `<p class="destacado">${enLinea(p.destacado)}</p>` : "",
    ...(p.grupos ?? []).map((g) => `<h4>${enLinea(g.titulo)}</h4>${lista(g.puntos)}`),
    p.puntos ? lista(p.puntos) : "",
    `</div>`,
  ].join("")
}

function seccion(s) {
  const cuerpo = [
    s.parrafo ? `<p>${enLinea(s.parrafo)}</p>` : "",
    ...(s.puestos ?? []).map(puesto),
    s.puntos ? lista(s.puntos) : "",
  ].join("")
  return `<section><h2>${escapar(s.titulo)}</h2>${cuerpo}</section>`
}

export function renderCv(cv) {
  const contacto = cv.contacto.map(fragmento).join(" · ")
  return `<!doctype html>
<html lang="${escapar(cv.idioma)}">
<head>
<meta charset="utf-8">
<title>${escapar(cv.titulo)}</title>
<style>
  @page { size: A4; margin: 36pt 50pt 40pt 45pt; }
  * { box-sizing: border-box; }
  body { margin: 0; color: ${TEXTO}; font: 10.5pt/1.16 "Liberation Sans", Arial, sans-serif; }
  /* Una URL partida en dos renglones ya no se puede copiar ni la reconoce un ATS. */
  a { color: inherit; text-decoration: none; white-space: nowrap; }
  h1 { margin: 0 0 12pt; color: ${AZUL}; font: 700 20pt/1.2 "Noto Sans", sans-serif; }
  .puesto-principal { margin: 0; font-weight: 700; }
  .contacto { margin: 2pt 0 0; }
  h2 {
    margin: 13pt 0 6pt 9.5pt; padding: 0 0 2pt 0.5pt; border-bottom: 0.6pt solid ${AZUL};
    color: ${AZUL}; font: 700 12.5pt/1.2 "Liberation Serif", "Times New Roman", serif;
    break-after: avoid;
  }
  h3 { margin: 9pt 0 1pt 6pt; font: 700 11pt/1.2 "Liberation Serif", "Times New Roman", serif; break-after: avoid; }
  h3 a, h3 .sep { font: 400 10.5pt "Liberation Sans", Arial, sans-serif; }
  h4 { margin: 3pt 0 1pt; font-size: 10.5pt; break-after: avoid; }
  p { margin: 0; }
  .fechas { font-style: italic; }
  .destacado { margin-top: 3pt; font-weight: 700; }
  ul { margin: 0; padding-left: 35pt; }
  li { break-inside: avoid; }
  /* Un puesto corto no se parte entre páginas; el de Gencise es más largo que una página y sí se parte. */
  .puesto.corto { break-inside: avoid; }
</style>
</head>
<body>
<header>
<h1>${escapar(cv.nombre)}</h1>
<p class="puesto-principal">${escapar(cv.puesto)}</p>
<p class="contacto">${contacto}</p>
</header>
${cv.secciones.map(seccion).join("\n")}
</body>
</html>
`
}
