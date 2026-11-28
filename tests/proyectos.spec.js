import { expect, test } from "@playwright/test"

// Los proyectos personales enlazan a su reporte de pruebas público: es la evidencia que un
// reclutador puede abrir sin pedir acceso.
const reportes = [
  { titulo: "Portafolio en React", url: "https://juanmacias05.github.io/Mi-app-en-react-/" },
  { titulo: "BZRS Monterrey", url: "https://juanmacias05.github.io/closets-monterrey/" },
]

test.describe("Proyectos", () => {
  for (const { titulo, url } of reportes) {
    test(`${titulo} enlaza a su reporte de pruebas`, async ({ page }) => {
      await page.goto("/")
      const tarjeta = page.locator("#proyectos article").filter({ has: page.getByRole("heading", { name: titulo }) })

      const enlace = tarjeta.getByRole("link", { name: /Reporte de pruebas/ })
      await expect(enlace).toHaveAttribute("href", url)
      await expect(enlace).toHaveAttribute("target", "_blank")
    })
  }

  test("la tarjeta de BZRS enlaza a la tienda y a su reporte también en inglés", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("button", { name: "View in English" }).click()
    const tarjeta = page.locator("#proyectos article").filter({ has: page.getByRole("heading", { name: "BZRS Monterrey" }) })

    await expect(tarjeta.getByRole("link", { name: /Demo/ })).toHaveAttribute("href", "https://closets-monterrey-nl.vercel.app/")
    await expect(tarjeta.getByRole("link", { name: /Test report/ })).toHaveAttribute("href", "https://juanmacias05.github.io/closets-monterrey/")
  })
})
