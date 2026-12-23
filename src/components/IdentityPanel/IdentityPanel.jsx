import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import fotoPerfil from "../../assets/profile/foto-perfil.jpg";
import { EASING, MOTION } from "../../config/motion";
import { UI } from "../../content/ui";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";
import useNarrowViewport from "../../hooks/useNarrowViewport";
import BranchGlitch from "../BranchGlitch/BranchGlitch.jsx";
import ContactButtons from "../ContactButtons/ContactButtons.jsx";
import RootGlitch from "../RootGlitch/RootGlitch.jsx";
import "./IdentityPanel.css";

/* Rebote al llegar: sigue de largo hacia donde venia (izquierda y arriba), vuelve y se asienta. */
const BOUNCE_KEYFRAMES = [
    { translate: "0px 0px", offset: 0 },
    { translate: "-14px -8px", offset: 0.24 },
    { translate: "7px 4px", offset: 0.5 },
    { translate: "-3px -1.5px", offset: 0.72 },
    { translate: "1px 0.5px", offset: 0.88 },
    { translate: "0px 0px", offset: 1 },
];

/* Sacudida: va y ven horizontal muy leve, rapido y simetrico; se suma al rebote (composite add). */
const SHAKE_KEYFRAMES = [
    { translate: "0px 0px" },
    { translate: "-2px 0px" },
    { translate: "2px 0px" },
    { translate: "-1.5px 0px" },
    { translate: "1.5px 0px" },
    { translate: "-0.75px 0px" },
    { translate: "0.75px 0px" },
    { translate: "0px 0px" },
];

/* La sacudida arranca casi junto con el rebote (fraccion de su duracion), sin esperar a que se asiente. */
const SHAKE_DELAY_RATIO = 0.3;

/* Vuelta de la franja en celular: entra completa desde el borde izquierdo. */
const RETURN_KEYFRAMES = [{ translate: "-100% 0" }, { translate: "0 0" }];

/* Grados de inclinacion por cada px/ms de velocidad horizontal del recorrido. */
const TILT_GAIN = 3;
/* Resorte de la inclinacion (por ms): rigidez y amortiguacion bajas para que rebote un poco al frenar. */
const TILT_STIFFNESS = 0.0009;
const TILT_DAMPING = 0.022;
/* Paso fijo (ms) de la integracion del resorte: estable para esta rigidez y amortiguacion. */
const TILT_STEP = 8;

/* Progreso de scroll del documento entre 0 y 1 (misma cuenta que useScrollPhase). */
function readScrollProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
}

/* Variables de duracion para el CSS (goteo, hover y recorte de la foto), fijas durante toda la vida del componente.
   Las alturas medidas (--identity-h, --text-h, --contact-h) se escriben aparte con setProperty. */
const PANEL_STYLE = {
    "--drop-interval": `${MOTION.dropInterval}ms`,
    "--hover-scale": `${MOTION.hoverScale}ms`,
    "--hover-ease": EASING.out,
    "--slot-reserve": `${MOTION.slotReserve}ms`,
};

/* Capa de fondo fija: franja negra, identidad (foto, nombre, roles), slot del timeline de la franja, pista de scroll
   y pie de contacto. El movimiento hero->franja, el goteo, el hover y el recorte de la foto se resuelven en CSS a
   partir de --scroll-p y de alturas medidas; la sacudida de llegada usa Web Animations. React solo re-renderiza por
   idioma, fase, slot o click. */
export default function IdentityPanel({
    language,
    phase,
    onToggleLanguage,
    theme = "light",
    onToggleTheme,
    slotActive = false,
    compact = false,
    children,
}) {
    const copy = UI[language] ?? UI.es;
    const panelRef = useRef(null);
    const stripRef = useRef(null);
    const identityRef = useRef(null);
    const photoRef = useRef(null);
    const textRef = useRef(null);
    const branchRef = useRef(null);
    const contactRef = useRef(null);
    const previousPhaseRef = useRef(phase);
    const previousCompactRef = useRef(compact);
    const [branchRun, setBranchRun] = useState(0);
    const reducedMotion = usePrefersReducedMotion();
    const narrow = useNarrowViewport();
    const isSplit = phase === "split";

    /* Sacude foto y texto a la vez cuando la fase pasa de hero a split (nunca en el primer render). */
    useEffect(() => {
        const arrived = previousPhaseRef.current === "hero" && phase === "split";
        previousPhaseRef.current = phase;
        if (!arrived || reducedMotion) {
            return undefined;
        }

        /* Rebote y sacudida casi a la vez: la sacudida se suma al rebote en curso. */
        const animations = [photoRef.current, textRef.current, branchRef.current]
            .filter((element) => element && typeof element.animate === "function")
            .flatMap((element) => [
                element.animate(BOUNCE_KEYFRAMES, {
                    duration: MOTION.arrivalBounce,
                    easing: EASING.out,
                }),
                element.animate(SHAKE_KEYFRAMES, {
                    duration: MOTION.arrivalShake,
                    delay: MOTION.arrivalBounce * SHAKE_DELAY_RATIO,
                    easing: "linear",
                    composite: "add",
                }),
            ]);

        return () => animations.forEach((animation) => animation.cancel());
    }, [phase, reducedMotion]);

    /* En celular, al volver al timeline la franja entra desde la izquierda (nunca en el primer render ni al girar a
       una pantalla ancha). Va en layout effect para que no se pinte un cuadro con la franja ya en su lugar. */
    useLayoutEffect(() => {
        const returned = previousCompactRef.current && !compact;
        previousCompactRef.current = compact;
        if (!returned || !isSplit || !narrow || reducedMotion) {
            return undefined;
        }

        const animations = [stripRef.current, photoRef.current, textRef.current, contactRef.current]
            .filter((element) => element && typeof element.animate === "function")
            .map((element) => element.animate(RETURN_KEYFRAMES, { duration: MOTION.barIn, easing: EASING.out }));

        return () => animations.forEach((animation) => animation.cancel());
    }, [compact, isSplit, narrow, reducedMotion]);

    /* Inclina foto y texto hacia donde viajan segun la velocidad del scroll, con un resorte que rebota al frenar.
       Escribe --tilt en la raiz solo mientras hay movimiento; en reposo el loop se apaga. */
    useEffect(() => {
        const root = panelRef.current;
        if (!root) {
            return undefined;
        }
        if (reducedMotion) {
            root.style.setProperty("--tilt", "0deg");
            return undefined;
        }

        let rafId = 0;
        let lastTime = 0;
        let lastP = readScrollProgress();
        let velocityX = 0;
        let angle = 0;
        let spin = 0;

        const step = (now) => {
            const dt = lastTime ? Math.min(48, now - lastTime) : 16;
            lastTime = now;

            /* Velocidad horizontal en px/ms: el recorrido total es (ancho - foto) / 2; negativa yendo a la izquierda. */
            const p = readScrollProgress();
            const travel = (window.innerWidth - (photoRef.current?.offsetWidth ?? 0)) / 2;
            const rawVelocity = (-travel * (p - lastP)) / dt;
            lastP = p;
            velocityX += (rawVelocity - velocityX) * 0.35;

            const target = Math.max(-MOTION.tiltMax, Math.min(MOTION.tiltMax, velocityX * TILT_GAIN));
            /* Integra el resorte en sub-pasos fijos: con un solo paso largo (cuadro lento, pestana en segundo plano)
               la integracion se vuelve inestable y el angulo se dispara. */
            for (let remaining = dt; remaining > 0; remaining -= TILT_STEP) {
                const h = Math.min(TILT_STEP, remaining);
                spin += (TILT_STIFFNESS * (target - angle) - TILT_DAMPING * spin) * h;
                angle += spin * h;
            }
            /* Tope de seguridad: nunca mas de una vez y media la inclinacion maxima. */
            if (!Number.isFinite(angle)) {
                angle = 0;
                spin = 0;
            }
            const limit = MOTION.tiltMax * 1.5;
            angle = Math.max(-limit, Math.min(limit, angle));

            const settled = Math.abs(angle) < 0.01 && Math.abs(spin) < 0.0005 && Math.abs(velocityX) < 0.001;
            if (settled) {
                angle = 0;
                spin = 0;
                velocityX = 0;
                lastTime = 0;
                rafId = 0;
                root.style.setProperty("--tilt", "0deg");
                return;
            }

            root.style.setProperty("--tilt", `${angle.toFixed(3)}deg`);
            rafId = requestAnimationFrame(step);
        };

        const wake = () => {
            if (!rafId) {
                rafId = requestAnimationFrame(step);
            }
        };

        window.addEventListener("scroll", wake, { passive: true });
        return () => {
            window.removeEventListener("scroll", wake);
            cancelAnimationFrame(rafId);
            root.style.setProperty("--tilt", "0deg");
        };
    }, [reducedMotion]);

    /* Dispara el glitch de ramificacion y lleva el scroll al final (igual que deslizar hacia abajo); solo en hero. */
    const activateIdentity = useCallback(() => {
        setBranchRun((run) => run + 1);
        window.scrollTo({
            top: document.documentElement.scrollHeight - window.innerHeight,
            behavior: reducedMotion ? "auto" : "smooth",
        });
    }, [reducedMotion]);

    /* Activa la identidad con Enter o Espacio cuando la foto tiene foco. */
    const handleIdentityKeyDown = useCallback((event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            activateIdentity();
        }
    }, [activateIdentity]);

    /* En hero la foto y el texto se comportan como boton; en split no tienen rol ni foco. */
    /* En split la foto conserva tabIndex -1 (enfocable pero fuera del orden de tabulacion): si perdiera la
       capacidad de foco mientras lo tiene, React la vuelve a enfocar al confirmar el render y ese focus()
       cancela el scroll suave del click, dejando la identidad a mitad de camino. */
    const identityAction = isSplit
        ? { tabIndex: -1 }
        : {
            role: "button",
            tabIndex: 0,
            "aria-label": copy.identityLabel,
            onClick: activateIdentity,
            onKeyDown: handleIdentityKeyDown,
        };

    /* El texto solo responde al click: el boton de teclado es la foto, asi el h1 sigue visible para lectores. */
    const textAction = isSplit ? {} : { onClick: activateIdentity };

    /* Mide el bloque de identidad, el texto y el pie, y publica sus alturas en la raiz como --identity-h, --text-h y
       --contact-h (las usan la traslacion, el slot y el recorte de la foto). Solo cambian en resize o al recortar. */
    useLayoutEffect(() => {
        const root = panelRef.current;
        const targets = [
            [identityRef.current, "--identity-h"],
            [textRef.current, "--text-h"],
            [contactRef.current, "--contact-h"],
        ].filter(([element]) => element);
        if (!root || targets.length === 0) {
            return undefined;
        }

        const lastHeights = new Map();
        const writeHeight = (name, height) => {
            const rounded = Math.round(height * 100) / 100;
            if (lastHeights.get(name) !== rounded) {
                lastHeights.set(name, rounded);
                root.style.setProperty(name, `${rounded}px`);
            }
        };
        const writeAll = () => targets.forEach(([element, name]) => writeHeight(name, element.offsetHeight));

        writeAll();

        if (typeof ResizeObserver === "undefined") {
            window.addEventListener("resize", writeAll);
            return () => window.removeEventListener("resize", writeAll);
        }

        const namesByElement = new Map(targets);
        const observer = new ResizeObserver((entries) => {
            entries.forEach((entry) => {
                const name = namesByElement.get(entry.target);
                if (!name) {
                    return;
                }
                const size = entry.borderBoxSize?.[0]?.blockSize;
                writeHeight(name, size ?? entry.target.offsetHeight);
            });
        });
        targets.forEach(([element]) => observer.observe(element));
        return () => observer.disconnect();
    }, []);

    return (
        <div
            className="identity-panel"
            ref={panelRef}
            data-phase={phase}
            data-slot-active={slotActive || undefined}
            data-compact={compact || undefined}
            style={PANEL_STYLE}
        >
            <RootGlitch />

            <div className="identity-panel__strip" ref={stripRef} aria-hidden="true" />

            <div className="identity-panel__identity" ref={identityRef}>
                <div className="identity-panel__drops" aria-hidden="true">
                    <span className="identity-panel__drop" />
                    <span className="identity-panel__drops-extra">
                        <span className="identity-panel__drop identity-panel__drop--offset" />
                    </span>
                </div>
                <img
                    ref={photoRef}
                    className="identity-panel__photo"
                    src={fotoPerfil}
                    alt={copy.name}
                    width="300"
                    height="375"
                    decoding="async"
                    {...identityAction}
                />
                <div className="identity-panel__text" ref={textRef} {...textAction}>
                    <h1 className="identity-panel__name">{copy.name}</h1>
                    <ul className="identity-panel__roles">
                        {copy.roles.map((role) => (
                            <li key={role}>{role}</li>
                        ))}
                    </ul>
                </div>
                <div className="identity-panel__branch" ref={branchRef} aria-hidden="true">
                    <BranchGlitch runKey={branchRun} />
                </div>
            </div>

            <div className="identity-panel__slot" inert={compact}>{children}</div>

            <div className="identity-panel__hint" aria-hidden="true">
                <span className="identity-panel__hint-lines">
                    <span>{copy.scrollHint}</span>
                    <span className="identity-panel__hint-alt">{copy.clickHint}</span>
                </span>
                <svg className="identity-panel__hint-arrow" viewBox="0 0 24 24" width="18" height="18">
                    <path d="M12 4v15m0 0-6-6m6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>

            <footer className="identity-panel__contact" ref={contactRef} inert={!isSplit || compact}>
                <ContactButtons
                    language={language}
                    onToggleLanguage={onToggleLanguage}
                    theme={theme}
                    onToggleTheme={onToggleTheme}
                />
            </footer>
        </div>
    );
}
