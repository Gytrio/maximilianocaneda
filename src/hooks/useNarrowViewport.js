import { useSyncExternalStore } from "react";

/* Mismo corte que los bloques mobile del CSS (719.98px). */
const QUERY = "(max-width: 719.98px)";

/* Avisa a React cuando la pantalla cruza el corte (resize o giro del celular). */
function subscribe(onChange) {
    const media = window.matchMedia(QUERY);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;

/* Dice si la pantalla es angosta (celular): ahi la franja pasa a barra superior con una seccion abierta. */
export default function useNarrowViewport() {
    return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
