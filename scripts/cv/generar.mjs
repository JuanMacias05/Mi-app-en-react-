// Genera los dos CV en PDF desde contenido.mjs.   npm run cv
// Usa el Chromium de Playwright (el mismo de las pruebas E2E). Los PDF se suben al repo: Vercel los
// sirve tal cual desde public/ y no los regenera en el build.
import { writeFile } from "node:fs/promises"
import { chromium } from "@playwright/test"
import { cvs } from "./contenido.mjs"
import { renderCv } from "./plantilla.mjs"

const navegador = await chromium.launch()
try {
  const pagina = await navegador.newPage()
  for (const cv of cvs) {
    await pagina.setContent(renderCv(cv), { waitUntil: "load" })
    // Sin esperar las fuentes, Chromium puede imprimir con la de respaldo.
    await pagina.evaluate(() => document.fonts.ready)
    const pdf = await pagina.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true })
    await writeFile(cv.archivo, pdf)
    console.log(`${cv.archivo}  (${Math.round(pdf.length / 1024)} KB)`)
  }
} finally {
  await navegador.close()
}
