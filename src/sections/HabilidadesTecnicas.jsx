import { SECTIONS_COPY, PRIMARY_TECH, SECONDARY_TECH } from "../content/sections.js";
import { MOTION, EASING } from "../config/motion.js";
import TechIcon from "./skills/TechIcon.jsx";
import "./sections.css";

/* Grilla de tecnologias: cada tile es un boton enfocable con el tooltip asociado por aria-describedby.
   El tooltip se posiciona y se anima entero en CSS; aca solo se declara el nodo. */
function TechGrid({ items, tech, tipVars }) {
    return (
        <ul className="sec-tech-grid" style={tipVars}>
            {items.map(({ id, src, icon }) => {
                const { name, tip } = tech[id];

                return (
                    <li className="sec-tech" key={id}>
                        <button type="button" className="sec-tech-tile" aria-describedby={`tip-${id}`}>
                            {src ? (
                                <img className="sec-tech-icon" src={src} alt={name} loading="lazy" />
                            ) : (
                                <TechIcon name={icon} className="sec-tech-icon sec-tech-icon--line" />
                            )}
                            <span className="sec-tech-name">{name}</span>
                        </button>
                        {/* data-typewriter="off": useTypewriter no debe escribir texto que esta oculto. */}
                        <span className="sec-tech-tip" id={`tip-${id}`} role="tooltip" data-typewriter="off">
                            {tip}
                        </span>
                    </li>
                );
            })}
        </ul>
    );
}

/* Seccion Habilidades tecnicas: stack principal por grupo y herramientas de produccion de assets. */
export default function HabilidadesTecnicas({ language }) {
    const copy = SECTIONS_COPY[language].skills;
    /* Tiempos del tooltip desde motion.js, pasados al CSS como custom properties. */
    const tipVars = {
        "--tip-in": MOTION.tipIn + "ms",
        "--tip-out": MOTION.tipOut + "ms",
        "--tip-ease": EASING.out,
    };

    return (
        <article className="sec sec-habilidades">
            <header className="sec-header">
                <span className="sec-kicker">{copy.kicker}</span>
                <h2>{copy.title}</h2>
            </header>
            <p className="sec-text">{copy.intro}</p>
            {PRIMARY_TECH.map((group) => (
                <div className="sec-tech-group" key={group.id}>
                    <h3 className="sec-tech-group-title">{copy.groups[group.id]}</h3>
                    <TechGrid items={group.items} tech={copy.tech} tipVars={tipVars} />
                </div>
            ))}
            <h3 className="sec-subtitle">{copy.secondaryTitle}</h3>
            <p className="sec-text">{copy.secondaryIntro}</p>
            <TechGrid items={SECONDARY_TECH} tech={copy.tech} tipVars={tipVars} />
        </article>
    );
}
