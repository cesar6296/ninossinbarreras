const pageMain = document.querySelector('#main-content');
const publicHeader = document.querySelector('#public-header');
const publicFooter = document.querySelector('#public-footer');
const cookieBanner = document.querySelector('#cookie-banner');
const cookieConsentKey = 'nsb-cookie-consent-v1';

function readCookieConsent() {
  try { return window.localStorage.getItem(cookieConsentKey); } catch { return null; }
}

function saveCookieConsent(value) {
  try { window.localStorage.setItem(cookieConsentKey, value); } catch {}
  if (cookieBanner) cookieBanner.hidden = true;
}

if (cookieBanner && !readCookieConsent()) cookieBanner.hidden = false;

const escPage = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
const iconArrow = '<svg class="icon-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const iconLock = '<svg class="icon-lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const iconPeople = '<svg class="icon-people" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 11a2.5 2.5 0 0 0 0-5M16 14a5 5 0 0 1 4.5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const iconMail = '<svg class="contact-icon-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4.5 7.5 7.5 5.5 7.5-5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const iconPhone = '<svg class="contact-icon-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3.7 10 3l1.8 4.3-2 1.4a14.2 14.2 0 0 0 5.5 5.5l1.4-2L21 14l-.7 2.8a2.3 2.3 0 0 1-2.5 1.7C10.4 17.5 6.5 13.6 5.5 6.2A2.3 2.3 0 0 1 7.2 3.7Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
const iconPin = '<svg class="contact-icon-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6-5.2 6-11a6 6 0 1 0-12 0c0 5.8 6 11 6 11Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="10" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';

const resources = {
  'desarrollo-emocional': {
    title: 'Desarrollo emocional',
    description: 'Actividades sencillas para reconocer emociones, expresarlas y construir momentos de calma en familia.',
    count: 3,
    accent: 'teal',
    exercises: [
      { slug: 'semaforo-de-emociones', title: 'Semáforo de emociones', type: 'Ejercicio guiado', duration: '10 min', audience: '4 a 10 años', summary: 'Una dinámica visual para identificar cómo se siente y elegir una acción de calma.', steps: ['Dibuja tres círculos: verde, amarillo y rojo.', 'Pregunten cómo se siente cada persona y elijan un color.', 'En amarillo, prueben respirar, tomar agua o pedir un abrazo.', 'En rojo, hagan una pausa y busquen apoyo de una persona adulta de confianza.'] },
      { slug: 'rueda-de-la-calma', title: 'Rueda de la calma', type: 'Actividad familiar', duration: '15 min', audience: 'Todas las edades', summary: 'Construyan una lista de estrategias que puedan usar antes de que una emoción se vuelva demasiado intensa.', steps: ['Dibuja una rueda con cuatro espacios.', 'Escriban acciones que ayuden a calmarse: respirar, dibujar, caminar o hablar.', 'Elijan una estrategia para practicar cuando estén tranquilos.', 'Revisen después qué funcionó y qué necesitan ajustar.'] },
      { slug: 'cuento-del-puente', title: 'El cuento del puente', type: 'Para conversar', duration: '15 min', audience: '3 a 8 años', summary: 'Un relato breve para hablar sobre pedir ayuda, esperar y volver a intentarlo.', steps: ['Inventen un personaje que quiere cruzar un puente.', 'Pregunten qué podría sentir en cada parte del camino.', 'Agreguen una persona o herramienta que le ayude.', 'Cierren con una frase: “Pedir ayuda también es avanzar”.'] }
    ]
  },
  'crianza-respetuosa': {
    title: 'Crianza respetuosa',
    description: 'Herramientas para establecer límites claros, acompañar conductas difíciles y cuidar el vínculo.',
    count: 2,
    accent: 'orange',
    exercises: [
      { slug: 'limites-que-cuidan', title: 'Límites que cuidan', type: 'Ejercicio guiado', duration: '10 min', audience: 'Familias', summary: 'Transformen una regla difícil en un acuerdo claro, breve y posible de cumplir.', steps: ['Elijan una situación cotidiana que genera conflicto.', 'Escriban qué necesitan proteger: seguridad, descanso o respeto.', 'Formulen una regla en positivo y expliquen la razón.', 'Acuerden qué apoyo habrá si cuesta cumplirla.'] },
      { slug: 'pausa-antes-de-responder', title: 'Pausa antes de responder', type: 'Práctica para adultos', duration: '5 min', audience: 'Personas cuidadoras', summary: 'Una pausa breve para responder con intención en momentos de tensión.', steps: ['Detén la respuesta automática y baja el volumen de tu voz.', 'Respira lentamente tres veces.', 'Nombra lo que observas sin etiquetar a la niña o niño.', 'Di cuál será el siguiente paso concreto.'] }
    ]
  },
  'comunicacion-familiar': {
    title: 'Comunicación familiar',
    description: 'Ideas para escuchar, conversar y construir confianza en los momentos cotidianos.',
    count: 2,
    accent: 'violet',
    exercises: [
      { slug: 'escuchar-sin-resolver', title: 'Escuchar sin resolver', type: 'Práctica familiar', duration: '8 min', audience: 'Todas las edades', summary: 'Un turno de escucha donde la meta es comprender antes de dar soluciones.', steps: ['Elijan quién quiere hablar primero.', 'La otra persona escucha sin interrumpir durante dos minutos.', 'Repite lo que entendiste empezando con: “Lo que escucho es...”.', 'Pregunten si hay algo más que la otra persona quiera contar.'] },
      { slug: 'tarjetas-de-conversacion', title: 'Tarjetas de conversación', type: 'Actividad lúdica', duration: '15 min', audience: '6 años en adelante', summary: 'Preguntas simples para abrir conversaciones sobre el día, los logros y las preocupaciones.', steps: ['Escriban preguntas en tarjetas de colores.', 'Cada persona toma una tarjeta y responde si quiere.', 'Nadie está obligado a compartir algo privado.', 'Agradezcan la respuesta y eviten burlas o juicios.'] }
    ]
  },
  'rutinas-y-habitos': {
    title: 'Rutinas y hábitos',
    description: 'Recursos para anticipar cambios, organizar actividades y acompañar hábitos con menos tensión.',
    count: 2,
    accent: 'teal',
    exercises: [
      { slug: 'mi-rutina-visual', title: 'Mi rutina visual', type: 'Herramienta práctica', duration: '20 min', audience: '3 a 12 años', summary: 'Una secuencia visual para hacer más predecibles las actividades del día.', steps: ['Elijan una rutina: mañana, comida o dormir.', 'Dibujen o impriman de cuatro a seis pasos.', 'Coloquen la secuencia a la altura de la niña o niño.', 'Permitan marcar cada paso terminado y celebrar el esfuerzo.'] },
      { slug: 'anticipar-los-cambios', title: 'Anticipar los cambios', type: 'Actividad familiar', duration: '5 min', audience: 'Todas las edades', summary: 'Una forma de preparar una transición antes de que ocurra.', steps: ['Explica qué va a cambiar usando palabras concretas.', 'Di qué se mantiene igual.', 'Ofrece dos opciones pequeñas cuando sea posible.', 'Recuerda el plan con tiempo y valida la emoción.'] }
    ]
  },
  'neurodiversidad-e-inclusion': {
    title: 'Neurodiversidad e inclusión',
    description: 'Puntos de partida para comprender distintas formas de aprender, comunicarse y participar.',
    count: 2,
    accent: 'violet',
    exercises: [
      { slug: 'mapa-de-apoyos', title: 'Mapa de apoyos', type: 'Herramienta familiar', duration: '20 min', audience: 'Familias', summary: 'Identifiquen personas, espacios y ajustes que facilitan la participación.', steps: ['Dibuja tres círculos: casa, escuela y comunidad.', 'Anota quién puede apoyar en cada espacio.', 'Agrega qué ajuste concreto facilita cada actividad.', 'Elige un apoyo para conversar esta semana.'] },
      { slug: 'adaptar-una-actividad', title: 'Adaptar una actividad', type: 'Actividad práctica', duration: '15 min', audience: 'Familias y docentes', summary: 'Observen una actividad y piensen cómo hacerla más accesible sin quitarle sentido.', steps: ['Elige una actividad que resulte difícil.', 'Separa lo esencial de lo que puede cambiar.', 'Ofrece apoyos visuales, más tiempo o una forma distinta de responder.', 'Pregunta qué ayuda y ajusta con la persona.'] }
    ]
  },
  'escuela-y-aprendizaje': {
    title: 'Escuela y aprendizaje',
    description: 'Guías para dialogar con docentes y construir apoyos que favorezcan la participación escolar.',
    count: 2,
    accent: 'orange',
    exercises: [
      { slug: 'preparar-una-reunion-escolar', title: 'Preparar una reunión escolar', type: 'Guía para familias', duration: '15 min', audience: 'Familias', summary: 'Una hoja de preparación para conversar sobre fortalezas, necesidades y acuerdos.', steps: ['Anota tres fortalezas y tres situaciones que requieren apoyo.', 'Describe qué ocurre antes, durante y después.', 'Escribe una petición concreta y cómo sabrán si ayudó.', 'Cierra con responsables y fecha para revisar el acuerdo.'] },
      { slug: 'semaforo-de-tareas', title: 'Semáforo de tareas', type: 'Herramienta práctica', duration: '10 min', audience: '6 a 12 años', summary: 'Clasifiquen las tareas por nivel de apoyo para pedir ayuda a tiempo.', steps: ['Verde: puedo hacerlo de forma independiente.', 'Amarillo: necesito una pista o dividirlo en pasos.', 'Rojo: necesito acompañamiento para comenzar.', 'Revisen si una tarea cambió de color con la práctica.'] }
    ]
  },
  'seguridad-emocional': {
    title: 'Seguridad emocional y posible maltrato',
    description: 'Orientación general para reconocer preocupaciones, fortalecer redes de apoyo y buscar ayuda profesional.',
    count: 2,
    accent: 'sensitive',
    warning: 'Si existe peligro inmediato o una niña, niño o adolescente está en riesgo, busca ayuda de emergencia y servicios de protección de tu localidad.',
    exercises: [
      { slug: 'red-de-personas-seguras', title: 'Red de personas seguras', type: 'Plan de apoyo', duration: '15 min', audience: 'Familias', summary: 'Identifiquen personas adultas confiables a quienes se pueda acudir cuando algo preocupa.', sensitive: true, steps: ['Piensa en dos o tres personas adultas confiables.', 'Anota cómo se les puede contactar.', 'Acuerden una frase para pedir ayuda sin explicar todo frente a otras personas.', 'Guarda el plan en un lugar seguro y accesible.'] },
      { slug: 'registro-de-preocupaciones', title: 'Registro de preocupaciones', type: 'Orientación', duration: '10 min', audience: 'Personas cuidadoras', summary: 'Un registro objetivo de fechas, situaciones y cambios para conversar con un profesional.', sensitive: true, steps: ['Anota fecha, lugar y qué observaste sin interpretar.', 'Registra cómo respondió la niña, niño o adolescente.', 'Evita interrogar o presionar para obtener respuestas.', 'Comparte la información con un profesional o servicio de protección.'] }
    ]
  },
  'bienestar-de-quien-cuida': {
    title: 'Bienestar de quien cuida',
    description: 'Pequeñas prácticas para cuidar tu energía, reconocer límites y pedir apoyo sin culpa.',
    count: 2,
    accent: 'teal',
    exercises: [
      { slug: 'pausa-de-tres-minutos', title: 'Pausa de tres minutos', type: 'Práctica de autocuidado', duration: '3 min', audience: 'Personas cuidadoras', summary: 'Un momento breve para notar cómo estás y elegir una acción que te ayude.', steps: ['Apoya los pies en el suelo.', 'Nombra una emoción y una necesidad propia.', 'Haz tres respiraciones lentas.', 'Elige una acción pequeña: agua, descanso o pedir relevo.'] },
      { slug: 'pedir-ayuda-concreta', title: 'Pedir ayuda concreta', type: 'Actividad de red', duration: '10 min', audience: 'Personas cuidadoras', summary: 'Convierte “necesito ayuda” en una petición que otra persona pueda comprender.', steps: ['Elige una tarea específica que te pesa.', 'Define cuándo y cuánto tiempo necesitas apoyo.', 'Pide ayuda a una persona concreta.', 'Agradece y revisa si el acuerdo funcionó.'] }
    ]
  },
  'actividades-ludicas': {
    title: 'Actividades lúdicas',
    description: 'Juegos originales para aprender, colaborar y participar desde distintas formas de comunicación y movimiento.',
    count: 5,
    accent: 'orange',
    exercises: [
      { slug: 'clasificar-y-ordenar-juntos', title: 'Clasificar y ordenar juntos', type: 'Actividad de aprendizaje', duration: '15 min', audience: '3 a 7 años', summary: 'Una propuesta para agrupar objetos y crear secuencias respetando diferentes maneras de participar.', steps: ['Reúne objetos seguros con dos o tres características visibles.', 'Invita a agruparlos por color, forma, textura o tamaño.', 'Pide que ordenen un grupo de menor a mayor o que inventen otro criterio.', 'Permite responder señalando, colocando, nombrando o mostrando una tarjeta.'] },
      { slug: 'parejas-de-cantidad', title: 'Parejas de cantidad', type: 'Actividad matemática', duration: '10 min', audience: '4 a 8 años', summary: 'Relacionen pequeñas cantidades con objetos cotidianos sin convertir la actividad en una prueba.', steps: ['Coloca de uno a cinco objetos en una fila.', 'Pide formar otra fila con la misma cantidad.', 'Comparen usando más, menos o igual.', 'Ajusta la cantidad, el tamaño de los objetos o el apoyo visual según la respuesta.'] },
      { slug: 'medir-con-objetos', title: 'Medir con objetos', type: 'Actividad práctica', duration: '15 min', audience: '4 a 9 años', summary: 'Exploren longitud y comparación usando materiales disponibles en casa.', steps: ['Elijan objetos largos y cortos que puedan manipular con seguridad.', 'Comparen dos objetos antes de usar una regla.', 'Midan con bloques, tiras de papel o una cinta flexible.', 'Registren el resultado con dibujos, marcas, números o palabras.'] },
      { slug: 'historia-por-turnos', title: 'Historia por turnos', type: 'Juego de comunicación', duration: '12 min', audience: '5 años en adelante', summary: 'Construyan un relato colectivo con palabras, dibujos, gestos o dispositivos de comunicación.', steps: ['Elijan un personaje, un lugar y un objeto.', 'Cada persona añade una parte breve de la historia.', 'Ofrezcan tarjetas o imágenes para quien prefiera no hablar.', 'Lean o representen el final y reconozcan la aportación de cada participante.'] },
      { slug: 'recorrido-cooperativo', title: 'Recorrido cooperativo', type: 'Juego de colaboración', duration: '15 min', audience: 'Todas las edades', summary: 'Resuelvan un pequeño recorrido donde el objetivo es ayudarse y ajustar las reglas.', steps: ['Diseñen un trayecto amplio y sin obstáculos peligrosos.', 'Acuerden una meta que requiera colaboración.', 'Permitan caminar, rodar, señalar o dar instrucciones desde un punto fijo.', 'Detengan el juego si alguien se incomoda y cambien la dinámica juntos.'] }
    ]
  },
  'herramientas-para-la-inclusion': {
    title: 'Herramientas para la inclusión',
    description: 'Plantillas y ejercicios para detectar barreras, proponer apoyos y facilitar la participación en casa y en la escuela.',
    count: 4,
    accent: 'violet',
    exercises: [
      { slug: 'adaptar-una-actividad', title: 'Adaptar una actividad', type: 'Herramienta práctica', duration: '15 min', audience: 'Familias y docentes', summary: 'Observen una actividad y piensen cómo hacerla más accesible sin quitarle sentido.', steps: ['Elige una actividad que resulte difícil.', 'Separa lo esencial de lo que puede cambiar.', 'Ofrece apoyos visuales, más tiempo o una forma distinta de responder.', 'Pregunta qué ayuda y ajusta con la persona.'] },
      { slug: 'tablero-de-participacion', title: 'Tablero de participación', type: 'Herramienta visual', duration: '20 min', audience: 'Familias y escuelas', summary: 'Hagan visible qué opciones tiene cada persona para participar en una actividad.', steps: ['Escriban la actividad y sus momentos principales.', 'Agreguen opciones como observar, elegir, manipular, hablar o descansar.', 'Pregunten cuál opción prefiere la niña o el niño.', 'Revisen el tablero después de usarlo y conserven solo lo útil.'] },
      { slug: 'apoyos-para-comunicar', title: 'Apoyos para comunicar', type: 'Herramienta familiar', duration: '10 min', audience: 'Todas las edades', summary: 'Preparen alternativas para expresar elecciones, necesidades y desacuerdos.', steps: ['Anota tres mensajes que se usan con frecuencia.', 'Crea tarjetas, gestos, imágenes o palabras para esos mensajes.', 'Deja los apoyos al alcance y modela su uso sin exigir repetición.', 'Aumenta las opciones cuando la persona lo pida o lo necesite.'] },
      { slug: 'plan-de-accesibilidad-en-casa', title: 'Plan de accesibilidad en casa', type: 'Guía de observación', duration: '20 min', audience: 'Personas cuidadoras', summary: 'Detecten un cambio pequeño que puede facilitar el descanso, el juego o la autonomía.', steps: ['Elijan una rutina que suele generar dificultad.', 'Observen el espacio, los sonidos, los tiempos y las instrucciones.', 'Propongan un solo ajuste posible para esta semana.', 'Pregunten si el cambio ayudó y decidan si se mantiene o se modifica.'] }
    ]
  }
};

const intakeNeeds = [
  { id: 'emociones', label: 'Emociones y conducta' },
  { id: 'comunicacion', label: 'Comunicación y lenguaje' },
  { id: 'rutinas', label: 'Rutinas y autonomía' },
  { id: 'escuela', label: 'Escuela y aprendizaje' },
  { id: 'neurodiversidad', label: 'Inclusión y participación' },
  { id: 'crianza', label: 'Crianza y límites' },
  { id: 'seguridad', label: 'Seguridad emocional' },
  { id: 'cuidado', label: 'Bienestar de quien cuida' }
];

const intakeConditions = [
  { id: 'autismo', label: 'Autismo o espectro autista' },
  { id: 'sindrome-down', label: 'Síndrome de Down' },
  { id: 'tdah', label: 'TDAH' },
  { id: 'discapacidad-auditiva', label: 'Discapacidad auditiva' },
  { id: 'discapacidad-motora', label: 'Discapacidad motora' },
  { id: 'dificultades-aprendizaje', label: 'Dificultades de aprendizaje o comunicación' },
  { id: 'no-se', label: 'Aún no tengo un diagnóstico confirmado' }
];

const conditionRecommendations = {
  autismo: ['neurodiversidad-e-inclusion', 'rutinas-y-habitos', 'comunicacion-familiar'],
  'sindrome-down': ['comunicacion-familiar', 'rutinas-y-habitos', 'desarrollo-emocional'],
  tdah: ['rutinas-y-habitos', 'desarrollo-emocional', 'escuela-y-aprendizaje'],
  'discapacidad-auditiva': ['comunicacion-familiar', 'escuela-y-aprendizaje'],
  'discapacidad-motora': ['rutinas-y-habitos', 'escuela-y-aprendizaje'],
  'dificultades-aprendizaje': ['escuela-y-aprendizaje', 'rutinas-y-habitos'],
  'no-se': []
};

const needRecommendations = {
  emociones: ['desarrollo-emocional'],
  comunicacion: ['comunicacion-familiar'],
  rutinas: ['rutinas-y-habitos'],
  escuela: ['escuela-y-aprendizaje'],
  neurodiversidad: ['neurodiversidad-e-inclusion'],
  crianza: ['crianza-respetuosa'],
  seguridad: ['seguridad-emocional'],
  cuidado: ['bienestar-de-quien-cuida']
};

function intakeOptions(options, name, selected = []) {
  return options.map((option) => `<label class="intake-option"><input type="checkbox" name="${name}" value="${option.id}" ${selected.includes(option.id) ? 'checked' : ''}><span>${option.label}</span></label>`).join('');
}

function intakeSelection() {
  const params = new URLSearchParams(window.location.search);
  return {
    stage: params.get('etapa') || '',
    needs: (params.get('necesidades') || '').split(',').filter(Boolean),
    conditions: (params.get('condiciones') || '').split(',').filter(Boolean)
  };
}

function intakeForm() {
  const selected = intakeSelection();
  return `<section class="intake-section"><div class="page-container intake-panel"><div class="intake-copy"><span class="portal-eyebrow">ORIENTACIÓN PERSONALIZADA</span><h2>Cuéntanos qué necesitas acompañar.</h2><p>Responde estas preguntas para ordenar los recursos que podrían ser más útiles para tu familia. No es un diagnóstico y no reemplaza una evaluación profesional.</p><span class="intake-step"><b>1</b> Responde con lo que sabes hoy</span><span class="intake-step"><b>2</b> Recibe un punto de partida</span><span class="intake-step"><b>3</b> Ajusta tus temas cuando quieras</span></div><form id="needs-form" class="intake-form"><label class="intake-label">Etapa de la niña o niño<select name="stage"><option value="">Selecciona una opción</option><option value="0-3" ${selected.stage === '0-3' ? 'selected' : ''}>0 a 3 años</option><option value="4-6" ${selected.stage === '4-6' ? 'selected' : ''}>4 a 6 años</option><option value="7-12" ${selected.stage === '7-12' ? 'selected' : ''}>7 a 12 años</option><option value="13-17" ${selected.stage === '13-17' ? 'selected' : ''}>13 a 17 años</option><option value="adulta" ${selected.stage === 'adulta' ? 'selected' : ''}>Persona joven o adulta</option></select></label><fieldset><legend>¿Qué te gustaría acompañar?</legend><div class="intake-options">${intakeOptions(intakeNeeds, 'needs', selected.needs)}</div></fieldset><fieldset><legend>¿Hay alguna condición o diagnóstico que quieras considerar?</legend><p class="intake-help">Es opcional. Si todavía no hay certeza, elige “Aún no tengo un diagnóstico confirmado”.</p><div class="intake-options">${intakeOptions(intakeConditions, 'conditions', selected.conditions)}</div></fieldset><button class="btn btn-primary intake-submit" type="submit">Mostrar recomendaciones <span>→</span></button><p class="intake-privacy">Cuidamos la privacidad: para explorar sin cuenta no pedimos nombre, correo ni expediente médico.</p></form></div></section>`;
}

function intakeRecommendations() {
  const selected = intakeSelection();
  if (!selected.needs.length && !selected.conditions.length) return '';
  const slugs = [...selected.needs.flatMap((need) => needRecommendations[need] || []), ...selected.conditions.flatMap((condition) => conditionRecommendations[condition] || [])].filter((slug, index, list) => list.indexOf(slug) === index).slice(0, 6);
  const cards = slugs.map((slug) => resources[slug] ? resourceCard(slug, resources[slug]) : '').join('');
  return `<section id="recommendation-results" class="recommendation-results page-container"><div class="section-intro"><span class="portal-eyebrow">TU PUNTO DE PARTIDA</span><h2>Estos temas pueden ayudarte a comenzar.</h2><p>La selección se basa en tus respuestas. Léela como una orientación inicial y confirma cualquier preocupación con una psicóloga, psicólogo u otro profesional adecuado.</p></div><div class="resource-hub-grid">${cards}</div><div class="recommendation-note"><strong>Importante:</strong> estos recursos son educativos y no determinan un diagnóstico. Si hay riesgo, violencia o peligro inmediato, busca ayuda profesional y servicios de emergencia de tu localidad.</div></section>`;
}

const allExercises = Object.values(resources).flatMap((resource) => resource.exercises.map((exercise) => ({ ...exercise, resourceTitle: resource.title, resourceSlug: Object.keys(resources).find((key) => resources[key] === resource), accent: resource.accent })));

const editorialPosts = [
  {
    section: 'actualidad', slug: 'politicas-y-normas-inclusivas', title: 'Políticas y normas inclusivas', eyebrow: 'ACTUALIDAD', accent: 'teal',
    summary: 'Cómo pasar de una declaración de derechos a apoyos concretos para que niñas, niños y adolescentes puedan participar.',
    paragraphs: ['La inclusión no se resuelve únicamente con una regla escrita. Una norma se vuelve útil cuando cambia una práctica cotidiana: la forma de recibir a una familia, de adaptar una actividad o de escuchar una necesidad.', 'Para analizar una situación, conviene preguntar qué barrera está impidiendo la participación, qué apoyo puede reducirla y quién tiene la responsabilidad de ponerlo en marcha. Esta mirada evita cargar toda la solución sobre la niña, el niño o su familia.', 'En casa y en la escuela, los acuerdos más efectivos suelen ser específicos, observables y revisables. Un apoyo debe poder probarse, ajustarse y conversarse con la persona a quien acompaña.'],
    bullets: ['Describir la barrera sin culpar a la persona.', 'Acordar un apoyo concreto y una fecha de revisión.', 'Registrar qué facilita la participación y qué debe cambiar.', 'Pedir orientación profesional cuando la situación lo requiera.']
  },
  {
    section: 'actualidad', slug: 'tecnologia-y-calidad-de-vida', title: 'Tecnología y calidad de vida', eyebrow: 'ACTUALIDAD', accent: 'teal',
    summary: 'Una guía para pensar la tecnología como apoyo para comunicarse, organizarse y participar, no como sustituto del vínculo.',
    paragraphs: ['Una herramienta digital puede ayudar a anticipar una rutina, expresar una elección, organizar una tarea o mantener contacto con una red de apoyo. Su valor no depende de que sea nueva, sino de que responda a una necesidad real y sea fácil de usar.', 'Antes de elegir una aplicación o dispositivo, observa qué quiere hacer la persona, qué barrera encuentra y qué nivel de ayuda necesita. También revisa privacidad, accesibilidad, costo y la posibilidad de usar una alternativa sin conexión.', 'La tecnología acompaña mejor cuando se integra a una relación de confianza. Es importante ofrecer tiempo para explorarla, aceptar otras formas de comunicación y revisar periódicamente si sigue siendo útil.'],
    bullets: ['Comenzar con una necesidad concreta.', 'Probar una sola herramienta durante un tiempo razonable.', 'Cuidar contraseñas, permisos y datos personales.', 'Preguntar a la persona si la herramienta le resulta cómoda.']
  },
  {
    section: 'historia', slug: 'evolucion-de-la-inclusion', title: 'Evolución de la inclusión', eyebrow: 'HISTORIA Y REFLEXIÓN', accent: 'violet',
    summary: 'Un recorrido breve para comprender cómo la idea de inclusión pasó de la presencia a la participación con apoyos.',
    paragraphs: ['La inclusión se ha construido a partir de muchas luchas familiares, educativas y sociales. Cada etapa dejó preguntas nuevas: quién puede entrar, quién puede aprender, quién puede decidir y qué barreras siguen sin nombrarse.', 'Mirar ese recorrido ayuda a evitar soluciones rápidas. No basta con compartir un espacio si las reglas, los materiales y las expectativas dejan fuera a algunas personas.', 'La historia también muestra que los cambios cotidianos importan. Una adaptación, una conversación respetuosa o una red que se organiza puede abrir una puerta que antes parecía cerrada.'],
    bullets: ['Reconocer los avances sin dar por terminado el trabajo.', 'Escuchar las experiencias de las personas directamente involucradas.', 'Revisar prácticas que parecen normales pero producen exclusión.', 'Convertir la reflexión en un acuerdo posible.']
  },
  {
    section: 'historia', slug: 'reflexiones-sobre-discapacidad', title: 'Reflexiones sobre discapacidad', eyebrow: 'HISTORIA Y REFLEXIÓN', accent: 'violet',
    summary: 'Preguntas para cambiar una mirada centrada en las limitaciones por una conversación sobre derechos, apoyos y autonomía.',
    paragraphs: ['Hablar de discapacidad implica revisar las barreras del entorno y no solamente las características de una persona. El lenguaje importa, pero también importan las decisiones que tomamos cuando planificamos una actividad o distribuimos oportunidades.', 'Una mirada respetuosa no idealiza ni infantiliza. Reconoce capacidades, necesidades de apoyo, preferencias y derecho a participar en las decisiones que afectan la vida cotidiana.', 'En familia, una buena pregunta puede ser: “¿Qué cambio haría este espacio más comprensible, accesible o seguro?”. La respuesta se construye escuchando, no suponiendo.'],
    bullets: ['Usar un lenguaje elegido por la persona o su comunidad.', 'Evitar hablar en nombre de alguien cuando puede participar.', 'Ofrecer apoyos sin quitar autonomía.', 'Celebrar avances sin comparar procesos.']
  },
  {
    section: 'historia', slug: 'cuentos-y-relatos-inspiradores', title: 'Cuentos y relatos inspiradores', eyebrow: 'HISTORIA Y REFLEXIÓN', accent: 'violet',
    summary: 'Historias para conversar sobre pertenencia, diferencias, colaboración y la posibilidad de pedir apoyo.',
    paragraphs: ['Los relatos permiten hablar de situaciones difíciles sin poner a una persona frente a un interrogatorio. Un personaje puede sentir miedo, necesitar más tiempo o encontrar una forma distinta de resolver un problema.', 'Después de leer o inventar una historia, pregunta qué opciones tenía el personaje, quién lo escuchó y qué podría cambiar en el entorno. Así el cuento se convierte en una oportunidad de conversación.', 'No es necesario que el final sea perfecto. A veces es más valioso terminar con una red de ayuda, una pregunta abierta o un siguiente paso pequeño.'],
    bullets: ['Elegir relatos sin presentar la diferencia como un defecto.', 'Permitir responder con dibujos, gestos o palabras.', 'Preguntar qué apoyo habría hecho más fácil la escena.', 'Relacionar la historia con una acción segura y concreta.']
  },
  {
    section: 'historia', slug: 'desafios-y-oportunidades', title: 'Desafíos y oportunidades', eyebrow: 'HISTORIA Y REFLEXIÓN', accent: 'violet',
    summary: 'Una forma de observar lo que todavía falta sin perder de vista las oportunidades de colaboración.',
    paragraphs: ['Los desafíos de inclusión pueden aparecer en el transporte, la escuela, los servicios, la comunicación o la falta de información. Nombrarlos ayuda a encontrar aliados y a priorizar cambios.', 'Una oportunidad no significa que todo sea sencillo. Significa que existe una acción que puede probarse: pedir una adaptación, compartir una guía, formar una red o solicitar que una institución revise una práctica.', 'El objetivo no es que una familia resuelva sola una barrera estructural. Es construir respuestas compartidas y exigir que las instituciones cumplan sus responsabilidades.'],
    bullets: ['Identificar la barrera y no culpar a quien la enfrenta.', 'Buscar aliados dentro y fuera de la familia.', 'Definir una acción pequeña y una demanda de largo plazo.', 'Documentar aprendizajes para no empezar de cero.']
  },
  {
    section: 'experiencias', slug: 'testimonios', title: 'Testimonios de la comunidad', eyebrow: 'EXPERIENCIAS', accent: 'orange',
    summary: 'Un espacio para compartir aprendizajes de familias y profesionales sin exponer datos privados de niñas, niños o adolescentes.',
    paragraphs: ['Las experiencias pueden orientar a otras familias cuando se cuentan con consentimiento y cuidado. No se trata de comparar diagnósticos ni de presentar un camino como receta, sino de compartir qué pregunta ayudó, qué apoyo se probó y qué se aprendió.', 'En Niños Sin Barreras, cualquier testimonio debe evitar nombres completos, fotografías identificables, expedientes y datos de contacto de menores. La dignidad y la privacidad tienen prioridad sobre la cantidad de historias publicadas.', 'Las historias de la comunidad también pueden mostrar lo que aún debe mejorar: una barrera de acceso, una respuesta institucional o una herramienta que no funcionó. Contarlo con respeto ayuda a diseñar mejores apoyos.'],
    bullets: ['Pedir autorización antes de publicar una experiencia.', 'Cambiar o eliminar detalles que permitan identificar a un menor.', 'Contar el proceso sin prometer resultados para otras familias.', 'Incluir qué apoyo fue útil y qué se ajustaría después.']
  }
];

const guideArticle = {
  slug: 'sospechas-tea-hijo-primeros-pasos', title: 'Si tienes dudas sobre el desarrollo: primeros pasos', eyebrow: 'GUÍA PARA FAMILIAS', accent: 'teal',
  summary: 'Orientación general para organizar observaciones, conversar con profesionales y cuidar el bienestar familiar cuando aparecen dudas sobre el desarrollo.',
  paragraphs: ['Tener preguntas sobre la comunicación, el juego, la sensibilidad o las rutinas de una niña o un niño puede generar preocupación. No necesitas llegar con una conclusión para pedir orientación: basta con describir lo que observas y cómo afecta la vida cotidiana.', 'Una observación aislada no confirma una condición. El desarrollo es diverso y las señales pueden tener explicaciones diferentes. La evaluación corresponde a profesionales que conozcan la historia de la persona y puedan escuchar a la familia.', 'Mientras buscas orientación, puedes registrar situaciones concretas: qué ocurrió antes, qué hizo la niña o el niño, qué apoyo recibió y qué resultado tuvo. Evita comparar con otros menores o convertir el registro en una prueba en casa.', 'También es válido cuidar tus propias emociones. Buscar información puede cansar y aumentar la incertidumbre; elige fuentes responsables, pregunta qué no entiendes y pide apoyo a otra persona adulta de confianza.'],
  bullets: ['Anota ejemplos cotidianos sin etiquetar ni diagnosticar.', 'Solicita una conversación con pediatría o desarrollo infantil.', 'Pregunta qué profesionales y servicios están disponibles en tu localidad.', 'Acompaña desde la aceptación: la persona no necesita dejar de ser quien es para recibir apoyos.', 'Si existe riesgo o violencia, busca ayuda profesional y servicios de protección de tu localidad.']
};

function breadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Migas de pan">${items.map((item, index) => index === items.length - 1 ? `<span aria-current="page">${item.label}</span>` : `<a href="${item.href}">${item.label}</a><b aria-hidden="true">›</b>`).join('')}</nav>`;
}

function pageHero({ crumbs, eyebrow, title, description, count, accent = 'teal' }) {
  return `<section class="page-hero page-hero-${accent}"><div class="page-container">${breadcrumbs(crumbs)}<span class="page-eyebrow">${eyebrow || ''}</span><div class="page-title-row"><h1>${title}</h1>${count ? `<span class="page-count">${count}</span>` : ''}</div>${description ? `<p>${description}</p>` : ''}</div></section>`;
}

function publicPage(content, title) {
  publicHeader.hidden = false;
  publicFooter.hidden = false;
  pageMain.innerHTML = content;
  document.title = `${title} | Niños Sin Barreras`;
  const canonical = document.querySelector('link[rel="canonical"]');
  const localizedCurrentPath = window.NSB_I18N?.path(routePath()) || routePath();
  if (canonical) canonical.href = `https://ninossinbarreras.vercel.app${localizedCurrentPath}`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = `${title}: orientación, recursos y acompañamiento para familias en Niños Sin Barreras.`;
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = `${title} | Niños Sin Barreras`;
  window.NSB_I18N?.applyShell();
  window.scrollTo(0, 0);
  updateActiveNav();
}

function updateActiveNav() {
  const path = routePath();
  document.querySelectorAll('.public-nav a').forEach((link) => {
    const linkPath = link.getAttribute('href');
    const sectionMatch = (path.startsWith('/recursos') && linkPath === '/recursos') || (path.startsWith('/actualidad') && linkPath === '/actualidad') || (path.startsWith('/historia') && linkPath === '/historia') || (path.startsWith('/experiencias') && linkPath === '/experiencias');
    link.classList.toggle('active', linkPath === path || sectionMatch);
  });
}

function normalizeLandingLinks() {
  Object.entries(legacyRoutes).forEach(([legacy, route]) => {
    document.querySelectorAll(`a[href="${legacy}"]`).forEach((link) => link.setAttribute('href', route));
  });
}

function resourceCard(slug, resource) {
  const art = resource.art || (resource.accent === 'orange' ? 'illustration-rutinas.svg' : resource.accent === 'violet' ? 'illustration-inclusion.svg' : 'illustration-emociones.svg');
  return `<a class="resource-hub-card resource-accent-${resource.accent}" href="/recursos/${slug}"><img class="resource-card-art" src="/assets/${art}" alt="Ilustración de ${resource.title}"><span class="resource-card-icon" aria-hidden="true">${iconPeople}</span><span class="resource-card-count">${resource.count} ejercicios</span><h3>${resource.title}</h3><p>${resource.description}</p><span class="resource-card-link">Explorar tema ${iconArrow}</span></a>`;
}

function exerciseCard(exercise) {
  return `<a class="exercise-card ${exercise.sensitive ? 'exercise-sensitive' : ''}" href="/ejercicios/${exercise.slug}"><div class="exercise-card-top"><span class="exercise-type">${exercise.type}</span><span class="exercise-duration">${exercise.duration}</span></div><h3>${exercise.title}</h3><p>${exercise.summary}</p><div class="exercise-meta"><span>${exercise.audience}</span><b>Ver ejercicio ${iconArrow}</b></div></a>`;
}

function sectionsPage() {
  const cards = [
    { href: '/recursos', kicker: '01', title: 'Recursos para familias', text: 'Ejercicios y orientaciones organizados por tema para acompañar el día a día.' },
    { href: '/recursos/desarrollo-emocional', kicker: '02', title: 'Desarrollo emocional', text: 'Actividades para reconocer emociones y construir momentos de calma.' },
    { href: '/recursos/neurodiversidad-e-inclusion', kicker: '03', title: 'Neurodiversidad e inclusión', text: 'Apoyos para que cada niña y niño pueda participar y aprender.' },
    { href: '/participa', kicker: '04', title: 'Comunidad y alianzas', text: 'Familias, especialistas, escuelas y organizaciones construyendo redes.' }
  ];
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: 'Secciones' }], eyebrow: 'EXPLORA', title: 'Encuentra un punto de partida', description: 'Cada sección te lleva a recursos, ejercicios y espacios pensados para acompañarte con claridad.', count: '4 secciones' })}<section class="page-section page-container"><div class="section-intro"><span class="portal-eyebrow">PARA TU FAMILIA</span><h2>Elige cómo quieres comenzar.</h2><p>No tienes que recorrer todo de una vez. Empieza por el tema que más se parece a lo que estás viviendo hoy.</p></div><div class="section-card-grid">${cards.map((card) => `<a class="section-page-card" href="${card.href}"><span class="section-card-kicker">${card.kicker}</span><span class="section-page-icon" aria-hidden="true"></span><h3>${card.title}</h3><p>${card.text}</p><span class="section-card-link">Explorar ${iconArrow}</span></a>`).join('')}</div></section><section class="page-band page-container"><div><span class="portal-eyebrow">PERSONALIZA TU EXPERIENCIA</span><h2>Cuando tengas una cuenta, podremos recomendarte ejercicios según tus temas.</h2></div><button class="btn btn-primary" data-action="open-register">Crear mi perfil ${iconArrow}</button></section>`, 'Secciones');
}

function resourcesPage() {
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: 'Recursos' }], eyebrow: 'BIBLIOTECA PARA FAMILIAS', title: 'Recursos para acompañar', description: 'Explora ejercicios guiados, actividades lúdicas y herramientas para conversar con tu familia.', count: `${Object.values(resources).reduce((total, resource) => total + resource.count, 0)} ejercicios` })}<section class="page-section page-container"><div class="resource-filter-row"><span class="filter-label">EXPLORA POR TEMA</span><a class="filter-pill active" href="/recursos">Todos (${Object.keys(resources).length})</a>${Object.entries(resources).slice(0, 4).map(([slug, resource]) => `<a class="filter-pill" href="/recursos/${slug}">${resource.title}</a>`).join('')}</div><div class="resource-hub-grid">${Object.entries(resources).map(([slug, resource]) => resourceCard(slug, resource)).join('')}</div></section>${intakeForm()}${intakeRecommendations()}<section class="page-container support-callout"><div><span class="portal-eyebrow">¿NO SABES POR DÓNDE EMPEZAR?</span><h2>Elige un tema y prueba un ejercicio breve.</h2><p>Si tienes una cuenta, puedes guardar tus temas de interés para que estas recomendaciones aparezcan en tu espacio personal.</p></div><button class="btn btn-primary" data-action="open-register">Personalizar mi espacio <span>→</span></button></section>`, 'Recursos');
}

function resourceDetailPage(slug) {
  const resource = resources[slug];
  if (!resource) return notFoundPage();
  const otherResources = Object.entries(resources).filter(([otherSlug]) => otherSlug !== slug).slice(0, 4);
  const exerciseContent = window.__nsbCurrentUser
    ? `<div class="exercise-grid">${resource.exercises.map(exerciseCard).join('')}</div>`
    : `<div class="auth-required-card resource-locked-card"><span class="auth-required-icon" aria-hidden="true">${iconLock}</span><div><span class="portal-eyebrow">CONTENIDO PROTEGIDO</span><h2>Inicia sesión para ver los ejercicios</h2><p>Primero puedes explorar el tema. Para abrir las actividades y sus instrucciones completas, crea una cuenta o inicia sesión.</p><div class="auth-required-actions"><button class="btn btn-primary" data-action="open-login">Iniciar sesión ${iconArrow}</button><button class="btn btn-outline" data-action="open-register">Crear cuenta</button></div></div></div>`;
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: 'Recursos', href: '/recursos' }, { label: resource.title }], eyebrow: 'RECURSOS PARA FAMILIAS', title: resource.title, description: resource.description, count: `${resource.count} entradas`, accent: resource.accent })}<section class="page-section page-container"><div class="detail-filter-row"><span class="filter-label">CATEGORÍAS</span><a class="filter-pill" href="/recursos">Todas (${Object.values(resources).reduce((total, item) => total + item.count, 0)})</a><a class="filter-pill active" href="/recursos/${slug}">${resource.title} (${resource.count})</a></div>${resource.warning ? `<div class="safety-banner"><strong>Antes de comenzar</strong><p>${resource.warning}</p></div>` : ''}<div class="exercise-list-heading"><div><span class="portal-eyebrow">EJERCICIOS CORRESPONDIENTES</span><h2>${window.__nsbCurrentUser ? 'Elige una actividad para comenzar.' : 'Contenido disponible con cuenta'}</h2></div><span class="exercise-list-count">${resource.count} opciones</span></div>${exerciseContent}</section><section class="page-section related-section"><div class="page-container"><div class="section-intro"><span class="portal-eyebrow">TAMBIÉN PUEDE INTERESARTE</span><h2>Continúa explorando.</h2></div><div class="related-grid">${otherResources.map(([otherSlug, otherResource]) => resourceCard(otherSlug, otherResource)).join('')}</div></div></section>`, resource.title);
}

function exerciseDetailPage(slug) {
  const exercise = allExercises.find((item) => item.slug === slug);
  if (!exercise) return notFoundPage();
  if (!window.__nsbCurrentUser) return exerciseAccessPage(exercise);
  const resourcePath = `/recursos/${exercise.resourceSlug}`;
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: 'Recursos', href: '/recursos' }, { label: exercise.resourceTitle, href: resourcePath }, { label: exercise.title }], eyebrow: exercise.type.toUpperCase(), title: exercise.title, description: exercise.summary, accent: exercise.sensitive ? 'sensitive' : exercise.accent })}<section class="page-section page-container exercise-detail-layout"><article class="exercise-detail-card ${exercise.sensitive ? 'exercise-sensitive' : ''}"><div class="exercise-detail-meta"><span>${exercise.duration}</span><span>${exercise.audience}</span></div><h2>Cómo hacerlo</h2><ol class="exercise-steps">${exercise.steps.map((step) => `<li>${step}</li>`).join('')}</ol><div class="exercise-reflection"><span class="portal-eyebrow">PARA CERRAR</span><p>Pregunten: <strong>¿Qué nos ayudó y qué podríamos probar la próxima vez?</strong></p></div>${exercise.sensitive ? '<div class="safety-banner compact"><strong>Recuerda</strong><p>Este ejercicio no determina si existe maltrato ni reemplaza la orientación de un profesional. Si hay riesgo, busca ayuda de tu localidad.</p></div>' : ''}</article><aside class="exercise-aside"><span class="portal-eyebrow">EN ESTA ACTIVIDAD</span><h3>Un paso a la vez.</h3><p>No necesitas hacerlo perfecto. Observa cómo responde tu familia y adapta la actividad a sus necesidades.</p><a class="btn btn-outline" href="${resourcePath}">Volver al tema <span>↗</span></a></aside></section>`, exercise.title);
}

function exerciseAccessPage(exercise) {
  const resourcePath = `/recursos/${exercise.resourceSlug}`;
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: 'Recursos', href: '/recursos' }, { label: exercise.resourceTitle, href: resourcePath }, { label: exercise.title }], eyebrow: 'ACCESO PROTEGIDO', title: 'Crea tu espacio para ver este ejercicio', description: 'Los pasos completos están disponibles para familias con una cuenta activa, para que puedas guardar tus temas y recibir recomendaciones relacionadas.', accent: exercise.sensitive ? 'sensitive' : exercise.accent })}<section class="page-section page-container auth-required-page exercise-access-page"><div class="auth-required-card"><span class="auth-required-icon" aria-hidden="true">${iconLock}</span><div><span class="portal-eyebrow">EJERCICIO PERSONALIZADO</span><h2>${exercise.title}</h2><p>Inicia sesión o crea una cuenta gratuita para ver las instrucciones completas de esta actividad. La cuenta también te permite personalizar tus recomendaciones.</p><div class="auth-required-actions"><button class="btn btn-primary" data-action="open-login">Iniciar sesión ${iconArrow}</button><button class="btn btn-outline" data-action="open-register">Crear cuenta</button></div></div></div></section>`, exercise.title);
}

function editorialCard(post) {
  return `<a class="editorial-list-card editorial-accent-${post.accent}" href="/${post.section}/${post.slug}"><span class="portal-eyebrow">${post.eyebrow}</span><h3>${post.title}</h3><p>${post.summary}</p><span class="editorial-card-link">Leer entrada <b>→</b></span></a>`;
}

function editorialListingPage(section) {
  const sectionData = {
    actualidad: { title: 'Actualidad e inclusión', eyebrow: 'ACTUALIDAD', description: 'Ideas y herramientas para conectar derechos, tecnología y participación en la vida cotidiana.' },
    historia: { title: 'Historia y reflexión', eyebrow: 'HISTORIA Y REFLEXIÓN', description: 'Preguntas y relatos para comprender cómo se construyen las barreras y las oportunidades de inclusión.' },
    experiencias: { title: 'Experiencias de la comunidad', eyebrow: 'EXPERIENCIAS', description: 'Aprendizajes compartidos con cuidado, consentimiento y respeto por la privacidad de las familias.' }
  }[section];
  const posts = editorialPosts.filter((post) => post.section === section);
  if (!sectionData) return notFoundPage();
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: sectionData.title }], eyebrow: sectionData.eyebrow, title: sectionData.title, description: sectionData.description, count: `${posts.length} entradas`, accent: section === 'actualidad' ? 'teal' : section === 'historia' ? 'violet' : 'orange' })}<section class="page-section page-container editorial-listing"><div class="editorial-filter-row"><span class="filter-label">EXPLORA LA SECCIÓN</span><a class="filter-pill active" href="/${section}">Todas (${posts.length})</a><a class="filter-pill" href="/recursos">Recursos para familias</a><a class="filter-pill" href="/participa">Comunidad</a></div><div class="editorial-list-grid">${posts.map(editorialCard).join('')}</div></section>`, sectionData.title);
}

function editorialArticlePage(post) {
  const sectionTitle = post.section === 'actualidad' ? 'Actualidad' : post.section === 'historia' ? 'Historia y reflexión' : 'Experiencias';
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: sectionTitle, href: `/${post.section}` }, { label: post.title }], eyebrow: post.eyebrow, title: post.title, description: post.summary, accent: post.accent })}<section class="page-section page-container editorial-article-layout"><article class="editorial-article"><div class="article-meta"><span>${sectionTitle}</span><span>Lectura orientativa</span></div>${post.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join('')}<h2>Puntos para conversar</h2><ul>${post.bullets.map((bullet) => `<li>${bullet}</li>`).join('')}</ul><div class="article-note"><strong>Nota de cuidado</strong><p>Este contenido es educativo y no sustituye una valoración psicológica, médica, legal o de protección infantil.</p></div></article><aside class="editorial-article-aside"><span class="portal-eyebrow">CONTINÚA EXPLORANDO</span><h3>Un tema puede abrir otra pregunta.</h3><p>Guarda esta página como punto de partida y revisa los recursos relacionados con tu perfil.</p><a class="btn btn-outline" href="/${post.section}">Volver a la sección <span>→</span></a><a class="btn btn-primary" href="/recursos">Ver recursos <span>→</span></a></aside></section>`, post.title);
}

function guideArticlePage() {
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: 'Recursos', href: '/recursos' }, { label: guideArticle.title }], eyebrow: guideArticle.eyebrow, title: guideArticle.title, description: guideArticle.summary, accent: guideArticle.accent })}<section class="page-section page-container editorial-article-layout"><article class="editorial-article"><div class="article-meta"><span>Guía para familias</span><span>Lectura orientativa</span></div>${guideArticle.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join('')}<h2>Un plan de primeros pasos</h2><ol class="article-step-list">${guideArticle.bullets.map((bullet) => `<li>${bullet}</li>`).join('')}</ol><div class="article-note"><strong>Importante</strong><p>No uses esta guía para diagnosticar. Si hay peligro inmediato, contacta los servicios de emergencia y protección de tu localidad.</p></div></article><aside class="editorial-article-aside"><span class="portal-eyebrow">RECURSOS RELACIONADOS</span><h3>Acompañar también es observar.</h3><p>Explora actividades de comunicación, rutinas y neurodiversidad después de crear tu perfil.</p><a class="btn btn-primary" href="/recursos/neurodiversidad-e-inclusion">Ver recursos relacionados <span>→</span></a></aside></section>`, guideArticle.title);
}

function participatePage() {
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: 'Comunidad' }], eyebrow: 'CONSTRUYAMOS EN COMUNIDAD', title: 'Hay muchas maneras de tender un puente', description: 'Familias, especialistas, escuelas, centros y organizaciones pueden sumar sus conocimientos y experiencias.', count: '3 formas de participar' })}<section class="page-section page-container"><div class="participation-page-grid"><article><span class="participate-icon" aria-hidden="true">${iconPeople}</span><span class="portal-eyebrow">FAMILIAS</span><h2>Encuentra acompañamiento.</h2><p>Personaliza tus temas, explora ejercicios y comparte preguntas en un espacio respetuoso.</p><button class="btn btn-primary" data-action="open-register">Crear perfil familiar ${iconArrow}</button></article><article><span class="participate-icon" aria-hidden="true">${iconPeople}</span><span class="portal-eyebrow">ESPECIALISTAS</span><h2>Comparte conocimiento.</h2><p>Participa en la revisión de contenidos y ayuda a que la información sea clara y responsable.</p><button class="btn btn-outline" data-action="open-register">Quiero colaborar ${iconArrow}</button></article><article><span class="participate-icon" aria-hidden="true">${iconPeople}</span><span class="portal-eyebrow">ORGANIZACIONES</span><h2>Acerca oportunidades.</h2><p>Conecta servicios, escuelas, fundaciones y recursos con las familias que los necesitan.</p><button class="btn btn-outline" data-action="open-register">Sumar una alianza ${iconArrow}</button></article></div></section><section class="community-preview"><div class="page-container"><div class="section-intro"><span class="portal-eyebrow">COMUNIDAD DE FAMILIAS</span><h2>Un lugar para no recorrer el camino a solas.</h2><p>La plataforma contempla un foro moderado para compartir experiencias, preguntas y recursos, siempre cuidando la privacidad.</p></div><div class="forum-preview"><div><span class="forum-avatar" aria-hidden="true">${iconPeople}</span><div><strong>Bienvenidas y bienvenidos</strong><p>¿Qué tipo de apoyo te gustaría encontrar en la plataforma?</p></div></div><span class="forum-status">Próximamente</span></div><p class="content-disclaimer">Las publicaciones deberán contar con reglas de convivencia, moderación y protección de datos antes de habilitarse en producción.</p></div></section>`, 'Comunidad');
}

function projectPage() {
  const blocks = [['Propuesta de valor', 'Orientación, materiales, centros y comunidad en un solo lugar.'], ['Familias', 'Madres, padres y tutores de niñas y niños con discapacidad o neurodivergencia.'], ['Relación', 'Acompañamiento cercano, contenido revisado y una comunidad respetuosa.'], ['Socios', 'Especialistas, escuelas, centros de apoyo, fundaciones e instituciones.'], ['Sostenibilidad', 'Patrocinios, donaciones, convenios y visibilidad profesional como hipótesis por validar.'], ['Privacidad', 'Datos mínimos para personalizar recursos; nunca vender información de pacientes o de menores.'], ['Pendientes', 'Contenido profesional, datos reales, moderación, mapa conectado y validación con familias.']];
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: 'El proyecto' }], eyebrow: 'SOBRE NIÑOS SIN BARRERAS', title: 'Un puente puede cambiar la forma de encontrarnos', description: 'Una plataforma pensada para acercar orientación, recursos y redes de apoyo a las familias.', count: 'Proyecto en desarrollo' })}<section class="page-section page-container project-intro"><div class="project-logo-card"><img src="/assets/logo-completo.jpg" alt="Logo de Niños Sin Barreras"></div><div class="section-intro"><span class="portal-eyebrow">NUESTRA IDEA</span><h2>La información no debería sentirse como otro muro.</h2><p>Niños Sin Barreras busca reunir en un solo espacio recursos útiles, orientación general, ejercicios familiares y conexiones con profesionales y organizaciones.</p><p>La plataforma acompaña, pero no sustituye el trabajo de psicólogas, psicólogos, docentes ni servicios de protección. Su propuesta no es vender datos: es orientar con privacidad y conectar con apoyos confiables.</p></div></section><section class="page-section page-container"><div class="section-intro"><span class="portal-eyebrow">MODELO DE PROYECTO</span><h2>Cómo se conecta la propuesta.</h2></div><div class="canvas-mini-grid">${blocks.map(([title, text]) => `<article><span>${title}</span><p>${text}</p></article>`).join('')}</div></section>`, 'El proyecto');
}

function contactPage() {
  const email = 'cu.lopez22@info.uas.edu.mx';
  const phone = '6674068823';
  const address = 'Av. Josefa Ortiz de Domínguez s/n, Ciudad Universitaria, C.P. 80013, Culiacán, Sinaloa, México.';
  const mapQuery = encodeURIComponent(`Facultad de Informática Culiacán, Universidad Autónoma de Sinaloa, ${address}`);
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: 'Contacto' }], eyebrow: 'ESTAMOS PARA ESCUCHARTE', title: 'Contacto', description: '¿Tienes una pregunta, una propuesta o quieres compartir una experiencia? Escríbenos y construyamos mejores redes de apoyo.', count: 'Hablemos' })}<section class="page-section page-container contact-layout"><div class="contact-intro"><span class="portal-eyebrow">ESCRÍBENOS</span><h2>Tu mensaje puede ayudar a mejorar este espacio.</h2><p>Si necesitas orientación sobre el proyecto, quieres colaborar o tienes una sugerencia para las familias, puedes contactarnos directamente.</p><div class="contact-info-list"><a class="contact-info-card" href="mailto:${email}"><span class="contact-info-icon" aria-hidden="true">${iconMail}</span><span><small>Correo electrónico</small><strong>${email}</strong></span><b>${iconArrow}</b></a><a class="contact-info-card" href="tel:${phone}"><span class="contact-info-icon" aria-hidden="true">${iconPhone}</span><span><small>Teléfono</small><strong>667 406 8823</strong></span><b>${iconArrow}</b></a><div class="contact-info-card"><span class="contact-info-icon" aria-hidden="true">${iconPin}</span><span><small>Ubicación</small><strong>FIC · Universidad Autónoma de Sinaloa</strong><em>${address}</em></span></div></div></div><form id="contact-form" class="contact-form-card"><div class="contact-form-heading"><span class="portal-eyebrow">MENSAJE</span><h2>Cuéntanos cómo podemos ayudarte.</h2><p>Los campos marcados con * son obligatorios.</p></div><div class="contact-form-grid"><label>Nombre *<input name="name" autocomplete="name" required></label><label>Correo electrónico *<input name="email" type="email" autocomplete="email" required></label></div><label>Asunto *<input name="subject" required></label><label>Mensaje *<textarea name="message" rows="6" required></textarea></label><label class="contact-check"><input type="checkbox" required><span>He leído el aviso de privacidad y acepto que se use mi información para responder a este mensaje.</span></label><button class="btn btn-primary" type="submit">Enviar mensaje ${iconArrow}</button><p class="contact-form-note">Al enviar, se abrirá tu aplicación de correo con el mensaje preparado para ${email}.</p></form></section><section class="contact-map-section"><div class="page-container contact-map-layout"><div><span class="portal-eyebrow">VISÍTANOS</span><h2>Encuéntranos en la FIC de la UAS.</h2><p>La Facultad de Informática Culiacán se encuentra en Ciudad Universitaria. Puedes abrir la ubicación directamente en Google Maps.</p><a class="btn btn-outline" href="https://www.google.com/maps/search/?api=1&query=${mapQuery}" target="_blank" rel="noopener">Abrir en Google Maps ${iconArrow}</a></div><iframe class="contact-map" title="Mapa de la Facultad de Informática Culiacán de la UAS" src="https://www.google.com/maps?q=${mapQuery}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div></section>`, 'Contacto');
}

function searchPage() {
  const params = new URLSearchParams(window.location.search);
  const query = String(params.get('q') || '').trim();
  const normalized = query.toLocaleLowerCase('es-MX');
  const resourceResults = Object.entries(resources).filter(([slug, resource]) => !normalized || `${slug} ${resource.title} ${resource.description}`.toLocaleLowerCase('es-MX').includes(normalized));
  const exerciseResults = allExercises.filter((exercise) => !normalized || `${exercise.title} ${exercise.summary} ${exercise.type} ${exercise.resourceTitle}`.toLocaleLowerCase('es-MX').includes(normalized));
  const results = `${resourceResults.map(([slug, resource]) => resourceCard(slug, resource)).join('')}${window.__nsbCurrentUser ? exerciseResults.map(exerciseCard).join('') : ''}`;
  const visibleCount = resourceResults.length + (window.__nsbCurrentUser ? exerciseResults.length : 0);
  const resultCopy = query ? `${visibleCount} coincidencias para “${escPage(query)}”` : 'Busca por tema, actividad o necesidad.';
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: 'Buscar' }], eyebrow: 'BUSCAR EN LA PLATAFORMA', title: 'Encuentra una orientación útil', description: 'Escribe una palabra como emociones, rutinas, escuela o inclusión. Los ejercicios completos requieren una cuenta.', count: query ? `${visibleCount} resultados` : 'Biblioteca' })}<section class="page-section page-container search-page"><form class="site-search-form" role="search"><label for="site-search-input">¿Qué estás buscando?</label><div class="site-search-row"><input id="site-search-input" name="q" value="${escPage(query)}" placeholder="Ejemplo: rutinas, emociones, escuela" autocomplete="off"><button class="btn btn-primary" type="submit">Buscar ${iconArrow}</button></div></form><div class="search-result-heading"><div><span class="portal-eyebrow">RESULTADOS</span><h2>${resultCopy}</h2></div>${!window.__nsbCurrentUser && exerciseResults.length ? `<span class="search-lock-note">${iconLock} Inicia sesión para abrir ejercicios</span>` : ''}</div><div class="resource-hub-grid search-results-grid">${results || '<div class="empty-state"><h3>No encontramos ese tema todavía.</h3><p>Prueba con otra palabra o explora todas las secciones.</p><a class="btn btn-outline" href="/recursos">Ver recursos</a></div>'}</div></section>`, 'Buscar');
}

function legalPage(type) {
  const pages = {
    privacidad: { title: 'Aviso de privacidad', eyebrow: 'PRIVACIDAD Y CUIDADO', intro: 'Explicamos qué información se usa para personalizar tu espacio y cómo puedes pedir cambios o eliminación.', sections: [['Qué guardamos', 'La cuenta puede incluir nombre, correo, ciudad, temas de interés, etapa y respuestas de personalización. No pedimos expedientes, medicamentos ni diagnósticos detallados.'], ['Para qué se usa', 'Usamos esos datos para iniciar sesión, mostrar recomendaciones y permitir que administres tu perfil. No se deben vender datos de familias ni de menores.'], ['Tus opciones', 'Puedes cambiar tus respuestas desde Mi perfil y solicitar exportación o eliminación de tu cuenta. Si detectas un dato sensible, no lo publiques en el foro y repórtalo al equipo responsable.'], ['Límites importantes', 'Los recursos son educativos y no sustituyen una evaluación psicológica, médica, legal o de protección infantil. Ante peligro inmediato, contacta servicios de emergencia y protección de tu localidad.']] },
    terminos: { title: 'Términos de uso', eyebrow: 'USO RESPONSABLE', intro: 'Reglas simples para que Niños Sin Barreras sea un espacio respetuoso, seguro y útil.', sections: [['Contenido educativo', 'La plataforma ofrece orientación general. No promete diagnósticos, tratamientos ni resultados específicos. Las decisiones de atención deben conversarse con profesionales acreditados.'], ['Comunidad', 'No publiques nombres completos, teléfonos, direcciones, expedientes, fotografías ni información que identifique a una niña, niño o adolescente. El contenido puede pasar por moderación.'], ['Colaboraciones', 'Los perfiles de especialistas, centros y organizaciones solo deben publicarse cuando existan procesos de verificación y responsables claros.'], ['Cambios y contacto', 'El proyecto puede actualizar sus contenidos, reglas y funcionalidades mientras valida su modelo con familias y profesionales.']] },
    accesibilidad: { title: 'Accesibilidad', eyebrow: 'DISEÑADA PARA PARTICIPAR', intro: 'Trabajamos para que la información pueda encontrarse, entenderse y usarse desde distintos dispositivos y formas de interacción.', sections: [['Qué incluye', 'La navegación cuenta con enlace para saltar al contenido, migas de pan, estados de foco visibles, textos alternativos, estructura de encabezados y soporte para teclado.'], ['Preferencias', 'Puedes aumentar el zoom del navegador y activar la reducción de movimiento de tu sistema. Estamos incorporando más ajustes de contraste, lectura y lenguaje claro.'], ['Si algo no funciona', 'Anota la página, dispositivo y dificultad concreta. Esa información ayuda a priorizar una corrección accesible.']] }
  };
  const page = pages[type];
  if (!page) return notFoundPage();
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: page.title }], eyebrow: page.eyebrow, title: page.title, description: page.intro })}<section class="page-section page-container legal-page"><div class="legal-copy">${page.sections.map(([heading, copy]) => `<section><h2>${heading}</h2><p>${copy}</p></section>`).join('')}<p class="legal-updated">Última revisión: 27 de noviembre de 2026 · Proyecto Niños Sin Barreras</p></div></section>`, page.title);
}

function authRequiredPage() {
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: 'Mi perfil' }], eyebrow: 'ESPACIO PRIVADO', title: 'Tu perfil empieza con una cuenta', description: 'Inicia sesión o crea tu cuenta para guardar tus necesidades, recibir recomendaciones y administrar tu espacio personal.', count: 'Acceso protegido' })}<section class="page-section page-container auth-required-page"><div class="auth-required-card"><span class="auth-required-icon">${iconLock}</span><div><span class="portal-eyebrow">PARA CONTINUAR</span><h2>Personaliza tu experiencia.</h2><p>Necesitamos identificar tu cuenta para proteger tus preferencias y no mezclar la información de distintas familias.</p><div class="auth-required-actions"><button class="btn btn-primary" data-action="open-login">Iniciar sesión ${iconArrow}</button><button class="btn btn-outline" data-action="open-register">Crear cuenta</button></div></div></div></section>`, 'Mi perfil');
}

function notFoundPage() {
  publicPage(`${pageHero({ crumbs: [{ label: 'Inicio', href: '/' }, { label: 'Página no encontrada' }], eyebrow: '404', title: 'Este puente todavía no está construido', description: 'La página que buscas no existe o se movió de lugar.' })}<section class="page-section page-container not-found"><a class="btn btn-primary" href="/">Volver al inicio <span>→</span></a></section>`, 'Página no encontrada');
}

const potentialPartners = [
  { name: 'Gobierno del Estado de Sinaloa', href: 'https://sinaloa.gob.mx/', accent: 'orange', logoSrc: '/assets/partners/gobierno-sinaloa.svg', logoAlt: 'Logotipo oficial del Gobierno del Estado de Sinaloa' },
  { name: 'DIF Sinaloa', href: 'https://dif.sinaloa.gob.mx/', accent: 'teal', logoSrc: '/assets/partners/dif-sinaloa.png', logoAlt: 'Logotipo oficial de DIF Sinaloa' },
  { name: 'Universidad Autónoma de Sinaloa', href: 'https://www.uas.edu.mx/', accent: 'violet', logoSrc: 'https://fic.uas.edu.mx/wp-content/themes/template-vision-uas-2029-rounded-version-multipurpose/visual/logo_uas.webp', logoAlt: 'Logotipo oficial de la Universidad Autónoma de Sinaloa' },
  { name: 'Facultad de Informática Culiacán', href: 'https://fic.uas.edu.mx/', accent: 'blue', logoSrc: 'https://fic.uas.edu.mx/wp-content/uploads/2025/08/logo_fic.png', logoAlt: 'Logotipo oficial de la Facultad de Informática Culiacán' },
  { name: 'Bienestar Universitario UAS', href: 'https://bienestaruniversitario.uas.edu.mx/', accent: 'teal', logoSrc: 'https://ficplus.uas.edu.mx/img/carreras/bienestar.png', logoAlt: 'Logotipo de Bienestar Universitario UAS' },
  { name: 'Atención a la Diversidad UAS', href: 'https://sau.uas.edu.mx/', accent: 'violet', logoSrc: 'https://ficplus.uas.edu.mx/img/carreras/adiuas.png', logoAlt: 'Logotipo de Atención a la Diversidad UAS' },
  { name: 'Facultad de Psicología UAS', href: 'https://carreras.uas.edu.mx/Psicologia.html', accent: 'pink', logoSrc: 'https://ficplus.uas.edu.mx/img/carreras/psicologia.png', logoAlt: 'Logotipo de la Facultad de Psicología UAS' },
  { name: 'Facultad de Medicina UAS', href: 'https://facmed.uas.edu.mx/', accent: 'orange', logoSrc: 'https://ficplus.uas.edu.mx/img/carreras/medicina.png', logoAlt: 'Logotipo de la Facultad de Medicina UAS' },
  { name: 'Servicio Social UAS', href: 'https://dgss.uas.edu.mx/', accent: 'gold', logoSrc: 'https://ficplus.uas.edu.mx/img/carreras/serviciosocial.png', logoAlt: 'Logotipo de Servicio Social UAS' },
  { name: 'Biblioteca Central UAS', href: 'https://dgb.uas.edu.mx/', accent: 'blue', logoSrc: 'https://ficplus.uas.edu.mx/img/carreras/biblioteca.png', logoAlt: 'Logotipo de la Biblioteca Central UAS' },
  { name: 'Sistema de Atención Universitaria UAS', href: 'https://sau.uas.edu.mx/', accent: 'teal', logoSrc: 'https://ficplus.uas.edu.mx/img/carreras/sau.png', logoAlt: 'Logotipo del Sistema de Atención Universitaria UAS' },
  { name: 'Dirección General de Vinculación UAS', href: 'https://dgvri.uas.edu.mx/vinculacion/', accent: 'violet', logoSrc: 'https://ficplus.uas.edu.mx/img/carreras/dgvri.png', logoAlt: 'Logotipo de la Dirección General de Vinculación UAS' },
  { name: 'PIEFAD UAS', href: 'https://sau.uas.edu.mx/piefad/', accent: 'gold', logoSrc: 'https://ficplus.uas.edu.mx/img/carreras/piefad.png', logoAlt: 'Logotipo de PIEFAD UAS' },
  { name: 'Cultura UAS', href: 'https://culturauas.mx/', accent: 'pink', logoSrc: 'https://ficplus.uas.edu.mx/img/carreras/culturauaslogo.png', logoAlt: 'Logotipo de Cultura UAS' },
  { name: 'Dirección de Actividades Artísticas UAS', href: 'https://culturauas.mx/', accent: 'orange', logoSrc: 'https://ficplus.uas.edu.mx/img/carreras/direccionartistica.png', logoAlt: 'Logotipo de la Dirección de Actividades Artísticas UAS' },
  { name: 'Radio UAS', href: 'https://radio.uas.edu.mx/', accent: 'blue', logoSrc: 'https://ficplus.uas.edu.mx/img/carreras/radio_uas.png', logoAlt: 'Logotipo de Radio UAS' }
];

function partnerCard(item, duplicate = false) {
  const external = item.href.startsWith('http');
  const logo = item.logoSrc
    ? `<img class="partner-logo-image" src="${escPage(item.logoSrc)}" alt="${escPage(item.logoAlt)}" loading="lazy" decoding="async">`
    : `<span class="partner-logo-wordmark" aria-hidden="true">${escPage(item.logoText)}</span>`;
  const duplicateAttrs = duplicate ? ' aria-hidden="true" tabindex="-1"' : '';
  const externalAttrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
  return `<a class="partner-chip partner-chip-${item.accent}" role="listitem" href="${escPage(item.href)}"${externalAttrs}${duplicateAttrs}><span class="partner-chip-mark" aria-hidden="true">${logo}</span><span class="sr-only partner-chip-name">${escPage(item.name)}</span></a>`;
}

function supportMarqueeMarkup() {
  const cards = potentialPartners.map((item) => partnerCard(item)).join('');
  const duplicateCards = potentialPartners.map((item) => partnerCard(item, true)).join('');
  return `<section class="partner-marquee" id="partner-marquee" aria-labelledby="partner-marquee-title"><div class="page-container"><div class="partner-marquee-heading"><div><span class="portal-eyebrow">INSTITUCIONES DE REFERENCIA</span><h2 id="partner-marquee-title">Un ecosistema local para acompañar.</h2><p>Consulta instituciones y redes relacionadas con el acompañamiento familiar.</p></div><span class="partner-marquee-badge">Sinaloa · Enlaces oficiales</span></div><div class="partner-marquee-viewport" role="region" aria-label="Instituciones y redes de referencia"><div class="partner-marquee-track"><div class="partner-marquee-group" role="list">${cards}</div><div class="partner-marquee-group" role="list" aria-hidden="true">${duplicateCards}</div></div></div><p class="partner-marquee-note">Estos enlaces llevan a sitios oficiales o de participación; no representan alianzas confirmadas.</p></div></section>`;
}

function ensureSupportMarquee() {
  const home = document.querySelector('#main-content #inicio');
  if (!home || document.querySelector('#partner-marquee')) return;
  home.insertAdjacentHTML('afterend', supportMarqueeMarkup());
  window.NSB_I18N?.applyShell();
}

const supportMarqueeObserver = new MutationObserver(ensureSupportMarquee);
supportMarqueeObserver.observe(pageMain, { childList: true });
ensureSupportMarquee();

function routePath() {
  const path = window.NSB_I18N?.cleanPath(decodeURIComponent(window.location.pathname)) || decodeURIComponent(window.location.pathname).replace(/\/+$/, '');
  return path || '/';
}

function renderRoute() {
  const path = routePath();
  if (path === '/' || path === '/index.html') {
    if (typeof window.landing === 'function') window.landing();
    ensureSupportMarquee();
    document.title = 'Niños Sin Barreras | Construyendo puentes, no muros';
    publicHeader.hidden = false;
    publicFooter.hidden = false;
    normalizeLandingLinks();
    updateActiveNav();
    window.NSB_I18N?.applyShell();
    return;
  }
  if (path === '/secciones') return sectionsPage();
  if (path === '/mi-perfil') {
    if (window.__nsbCurrentUser) return window.__renderNsbDashboard?.('profile');
    return authRequiredPage();
  }
  if (path === '/recursos') return resourcesPage();
  if (path === '/recursos/sospechas-tea-hijo-primeros-pasos' || path === '/sospechas-tea-hijo-primeros-pasos') return guideArticlePage();
  if (path.startsWith('/recursos/')) return resourceDetailPage(path.split('/')[2]);
  if (path.startsWith('/ejercicios/')) return exerciseDetailPage(path.split('/')[2]);
  if (path === '/actualidad') return editorialListingPage('actualidad');
  if (path.startsWith('/actualidad/')) {
    const post = editorialPosts.find((item) => item.section === 'actualidad' && item.slug === path.split('/')[2]);
    return post ? editorialArticlePage(post) : notFoundPage();
  }
  if (path === '/historia' || path === '/historia-y-reflexion') return editorialListingPage('historia');
  if (path.startsWith('/historia/')) {
    const post = editorialPosts.find((item) => item.section === 'historia' && item.slug === path.split('/')[2]);
    return post ? editorialArticlePage(post) : notFoundPage();
  }
  if (path === '/experiencias') return editorialListingPage('experiencias');
  if (path.startsWith('/experiencias/')) {
    const post = editorialPosts.find((item) => item.section === 'experiencias' && item.slug === path.split('/')[2]);
    return post ? editorialArticlePage(post) : notFoundPage();
  }
  if (path === '/participa' || path === '/comunidad') return participatePage();
  if (path === '/proyecto') return projectPage();
  if (path === '/contacto') return contactPage();
  if (path === '/buscar') return searchPage();
  if (path === '/privacidad') return legalPage('privacidad');
  if (path === '/terminos') return legalPage('terminos');
  if (path === '/accesibilidad') return legalPage('accesibilidad');
  return notFoundPage();
}

const legacyRoutes = { '#inicio': '/', '#secciones': '/secciones', '#contenido': '/recursos', '#proyecto': '/proyecto', '#participa': '/participa', '#propuesta': '/secciones' };

function navigate(path) {
  window.__setMobileMenu?.(false);
  const target = window.NSB_I18N?.path(path) || path;
  if (target === window.location.pathname) return;
  window.history.pushState({}, '', target);
  renderRoute();
}

document.addEventListener('submit', (event) => {
  if (event.target.id === 'footer-newsletter') {
    event.preventDefault();
    const email = String(new FormData(event.target).get('email') || '').trim();
    const subject = 'Solicitud de novedades de Niños Sin Barreras';
    const body = `Hola, quiero recibir novedades de Niños Sin Barreras.\n\nCorreo para suscripción: ${email}`;
    window.location.href = `mailto:cu.lopez22@info.uas.edu.mx?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return;
  }
  if (event.target.id === 'contact-form') {
    event.preventDefault();
    const data = new FormData(event.target);
    const subject = String(data.get('subject') || 'Consulta desde Niños Sin Barreras').trim();
    const body = `Nombre: ${String(data.get('name') || '').trim()}\nCorreo: ${String(data.get('email') || '').trim()}\n\nMensaje:\n${String(data.get('message') || '').trim()}`;
    window.location.href = `mailto:cu.lopez22@info.uas.edu.mx?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return;
  }
  if (event.target.matches('.site-search-form')) {
    event.preventDefault();
    const query = String(new FormData(event.target).get('q') || '').trim();
    const searchPath = `/buscar${query ? `?q=${encodeURIComponent(query)}` : ''}`;
    window.history.pushState({}, '', window.NSB_I18N?.path(searchPath) || searchPath);
    return searchPage();
  }
  if (event.target.id !== 'needs-form') return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const form = event.target;
  const stage = String(new FormData(form).get('stage') || '');
  const needs = [...form.querySelectorAll('input[name="needs"]:checked')].map((input) => input.value);
  const conditions = [...form.querySelectorAll('input[name="conditions"]:checked')].filter((input) => input.value !== 'no-se').map((input) => input.value);
  const params = new URLSearchParams();
  if (stage) params.set('etapa', stage);
  if (needs.length) params.set('necesidades', needs.join(','));
  if (conditions.length) params.set('condiciones', conditions.join(','));
  const query = params.toString();
  const resourcesPath = `/recursos${query ? `?${query}` : ''}`;
  window.history.pushState({}, '', window.NSB_I18N?.path(resourcesPath) || resourcesPath);
  resourcesPage();
  window.requestAnimationFrame(() => document.querySelector('#recommendation-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
}, true);

document.addEventListener('click', (event) => {
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'cookie-accept') {
    event.preventDefault();
    saveCookieConsent('accepted');
  }
  if (action === 'cookie-settings') {
    event.preventDefault();
    if (cookieBanner) {
      cookieBanner.hidden = false;
      cookieBanner.querySelector('[data-action="cookie-accept"]')?.focus();
    }
  }
});

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (legacyRoutes[href]) {
    event.preventDefault();
    event.stopImmediatePropagation();
    return navigate(legacyRoutes[href]);
  }
  if (href?.startsWith('/') && !href.startsWith('//')) {
    event.preventDefault();
    event.stopImmediatePropagation();
    return navigate(href);
  }
}, true);

window.addEventListener('popstate', renderRoute);
renderRoute();
