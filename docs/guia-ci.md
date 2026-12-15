# Guía: cómo funciona el pipeline de calidad del portafolio

Cada vez que abres un pull request o subes cambios a `main`, GitHub Actions construye el sitio y lo prueba. Si algo importante falla, el check queda en rojo y sabes que no conviene publicar.

## El recorrido completo

```mermaid
flowchart LR
    A[Push o pull request] --> B[npm ci<br/>instala dependencias]
    B --> C[npm run build<br/>genera dist/]
    C --> D[Instala Playwright,<br/>axe y Lighthouse CI]
    D --> E[Playwright<br/>pruebas de humo]
    D --> F[axe<br/>accesibilidad]
    E --> G[Lighthouse CI<br/>3 corridas sobre dist/]
    F --> G
    G --> H{¿Todo sobre<br/>el mínimo?}
    H -- Sí --> I[Check verde ✅]
    H -- No --> J[Check rojo ❌<br/>revisa el reporte]
```

## Qué revisa cada paso

| Paso | Herramienta | Qué valida | Archivo |
| --- | --- | --- | --- |
| Build | Vite | Que el sitio compila | `package.json` |
| Pruebas de humo | Playwright | Portada, cambio de idioma, enlaces y etiquetas SEO, en escritorio y móvil | `tests/smoke.spec.js` |
| Accesibilidad | axe | Que no haya problemas críticos de accesibilidad (WCAG A y AA) | `tests/a11y.spec.js` |
| Calidad web | Lighthouse CI | Accesibilidad, buenas prácticas y SEO ≥ 90; rendimiento ≥ 85 como aviso | `lighthouserc.json` |

## Cómo se arma una prueba de Playwright

```mermaid
sequenceDiagram
    participant T as Prueba
    participant S as Servidor (vite preview)
    participant N as Navegador
    T->>S: Levanta el sitio en localhost:4173
    T->>N: page.goto('/')
    N->>S: Pide la página
    S-->>N: HTML + JS
    T->>N: Busca el botón "ES / EN" y lo presiona
    T->>N: Lee <html lang>
    T-->>T: expect: el idioma cambió
```

La idea clave: la prueba **actúa como un usuario** (busca por rol y nombre accesible, no por clases CSS) y **verifica un resultado visible**. Así no se rompe si cambias estilos.

## Cómo correrlo en tu equipo

```bash
npm ci
npm run build
npm install --no-save @playwright/test@^1 @axe-core/playwright@^4 @lhci/cli
npx playwright install chromium
npx playwright test        # pruebas de humo y accesibilidad
npx playwright show-report # abre el reporte HTML
npx lhci autorun           # Lighthouse sobre dist/
```

## Dónde ver los resultados

- **Checks del pull request:** verde o rojo, con el log de cada paso.
- **Reporte de Playwright:** en la ejecución de Actions, sección *Artifacts*, archivo `playwright-report`.
- **Reporte de Lighthouse:** el log del paso "Lighthouse CI" deja un enlace al reporte completo.

## Siguientes mejoras posibles

1. Arreglar el lint: `eslint.config.js` usa el formato de ESLint 9, pero `package.json` tiene ESLint 8. Al actualizarlo, agregar `npm run lint` al pipeline.
2. Pasar Playwright, axe y Lighthouse CI a `devDependencies` para fijar versiones.
3. Subir el mínimo de rendimiento de 85 a 90 cuando el sitio lo cumpla.
