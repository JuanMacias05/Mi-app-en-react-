// Fuente de los dos CV (public/cv-juan-macias.pdf y public/cv-juan-macias-en.pdf).
// Para cambiar un CV se edita este archivo y se corre `npm run cv`: los PDF se generan de aquí y se
// suben al repo tal cual. No se editan los PDF a mano: así quedan con una sola capa de texto, que es
// la que leen los ATS (los PDF anteriores, editados por encima, repetían texto oculto).
//
// `**texto**` se imprime en negritas. El resto del texto se escapa como HTML.

const contacto = [
  "Monterrey, Nuevo León, México",
  "81 3173 0474",
  { texto: "juanmacias4250@gmail.com", url: "mailto:juanmacias4250@gmail.com" },
  { texto: "github.com/JuanMacias05", url: "https://github.com/JuanMacias05" },
  { texto: "linkedin.com/in/juan-macias-5ba3a124b", url: "https://www.linkedin.com/in/juan-macias-5ba3a124b" },
  { texto: "mi-app-en-react.vercel.app", url: "https://mi-app-en-react.vercel.app" },
]

const enlaces = {
  portafolio: { texto: "mi-app-en-react.vercel.app", url: "https://mi-app-en-react.vercel.app" },
  reportesPortafolio: { texto: "juanmacias05.github.io/Mi-app-en-react-", url: "https://juanmacias05.github.io/Mi-app-en-react-" },
  bzrs: { texto: "closets-monterrey-nl.vercel.app", url: "https://closets-monterrey-nl.vercel.app" },
  reporteBzrs: { texto: "juanmacias05.github.io/closets-monterrey", url: "https://juanmacias05.github.io/closets-monterrey" },
}

export const cvEs = {
  idioma: "es",
  archivo: "public/cv-juan-macias.pdf",
  titulo: "Juan Carlos Macías · CV",
  nombre: "Juan Carlos Macías",
  puesto: "Software Developer in Test (SDET)",
  contacto,
  secciones: [
    {
      titulo: "Perfil profesional",
      parrafo:
        "Ingeniero de software enfocado en calidad, automatización y desarrollo, con experiencia como SDET. Construyo automatización E2E con Playwright y Python, integro pruebas en CI/CD con GitHub Actions, desarrollo reportes con Allure y corrijo y entrego funcionalidades frontend/backend con React, Next.js, TypeScript, FastAPI y PostgreSQL. Mis proyectos personales en React y Next.js incluyen pruebas automatizadas en CI.",
    },
    {
      titulo: "Experiencia profesional",
      puestos: [
        {
          titulo: "Software Developer in Test (SDET), Gencise AI (insurtech de EE. UU., remoto)",
          fechas: "Febrero 2026 – Diciembre 2026 · 11 meses",
          destacado: "Contribuí a 218 PRs integrados en 17 repositorios · revisé más de 200 PRs · automatización en 6 productos",
          grupos: [
            {
              titulo: "Automatización y framework de pruebas",
              puntos: [
                "Construí y amplié la automatización E2E de 6 productos (Bar & Tavern, Transportation, Property Insurance, Multi-Rater, Broker AI y Admin) con **Python, Playwright y Behave (BDD/Gherkin)**: smoke, regresión, cálculo de primas, filtros, ordenamiento, paginación y validación de correos.",
                "Contribuí al framework de nueva generación (**pytest + Playwright**): registro de casos YAML validado, pruebas smoke seguras para producción y suites etiquetadas con cuarentena para separar fallas conocidas de errores reales.",
              ],
            },
            {
              titulo: "CI/CD e infraestructura",
              puntos: [
                "Integré las pruebas en **GitHub Actions** y **Kubernetes** (Helm), y automaticé la ejecución de smoke y sanity después de cada despliegue a producción, junto con corridas nocturnas y regresiones por producto.",
                "Reduje la corrida nocturna de unos 119 a 76 minutos (**36% más rápida**) repartiendo las suites pesadas entre semana; añadí reintentos para fallas de infraestructura y validaciones para pods caídos o corridas sin escenarios.",
              ],
            },
            {
              titulo: "Reportes y gestión de pruebas",
              puntos: [
                "Construí un reporte central con **Allure en AWS S3** y un dashboard de QA basado en **522 corridas**, con historial, resumen por producto y evidencia por prueba.",
                "Automaticé resultados en **Jira Xray** (más de 60 casos trazables), alertas en **Slack** para fallas nuevas y recurrentes, y un flujo UAT que adjunta evidencia a tickets de Jira.",
              ],
            },
            {
              titulo: "Desarrollo full-stack (correcciones y funcionalidades)",
              puntos: [
                "Entregué funcionalidades de producto con **Next.js / React / TypeScript** y **Python / FastAPI / PostgreSQL**; construí el módulo Problem Reports con búsqueda, filtros y sincronización bidireccional con **Jira**.",
              ],
            },
          ],
        },
        {
          titulo: "QA Tester, MBQ Group",
          fechas: "Enero 2025 – Enero 2026 · 1 año, 1 mes",
          puntos: [
            "Ejecuté pruebas manuales funcionales y de regresión siguiendo los procedimientos internos de QA, y documenté resultados y evidencias.",
            "Reporté y di seguimiento a defectos con el equipo de desarrollo, y mantuve organizada la documentación del proyecto.",
          ],
        },
      ],
    },
    {
      titulo: "Proyectos personales",
      puestos: [
        {
          titulo: "Portafolio QA (React + Vite)",
          enlace: enlaces.portafolio,
          puntos: [
            "Cada push pasa por lint, pruebas unitarias, E2E con Playwright (escritorio y móvil), accesibilidad WCAG 2.1 con axe y Lighthouse CI con umbrales mínimos.",
            ["Panel de calidad público con los resultados reales de cada corrida. Reportes: ", enlaces.reportesPortafolio],
          ],
        },
        {
          titulo: "BZRS Monterrey, marketplace de ropa (Next.js + Supabase)",
          enlace: enlaces.bzrs,
          puntos: [
            "Más de 200 pruebas unitarias (Vitest), 48 E2E con Playwright y TypeScript, y pruebas de base de datos (pgTAP) en CI.",
            ["Smoke de solo lectura contra producción después de cada deploy, que bloquea cualquier escritura; detectó un bug de paginación en producción. Reporte: ", enlaces.reporteBzrs],
          ],
        },
      ],
    },
    {
      titulo: "Habilidades técnicas",
      puntos: [
        "**Lenguajes:** Python, TypeScript, JavaScript, SQL, Bash, Gherkin, HTML/CSS",
        "**Automatización de pruebas:** Playwright, Behave (BDD), pytest, Allure, pruebas de API (requests, Postman), evidencias con capturas",
        "**Gestión de pruebas:** Jira, Xray, diseño de casos de prueba, estrategia de smoke, sanity, regresión y UAT",
        "**CI/CD y nube:** GitHub Actions, Docker, Kubernetes, Helm, AWS (S3), Terraform (básico)",
        "**Desarrollo web:** Next.js, React, Tailwind CSS, FastAPI, PostgreSQL, Alembic, React Query, Zod",
        "**Herramientas:** Git/GitHub (code review), integraciones y webhooks de Slack, Ruff, uv, Storybook, Vitest, agentes de IA (Claude Code)",
        "**Metodologías:** Agile/Scrum, shift-left testing, revisión de código, análisis de causa raíz de pruebas inestables (flaky)",
        "**IA aplicada a QA y desarrollo:** Claude Code, Codex, diseño de casos de prueba con IA, automatización asistida por IA",
      ],
    },
    {
      titulo: "Educación",
      parrafo: "**Ingeniería en Desarrollo de Software**, Universidad Ciudadana de Nuevo León (en línea), en curso, egreso en 2027",
    },
    {
      titulo: "Idiomas",
      puntos: ["Español: nativo", "Inglés: B1 sólido (intermedio), de uso diario hablado y escrito con un equipo en EE. UU."],
    },
  ],
}

export const cvEn = {
  idioma: "en",
  archivo: "public/cv-juan-macias-en.pdf",
  titulo: "Juan Carlos Macías · CV",
  nombre: "Juan Carlos Macías",
  puesto: "Software Developer in Test (SDET)",
  contacto,
  secciones: [
    {
      titulo: "Professional Summary",
      parrafo:
        "Software engineer focused on quality, automation, and development, with experience as an SDET. Build E2E automation with Playwright and Python, integrate tests into CI/CD with GitHub Actions, develop Allure reporting, and ship frontend/backend features and fixes with React, Next.js, TypeScript, FastAPI, and PostgreSQL. Personal React and Next.js projects include automated CI testing.",
    },
    {
      titulo: "Experience",
      puestos: [
        {
          titulo: "Software Developer in Test (SDET), Gencise AI (US insurtech, remote)",
          fechas: "February 2026 – December 2026 · 11 months",
          destacado: "Contributed to 218 merged PRs across 17 repositories · reviewed 200+ PRs · automated tests on 6 products",
          grupos: [
            {
              titulo: "Test automation and framework",
              puntos: [
                "Built and expanded E2E automation for 6 products (Bar & Tavern, Transportation, Property Insurance, Multi-Rater, Broker AI, Admin) with **Python, Playwright and Behave (BDD/Gherkin)**: smoke, regression, rating and premium-math correctness, filters, sorting, pagination and email checks.",
                "Contributed to the team's next-generation framework (**pytest + Playwright**): a validated YAML case registry, production-safe smoke tests (preflight checks, network blocking, kill switch), and tagged suites with quarantine to separate known failures from real bugs.",
              ],
            },
            {
              titulo: "CI/CD and infrastructure",
              puntos: [
                "Wired tests into **GitHub Actions** and **Kubernetes** (Helm), and automated smoke and sanity runs after every production deploy, alongside nightly runs and per-product regression.",
                "Cut nightly run time from about 119 to 76 minutes (**36% faster**) by splitting heavy suites across weekdays; added retries for infrastructure failures and checks for dead pods or runs with no scenarios.",
              ],
            },
            {
              titulo: "Reporting and test management",
              puntos: [
                "Built a central **Allure on AWS S3** report and a QA dashboard based on **522 runs**, with history, per-product summaries, and per-test evidence.",
                "Automated results in **Jira Xray** (60+ traceable cases), **Slack** alerts for new vs. recurring failures, and a UAT flow that attaches evidence to Jira tickets.",
              ],
            },
            {
              titulo: "Full-stack development (bug fixes and features)",
              puntos: [
                "Shipped product features with **Next.js / React / TypeScript** and **Python / FastAPI / PostgreSQL**; built the Problem Reports module with search, filters, and two-way **Jira** sync.",
              ],
            },
          ],
        },
        {
          titulo: "QA Tester, MBQ Group",
          fechas: "January 2025 – January 2026 · 1 year, 1 month",
          puntos: [
            "Ran manual functional and regression tests following internal QA procedures, and documented results and evidence.",
            "Reported and tracked defects with the development team, and kept the project documentation organized.",
          ],
        },
      ],
    },
    {
      titulo: "Personal Projects",
      puestos: [
        {
          titulo: "QA Portfolio (React + Vite)",
          enlace: enlaces.portafolio,
          puntos: [
            "Every push runs lint, unit tests, Playwright E2E (desktop and mobile), WCAG 2.1 accessibility checks with axe, and Lighthouse CI with minimum scores.",
            ["Public quality dashboard with real results from every run. Reports: ", enlaces.reportesPortafolio],
          ],
        },
        {
          titulo: "BZRS Monterrey, clothing marketplace (Next.js + Supabase)",
          enlace: enlaces.bzrs,
          puntos: [
            "200+ unit tests (Vitest), 48 Playwright E2E tests in TypeScript, and database tests (pgTAP) in CI.",
            ["Read-only production smoke suite after every deploy that blocks any write; it caught a pagination bug in production. Report: ", enlaces.reporteBzrs],
          ],
        },
      ],
    },
    {
      titulo: "Technical Skills",
      puntos: [
        "**Languages:** Python, TypeScript, JavaScript, SQL, Bash, Gherkin, HTML/CSS",
        "**Test automation:** Playwright, Behave (BDD), pytest, Allure, API testing (requests, Postman), visual evidence/screenshots",
        "**Test management:** Jira, Xray, test case design, smoke / sanity / regression / UAT strategy",
        "**CI/CD and cloud:** GitHub Actions, Docker, Kubernetes, Helm, AWS (S3), Terraform (basic)",
        "**Web development:** Next.js, React, Tailwind CSS, FastAPI, PostgreSQL, Alembic, React Query, Zod",
        "**Tools:** Git/GitHub (PR reviews), Slack integrations/webhooks, Ruff, uv, Storybook, Vitest, AI coding agents (Claude Code)",
        "**Methods:** Agile/Scrum, shift-left testing, code review, root-cause analysis of flaky tests",
        "**AI applied to QA and development:** Claude Code, Codex, AI-driven test case design, AI-assisted automation",
      ],
    },
    {
      titulo: "Education",
      parrafo: "**B.S. in Software Development Engineering**, Universidad Ciudadana de Nuevo León (online), in progress, expected graduation 2027",
    },
    {
      titulo: "Languages",
      puntos: ["Spanish: native", "English: B1 (intermediate), in daily spoken and written use with a US-based team"],
    },
  ],
}

export const cvs = [cvEs, cvEn]
