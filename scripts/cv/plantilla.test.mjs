// Pruebas unitarias de la plantilla y el contenido de los CV.   npm run test:unit
import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { cvEn, cvEs, cvs } from "./contenido.mjs"
import { enLinea, escapar, renderCv } from "./plantilla.mjs"

// Estructura de un CV sin el texto: sirve para comprobar que las dos versiones van a la par.
const forma = (cv) =>
  cv.secciones.map((s) => ({
    parrafo: Boolean(s.parrafo),
    puntos: s.puntos?.length ?? 0,
    puestos: (s.puestos ?? []).map((p) => ({
      fechas: Boolean(p.fechas),
      enlace: Boolean(p.enlace),
      grupos: (p.grupos ?? []).map((g) => g.puntos.length),
      puntos: p.puntos?.length ?? 0,
    })),
  }))

describe("plantilla del CV", () => {
  it("escapa el HTML del texto", () => {
    assert.equal(escapar('Bar & Tavern <x> "y"'), "Bar &amp; Tavern &lt;x&gt; &quot;y&quot;")
  })

  it("convierte **texto** en negritas y escapa lo de adentro", () => {
    assert.equal(enLinea("con **Python & Playwright**: smoke"), "con <strong>Python &amp; Playwright</strong>: smoke")
  })

  it("deja el texto sin marcas tal cual", () => {
    assert.equal(enLinea("36% más rápida"), "36% más rápida")
  })

  it("declara el idioma y el título del documento", () => {
    const html = renderCv(cvEn)
    assert.match(html, /<html lang="en">/)
    assert.match(html, /<title>Juan Carlos Macías · CV<\/title>/)
  })

  it("convierte los enlaces en <a> con su URL", () => {
    const html = renderCv(cvEs)
    assert.match(html, /<a href="https:\/\/juanmacias05\.github\.io\/closets-monterrey">juanmacias05\.github\.io\/closets-monterrey<\/a>/)
    assert.match(html, /<a href="mailto:juanmacias4250@gmail\.com">/)
  })

  it("no deja asteriscos sueltos en ningún CV", () => {
    for (const cv of cvs) assert.doesNotMatch(renderCv(cv), /\*\*/, cv.idioma)
  })
})

describe("contenido de los CV", () => {
  it("las dos versiones tienen las mismas secciones, puestos y puntos", () => {
    assert.deepEqual(forma(cvEn), forma(cvEs))
  })

  it("cada CV se escribe en su propio PDF de public/", () => {
    assert.deepEqual(cvs.map((cv) => cv.archivo), ["public/cv-juan-macias.pdf", "public/cv-juan-macias-en.pdf"])
  })

  it("el inglés se describe como de uso diario hablado y escrito, igual que en el sitio", () => {
    assert.match(renderCv(cvEs), /de uso diario hablado y escrito con un equipo en EE\. UU\./)
    assert.match(renderCv(cvEn), /in daily spoken and written use with a US-based team/)
  })
})
