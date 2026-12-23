import { SECTIONS_COPY, FECHA_NACIMIENTO } from "../content/sections.js";
import useEdad from "../hooks/useEdad.js";
import "./sections.css";

/* Reemplaza el token {edad} por la edad calculada.
   Si la edad es null (fecha invalida) sacamos la clausula entera que contiene el token
   —"Tengo {edad} años" / "I am {edad} years old"— asi la frase queda sana y nunca se ve "null". */
const conEdad = (texto, edad) => (
    edad === null
        ? texto.replace(/[,.]?\s*[^,.]*\{edad\}[^,.]*/, "")
        : texto.replace("{edad}", edad)
);

/* Seccion Sobre mi: presentacion corta, las tres areas en filas y cierre.
   El token {edad} se puede usar en cualquiera de los textos. */
export default function SobreMi({ language }) {
    const { about } = SECTIONS_COPY[language];
    const edad = useEdad(FECHA_NACIMIENTO);

    return (
        <article className="sec sec-sobre-mi">
            <header className="sec-header">
                <span className="sec-kicker">{about.kicker}</span>
                <h2>{about.title}</h2>
            </header>
            <p className="sec-lead">{conEdad(about.lead, edad)}</p>
            <p className="sec-text">{conEdad(about.body, edad)}</p>
            <ul className="sec-areas">
                {about.areas.map(({ id, title, text }) => (
                    <li className="sec-area" key={id}>
                        <h3>{title}</h3>
                        <p>{conEdad(text, edad)}</p>
                    </li>
                ))}
            </ul>
            {about.closing.map((texto) => (
                <p className="sec-text" key={texto}>{conEdad(texto, edad)}</p>
            ))}
        </article>
    );
}
