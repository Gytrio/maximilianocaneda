import { useCallback, useEffect, useRef, useState } from "react";
import { UI } from "../../content/ui";

/* Tiempo (ms) que el boton de correo muestra el estado "copiado". */
const COPIED_MS = 2200;

/* Copia un texto al portapapeles, con respaldo para navegadores sin Clipboard API. */
async function copyToClipboard(text) {
    const copyWithTextarea = () => {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.top = "-1000px";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(helper);
        return copied;
    };

    try {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch {
        /* La Clipboard API puede fallar en contexto no seguro: se usa el respaldo. */
    }

    try {
        return copyWithTextarea();
    } catch {
        return false;
    }
}

/* Los cuatro botones de contacto y ajustes (LinkedIn, copiar correo, idioma y tema), sin contenedor propio.
   Los usan el pie de la franja y el menu de la barra superior; los estilos viven en IdentityPanel.css. */
export default function ContactButtons({ language, onToggleLanguage, theme = "light", onToggleTheme }) {
    const copy = UI[language] ?? UI.es;
    const copiedTimerRef = useRef(null);
    const [emailCopied, setEmailCopied] = useState(false);

    /* Limpia el timer del estado "copiado" al desmontar. */
    useEffect(() => () => clearTimeout(copiedTimerRef.current), []);

    /* Copia el correo y muestra la confirmacion durante COPIED_MS. */
    const handleCopyEmail = useCallback(async () => {
        const copied = await copyToClipboard(copy.contact.email);
        clearTimeout(copiedTimerRef.current);
        setEmailCopied(copied);
        if (copied) {
            copiedTimerRef.current = setTimeout(() => setEmailCopied(false), COPIED_MS);
        }
    }, [copy.contact.email]);

    /* Pasa al toggle el centro y el tamano del boton en coordenadas de viewport: ahi nace el circulo del tema. */
    const handleToggleTheme = useCallback((event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        onToggleTheme?.({
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
            size: Math.max(rect.width, rect.height),
        });
    }, [onToggleTheme]);

    const copyLabel = emailCopied ? copy.contact.copied : copy.contact.copy;

    return (
        <>
            <a
                className="identity-panel__btn identity-panel__btn--icon"
                href={copy.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
            >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                    <path
                        fill="currentColor"
                        d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.83v1.5h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13v5.43h-4v-4.82c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.9h-4v-11Z"
                    />
                </svg>
            </a>

            <button
                type="button"
                className="identity-panel__btn identity-panel__btn--copy"
                onClick={handleCopyEmail}
                data-copied={emailCopied || undefined}
                title={copy.contact.email}
            >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                    {emailCopied ? (
                        <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    ) : (
                        <path d="M3.5 6.5h17v11h-17zM4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                    )}
                </svg>
                <span className="identity-panel__copy-label" aria-live="polite">{copyLabel}</span>
            </button>

            <button
                type="button"
                className="identity-panel__btn identity-panel__btn--lang"
                onClick={onToggleLanguage}
                aria-label={copy.toggleLabel}
            >
                <span data-active={language === "es" || undefined}>ES</span>
                <span className="identity-panel__lang-sep">/</span>
                <span data-active={language === "en" || undefined}>EN</span>
            </button>

            <button
                type="button"
                className="identity-panel__btn identity-panel__btn--icon identity-panel__btn--theme"
                onClick={handleToggleTheme}
                aria-label={copy.themeLabel}
                aria-pressed={theme === "dark"}
                title={copy.themeNames[theme === "dark" ? "light" : "dark"]}
            >
                {/* Icono del tema al que se cambia: sol si hoy esta oscuro, luna si esta claro */}
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                    {theme === "dark" ? (
                        <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    ) : (
                        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    )}
                </svg>
            </button>
        </>
    );
}
