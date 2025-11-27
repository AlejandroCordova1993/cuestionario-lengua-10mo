const APP_VERSION = "2025.11.27.1";
const STORAGE_KEY = "quizLengua10moState";

const datos = [
    {
        titulo: "Bloque 1: Oralidad y Escritura",
        preguntas: [
            {
                t: "1. ¿Cuál es una de las funciones principales de la oralidad?",
                op: [
                    { txt: "Permitir la lectura de novelas extensas", correct: false, feed: "Incorrecto. La oralidad se basa en el habla y la escucha, no en la lectura de textos extensos." },
                    { txt: "Facilitar el intercambio de vivencias, historias y relatos", correct: true, feed: "¡Exacto! La oralidad posibilita el intercambio cultural y constituye la memoria colectiva de un grupo." },
                    { txt: "Sustituir a los libros de texto", correct: false, feed: "Incorrecto. La oralidad y la escritura se complementan; la oralidad no busca 'reemplazar' a los libros, sino convivir con ellos." }
                ]
            },
            {
                t: "2. ¿Qué elementos acompañan y complementan la expresión oral (paralingüística)?",
                op: [
                    { txt: "Solo el tono de voz", correct: false, feed: "Incompleto. Además de la voz, el cuerpo juega un rol fundamental." },
                    { txt: "Los signos de puntuación", correct: false, feed: "Incorrecto. Los signos de puntuación son herramientas exclusivas de la escritura." },
                    { txt: "Los gestos, la postura, la mirada y la expresión del cuerpo", correct: true, feed: "¡Muy bien! Estos elementos complementan el mensaje y nos dan pistas sobre la cultura del hablante." }
                ]
            },
            {
                t: "3. ¿Por qué las personas mayores tienen un papel fundamental en la oralidad?",
                op: [
                    { txt: "Porque guardan información y conocimiento en su memoria que transmiten oralmente", correct: true, feed: "¡Correcto! Al no haber texto escrito en muchas culturas, los ancianos son 'bibliotecas vivas'." },
                    { txt: "Porque ayudan a memorizar rimas", correct: false, feed: "No es la razón principal. Su valor radica en la sabiduría y la historia que conservan, no solo en las rimas." },
                    { txt: "Porque son los únicos que entienden el estilo narrativo", correct: false, feed: "Falso. Cualquier persona puede entender el estilo narrativo; los mayores destacan por su memoria histórica." }
                ]
            },
            {
                t: "4. ¿Qué es una 'retahíla'?",
                op: [
                    { txt: "Un juego de palabras sin sentido", correct: false, feed: "Incorrecto. Aunque son lúdicas, sí tienen una secuencia lógica o temática." },
                    { txt: "Un 'tren de palabras' o frases que se conectan una tras otra", correct: true, feed: "¡Así es! Es una serie lógica de sucesos o palabras que ayudan a la memoria y la fluidez." },
                    { txt: "Una herramienta pedagógica solo escrita", correct: false, feed: "Incorrecto. Las retahílas son fundamentalmente orales (se recitan o cantan)." }
                ]
            },
            {
                t: "5. Verdadero o Falso: La escritura exige un conocimiento 'descontextualizado'.",
                op: [
                    { txt: "Verdadero", correct: true, feed: "Verdadero. Al no compartir el lugar físico con el autor, el texto debe explicar todo el contexto para ser entendido." },
                    { txt: "Falso", correct: false, feed: "Incorrecto. La oralidad es 'contextualizada' (estamos ahí presentes), pero la escritura es 'descontextualizada' porque lector y autor no comparten el mismo espacio." }
                ]
            },
            {
                t: "6. Según el mito maya del Popol Vuh, ¿de qué material fueron hechos los humanos definitivos?",
                op: [
                    { txt: "De barro", correct: false, feed: "Incorrecto. Los hombres de barro se deshacían con la lluvia y no podían sostenerse." },
                    { txt: "De madera", correct: false, feed: "Incorrecto. Los hombres de madera hablaban pero no tenían alma ni memoria de sus creadores." },
                    { txt: "De maíz", correct: true, feed: "¡Excelente! La masa de maíz permitió crear seres con inteligencia, sustento y habla." }
                ]
            },
            {
                t: "7. ¿Qué eran los 'Quipus' en la cultura Inca?",
                op: [
                    { txt: "Un sistema de cuerdas y nudos para registrar datos", correct: true, feed: "¡Bien! Los quipucamayos usaban diferentes colores y nudos para llevar la contabilidad y la historia." },
                    { txt: "Tablas pintadas", correct: false, feed: "Incorrecto. Las tablas pintadas son otra teoría, pero lo más representativo y comprobado son los nudos (quipus)." },
                    { txt: "Piedras talladas", correct: false, feed: "No. Las piedras talladas son petroglifos o estelas, no quipus." }
                ]
            },
            {
                t: "8. Además de los quipus, ¿qué otra forma de registro inca usaba granos y piedras?",
                op: [
                    { txt: "La Quilca", correct: true, feed: "¡Correcto! Según cronistas, la quilca usaba granos o piedritas para memorizar palabras o hechos." },
                    { txt: "El Papiro", correct: false, feed: "Incorrecto. El papiro es propio de Egipto." },
                    { txt: "Los Códices", correct: false, feed: "Incorrecto. Los códices (en papel amate o piel) son característicos de Mesoamérica (Mayas, Aztecas)." }
                ]
            }
        ]
    },
    {
        titulo: "Bloque 2: Género Dramático (Teatro)",
        preguntas: [
            {
                t: "9. Según la estructura externa, ¿qué son las 'Acotaciones'?",
                op: [
                    { txt: "Lo que dicen los actores", correct: false, feed: "Incorrecto. Lo que dicen los actores se llaman 'Parlamentos'." },
                    { txt: "Instrucciones del autor (gestos, luz) escritas en cursiva", correct: true, feed: "¡Exacto! Son guías técnicas para el montaje y no se leen en voz alta." },
                    { txt: "El título de la obra", correct: false, feed: "No, las acotaciones son notas dentro del texto, no el título." }
                ]
            },
            {
                t: "10. ¿Qué diferencia hay entre 'Acto' y 'Escena'?",
                op: [
                    { txt: "El Acto se marca por la caída del telón; la Escena por la entrada de personajes", correct: true, feed: "¡Muy bien! El Acto es una división mayor (inicio/nudo/desenlace); la Escena cambia cuando entra o sale alguien." },
                    { txt: "Son lo mismo", correct: false, feed: "No son lo mismo. El acto es un bloque grande de la obra; la escena es una parte más pequeña dentro del acto." },
                    { txt: "La escena es más larga", correct: false, feed: "Incorrecto. Al revés, los actos contienen varias escenas." }
                ]
            },
            {
                t: "11. La característica básica del género dramático es que está destinado a ser...",
                op: [
                    { txt: "Leído en silencio", correct: false, feed: "Incorrecto. Aunque se puede leer, su propósito final no es la lectura individual." },
                    { txt: "Representado ante un público", correct: true, feed: "Correcto. Es un guion diseñado para cobrar vida en un escenario con actores." },
                    { txt: "Analizado por el autor", correct: false, feed: "No. El fin último es la puesta en escena para una audiencia." }
                ]
            },
            {
                t: "12. El teatro griego surgió de las fiestas en honor a...",
                op: [
                    { txt: "Atenea", correct: false, feed: "Incorrecto. Atenea es la diosa de la sabiduría." },
                    { txt: "Dionisios", correct: true, feed: "¡Excelente! Dionisios es el dios del vino y la fertilidad. De sus rituales nacen la tragedia y la comedia." },
                    { txt: "Zeus", correct: false, feed: "Incorrecto. Aunque es el dios principal, el teatro nace de los ditirambos a Dionisios." }
                ]
            },
            {
                t: "13. El teatro del Renacimiento (s. XV-XVI) se inspiró en modelos...",
                op: [
                    { txt: "Clásicos (grecolatinos)", correct: true, feed: "Así es. 'Renacimiento' significa volver a nacer la cultura clásica de Grecia y Roma." },
                    { txt: "Medievales religiosos", correct: false, feed: "Incorrecto. El Renacimiento buscaba alejarse de lo medieval para retomar lo clásico." },
                    { txt: "Egipcios", correct: false, feed: "No. La inspiración principal fue Grecia y Roma." }
                ]
            },
            {
                t: "14. ¿Cuál es la finalidad principal de la 'Tragedia'?",
                op: [
                    { txt: "Hacer reír", correct: false, feed: "Incorrecto. Esa es la finalidad de la Comedia." },
                    { txt: "Lograr la catarsis (purificación de sentimientos)", correct: true, feed: "¡Correcto! A través de la compasión y el miedo, el espectador purifica sus emociones." },
                    { txt: "Enseñar religión", correct: false, feed: "No necesariamente. Su fin es emocional y reflexivo (catarsis)." }
                ]
            },
            {
                t: "15. En la época incaica de Ecuador, el teatro tenía una intención...",
                op: [
                    { txt: "Solo de entretenimiento infantil", correct: false, feed: "Incorrecto. Era algo solemne y comunitario." },
                    { txt: "Épica y religiosa", correct: true, feed: "Correcto. Representaban hechos históricos (épica) o rituales sagrados para la comunidad." },
                    { txt: "De protesta política", correct: false, feed: "Incorrecto. Servía para cohesionar el imperio, no para protestar." }
                ]
            },
            {
                t: "16. En el antiguo Egipto, el origen del teatro se relacionaba con...",
                op: [
                    { txt: "La democracia", correct: false, feed: "Incorrecto. La democracia es un concepto griego." },
                    { txt: "Rituales con máscaras, tatuajes y estatuillas", correct: true, feed: "¡Bien! Enriquecieron sus rituales religiosos con elementos teatrales hace 3000 años." },
                    { txt: "La venta de entradas", correct: false, feed: "Falso. Era una actividad ritual y religiosa, no comercial." }
                ]
            },
            {
                t: "17. El teatro en la India (siglo IV a.C.) estaba profundamente relacionado con...",
                op: [
                    { txt: "Las creencias védicas", correct: true, feed: "Correcto. Tenía un carácter ritual y simbólico muy fuerte ligado a su religión." },
                    { txt: "La guerra", correct: false, feed: "No. Aunque podían representar batallas, su origen es espiritual/védico." },
                    { txt: "El comercio", correct: false, feed: "Incorrecto." }
                ]
            },
            {
                t: "18. Además de la tragedia y comedia, existen subgéneros menores como...",
                op: [
                    { txt: "El ensayo y la novela", correct: false, feed: "Incorrecto. Esos son géneros literarios narrativos o didácticos, no dramáticos (teatrales)." },
                    { txt: "El sainete, la farsa y el entremés", correct: true, feed: "¡Exacto! Son piezas teatrales más breves, ligeras y a menudo cómicas." },
                    { txt: "El cuento y la leyenda", correct: false, feed: "Incorrecto. Esos pertenecen al género narrativo." }
                ]
            }
        ]
    },
    {
        titulo: "Bloque 3: El Informe Académico",
        preguntas: [
            {
                t: "19. ¿Cuál es la característica principal de la información en un informe?",
                op: [
                    { txt: "Debe ser concreta y resumida", correct: true, feed: "¡Exacto! El objetivo es reportar datos claros para facilitar la toma de decisiones." },
                    { txt: "Debe ser extensa y detallada", correct: false, feed: "Incorrecto. Un informe no debe extenderse innecesariamente; debe ser directo." },
                    { txt: "Debe ser poética", correct: false, feed: "Falso. El lenguaje debe ser objetivo y formal, no literario." }
                ]
            },
            {
                t: "20. En el ámbito laboral, ¿quiénes suelen redactar informes?",
                op: [
                    { txt: "Cualquier empleado", correct: false, feed: "Aunque todos pueden escribir, los informes formales suelen ser responsabilidad de quienes dirigen." },
                    { txt: "Personas con cargos de dirección", correct: true, feed: "Correcto. Los directivos redactan informes para comunicar las acciones bajo su responsabilidad." },
                    { txt: "Solo los clientes", correct: false, feed: "Incorrecto." }
                ]
            },
            {
                t: "21. Cuando un docente pide un informe, el objetivo es...",
                op: [
                    { txt: "Que el estudiante interiorice los aprendizajes", correct: true, feed: "¡Muy bien! Es una estrategia pedagógica para procesar y asimilar lo aprendido." },
                    { txt: "Llenar el cuaderno", correct: false, feed: "Incorrecto. El fin no es ocupar espacio, sino aprender." },
                    { txt: "Copiar textos", correct: false, feed: "Falso. Un informe requiere análisis y síntesis propia, no copiar." }
                ]
            },
            {
                t: "22. Un informe que describe un experimento científico y sus resultados es...",
                op: [
                    { txt: "Persuasivo", correct: false, feed: "Incorrecto. No busca convencer, sino demostrar hechos." },
                    { txt: "Descriptivo analítico", correct: true, feed: "¡Excelente! Se usa en ciencias para describir fenómenos, verificar principios y analizar resultados." },
                    { txt: "Literario", correct: false, feed: "Falso. Es un texto académico/científico." }
                ]
            },
            {
                t: "23. Un informe que busca convencer para tomar una decisión es...",
                op: [
                    { txt: "Expositivo", correct: false, feed: "Incorrecto. El expositivo solo cuenta hechos sin intentar influir." },
                    { txt: "Persuasivo", correct: true, feed: "Así es. Parte de un análisis para proponer recomendaciones y convencer al lector." },
                    { txt: "Científico", correct: false, feed: "No necesariamente. El científico suele ser analítico, no persuasivo en primera instancia." }
                ]
            }
        ]
    },
    {
        titulo: "Bloque 4: Análisis Sintáctico",
        preguntas: [
            {
                t: "24. Oración: 'El estudiante entregó la tarea'. Identifica el Complemento Directo.",
                op: [
                    { txt: "El estudiante", correct: false, feed: "Incorrecto. 'El estudiante' es el Sujeto (quien realiza la acción)." },
                    { txt: "la tarea", correct: true, feed: "¡Correcto! Es lo que se entrega. Responde a la pregunta: ¿Qué entregó?" },
                    { txt: "entregó", correct: false, feed: "Incorrecto. 'Entregó' es el Verbo (núcleo del predicado)." }
                ]
            },
            {
                t: "25. Oración: 'La abuela teje para su nieto'. Identifica el Complemento Indirecto.",
                op: [
                    { txt: "teje", correct: false, feed: "Incorrecto. 'Teje' es el Verbo." },
                    { txt: "para su nieto", correct: true, feed: "¡Muy bien! Indica quién se beneficia de la acción. Responde a: ¿Para quién teje?" },
                    { txt: "La abuela", correct: false, feed: "Incorrecto. 'La abuela' es el Sujeto." }
                ]
            },
            {
                t: "26. Oración: 'Los turistas compraron artesanías'. Identifica el Núcleo del Predicado.",
                op: [
                    { txt: "turistas", correct: false, feed: "Incorrecto. 'Turistas' es el núcleo del Sujeto." },
                    { txt: "compraron", correct: true, feed: "¡Exacto! El núcleo del predicado es siempre el verbo conjugado." },
                    { txt: "artesanías", correct: false, feed: "Incorrecto. 'Artesanías' es el Complemento Directo (lo que compraron)." }
                ]
            },
            {
                t: "27. Oración: 'Los hábiles artesanos diseñaron joyas'. Identifica el Núcleo del Sujeto.",
                op: [
                    { txt: "hábiles", correct: false, feed: "Incorrecto. 'Hábiles' es un adjetivo calificativo." },
                    { txt: "artesanos", correct: true, feed: "¡Correcto! Es el sustantivo principal de quien se habla en la oración." },
                    { txt: "joyas", correct: false, feed: "Incorrecto. 'Joyas' es el Complemento Directo (parte del predicado)." }
                ]
            },
            {
                t: "28. Oración: 'Ella canta muy bien'. ¿Quién es el sujeto?",
                op: [
                    { txt: "Ella", correct: true, feed: "¡Bien! En este caso, el pronombre 'Ella' funciona como núcleo del sujeto." },
                    { txt: "canta", correct: false, feed: "Incorrecto. 'Canta' es el verbo." },
                    { txt: "muy bien", correct: false, feed: "Incorrecto. 'Muy bien' es un complemento circunstancial de modo." }
                ]
            },
            {
                t: "29. Oración: 'Pedro escribió una carta a María'. ¿Cuál es el Complemento Directo?",
                op: [
                    { txt: "Pedro", correct: false, feed: "Incorrecto. Pedro es el Sujeto." },
                    { txt: "a María", correct: false, feed: "Incorrecto. 'A María' es Complemento Indirecto (ella recibe la carta)." },
                    { txt: "una carta", correct: true, feed: "¡Correcto! 'Una carta' es lo que Pedro escribió (recibe la acción directa)." }
                ]
            }
        ]
    },
    {
        titulo: "Bloque 5: Cultura Afroecuatoriana",
        preguntas: [
            {
                t: "30. ¿Cómo se inició la presencia histórica afro en Esmeraldas?",
                op: [
                    { txt: "Por un contrato de trabajo", correct: false, feed: "Incorrecto. No llegaron contratados." },
                    { txt: "A raíz del naufragio de un barco en 1553", correct: true, feed: "¡Correcto! Esto les permitió fugarse, internarse en la selva y vivir en libertad." },
                    { txt: "Por turismo", correct: false, feed: "Incorrecto." }
                ]
            },
            {
                t: "31. ¿Qué son las 'décimas'?",
                op: [
                    { txt: "Poesía ancestral que relata sucesos de la comunidad", correct: true, feed: "Así es. El 'decimero' es un cronista oral que narra la historia y noticias del pueblo." },
                    { txt: "Canciones de moda", correct: false, feed: "Incorrecto. Es una tradición ancestral, no moda pasajera." },
                    { txt: "Instrumentos musicales", correct: false, feed: "Falso. La décima es poesía oral, no un instrumento." }
                ]
            },
            {
                t: "32. ¿Qué valores destaca la tradición oral afro?",
                op: [
                    { txt: "El individualismo", correct: false, feed: "Incorrecto. Al contrario, valoran lo colectivo." },
                    { txt: "La ética, la sabiduría heredada y la comunidad", correct: true, feed: "¡Muy bien! Valoran la supervivencia colectiva y el respeto a los mayores." },
                    { txt: "El olvido del pasado", correct: false, feed: "Falso. La tradición oral busca justamente recordar el pasado y la identidad." }
                ]
            },
            {
                t: "33. A diferencia de Esmeraldas, en el Valle del Chota la población llegó...",
                op: [
                    { txt: "Esclavizada por Jesuitas para cultivar caña", correct: true, feed: "Correcto. Su historia está ligada a la hacienda y la esclavitud, a diferencia de la libertad de los cimarrones en Esmeraldas." },
                    { txt: "Como náufragos libres", correct: false, feed: "Incorrecto. Eso ocurrió en Esmeraldas." }
                ]
            },
            {
                t: "34. ¿Qué son los 'Arrullos'?",
                op: [
                    { txt: "Bailes de fiesta", correct: false, feed: "Incorrecto. Los arrullos no son bailables; son solemnes." },
                    { txt: "Cantos religiosos para santos y velorios de niños", correct: true, feed: "¡Excelente! Tienen un fin espiritual (atraer santos o despedir angelitos) y no se bailan." },
                    { txt: "Poemas escritos", correct: false, feed: "Incorrecto. Son cantos de tradición oral." }
                ]
            },
            {
                t: "35. La cultura afroamericana se caracteriza por una orientación...",
                op: [
                    { txt: "Individualista", correct: false, feed: "Incorrecto. El individualismo es más propio de la cultura occidental moderna." },
                    { txt: "Colectiva (importancia del grupo)", correct: true, feed: "¡Así es! Buscan el bien del grupo y la familia por sobre el individuo." },
                    { txt: "Materialista", correct: false, feed: "Incorrecto. Priorizan la espiritualidad y la comunidad." }
                ]
            }
        ]
    }
];

const recursosEstudio = {
    "Bloque 1: Oralidad y Escritura": {
        url: "https://www.educacion.gob.ec/wp-content/uploads/downloads/2019/01/Oralidad-y-escritura.pdf",
        label: "Repaso de oralidad y escritura"
    },
    "Bloque 2: Género Dramático (Teatro)": {
        url: "https://www.lifeder.com/genero-dramatico/",
        label: "Resumen de géneros dramáticos"
    },
    "Bloque 3: El Informe Académico": {
        url: "https://www.monografias.com/trabajos14/informe/informe.shtml",
        label: "Guía para redactar informes"
    },
    "Bloque 4: Análisis Sintáctico": {
        url: "https://www.gramaticas.net/2011/06/analisis-sintactico.html",
        label: "Práctica de análisis sintáctico"
    },
    "Bloque 5: Cultura Afroecuatoriana": {
        url: "https://www.culturaypatrimonio.gob.ec/cultura-afroecuatoriana/",
        label: "Historia y cultura afroecuatoriana"
    }
};

const elementos = {
    contenedor: document.getElementById("cuestionario"),
    progresoTexto: document.getElementById("contador-progreso"),
    puntajeActual: document.getElementById("puntaje-actual"),
    barraProgreso: document.getElementById("barra-progreso"),
    resultadoFinal: document.getElementById("resultado-final"),
    scoreDisplay: document.getElementById("score-display"),
    mensajeFinal: document.getElementById("mensaje-final"),
    detalleBloques: document.getElementById("detalle-bloques"),
    btnReintentar: document.getElementById("btn-reintentar"),
    btnImprimir: document.getElementById("btn-imprimir"),
    btnReintentarTop: document.getElementById("btn-reintentar-top")
};

let state = null;

function shuffle(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function crearEstadoInicial() {
    let globalCounter = 0;
    const renderModel = datos.map((bloque) => {
        const preguntas = bloque.preguntas.map((pregunta) => {
            const opciones = shuffle(pregunta.op);
            const id = `q-${globalCounter}`;
            globalCounter += 1;
            return { id, texto: pregunta.t, opciones };
        });
        return { titulo: bloque.titulo, preguntas };
    });

    const preguntasState = {};
    renderModel.forEach((bloque, bloqueIndex) => {
        bloque.preguntas.forEach((pregunta) => {
            preguntasState[pregunta.id] = {
                intentos: 0,
                respondida: false,
                falloPrevio: false,
                opcionSeleccionada: null,
                opcionesInhabilitadas: [],
                explicacion: "",
                explicacionVisible: false,
                feedback: "",
                bloqueIndex
            };
        });
    });

    const statsPorBloque = renderModel.map((bloque) => ({
        titulo: bloque.titulo,
        total: bloque.preguntas.length,
        correctas: 0
    }));

    return {
        version: APP_VERSION,
        renderModel,
        preguntasState,
        statsPorBloque,
        puntaje: 0,
        completadas: 0,
        total: globalCounter,
        completado: false
    };
}

function cargarEstado() {
    try {
        const guardado = localStorage.getItem(STORAGE_KEY);
        if (!guardado) {
            return crearEstadoInicial();
        }
        const parsed = JSON.parse(guardado);
        if (parsed.version !== APP_VERSION) {
            return crearEstadoInicial();
        }
        return parsed;
    } catch (error) {
        console.warn("No se pudo cargar el estado, se iniciará uno nuevo", error);
        return crearEstadoInicial();
    }
}

function guardarEstado() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function obtenerPregunta(questionId) {
    for (const bloque of state.renderModel) {
        const encontrada = bloque.preguntas.find((p) => p.id === questionId);
        if (encontrada) {
            return encontrada;
        }
    }
    return null;
}

function renderCuestionario() {
    elementos.contenedor.innerHTML = "";

    state.renderModel.forEach((bloque) => {
        const bloqueHeader = document.createElement("div");
        bloqueHeader.className = "bloque-header";
        bloqueHeader.textContent = bloque.titulo;
        elementos.contenedor.appendChild(bloqueHeader);

        bloque.preguntas.forEach((pregunta) => {
            const card = document.createElement("article");
            card.className = "pregunta-card";
            card.id = pregunta.id;
            card.setAttribute("aria-labelledby", `${pregunta.id}-texto`);

            const enunciado = document.createElement("span");
            enunciado.className = "enunciado";
            enunciado.id = `${pregunta.id}-texto`;
            enunciado.textContent = pregunta.texto;
            card.appendChild(enunciado);

            const opcionesDiv = document.createElement("div");
            opcionesDiv.className = "opciones";
            opcionesDiv.id = `${pregunta.id}-opciones`;

            pregunta.opciones.forEach((opcion, index) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "opcion";
                btn.innerHTML = opcion.txt;
                btn.dataset.questionId = pregunta.id;
                btn.dataset.optionIndex = index.toString();
                btn.setAttribute("aria-pressed", "false");
                btn.addEventListener("click", manejarRespuesta);
                opcionesDiv.appendChild(btn);
            });

            card.appendChild(opcionesDiv);

            const estadoDiv = document.createElement("div");
            estadoDiv.className = "feedback";
            estadoDiv.id = `${pregunta.id}-feedback`;
            estadoDiv.setAttribute("role", "status");
            estadoDiv.setAttribute("aria-live", "polite");
            card.appendChild(estadoDiv);

            const toggle = document.createElement("button");
            toggle.type = "button";
            toggle.className = "toggle-explicacion";
            toggle.id = `${pregunta.id}-toggle`;
            toggle.textContent = "Ver explicación";
            toggle.hidden = true;
            toggle.setAttribute("aria-expanded", "false");
            toggle.dataset.questionId = pregunta.id;
            toggle.addEventListener("click", toggleExplicacion);
            card.appendChild(toggle);

            const explicacion = document.createElement("div");
            explicacion.className = "explicacion";
            explicacion.id = `${pregunta.id}-explicacion`;
            explicacion.hidden = true;
            card.appendChild(explicacion);

            elementos.contenedor.appendChild(card);

            restaurarEstadoPregunta(pregunta.id);
        });
    });
}

function restaurarEstadoPregunta(questionId) {
    const estado = state.preguntasState[questionId];
    const pregunta = obtenerPregunta(questionId);
    if (!estado || !pregunta) {
        return;
    }

    const botones = document.querySelectorAll(`#${questionId}-opciones button`);
    const estadoDiv = document.getElementById(`${questionId}-feedback`);
    const toggle = document.getElementById(`${questionId}-toggle`);
    const explicacion = document.getElementById(`${questionId}-explicacion`);

    if (estado.opcionesInhabilitadas.length) {
        estado.opcionesInhabilitadas.forEach((index) => {
            const btn = botones[index];
            if (btn) {
                btn.disabled = true;
                btn.classList.add("btn-incorrecto");
                btn.setAttribute("aria-pressed", "true");
            }
        });
        estadoDiv.style.display = "block";
        estadoDiv.className = "feedback incorrecto";
        estadoDiv.textContent = estado.feedback || "Respuesta incorrecta. Revisa y vuelve a intentar.";
        toggle.hidden = false;
        explicacion.textContent = estado.explicacion;
    }

    if (estado.respondida) {
        botones.forEach((btn, index) => {
            btn.disabled = true;
            if (index === estado.opcionSeleccionada) {
                btn.classList.add("btn-correcto");
                btn.setAttribute("aria-pressed", "true");
            } else {
                btn.style.opacity = "0.6";
            }
        });
        estadoDiv.style.display = "block";
        estadoDiv.className = "feedback correcto";
        estadoDiv.textContent = estado.feedback || "Respuesta correcta. ¡Bien hecho!";
        toggle.hidden = false;
        explicacion.textContent = estado.explicacion;
        explicacion.hidden = !estado.explicacionVisible;
        toggle.setAttribute("aria-expanded", String(estado.explicacionVisible));
        toggle.textContent = estado.explicacionVisible ? "Ocultar explicación" : "Ver explicación";
    }
}

function manejarRespuesta(event) {
    const boton = event.currentTarget;
    const questionId = boton.dataset.questionId;
    const optionIndex = Number(boton.dataset.optionIndex);
    const pregunta = obtenerPregunta(questionId);
    const estado = state.preguntasState[questionId];

    if (!pregunta || !estado || estado.respondida) {
        return;
    }

    estado.intentos += 1;
    estado.opcionSeleccionada = optionIndex;

    const opcionElegida = pregunta.opciones[optionIndex];
    const esCorrecta = Boolean(opcionElegida.correct);
    const explicacionTexto = opcionElegida.feed || (esCorrecta ? "¡Correcto!" : "Revisa la teoría e inténtalo de nuevo.");
    estado.feedback = explicacionTexto;

    const estadoDiv = document.getElementById(`${questionId}-feedback`);
    estadoDiv.style.display = "block";

    if (esCorrecta) {
        boton.classList.add("btn-correcto");
        boton.setAttribute("aria-pressed", "true");
        bloquearOpciones(questionId, boton);

        estado.respondida = true;
        estado.explicacion = explicacionTexto;

        estadoDiv.className = "feedback correcto";
        estadoDiv.textContent = explicacionTexto;

        if (!estado.falloPrevio) {
            state.puntaje += 1;
        }

        const bloqueStats = state.statsPorBloque[estado.bloqueIndex];
        bloqueStats.correctas += 1;

        state.completadas += 1;
        mostrarExplicacion(questionId, explicacionTexto, false);

        if (state.completadas === state.total) {
            state.completado = true;
            mostrarResultadoFinal();
        }
    } else {
        boton.classList.add("btn-incorrecto");
        boton.disabled = true;
        boton.setAttribute("aria-pressed", "true");
        estado.falloPrevio = true;
        estado.opcionesInhabilitadas.push(optionIndex);
        estado.explicacion = explicacionTexto;

        estadoDiv.className = "feedback incorrecto";
        estadoDiv.textContent = explicacionTexto;

        mostrarExplicacion(questionId, explicacionTexto, true);
    }

    actualizarProgreso();
    guardarEstado();
}

function bloquearOpciones(questionId, botonCorrecto) {
    const botones = document.querySelectorAll(`#${questionId}-opciones button`);
    botones.forEach((btn) => {
        btn.disabled = true;
        if (btn !== botonCorrecto) {
            btn.style.opacity = "0.6";
        }
    });
}

function mostrarExplicacion(questionId, texto, mantenerCerrado) {
    const toggle = document.getElementById(`${questionId}-toggle`);
    const explicacion = document.getElementById(`${questionId}-explicacion`);
    toggle.hidden = false;
    explicacion.textContent = texto;
    if (!mantenerCerrado) {
        explicacion.hidden = false;
        toggle.textContent = "Ocultar explicación";
        toggle.setAttribute("aria-expanded", "true");
        state.preguntasState[questionId].explicacionVisible = true;
    } else {
        explicacion.hidden = true;
        toggle.textContent = "Ver explicación";
        toggle.setAttribute("aria-expanded", "false");
        state.preguntasState[questionId].explicacionVisible = false;
    }
}

function toggleExplicacion(event) {
    const questionId = event.currentTarget.dataset.questionId;
    const explicacion = document.getElementById(`${questionId}-explicacion`);
    const visible = explicacion.hidden === false;
    explicacion.hidden = visible;
    event.currentTarget.textContent = visible ? "Ver explicación" : "Ocultar explicación";
    event.currentTarget.setAttribute("aria-expanded", String(!visible));
    state.preguntasState[questionId].explicacionVisible = !visible;
    guardarEstado();
}

function actualizarProgreso() {
    elementos.progresoTexto.textContent = `${state.completadas} / ${state.total} respondidas`;
    elementos.puntajeActual.textContent = `Puntaje: ${state.puntaje}`;
    const porcentaje = state.total ? (state.completadas / state.total) * 100 : 0;
    elementos.barraProgreso.style.width = `${porcentaje}%`;
}

function mostrarResultadoFinal() {
    elementos.resultadoFinal.hidden = false;
    elementos.scoreDisplay.textContent = `${state.puntaje} / ${state.total}`;

    const nota = (state.puntaje / state.total) * 10;
    if (nota >= 9) {
        elementos.mensajeFinal.textContent = "¡Excelente trabajo! Dominas los temas.";
        elementos.mensajeFinal.style.color = "#28a745";
    } else if (nota >= 7) {
        elementos.mensajeFinal.textContent = "¡Bien! Aprobaste la práctica.";
        elementos.mensajeFinal.style.color = "#3498db";
    } else {
        elementos.mensajeFinal.textContent = "Sigue practicando. Revisa los bloques con menor puntaje.";
        elementos.mensajeFinal.style.color = "#e67e22";
    }

    const lista = document.createElement("ul");
    lista.setAttribute("aria-label", "Resumen por bloque");
    elementos.detalleBloques.innerHTML = "<h3>Resumen por bloque</h3>";
    elementos.detalleBloques.appendChild(lista);

    state.statsPorBloque.forEach((bloque) => {
        const porcentaje = Math.round((bloque.correctas / bloque.total) * 100) || 0;
        const li = document.createElement("li");
        li.innerHTML = `<strong>${bloque.titulo}:</strong> ${bloque.correctas} / ${bloque.total} correctas (${porcentaje}%)`;

        if (porcentaje < 80) {
            const recurso = recursosEstudio[bloque.titulo];
            if (recurso) {
                const sugerencia = document.createElement("div");
                sugerencia.className = "sugerencia";
                sugerencia.innerHTML = `Refuerza este bloque con <a href="${recurso.url}" target="_blank" rel="noopener">${recurso.label}</a>.`;
                li.appendChild(sugerencia);
            }
        } else {
            const felicitacion = document.createElement("div");
            felicitacion.className = "sugerencia exito";
            felicitacion.textContent = "Excelente dominio de este bloque.";
            li.appendChild(felicitacion);
        }

        lista.appendChild(li);
    });
}

function reiniciarPractica() {
    localStorage.removeItem(STORAGE_KEY);
    state = crearEstadoInicial();
    renderCuestionario();
    actualizarProgreso();
    elementos.resultadoFinal.hidden = true;
    guardarEstado();
}

function inicializarEventos() {
    elementos.btnReintentar.addEventListener("click", reiniciarPractica);
    elementos.btnImprimir.addEventListener("click", () => window.print());
    elementos.btnReintentarTop.addEventListener("click", reiniciarPractica);
}

function iniciarApp() {
    state = cargarEstado();
    renderCuestionario();
    actualizarProgreso();
    if (state.completado) {
        mostrarResultadoFinal();
    }
    inicializarEventos();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarApp);
} else {
    iniciarApp();
}
