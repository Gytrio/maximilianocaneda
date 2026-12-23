/* Textos y assets de las secciones del timeline (es/en). */
import lost from "../assets/projects/lost-in-the-swamp.png";
import steven from "../assets/projects/where-is-steven.jpg";
import catacombs from "../assets/projects/catacombs-of-empire.jpg";

import csharpLogo from "../assets/tech/csharp.png";
import unityLogo from "../assets/tech/unity.png";
import gitLogo from "../assets/tech/git.svg";
import reactLogo from "../assets/tech/react.svg";
import reaperLogo from "../assets/tech/reaper.svg";
import pythonLogo from "../assets/tech/python.svg";
import htmlLogo from "../assets/tech/html5.svg";
import cssLogo from "../assets/tech/css3.svg";
import blenderLogo from "../assets/tech/blender.svg";

/* Ruta de un medio de /public/media/projects/<id>/ respetando el base de GitHub Pages.
   Cada proyecto tiene su carpeta con el mismo id que usa en PROJECTS.
   El nombre del archivo se escribe tal cual esta en el disco: se codifica aca para los espacios. */
const projectMedia = (id, file) => `${import.meta.env.BASE_URL}media/projects/${id}/${encodeURIComponent(file)}`;

/* Datos de cada proyecto que no dependen del idioma, del mas reciente al mas viejo (orden en que se muestran).
   - period: { start, end } => "2021 - 2022" | { start } => "2021" | { start, current: true } => "2021 - Actualidad"
   - video (opcional): { type: "file", src } para un archivo propio, { type: "youtube", id } para YouTube.
     Se reproduce solo, sin controles, en silencio y en bucle mientras el proyecto esta en pantalla.
   - poster (opcional): imagen que se ve hasta que el video arranca (o la imagen principal si no hay video).
   - status (opcional): "development" muestra el cartel "En desarrollo" junto al titulo.
   - hidden (opcional): true saca el proyecto de la pagina sin borrar sus datos ni sus textos.
   - images (opcional): fotos extra. Con video se muestran en mosaico debajo del video y el texto no continua
     por debajo; sin video, las fotos son el medio principal (mosaico si son varias).
   Los textos (titulo y descripcion) estan en SECTIONS_COPY[idioma].projects.items, con el mismo id. */
/* Fecha de nacimiento: de aca sale la edad que se muestra en "Sobre mi" (token {edad}). */
export const FECHA_NACIMIENTO = "2000-04-05";

export const PROJECTS = [
    {
        id: "simulador-assistcargo",
        period: { start: 2026 },
        video: { type: "file", src: projectMedia("simulador-assistcargo", "demo.webm") },
        images: [1, 2, 3, 4].map((n) => projectMedia("simulador-assistcargo", `expo-panama-${n}.jpeg`)),
    },
    {
        id: "automatizador-ia",
        period: { start: 2026 },
        video: { type: "file", src: projectMedia("automatizador-ia", "demo.webm") },
    },
    {
        id: "faultline",
        hidden: true,
        period: { start: 2026, current: true },
        status: "development",
        video: { type: "file", src: projectMedia("faultline", "gameplay.webm") },
    },
    {
        id: "catacombs-of-empire",
        period: { start: 2021, end: 2022 },
        video: { type: "file", src: projectMedia("catacombs-of-empire", "gameplay.webm") },
        poster: catacombs,
    },
    {
        id: "where-is-steven",
        period: { start: 2021, end: 2022 },
        video: { type: "file", src: projectMedia("where-is-steven", "gameplay.webm") },
        poster: steven,
    },
    {
        id: "lost-in-the-swamp",
        period: { start: 2021 },
        video: { type: "file", src: projectMedia("lost-in-the-swamp", "gameplay.webm") },
        poster: lost,
    },
].filter((project) => !project.hidden);

/* Tecnologias principales agrupadas por las tres patas del perfil.
   Cada entrada lleva `src` (logo de src/assets/tech) o `icon` (icono de linea de sections/skills/TechIcon).
   El nombre visible y el tooltip dependen del idioma: viven en SECTIONS_COPY[idioma].skills.tech[id]. */
export const PRIMARY_TECH = [
    {
        id: "fullstack",
        items: [
            { id: "react", src: reactLogo },
            { id: "javascript", icon: "javascript" },
            { id: "python", src: pythonLogo },
            { id: "html5", src: htmlLogo },
            { id: "css3", src: cssLogo },
            { id: "git", src: gitLogo },
        ],
    },
    {
        id: "ai",
        items: [
            { id: "llm", icon: "llm" },
            { id: "prompt", icon: "prompt" },
            { id: "finetuning", icon: "finetuning" },
            { id: "agents", icon: "agents" },
            { id: "mcp", icon: "mcp" },
            { id: "vision", icon: "vision" },
            { id: "ocr", icon: "ocr" },
        ],
    },
    {
        id: "games",
        items: [
            { id: "unity", src: unityLogo },
            { id: "csharp", src: csharpLogo },
            { id: "ork", icon: "ork" },
        ],
    },
];

/* Herramientas de produccion de assets: audio y 3D. Misma forma que las principales, sin grupos. */
export const SECONDARY_TECH = [
    { id: "reaper", src: reaperLogo },
    { id: "blender", src: blenderLogo },
];

export const SECTIONS_COPY = {
    es: {
        intro: {
            lead: "Trabajo en tres frentes: desarrollo de videojuegos, desarrollo full stack e ingeniería de Inteligencia Artificial. Me especializo en llevar una idea desde el primer prototipo hasta un producto terminado, sea un juego, una aplicación o un sistema que resuelve un problema concreto.",
            body: "Programo con Unity y C# desde hace más de cuatro años, con React y Python del lado de las aplicaciones, y uso Inteligencia Artificial como una herramienta más del desarrollo.",
            featuredLabel: "Proyecto destacado",
            featuredTitle: "Lost in the Swamp",
        },
        miniTags: [
            "Unity", "C#", "Python", "React",
            "Inteligencia Artificial", "LLM", "MCP", "Prompt engineering", "Fine-tuning", "Visión por computadora", "OCR",
            "Game design", "Level design", "UI/UX", "ORK Framework", "Realidad virtual",
            "POO", "Clean Code", "Metodologías ágiles",
        ],
        about: {
            title: "Sobre mí",
            kicker: "Perfil",
            highlights: [
                "Soy Maximiliano Caneda, tengo {edad} años, vivo en Argentina y soy Licenciado en Producción de Simuladores y Videojuegos por la Universidad Abierta Interamericana (UAI), con un promedio de 8.70 y una tesis que estudió cómo el nivel competitivo impacta en la respuesta emocional de los jugadores.",
                "Las tres patas de mi perfil —game developer, full stack developer e ingeniería de IA— pesan lo mismo y se alimentan entre sí: la primera me enseñó a cerrar productos complejos bajo plazos, la segunda a que lleguen al usuario, y la tercera a resolver con software lo que antes no era viable. Me muevo con soltura en todo el ciclo de desarrollo —prototipado, gameplay, UI/UX, optimización, testing y builds— aplicando POO, Clean Code y metodologías ágiles.",
                "Entre marzo y diciembre de 2026 trabajé part time en Team Brunomir, un estudio de Uruguay, donde desarrollé Dungeon Dread, todavía en producción: un RPG de fantasía medieval y magia, de tono oscuro, con animaciones y diseños dibujados a mano. Ahí me encargué de la UI/UX, del testing y del manejo de ORK Framework, el sistema de RPG sobre el que está armado. Ese mismo año completé el taller de Narrativa Invisible en Academia Pira para seguir afilando el diseño narrativo.",
            ],
            more: [
                "Como full stack developer trabajo con React y JavaScript en la interfaz, y con Python en el procesamiento de datos y la automatización; este mismo portfolio está hecho en React. Me recibí de Técnico en Programación como Desarrollador Full Stack y en 2026 completé la capacitación en Desarrollo Full Stack con React.js en Talento Tech. Es la pata que hace que una solución no se quede en un script suelto y llegue al usuario como una aplicación que puede usar.",
                "En Inteligencia Artificial aplicada desarrollo simulaciones y automatizaciones de punta a punta. Para AssistCargo hice un simulador que recrea situaciones típicas de riesgo en el transporte de carga y demuestra de forma interactiva cómo la aseguradora protege los contenedores. Para la empresa Satelital armé un programa que escanea comprobantes en PDF y fotos para las rendiciones de gastos: extrae los montos, los clasifica en las distintas cuentas contables y compara la descripción de cada gasto con el concepto declarado para corregirlo cuando no coinciden. Si la descripción dice “compra de merienda para ejecutivos” pero el concepto cargado es “viaje y transporte”, lo reasigna a “consumo de viáticos” y recién ahí genera el archivo listo para enviar al área correspondiente. Para que esa clasificación fuera confiable hice fine-tuning de un modelo con los casos reales de la empresa.",
                "Estoy metido de lleno en el ecosistema de la Inteligencia Artificial aplicada al desarrollo: modelos de lenguaje (LLM), prompt engineering, fine-tuning de modelos para tareas concretas, agentes, el protocolo MCP para conectarlos con herramientas reales, y visión por computadora y OCR para leer documentos. Lo trato como una herramienta más del pipeline, tanto para acelerar el desarrollo como para construir funcionalidades que antes no eran viables.",
                "Como game developer, en Games Station Studio desarrollé mecánicas para títulos publicados como Grow Empire: Rome y Heroes of Valhalla, donde diseñé el sistema de habilidades automatizado. Además refactoricé y optimicé código legacy, corregí bugs, hice testing y documentación, reparé herramientas internas del equipo y trabajé codo a codo con arte y game design.",
            ],
            work: "Antes, en ",
            workSpan: " desarrollé de punta a punta Lost in the Swamp, Where is Steven? y Catacombs of Empire, y como estudiante me formé en el ",
            workLab: "Laboratorio de videojuegos experimentales de la UAI",
            workEnd: " y en Lightning Vortex Technologies.",
            closing: [
                "Mi base técnica arrancó en la escuela secundaria técnica, en la EEST N° 5 “John F. Kennedy”, y cuento con inglés técnico para trabajar con documentación, herramientas y equipos internacionales. Busco proyectos donde esos tres frentes se crucen: productos interactivos, con ingeniería sólida detrás y con Inteligencia Artificial usada donde de verdad aporta.",
            ],
            showMore: "Ver más",
            showLess: "Retraer",
        },
        education: {
            kicker: "Formación",
            title: "Estudios",
            intro: "Mi formación académica, de la escuela técnica a la licenciatura.",
            items: [
                {
                    period: "2021 - 2024",
                    title: "Lic. en Producción de Simuladores y Videojuegos",
                    place: "Universidad Abierta Interamericana (UAI)",
                    details: [
                        "Promedio 8.70.",
                        "Tesis: “El bajo nivel competitivo genera respuestas emocionales agresivas en jugadores”.",
                    ],
                },
                {
                    period: "2019 - 2021",
                    title: "Tec. Universitaria en Desarrollo de Videojuegos",
                    details: ["Formación universitaria previa a la licenciatura."],
                },
                {
                    period: "2012 - 2018",
                    title: "Técnico en Programación",
                    place: "EEST N° 5 “John F. Kennedy”",
                    details: [
                        "Me recibí como Desarrollador Full Stack.",
                        "Base sólida en algoritmos, estructuras de datos y desarrollo de software.",
                    ],
                },
                {
                    period: "2007 - 2018",
                    title: "Educación en inglés",
                    details: [
                        "Me permite trabajar con documentación técnica, pipelines y referencias de programación internacionales.",
                    ],
                },
            ],
            trainingTitle: "Capacitaciones",
            training: [
                {
                    period: "2026",
                    title: "Taller de Narrativa Invisible",
                    place: "Capacitación · Academia Pira",
                    details: ["Diseño narrativo aplicado: contar la historia desde el espacio, los sistemas y las mecánicas."],
                },
                {
                    period: "2026",
                    title: "Desarrollo Full Stack con React.js",
                    place: "Capacitación · Talento Tech",
                    details: ["Programación web moderna para complementar mi perfil de desarrollador."],
                },
                {
                    period: "2019",
                    title: "Programación Android con Java",
                    place: "Capacitación · INET",
                    details: [
                        "Programación de aplicaciones Android nativas en Java en el Instituto Nacional de Educación Tecnológica (INET).",
                    ],
                },
            ],
        },
        experience: {
            kicker: "Trayectoria",
            title: "Experiencia laboral",
            intro: "Los estudios y equipos donde desarrollé videojuegos.",
            items: [
                {
                    period: "01/03/2026 - 01/12/2026",
                    title: "Team Brunomir",
                    place: "Unity Developer · Part time · Uruguay",
                    details: [
                        "Desarrollo de Dungeon Dread, un RPG de fantasía medieval y magia de tono oscuro, con animaciones y diseños dibujados a mano. En producción.",
                        "UI/UX del juego, testing y manejo de ORK Framework, el sistema de RPG sobre el que está armado.",
                        "Desarrollo en C# con Unity, trabajando en remoto con el equipo.",
                    ],
                },
                {
                    period: "2024 - 2025",
                    title: "Games Station Studio",
                    place: "Unity Developer",
                    details: [
                        "Desarrollé mecánicas para los juegos Heroes of Valhalla y Grow Empire Rome.",
                        "Refactorización de código, optimización, corrección de bugs, testing, documentación y reparación de herramientas para el desarrollo legacy.",
                        "Desarrollo en C# usando patrones de diseño y prácticas variadas, en contacto con distintas disciplinas de arte y game design.",
                    ],
                },
                {
                    period: "2020 - 2024",
                    title: "Laboratorio LIVE - UAI",
                    place: "Investigador experimental",
                    details: [
                        "Desarrollo de juegos y prototipos con mecánicas experimentales o poco usadas.",
                        "Desarrollo en C# usando patrones de diseño y prácticas como Facade, State, Clean Code y POO.",
                    ],
                },
                {
                    period: "2022 - 2023",
                    title: "Lightning Vortex Technologies",
                    place: "Unity Developer",
                    details: [
                        "Desarrollo de UI/UX de menús, opciones e inventario.",
                        "Corrección de bugs y testing.",
                        "Desarrollo en C# con el motor Unity.",
                        "Mockups orientados a juegos multijugador.",
                    ],
                },
                {
                    period: "2021 - 2022",
                    title: "Interlude.gg",
                    place: "Empresa de juegos NFT",
                    details: [
                        "Desarrollé los juegos Lost in the Swamp, Where is Steven? y Catacombs of Empire junto a sus 4 mapas en Unity, con total libertad creativa.",
                        "Desarrollo en C# aplicando prácticas, principios y patrones como POO, metodologías ágiles, Clean Code y State.",
                        "Arreglé y documenté assets estéticos, mecánicas y tools.",
                        "Trabajé con un equipo multidisciplinario de Francia, Uruguay y Argentina.",
                        "Verificación y generación de builds para PC.",
                    ],
                },
            ],
        },
        skills: {
            title: "Habilidades técnicas",
            kicker: "Stack",
            intro: "Las tecnologías con las que trabajo, agrupadas por las tres patas de mi perfil. Cada una lleva una nota de qué es y para qué la uso.",
            groups: {
                games: "Videojuegos",
                fullstack: "Full stack",
                ai: "IA aplicada",
            },
            secondaryTitle: "Herramientas de producción de assets",
            secondaryIntro: "Cuando un proyecto necesita su propio sonido o sus propios modelos, los produzco yo con estas dos.",
            tech: {
                unity: {
                    name: "Unity",
                    tip: "Motor de videojuegos 2D y 3D. Es donde armo escenas, física, UI y builds: salieron de ahí todos mis juegos y el simulador de realidad virtual.",
                },
                csharp: {
                    name: "C#",
                    tip: "El lenguaje de todo lo que corre dentro de Unity: mecánicas, sistemas de gameplay y herramientas de editor.",
                },
                ork: {
                    name: "ORK Framework",
                    tip: "Framework de RPG para Unity: define combate, inventario, diálogos y progresión por datos en vez de por código. Es el sistema sobre el que está armado Dungeon Dread.",
                },
                react: {
                    name: "React",
                    tip: "Librería de interfaces por componentes. Es con lo que construyo las aplicaciones web, este portfolio incluido.",
                },
                javascript: {
                    name: "JavaScript",
                    tip: "El lenguaje del navegador. Lo uso para la lógica de la interfaz y para conectar la aplicación con las APIs que consume.",
                },
                python: {
                    name: "Python",
                    tip: "Lo uso del lado del procesamiento: automatizaciones, scripts de datos y todo lo que toca modelos de IA.",
                },
                html5: {
                    name: "HTML5",
                    tip: "La estructura y la semántica de cada página. Define qué es cada cosa antes de darle estilo o comportamiento.",
                },
                css3: {
                    name: "CSS3",
                    tip: "Estilos, layout y animación. Acá resuelvo el diseño responsive y el movimiento de la interfaz sin pasar por JavaScript.",
                },
                git: {
                    name: "Git",
                    tip: "Control de versiones. Llevo el historial del proyecto en ramas y lo comparto con el equipo por repositorio remoto.",
                },
                llm: {
                    name: "LLM",
                    tip: "Modelos de lenguaje. Los integro como un componente más del sistema: clasificar texto, leer comprobantes o devolver una salida con formato fijo.",
                },
                prompt: {
                    name: "Prompt engineering",
                    tip: "Diseñar las instrucciones para que un modelo responda de forma estable y verificable. Es el primer ajuste, antes de pensar en entrenar nada.",
                },
                finetuning: {
                    name: "Fine-tuning",
                    tip: "Entrenar un modelo con los casos reales del proyecto. Lo hice para clasificar los gastos de Satelital, donde el prompt solo no alcanzaba.",
                },
                agents: {
                    name: "Agentes",
                    tip: "Modelos con herramientas y varios pasos de decisión. Los armo para tareas que no se resuelven en una sola respuesta.",
                },
                mcp: {
                    name: "MCP",
                    tip: "Protocolo que conecta un modelo con herramientas y datos reales. Lo uso para que un agente opere sobre el sistema y no se quede conversando.",
                },
                vision: {
                    name: "Visión por computadora",
                    tip: "Análisis de imágenes para detectar y ubicar lo que hay en ellas. Lo uso para leer fotos de comprobantes y validar su contenido.",
                },
                ocr: {
                    name: "OCR",
                    tip: "Extracción de texto desde imágenes y PDF. Es la primera etapa del automatizador de rendiciones: pasa el comprobante a datos.",
                },
                reaper: {
                    name: "Reaper",
                    tip: "Estación de audio digital. Grabo y edito acá los efectos de sonido y la música que después entran al juego.",
                },
                blender: {
                    name: "Blender",
                    tip: "Suite 3D. Modelo, texturizo y preparo assets propios para exportarlos a Unity cuando el proyecto los necesita.",
                },
            },
        },
        projects: {
            title: "Proyectos",
            kicker: "Catálogo",
            intro: "Juegos completos desarrollados para clientes y como pruebas técnicas.",
            present: "Actualidad",
            timelineLabel: "Línea de tiempo de proyectos",
            inDevelopment: "En desarrollo",
            next: "Siguiente proyecto",
            prev: "Proyecto anterior",
            items: [
                {
                    id: "simulador-assistcargo",
                    title: "Simulador AssistCargo",
                    description: [
                        "Simulador de realidad virtual que desarrollé en Unity, compatible con Meta Quest 2, Quest 3 y Quest 3S. Muestra los beneficios y las características de contratar a AssistCargo para asegurar los contenedores desde la salida hasta la llegada.",
                        "En la simulación, el usuario toma el rol del chofer y, además, puede ver el interior del contenedor durante el viaje y en el punto de llegada.",
                        "Lo desarrollé entre el 21 de septiembre y el 22 de octubre de 2026, para la exposición sobre seguridad en el rubro marítimo realizada en Panamá.",
                    ],
                },
                {
                    id: "automatizador-ia",
                    title: "Automatizador IA",
                    description: [
                        "Desarrollé en Python, entre abril y junio de 2026, un programa para automatizar la rendición de gastos de la empresa Satelital, que necesitaba agilizar la verificación de los comprobantes y de los registros presentados.",
                        "Mediante IA, el programa analizaba las imágenes de los comprobantes, extraía los datos clave y verificaba que coincidieran con lo registrado en cada rendición. La idea era que la IA detectara errores mínimos y errores humanos que suelen pasar inadvertidos.",
                        "La IA también comparaba la sintaxis de la descripción de cada gasto con el concepto declarado y lo corregía cuando no coincidían: si la descripción decía “compra de merienda para ejecutivos” y el concepto cargado era “viaje y transporte”, lo reasignaba a “consumo de viáticos”. Para que esa clasificación fuera confiable y no dependiera solo de las instrucciones del prompt, hice fine-tuning de un modelo con los casos reales de la empresa. Según el concepto final, el gasto se asignaba a una cuenta corriente y se generaba un extracto de cuánto se había gastado en cada cuenta, listo para entregar a las áreas que habilitan los pagos.",
                    ],
                },
                {
                    id: "faultline",
                    title: "FaultLine",
                    description: [
                        "Un shooter roguelite en 2D en el que el orden de los efectos de tus balas transforma a la bala misma. Los efectos funcionan como una cadena: cada uno actúa sobre el resultado del anterior y el jugador puede reordenarlos libremente. Tus propias balas no te dañan, pero las explosiones, los charcos y las minas que generan sí, así que una combinación descontrolada puede terminar con tu partida. Lo creé junto a mi compañero Guido Martin Gallego Paolucci y ganó el premio a la idea original en 2024.",
                        "En este proyecto diseñé la narrativa, nuevos personajes y mecánicas, creé efectos y un sistema de efectos visuales, y me encargué de la UI/UX. Además, junto a una artista, buscamos una dirección de arte poco explorada que le diera una identidad propia: un estilo cross-hatching, urbano y sketchy.",
                    ],
                },
                {
                    id: "lost-in-the-swamp",
                    title: "Lost in the Swamp",
                    description: [
                        "Comenzó como una prueba técnica para ingresar a Interlude: un juego de supervivencia desarrollado en Unity en 4 días, con la única condición de que durara alrededor de 10 minutos de gameplay.",
                        "A la empresa le gustó la premisa y me pidió expandirlo y sumarlo a su carrera de juegos, en la que terminar cada juego en tiempo récord daba acceso al siguiente y completar la carrera otorgaba una criptomoneda.",
                    ],
                },
                {
                    id: "where-is-steven",
                    title: "Where is Steven?",
                    description: [
                        "Juego de puzzles desarrollado en Unity en 10 días para la empresa Interlude, con total libertad creativa.",
                        "También formaba parte de la carrera de juegos de Interlude: terminarlo en tiempo récord permitía avanzar a los siguientes juegos, y completar la carrera otorgaba una criptomoneda.",
                    ],
                },
                {
                    id: "catacombs-of-empire",
                    title: "Catacombs of Empire",
                    description: [
                        "Juego desarrollado en Unity en un lapso de dos semanas para la empresa Interlude. Formaba parte de una carrera de juegos: terminarlo en tiempo récord permitía pasar a los siguientes, y quien completaba la carrera entera recibía una criptomoneda.",
                        "Tuve libertad creativa para crear el juego base y sus 4 mapas extra.",
                    ],
                },
            ],
        },
    },
    en: {
        intro: {
            lead: "I work across three fronts: game development, full stack development and Artificial Intelligence engineering. I specialise in taking an idea from the first prototype to a finished product, whether that is a game, an application or a system that solves a concrete problem.",
            body: "I have been coding with Unity and C# for over four years, with React and Python on the application side, and I use Artificial Intelligence as one more tool in the development process.",
            featuredLabel: "Featured project",
            featuredTitle: "Lost in the Swamp",
        },
        miniTags: [
            "Unity", "C#", "Python", "React",
            "Artificial Intelligence", "LLM", "MCP", "Prompt engineering", "Fine-tuning", "Computer vision", "OCR",
            "Game design", "Level design", "UI/UX", "ORK Framework", "Virtual reality",
            "OOP", "Clean Code", "Agile methodologies",
        ],
        about: {
            title: "About me",
            kicker: "Profile",
            highlights: [
                "I am Maximiliano Caneda, {edad} years old, based in Argentina and holder of a Bachelor’s degree in Simulation and Video Game Production from Universidad Abierta Interamericana (UAI), with a GPA of 8.70 and a thesis that studied how competitive level impacts players’ emotional responses.",
                "The three sides of my profile —game developer, full stack developer and AI engineering— carry equal weight and feed each other: the first taught me to ship complex products on deadline, the second to get them in front of users, and the third to solve with software what was not viable before. I am comfortable across the whole development cycle —prototyping, gameplay, UI/UX, optimisation, testing and builds— applying OOP, Clean Code and agile methodologies.",
                "Between March and December 2026 I worked part time at Team Brunomir, a studio in Uruguay, where I developed Dungeon Dread, still in production: a dark-toned medieval fantasy and magic RPG with hand-drawn animations and designs. There I handled UI/UX, testing and ORK Framework, the RPG system it is built on. That same year I completed the Invisible Narrative workshop at Academia Pira to keep sharpening my narrative design.",
            ],
            more: [
                "As a full stack developer I work with React and JavaScript on the interface, and with Python for data processing and automation; this very portfolio is built in React. I graduated as a Programming Technician qualified as a Full Stack Developer, and in 2026 I completed the Full Stack Development with React.js training at Talento Tech. It is the side that keeps a solution from staying a loose script and gets it to the user as an application they can actually use.",
                "In applied Artificial Intelligence I build simulations and automations end to end. For AssistCargo I made a simulator that recreates typical risk situations in cargo transport and shows interactively how the insurer protects the containers. For the company Satelital I built a program that scans PDF and photo receipts for expense reports: it extracts the amounts, classifies them into the different accounting accounts and compares each expense description against the declared category to correct it when they do not match. If the description says “snacks for executives” but the category entered is “travel and transport”, it reassigns the expense to “per diem expenses” and only then generates the file ready to send to the relevant department. To make that classification reliable I fine-tuned a model on the company’s real cases.",
                "I am deep into the Artificial Intelligence ecosystem applied to development: large language models (LLMs), prompt engineering, fine-tuning models for specific tasks, agents, the MCP protocol for connecting them to real tools, and computer vision and OCR for reading documents. I treat it as one more tool in the pipeline, both to speed up development and to build features that were not viable before.",
                "As a game developer, at Games Station Studio I developed mechanics for published titles such as Grow Empire: Rome and Heroes of Valhalla, where I designed the automated skill system. I also refactored and optimised legacy code, fixed bugs, handled testing and documentation, repaired the team’s internal tools and worked side by side with art and game design.",
            ],
            work: "Earlier, at ",
            workSpan: " I built Lost in the Swamp, Where is Steven? and Catacombs of Empire end to end, and as a student I trained at the ",
            workLab: "UAI experimental video game lab",
            workEnd: " and at Lightning Vortex Technologies.",
            closing: [
                "My technical foundation started at secondary technical school, at EEST N° 5 “John F. Kennedy”, and I have technical English for working with documentation, tools and international teams. I am looking for projects where those three fronts meet: interactive products, with solid engineering behind them and with Artificial Intelligence used where it genuinely adds something.",
            ],
            showMore: "Show more",
            showLess: "Show less",
        },
        education: {
            kicker: "Education",
            title: "Studies",
            intro: "My academic background, from technical school to the bachelor’s degree.",
            items: [
                {
                    period: "2021 - 2024",
                    title: "B.A. in Simulation and Video Game Production",
                    place: "Universidad Abierta Interamericana (UAI)",
                    details: [
                        "GPA 8.70.",
                        "Thesis: “Low competitive levels generate aggressive emotional responses in players.”",
                    ],
                },
                {
                    period: "2019 - 2021",
                    title: "University Technical Degree in Video Game Development",
                    details: ["University training completed before the bachelor’s degree."],
                },
                {
                    period: "2012 - 2018",
                    title: "Programming Technician",
                    place: "EEST N° 5 “John F. Kennedy”",
                    details: [
                        "Graduated as a Full Stack Developer.",
                        "Solid grounding in algorithms, data structures and software development.",
                    ],
                },
                {
                    period: "2007 - 2018",
                    title: "English education",
                    details: [
                        "Lets me work comfortably with technical documentation, pipelines and international programming resources.",
                    ],
                },
            ],
            trainingTitle: "Training",
            training: [
                {
                    period: "2026",
                    title: "Invisible Narrative workshop",
                    place: "Training · Academia Pira",
                    details: ["Applied narrative design: telling the story through space, systems and mechanics."],
                },
                {
                    period: "2026",
                    title: "Full Stack Development with React.js",
                    place: "Training · Talento Tech",
                    details: ["Modern web programming to round out my developer profile."],
                },
                {
                    period: "2019",
                    title: "Android programming with Java",
                    place: "Training · INET",
                    details: [
                        "Native Android application programming in Java at the National Institute of Technological Education (INET).",
                    ],
                },
            ],
        },
        experience: {
            kicker: "Track record",
            title: "Work experience",
            intro: "The studios and teams where I built video games.",
            items: [
                {
                    period: "03/01/2026 - 12/01/2026",
                    title: "Team Brunomir",
                    place: "Unity Developer · Part time · Uruguay",
                    details: [
                        "Development of Dungeon Dread, a dark-toned medieval fantasy and magic RPG with hand-drawn animations and designs. Still in production.",
                        "Game UI/UX, testing and handling of ORK Framework, the RPG system it is built on.",
                        "C# development with Unity, working remotely with the team.",
                    ],
                },
                {
                    period: "2024 - 2025",
                    title: "Games Station Studio",
                    place: "Unity Developer",
                    details: [
                        "Developed mechanics for the games Heroes of Valhalla and Grow Empire Rome.",
                        "Code refactoring, optimisation, bug fixing, testing, documentation and repair of legacy development tools.",
                        "C# development using design patterns and varied practices, working alongside different art and game design disciplines.",
                    ],
                },
                {
                    period: "2020 - 2024",
                    title: "LIVE Lab - UAI",
                    place: "Experimental researcher",
                    details: [
                        "Development of games and prototypes with experimental or rarely used mechanics.",
                        "C# development using design patterns and practices such as Facade, State, Clean Code and OOP.",
                    ],
                },
                {
                    period: "2022 - 2023",
                    title: "Lightning Vortex Technologies",
                    place: "Unity Developer",
                    details: [
                        "UI/UX development for menus, options and inventory.",
                        "Bug fixing and testing.",
                        "C# development with the Unity engine.",
                        "Mockups aimed at multiplayer games.",
                    ],
                },
                {
                    period: "2021 - 2022",
                    title: "Interlude.gg",
                    place: "NFT game company",
                    details: [
                        "Built the games Lost in the Swamp, Where is Steven? and Catacombs of Empire along with its 4 maps in Unity, with full creative freedom.",
                        "C# development applying practices, principles and patterns such as OOP, agile methodologies, Clean Code and State.",
                        "Fixed and documented aesthetic assets, mechanics and tools.",
                        "Worked with a multidisciplinary team from France, Uruguay and Argentina.",
                        "Verification and generation of PC builds.",
                    ],
                },
            ],
        },
        skills: {
            title: "Technical skills",
            kicker: "Stack",
            intro: "The technologies I work with, grouped by the three sides of my profile. Each one carries a note on what it is and what I use it for.",
            groups: {
                games: "Video games",
                fullstack: "Full stack",
                ai: "Applied AI",
            },
            secondaryTitle: "Asset production tools",
            secondaryIntro: "When a project needs its own audio or its own models, I produce them myself with these two.",
            tech: {
                unity: {
                    name: "Unity",
                    tip: "2D and 3D game engine. It is where I build scenes, physics, UI and builds: every game of mine and the virtual reality simulator came out of it.",
                },
                csharp: {
                    name: "C#",
                    tip: "The language behind everything that runs inside Unity: mechanics, gameplay systems and editor tools.",
                },
                ork: {
                    name: "ORK Framework",
                    tip: "An RPG framework for Unity: it defines combat, inventory, dialogue and progression through data instead of code. It is the system Dungeon Dread is built on.",
                },
                react: {
                    name: "React",
                    tip: "Component-based interface library. It is what I build web applications with, this portfolio included.",
                },
                javascript: {
                    name: "JavaScript",
                    tip: "The language of the browser. I use it for interface logic and to wire the application to the APIs it consumes.",
                },
                python: {
                    name: "Python",
                    tip: "I use it on the processing side: automations, data scripts and anything that touches AI models.",
                },
                html5: {
                    name: "HTML5",
                    tip: "The structure and semantics of every page. It states what each thing is before styling or behaviour come in.",
                },
                css3: {
                    name: "CSS3",
                    tip: "Styling, layout and animation. This is where I solve responsive design and interface motion without going through JavaScript.",
                },
                git: {
                    name: "Git",
                    tip: "Version control. I keep the project history in branches and share it with the team through a remote repository.",
                },
                llm: {
                    name: "LLM",
                    tip: "Large language models. I plug them in as one more component of a system: classifying text, reading receipts or returning output in a fixed format.",
                },
                prompt: {
                    name: "Prompt engineering",
                    tip: "Designing the instructions so a model answers in a stable, verifiable way. It is the first thing to tune, before considering any training.",
                },
                finetuning: {
                    name: "Fine-tuning",
                    tip: "Training a model on the project's real cases. I did it to classify Satelital's expenses, where prompting alone was not enough.",
                },
                agents: {
                    name: "Agents",
                    tip: "Models with tools and several decision steps. I build them for tasks that a single answer cannot solve.",
                },
                mcp: {
                    name: "MCP",
                    tip: "A protocol that connects a model to real tools and data. I use it so an agent operates on the system instead of just talking.",
                },
                vision: {
                    name: "Computer vision",
                    tip: "Image analysis to detect and locate what is in a picture. I use it to read photos of receipts and validate their content.",
                },
                ocr: {
                    name: "OCR",
                    tip: "Text extraction from images and PDFs. It is the first stage of the expense automator: it turns a receipt into data.",
                },
                reaper: {
                    name: "Reaper",
                    tip: "Digital audio workstation. I record and edit the sound effects and music here before they go into the game.",
                },
                blender: {
                    name: "Blender",
                    tip: "3D suite. I model, texture and prepare my own assets to export them into Unity when a project needs them.",
                },
            },
        },
        projects: {
            title: "Projects",
            kicker: "Catalogue",
            intro: "Complete games built for clients and as technical tests.",
            present: "Present",
            timelineLabel: "Projects timeline",
            inDevelopment: "In development",
            next: "Next project",
            prev: "Previous project",
            items: [
                {
                    id: "simulador-assistcargo",
                    title: "AssistCargo Simulator",
                    description: [
                        "A virtual reality simulator I developed in Unity, compatible with Meta Quest 2, Quest 3 and Quest 3S. It showcases the benefits and features of hiring AssistCargo to secure containers from departure to arrival.",
                        "In the simulation, the user takes on the role of the truck driver and can also see inside the container during the journey and at the destination.",
                        "I built it between 21 September and 22 October 2026, for an exhibition on maritime security held in Panama.",
                    ],
                },
                {
                    id: "automatizador-ia",
                    title: "AI Automator",
                    description: [
                        "Between April and June 2026 I developed a Python program to automate expense reporting for the company Satelital, which needed to speed up the verification of receipts and expense records.",
                        "Using AI, the program analysed receipt images, extracted the key data and checked that it matched the records submitted with each expense report. The goal was for the AI to catch small mistakes and human errors that are easy to overlook.",
                        "The AI also compared the wording of each expense description against the declared category and corrected it when they did not match: if the description read “snacks for executives” and the category entered was “travel and transport”, it was reassigned to “per diem expenses”. To make that classification reliable instead of leaning on prompt instructions alone, I fine-tuned a model on the company’s real cases. Based on the final category, the expense was assigned to a current account and a statement was generated showing how much had been spent on each account, leaving everything ready to hand over to the departments that approve payments.",
                    ],
                },
                {
                    id: "faultline",
                    title: "FaultLine",
                    description: [
                        "A 2D roguelite shooter where the order of your bullet effects reshapes the bullet itself. Effects work as a chain: each one acts on the result of the one before it, and players can reorder them freely. Your own bullets can't hurt you, but the explosions, puddles and mines they create can, so an out-of-control combination can end your run. I created it with my teammate Guido Martin Gallego Paolucci, and it won the Original Idea award in 2024.",
                        "On this project I designed the narrative and new characters and mechanics, created effects and a visual effects system, and handled the UI/UX. I also worked with an artist to find an unusual, little-explored art direction that gave the game its own identity: a cross-hatched, urban, sketchy style.",
                    ],
                },
                {
                    id: "lost-in-the-swamp",
                    title: "Lost in the Swamp",
                    description: [
                        "It started as a technical admission test for Interlude: a survival game developed in Unity in 4 days, with the only condition being around 10 minutes of gameplay.",
                        "The company liked the premise and asked me to expand it and add it to their game race, where finishing each game in record time unlocked the next one and completing the race earned a cryptocurrency.",
                    ],
                },
                {
                    id: "where-is-steven",
                    title: "Where is Steven?",
                    description: [
                        "A puzzle game developed in Unity in 10 days for Interlude, with full creative freedom.",
                        "It was also part of Interlude's game race: finishing it in record time let players move on to the next games, and completing the race earned a cryptocurrency.",
                    ],
                },
                {
                    id: "catacombs-of-empire",
                    title: "Catacombs of Empire",
                    description: [
                        "A game developed in Unity over two weeks for Interlude. It was part of a game race: finishing it in record time unlocked the next games, and completing the whole race earned a cryptocurrency.",
                        "I had full creative freedom to create the base game and its 4 extra maps.",
                    ],
                },
            ],
        },
    },
};
