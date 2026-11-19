/* Iconos de linea dibujados a mano para las tecnologias que no tienen logo propio en src/assets/tech.
   Toman el color del contexto por currentColor (el tile define color: var(--tile-ink)). */

/* Atributos comunes del set: misma caja, mismo grosor y mismas puntas, asi se leen como familia. */
const BASE = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    focusable: "false",
};

/* Cada entrada devuelve solo el contenido del svg: el svg lo arma el componente. */
const ICONS = {
    /* Las dos llaves del lenguaje con un rayo en el medio. */
    javascript: (
        <>
            <path d="M10 3.6c-2.4 0-1.2 6.6-4 8.4 2.8 1.8 1.6 8.4 4 8.4" />
            <path d="M14 3.6c2.4 0 1.2 6.6 4 8.4-2.8 1.8-1.6 8.4-4 8.4" />
            <path d="M12.9 8.4 10.7 12.4h2.6l-2.2 3.8" />
        </>
    ),
    /* Engranaje con un dado adentro: el framework de RPG sobre el que se arma el juego. */
    ork: (
        <>
            <circle cx="12" cy="12" r="6.8" />
            <path d="M18.8 12h2.2M16.81 16.81l1.55 1.55M12 18.8V21M7.19 16.81 5.64 18.36M5.2 12H3M7.19 7.19 5.64 5.64M12 5.2V3M16.81 7.19l1.55-1.55" />
            <rect x="9.5" y="9.5" width="5" height="5" rx="1.1" />
            <circle cx="12" cy="12" r="0.85" fill="currentColor" stroke="none" />
        </>
    ),
    /* Nodo central con tres ramas: el modelo de lenguaje y sus salidas. */
    llm: (
        <>
            <circle cx="12" cy="12" r="2.8" />
            <circle cx="12" cy="4.6" r="1.8" />
            <circle cx="5.6" cy="15.7" r="1.8" />
            <circle cx="18.4" cy="15.7" r="1.8" />
            <path d="M12 9.2V6.4M9.7 13.5 7.2 14.9M14.3 13.5l2.5 1.4" />
        </>
    ),
    /* Linea de comando: chevron, texto y caret. */
    prompt: (
        <>
            <path d="M4.6 8 8.1 12l-3.5 4" />
            <path d="M10.8 12h5.4" />
            <path d="M18.8 8.8v6.4" />
        </>
    ),
    /* Dos faders: el ajuste fino de un modelo. */
    finetuning: (
        <>
            <path d="M4 9h16M4 15h16" />
            <circle cx="9" cy="9" r="2.1" />
            <circle cx="15" cy="15" r="2.1" />
        </>
    ),
    /* Tres nodos en cadena con flechas: los pasos de un agente. */
    agents: (
        <>
            <circle cx="5.2" cy="12" r="2.2" />
            <circle cx="12" cy="12" r="2.2" />
            <circle cx="18.8" cy="12" r="2.2" />
            <path d="M7.4 12h2.4M8.6 10.9 9.8 12l-1.2 1.1" />
            <path d="M14.2 12h2.4M15.4 10.9 16.6 12l-1.2 1.1" />
        </>
    ),
    /* Conector enchufado entre dos bloques: el protocolo que une modelo y herramientas. */
    mcp: (
        <>
            <rect x="2.6" y="7" width="5.4" height="10" rx="1.2" />
            <rect x="16" y="7" width="5.4" height="10" rx="1.2" />
            <rect x="10.6" y="9.2" width="2.8" height="5.6" rx="0.8" />
            <path d="M8 12h2.6M13.4 12H16" />
            <circle cx="12" cy="10.8" r="0.55" fill="currentColor" stroke="none" />
            <circle cx="12" cy="13.2" r="0.55" fill="currentColor" stroke="none" />
        </>
    ),
    /* Ojo dentro del marco de una camara: analisis de imagen. */
    vision: (
        <>
            <path d="M3 7.5V4.5h3.5M17.5 4.5H21v3M21 16.5v3h-3.5M6.5 19.5H3v-3" />
            <path d="M5.5 12c2-3.4 11-3.4 13 0-2 3.4-11 3.4-13 0Z" />
            <circle cx="12" cy="12" r="1.7" />
        </>
    ),
    /* Hoja con lineas y un marco de reconocimiento sobre una de ellas. */
    ocr: (
        <>
            <rect x="4.5" y="3" width="15" height="18" rx="1.6" />
            <path d="M8 7.3h8M8 17.3h8" />
            <path d="M6.8 12.2V11h1.8M15.4 11h1.8v1.2M17.2 13.8V15h-1.8M8.6 15H6.8v-1.2" />
            <path d="M9.8 13h4.4" />
        </>
    ),
};

/* Icono de linea por nombre. Si el nombre no esta en el mapa no pinta nada. */
export default function TechIcon({ name, className }) {
    const paths = ICONS[name];
    if (!paths) return null;

    return (
        <svg className={className} {...BASE}>
            {paths}
        </svg>
    );
}
