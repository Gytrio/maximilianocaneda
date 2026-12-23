# maximilianocaneda — portfolio

React 19 + Vite, JS puro. Sin dependencias nuevas.

## Como se desarrolla aca

Leer **`.claude/FLUJO-DE-DESARROLLO.md`** antes de escribir codigo. Resumen:

- La sesion principal **delega cuando el pedido cruza dominios**. Si el cambio entra en **un solo
  archivo**, lo escribe y lo verifica ella misma: levantar un agente cuesta mas que el cambio.
- El **Arquitecto** define contratos y reparte archivos (dueño unico por archivo), y escribe el mismo
  los compartidos (`config/motion.js`, `styles/global.css`, `sections/registry.js`).
- **LOGICA** (`hooks/*`, `App.jsx`), **VISUAL** (`*.css`), **CODIGO** (`*.jsx`, `content/*`) y **QA**
  (lint, build, navegador) trabajan en paralelo solo si sus archivos no se cruzan.
- Dominios y dueños por archivo: `docs/arquitectura-portfolio.md`.

## Reglas duras

- Comentarios en español **sin tildes**, cortos.
- Animar solo `transform`, `opacity`, `clip-path`, `mask`.
- Duraciones y curvas siempre desde `src/config/motion.js`.
- Respetar `prefers-reduced-motion` (CSS `@media` + `usePrefersReducedMotion`).
- Verificar con `npx eslint <archivos>`.

## Criterio de diseño (Taste Skill)

Usar Taste Skill como revisor, no para rediseñar. Si contradice esta lista, gana esta lista.

Es identidad del sitio, no se cambia:
- Avance por secciones con el scroll.
- Rotulos chicos sobre los titulos ("PERFIL", "CATALOGO") y etiquetas mono en mayusculas.
- Glitch, circulos de la portada, timeline de puntos y franja con la foto.
- Cinco secciones: no agregar mas para llegar a un minimo.

Si se puede criticar y mejorar:
- Version de celular: recomponer la pagina, no achicarla.
- Proyectos: que se entienda rapido que es cada uno, mi rol y donde verlo.
- Textos: cortos, concretos y sin repetir lo que ya dice otra seccion.
- Contraste, tamaño de letra, foco de teclado y peso de los videos.

Reglas:
- No inventar ni suponer datos, fechas, roles ni resultados. Si falta algo, preguntar.
- Mantener React con CSS propio, sin dependencias nuevas.
- Primero mostrar la critica; cambiar codigo solo despues de mi aprobacion.

## Comandos

- `npm run dev` (dev server, puerto 5173 — ver `.claude/launch.json`)
- `npm run build`
- `npm run lint`
