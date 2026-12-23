import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import IdentityPanel from "./components/IdentityPanel/IdentityPanel.jsx";
import Timeline from "./components/Timeline/Timeline.jsx";
import SectionBar from "./components/SectionBar/SectionBar.jsx";
import SectionStage from "./components/SectionStage/SectionStage.jsx";
import StripGlitch from "./components/StripGlitch/StripGlitch.jsx";
import ThemeWipe from "./components/ThemeWipe/ThemeWipe.jsx";
import useNarrowViewport from "./hooks/useNarrowViewport.js";
import useScrollPhase from "./hooks/useScrollPhase.js";
import useSectionChainScroll from "./hooks/useSectionChainScroll.js";
import useSectionTransition from "./hooks/useSectionTransition.js";
import useTheme from "./hooks/useTheme.js";
import { TIMELINE_SECTIONS, getNextSection, getSection } from "./sections/registry.js";
import { UI } from "./content/ui.js";

const STORAGE_KEY = "portfolio-language";

/* Lee el idioma guardado; localStorage puede fallar en modo privado. */
const readStoredLanguage = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored === "en" || stored === "es" ? stored : "";
    } catch {
        return "";
    }
};

/* Primer idioma del navegador que el portfolio tenga ("es-AR" cuenta como "es"). Si no hay ninguno, ingles. */
const detectLanguage = () => {
    const preferred = navigator.languages?.length ? navigator.languages : [navigator.language ?? ""];
    const codes = preferred.map((tag) => tag.toLowerCase().split("-")[0]);
    return codes.find((code) => code === "es" || code === "en") ?? "en";
};

/* La eleccion manual de una visita anterior le gana al idioma del navegador. */
const readInitialLanguage = () => readStoredLanguage() || detectLanguage();

export default function App() {
    const [language, setLanguage] = useState(readInitialLanguage);
    const ui = UI[language];

    const workspaceRef = useRef(null);
    const lastSelectedRef = useRef(null);

    /* Tema claro u oscuro: sigue al sistema hasta que el visitante elige, y la eleccion se guarda. */
    const { theme, wipe, toggleTheme } = useTheme();

    const { phase, timelineRevealed } = useScrollPhase({ enabled: true });
    const { status, activeId, displayId, switching, origin, dotSize, open, close } = useSectionTransition();
    const sectionOpen = status !== "idle";
    /* El timeline blanco queda visible solo mientras el dot crece en una apertura desde el area blanca. */
    const workspaceCovered = sectionOpen && !(status === "expanding" && !switching);
    /* El timeline de la franja se muestra con una seccion en pantalla y durante un cambio entre secciones. */
    const stripRevealed = activeId !== null && (status === "entering" || status === "open" || switching);

    /* En celular la franja pasa a barra superior con una seccion abierta. El cambio de layout se hace en el
       whiteout: ahi el circulo negro tapa todo el area y no se ve ningun salto. */
    const narrow = useNarrowViewport();
    const compact = narrow && activeId !== null && (status !== "expanding" || switching);

    /* Menu de la barra: al elegir otra seccion sigue tapando la pantalla mientras crece el circulo y se va en el
       whiteout. Se guarda la seccion desde la que se abrio: si cambia o se cierra, el menu se cierra solo. */
    const [menuFrom, setMenuFrom] = useState(null);
    const menuOpen = compact && menuFrom !== null && menuFrom === displayId;
    if (menuFrom !== null && !menuOpen) {
        setMenuFrom(null);
    }
    const closeMenu = useCallback(() => setMenuFrom(null), []);
    const toggleMenu = useCallback(() => setMenuFrom((from) => (from === null ? displayId : null)), [displayId]);

    /* Refleja el idioma en <html lang>: lo usan los lectores de pantalla y el traductor del navegador. */
    useLayoutEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    /* Bloquea el scroll del documento con una seccion abierta. */
    useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle("is-scroll-locked", sectionOpen);
        return () => root.classList.remove("is-scroll-locked");
    }, [sectionOpen]);

    /* Con una seccion abierta el scroll esta bloqueado: si cambia el tamano (p.ej. rotar el celular),
       se lo vuelve a fijar al final para que la identidad siga en la franja. */
    useEffect(() => {
        if (!sectionOpen) {
            return undefined;
        }

        const pinToEnd = () => {
            window.scrollTo({ top: document.documentElement.scrollHeight - window.innerHeight, behavior: "instant" });
        };
        window.addEventListener("resize", pinToEnd);
        return () => window.removeEventListener("resize", pinToEnd);
    }, [sectionOpen]);

    /* Al volver al timeline, devuelve el foco al item que abrio la seccion. */
    useEffect(() => {
        if (status !== "idle" || !lastSelectedRef.current) {
            return undefined;
        }

        const id = lastSelectedRef.current;
        lastSelectedRef.current = null;
        const frame = requestAnimationFrame(() => {
            workspaceRef.current?.querySelector(`[data-timeline-id="${id}"]`)?.focus({ preventScroll: true });
        });
        return () => cancelAnimationFrame(frame);
    }, [status]);

    const timelineItems = useMemo(
        () =>
            TIMELINE_SECTIONS.map(({ id, label, interactive }) => ({
                id,
                label: label[language],
                interactive,
            })),
        [language]
    );

    /* Pasa la posicion del dot clickeado a coordenadas del workspace y arranca la transicion. Con la barra
       superior (celular, dentro de una seccion) el circulo nace del centro de su borde de abajo. */
    const handleSelect = useCallback(
        (id, dotElement) => {
            const workspace = workspaceRef.current;
            if (!workspace || !dotElement) {
                return;
            }

            const area = workspace.getBoundingClientRect();
            const dot = dotElement.getBoundingClientRect();
            lastSelectedRef.current = id;
            open(id, {
                origin: compact
                    ? { x: area.width / 2, y: 0 }
                    : {
                        x: dot.left + dot.width / 2 - area.left,
                        y: dot.top + dot.height / 2 - area.top,
                    },
                dotSize: dot.width,
            });
        },
        [compact, open]
    );

    /* Desde el menu, la seccion que ya esta abierta solo cierra el menu. */
    const handleMenuSelect = useCallback(
        (id, dotElement) => {
            if (id === activeId) {
                closeMenu();
                return;
            }
            handleSelect(id, dotElement);
        },
        [activeId, closeMenu, handleSelect]
    );

    /* Boton "Siguiente seccion" al pie de cada una: mismo paso que la cadena de scroll, desde el dot de la franja. */
    const nextSection = getNextSection(displayId);
    const nextId = nextSection?.id ?? null;
    const handleNext = useCallback(() => {
        handleSelect(nextId, document.querySelector(`.identity-panel [data-timeline-id="${nextId}"] .tl-dot`));
    }, [handleSelect, nextId]);

    /* Scroll en cadena: del timeline negro a la primera seccion y de cada seccion a la siguiente o la anterior. */
    useSectionChainScroll({
        enabled: !menuOpen,
        phase,
        timelineRevealed,
        status,
        activeId,
        onSelect: handleSelect,
        onClose: close,
    });

    /* Cambia el idioma a mano. Solo esta eleccion se guarda: la deteccion se repite en cada visita. */
    const handleToggleLanguage = useCallback(() => {
        const next = language === "en" ? "es" : "en";
        setLanguage(next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            /* Sin persistencia: la proxima visita vuelve a usar el idioma del navegador. */
        }
    }, [language]);

    const ActiveSection = getSection(displayId)?.Component ?? null;

    return (
        <>
            <IdentityPanel
                language={language}
                phase={phase}
                onToggleLanguage={handleToggleLanguage}
                theme={theme}
                onToggleTheme={toggleTheme}
                slotActive={activeId !== null}
                compact={compact}
            >
                <Timeline
                    variant="strip"
                    exit="reverse"
                    items={timelineItems}
                    revealed={stripRevealed}
                    covered={false}
                    label={ui.timelineLabel}
                    activeId={activeId}
                    onSelect={handleSelect}
                />
            </IdentityPanel>
            <StripGlitch phase={phase} compact={compact} />

            {compact && (
                <SectionBar
                    language={language}
                    sectionLabel={getSection(activeId)?.label[language] ?? ""}
                    menuOpen={menuOpen}
                    onToggleMenu={toggleMenu}
                    onCloseMenu={closeMenu}
                    onToggleLanguage={handleToggleLanguage}
                    theme={theme}
                    onToggleTheme={toggleTheme}
                >
                    <Timeline
                        variant="strip"
                        items={timelineItems}
                        revealed={menuOpen}
                        covered={false}
                        label={ui.timelineLabel}
                        activeId={activeId}
                        onSelect={handleMenuSelect}
                    />
                </SectionBar>
            )}

            <div
                className="workspace"
                ref={workspaceRef}
                data-phase={phase}
                data-compact={compact || undefined}
                inert={menuOpen}
            >
                <Timeline
                    items={timelineItems}
                    revealed={timelineRevealed}
                    covered={workspaceCovered}
                    label={ui.timelineLabel}
                    onSelect={handleSelect}
                />
                <SectionStage
                    status={status}
                    activeId={activeId}
                    displayId={displayId}
                    switching={switching}
                    origin={origin}
                    dotSize={dotSize}
                    backLabel={ui.back}
                    nextLabel={ui.nextSection}
                    nextName={nextSection?.label[language] ?? null}
                    onNext={handleNext}
                    onClose={close}
                >
                    {ActiveSection && <ActiveSection language={language} />}
                </SectionStage>
            </div>

            {/* Recorrido de scroll que mueve el hero hacia la franja. */}
            <div className="scroll-runway" aria-hidden="true">
                <div className="scroll-stop" />
                <div className="scroll-stop" />
            </div>

            {/* Circulo que tapa todo el viewport mientras se cambia el tema. */}
            {wipe && <ThemeWipe wipe={wipe} />}
        </>
    );
}
