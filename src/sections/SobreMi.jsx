import { SECTIONS_COPY, FECHA_NACIMIENTO } from "../content/sections.js";
import useEdad from "../hooks/useEdad.js";
import "./sections.css";

/* Reemplaza el token {edad} por la edad calculada.
   Si la edad es null (fecha invalida) sacamos la clausula entera que contiene el token
   —"tengo {edad} años" / "{edad} years old"— asi la frase queda sana y nunca se ve "null". */
const conEdad = (texto, edad) => (
    edad === null
        ? texto.replace(/,?\s*[^,.]*\{edad\}[^,.]*/, "")
        : texto.replace("{edad}", edad)
);

/* Seccion Sobre mi: perfil completo, sin desplegable. */
export default function SobreMi({ language }) {
    const { about, intro, miniTags } = SECTIONS_COPY[language];
    const edad = useEdad(FECHA_NACIMIENTO);

    return (
        <article className="sec sec-sobre-mi">
            <header className="sec-header">
                <span className="sec-kicker">{about.kicker}</span>
                <h2>{about.title}</h2>
            </header>
            <p className="sec-lead">{conEdad(intro.lead, edad)}</p>
            <p className="sec-text">{conEdad(intro.body, edad)}</p>
            {about.highlights.map((texto) => (
                <p className="sec-text sec-highlight" key={texto}>{conEdad(texto, edad)}</p>
            ))}
            {about.more.map((texto) => (
                <p className="sec-text" key={texto}>{conEdad(texto, edad)}</p>
            ))}
            <p className="sec-text">
                {conEdad(about.work, edad)}
                <a href="https://twitter.com/ProjInterlude" target="_blank" rel="noreferrer">Interlude.gg</a>
                {conEdad(about.workSpan, edad)}
                <a href="https://live-games.itch.io/" target="_blank" rel="noreferrer">{about.workLab}</a>
                {conEdad(about.workEnd, edad)}
            </p>
            {about.closing.map((texto) => (
                <p className="sec-text" key={texto}>{conEdad(texto, edad)}</p>
            ))}
            <ul className="sec-pills">
                {miniTags.map((tag) => (
                    <li className="sec-pill" key={tag}>{tag}</li>
                ))}
            </ul>
        </article>
    );
}
