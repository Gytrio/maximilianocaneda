import { useEffect, useId, useRef } from "react";
import fotoPerfil from "../../assets/profile/foto-perfil.jpg";
import { EASING, MOTION } from "../../config/motion";
import { UI } from "../../content/ui";
import ContactButtons from "../ContactButtons/ContactButtons.jsx";
import "./SectionBar.css";

/* Duraciones y curva para el CSS, fijas durante toda la vida del componente. */
const BAR_STYLE = {
    "--bar-in": `${MOTION.barIn}ms`,
    "--menu-in": `${MOTION.menuIn}ms`,
    "--menu-out": `${MOTION.menuOut}ms`,
    "--bar-ease": EASING.out,
};

/* Barra superior de celular con una seccion abierta: identidad, nombre de la seccion y un menu desplegable con el
   timeline (children) y los botones de contacto. */
export default function SectionBar({
    language,
    sectionLabel,
    menuOpen,
    onToggleMenu,
    onCloseMenu,
    onToggleLanguage,
    theme,
    onToggleTheme,
    children,
}) {
    const ui = UI[language] ?? UI.es;
    const menuId = useId();
    const toggleRef = useRef(null);

    /* Con el menu abierto, Escape cierra solo el menu. Va en captura y frena el evento: SectionStage escucha el mismo
       Escape en window y cerraria la seccion. */
    useEffect(() => {
        if (!menuOpen) {
            return undefined;
        }
        const onKeyDown = (event) => {
            if (event.key !== "Escape") {
                return;
            }
            event.stopPropagation();
            onCloseMenu?.();
        };
        window.addEventListener("keydown", onKeyDown, true);
        return () => window.removeEventListener("keydown", onKeyDown, true);
    }, [menuOpen, onCloseMenu]);

    /* Al cerrarse, el menu queda inert: el foco vuelve al boton para no perderse. En un cambio de seccion despues
       lo toma el panel nuevo. */
    useEffect(() => {
        if (!menuOpen) {
            return undefined;
        }
        const toggle = toggleRef.current;
        return () => toggle?.focus({ preventScroll: true });
    }, [menuOpen]);

    return (
        <div className="section-bar" data-open={menuOpen || undefined} style={BAR_STYLE}>
            <div className="section-bar__top">
                <img className="section-bar__photo" src={fotoPerfil} alt="" width="40" height="40" decoding="async" />
                <div className="section-bar__text">
                    <span className="section-bar__name">{ui.name}</span>
                    <span className="section-bar__section">{sectionLabel}</span>
                </div>
                <button
                    type="button"
                    className="section-bar__toggle"
                    ref={toggleRef}
                    aria-expanded={menuOpen}
                    aria-controls={menuId}
                    aria-label={menuOpen ? ui.menuClose : ui.menuOpen}
                    onClick={onToggleMenu}
                >
                    <span className="section-bar__toggle-label" aria-hidden="true">{ui.menu}</span>
                    <span className="section-bar__toggle-icon" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                    </span>
                </button>
            </div>

            <div className="section-bar__menu" id={menuId} inert={!menuOpen}>
                <div className="section-bar__nav">{children}</div>
                <div className="section-bar__contact">
                    <ContactButtons
                        language={language}
                        onToggleLanguage={onToggleLanguage}
                        theme={theme}
                        onToggleTheme={onToggleTheme}
                    />
                </div>
            </div>
        </div>
    );
}
