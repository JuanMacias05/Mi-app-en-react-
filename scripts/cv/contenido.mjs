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
  puesto: "QA Automation Engineer / SDET",
  contacto,
  secciones: [
    {
      titulo: "Perfil profesional",
      parrafo:
        "Disponible de inmediato. QA Automation Engineer / SDET con 2 años de experiencia en QA, realizando pruebas de software manuales y automatizadas. Especializado en pruebas seguras en producción y en aplicar agentes de IA a QA. Experiencia práctica creando desde cero automatización de pruebas end-to-end, controles de calidad en CI/CD y reportes de resultados para una plataforma SaaS de seguros con varios productos. Además de pruebas, escribo código de producción: backends en Python (FastAPI) y frontends en TypeScript/React (Next.js). Trabajo con Kubernetes, AWS y GitHub Actions.",
    },
    {
      titulo: "Experiencia profesional",
      puestos: [
        {
          titulo: "QA Analyst / SDET, Gencise AI (insurtech de EE. UU., remoto)",
          fechas: "Febrero 2026 – Diciembre 2026 · 11 meses",
          destacado: "218 pull requests integrados en 17 repositorios · más de 200 PRs revisados · pruebas automatizadas en 6 productos",
          grupos: [
            {
              titulo: "Automatización y framework de pruebas",
              puntos: [
                "Construí y amplié la automatización E2E de 6 productos (Bar & Tavern, Transportation, Property Insurance, Multi-Rater, Broker AI y Admin) con **Python, Playwright y Behave (BDD/Gherkin)**: smoke, regresión, cálculo de primas, filtros, ordenamiento, paginación y validación de correos.",
                "Participé en el framework de nueva generación del equipo (**pytest + Playwright**): un registro de casos en YAML con validación, pruebas smoke seguras para producción (verificaciones previas, bloqueo de red y botón de paro) y casos smoke y sanity aprobados para staging y producción.",
                "Preparé y aprobé casos smoke de **Broker AI** para su rollout a producción.",
                "Organicé las pruebas en 8 suites por etiquetas y agregué un estado de fallas conocidas (cuarentena) para que la corrida nocturna reporte solo errores reales de la aplicación.",
              ],
            },
            {
              titulo: "CI/CD e infraestructura",
              puntos: [
                "Integré las pruebas en **GitHub Actions** y **Kubernetes** (Helm), y automaticé la ejecución de smoke y sanity después de cada despliegue a producción, junto con corridas nocturnas y regresiones por producto.",
                "Reduje el tiempo de la corrida nocturna de unos 119 a unos 76 minutos (**36% más rápida**) repartiendo las suites pesadas entre semana y corriendo la regresión completa los domingos.",
                "Hice el pipeline más confiable: un reintento automático cuando la falla es de infraestructura y no de la app, marcar en rojo los pods caídos o las corridas sin escenarios, y publicar los resultados aunque la corrida se interrumpa.",
              ],
            },
            {
              titulo: "Reportes y gestión de pruebas",
              puntos: [
                "Construí desde cero el reporte central de pruebas del equipo con **Allure en AWS S3**, con plugins propios: historial de corridas, resumen por producto, reporte de producción con datos ocultos y resultado de cada prueba con capturas de pantalla.",
                "Construí un dashboard de salud de QA con datos de **522 corridas de S3**, con una vista ejecutiva y otra técnica por corrida.",
                "Automaticé la publicación de resultados en **Jira Xray** (más de 60 casos de prueba con trazabilidad) y alertas en **Slack** que distinguen las fallas nuevas de las recurrentes, con enlace directo a la corrida que falló.",
                "Creé un flujo de verificación UAT que revisa un ticket de Jira en Staging y le adjunta la evidencia.",
              ],
            },
            {
              titulo: "Desarrollo full-stack (correcciones y funcionalidades)",
              puntos: [
                "Contribuí al agente interno de IA **Genie**, incluido el desarrollo de una regla para evaluar si un cambio está listo para desplegarse.",
                "Entregué funcionalidades y correcciones en el producto principal: **Next.js 16 / React / TypeScript / Tailwind** en el frontend y **Python / FastAPI / PostgreSQL (migraciones con Alembic)** en el backend.",
                "Construí de punta a punta el módulo de Problem Reports: búsqueda global, filtros, campos de estado y responsable, una página para que cada usuario vea sus propios reportes y sincronización bidireccional con **Jira** mediante una tarea programada.",
                "Desarrollé un dashboard de analítica y adopción (endpoint de API más interfaz) con acceso solo para administradores.",
                "Agregué reintentos y alertas en Slack para los envíos fallidos del procesamiento de documentos (Vision), y corregí errores de datos en la extracción del número DOT y en la clasificación de tipos de archivo.",
                "Creé una librería reutilizable de plantillas de correo HTML (paquete de Python) y migré a ella los correos de 6 servicios.",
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
        {
          titulo: "Coordinador de Operaciones, Syl 13 Seguridad Privada",
          fechas: "Enero 2025 – Enero 2026",
          puntos: ["Coordiné cobertura de personal, nómina, logística operativa, reclutamiento y capacitación."],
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
  puesto: "QA Automation Engineer / SDET",
  contacto,
  secciones: [
    {
      titulo: "Professional Summary",
      parrafo:
        "Available immediately. QA Automation Engineer / SDET with 2 years of QA experience performing manual and automated software testing. Specialized in production-safe testing and applying AI agents to QA. Hands-on experience building end-to-end test automation, CI/CD quality gates and reporting from scratch for a multi-product insurance SaaS platform. I write production code as well as tests: Python (FastAPI) backends and TypeScript/React (Next.js) frontends. Comfortable with Kubernetes, AWS and GitHub Actions.",
    },
    {
      titulo: "Experience",
      puestos: [
        {
          titulo: "QA Analyst / SDET, Gencise AI (US insurtech, remote)",
          fechas: "February 2026 – December 2026 · 11 months",
          destacado: "218 pull requests merged across 17 repositories · 200+ PRs reviewed · automated tests on 6 products",
          grupos: [
            {
              titulo: "Test automation and framework",
              puntos: [
                "Built and expanded E2E automation for 6 products (Bar & Tavern, Transportation, Property Insurance, Multi-Rater, Broker AI, Admin) with **Python, Playwright and Behave (BDD/Gherkin)**: smoke, regression, rating and premium-math correctness, filters, sorting, pagination and email checks.",
                "Contributed to the team's next-generation framework (**pytest + Playwright**): a YAML case registry with validation, production-safe smoke tests (preflight checks, network blocking, kill switch) and approved smoke/sanity cases for staging and production.",
                "Prepared and approved **Broker AI** smoke cases for its production rollout.",
                "Organized tests into 8 tagged suites, and added a known-failure (quarantine) status so the nightly run reports only real application bugs.",
              ],
            },
            {
              titulo: "CI/CD and infrastructure",
              puntos: [
                "Wired tests into **GitHub Actions** and **Kubernetes** (Helm), and automated smoke and sanity runs after every production deploy, alongside nightly runs and per-product regression.",
                "Cut nightly run time from about 119 to about 76 minutes (**36% faster**) by splitting heavy suites across weekdays and running a full regression on Sundays.",
                "Made the pipeline more reliable: one automatic retry when the failure is infrastructure rather than the app, failing red on dead pods or zero-scenario runs, and publishing results even when a run is interrupted.",
              ],
            },
            {
              titulo: "Reporting and test management",
              puntos: [
                "Built the team's central test report from scratch with **Allure on AWS S3**, adding custom plugins: run history, per-product overview, a redacted production report, and per-test results with screenshots.",
                "Built a QA health dashboard from **522 S3 runs**, with an executive view and a technical view for each run.",
                "Automated publishing of results to **Jira Xray** (60+ test cases with traceability) and **Slack** alerts that separate new failures from recurring ones, with links to the exact failed run.",
                "Built a UAT verification flow that checks a Jira ticket in Staging and attaches the evidence to it.",
              ],
            },
            {
              titulo: "Full-stack development (bug fixes and features)",
              puntos: [
                "Contributed to **Genie**, the internal AI agent, including a rule to assess whether a change is ready to ship.",
                "Shipped features and fixes in the main product: **Next.js 16 / React / TypeScript / Tailwind** on the frontend and **Python / FastAPI / PostgreSQL (Alembic migrations)** on the backend.",
                "Built the Problem Reports module end to end: global search, filters, status and assignee fields, a reporter's own report page, and two-way **Jira** sync with a scheduled job.",
                "Built an analytics/adoption dashboard (API endpoint plus UI) restricted to admin users.",
                "Added retries and Slack alerts for failed document-processing (Vision) forwards, and fixed data issues in DOT-number extraction and file-type classification.",
                "Built a shared, reusable HTML email-layout library (Python package) and moved the emails of 6 services onto it.",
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
        {
          titulo: "Operations Coordinator, Syl 13 Seguridad Privada",
          fechas: "Jan 2025 – Jan 2026",
          puntos: ["Coordinated staffing, payroll, operational logistics, recruitment and training."],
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
