export const FIRM_INFO = {
  name: 'Cellucci y Asociados',
  legalSubtitle: 'Estudio Jurídico',
  principal: 'Dra. Elsa G. Cellucci',
  shortPrincipal: 'Elsa G. Cellucci',
  portraitImage: '/images/dra-elsa-cellucci.jpg',
  registration: 'M.P. 2-2279',
  shortCredentials: 'Abogada • Diplomada en Investigación Criminal',
  credentials:
    'Abogada | Diplomada en Investigación Criminal | Especialista en Derecho Penal, Civil, Valuación del Riesgo y Asesoría de Seguridad.',
  phoneDisplay: '358 562-3377',
  phoneRaw: '5493585623377',
  whatsappUrl:
    'https://wa.me/5493585623377?text=Hola%20Dra.%20Elsa%20Cellucci%2C%20me%20comunico%20desde%20el%20sitio%20web%20para%20solicitar%20asesoramiento%20jur%C3%ADdico.',
  instagramHandle: '@abogonline',
  instagramUrl: 'https://www.instagram.com/abogonline/',
  jurisdiction: 'Río Cuarto, Córdoba • Atención Online y Presencial'
};

export const HERO_SCENES = [
  {
    id: 'penal',
    index: '01',
    tag: 'DERECHO PENAL & DEFENSA TÉCNICA',
    label: 'Defensa Penal',
    image: '/images/hero-office.jpg',
    motionVariant: 'zoom-pan-right',
    headlineTop: 'Defensa que anticipa.',
    headlineAccent: 'Estrategia que protege.',
    caption:
      'Intervención inmediata, rigor constitucional y diseño estratégico de defensa desde la primera hora.'
  },
  {
    id: 'investigacion',
    index: '02',
    tag: 'DIPLOMATURA EN INVESTIGACIÓN CRIMINAL',
    label: 'Investigación Criminal',
    image: '/images/investigation-desk.jpg',
    motionVariant: 'zoom-out-left',
    headlineTop: 'Donde otros ven hechos,',
    headlineAccent: 'leemos la prueba.',
    caption:
      'Análisis probatorio, criminología aplicada y solvencia técnica en delitos complejos y económicos.'
  },
  {
    id: 'riesgo',
    index: '03',
    tag: 'LITIGACIÓN EN RÍO CUARTO, CIVIL & RIESGO',
    label: 'Civil & Riesgo',
    image: '/images/tribunales-rio-cuarto.jpg',
    motionVariant: 'pan-up-zoom',
    headlineTop: 'Patrimonio blindado.',
    headlineAccent: 'Decisiones firmes.',
    caption:
      'Respaldo civil integral, diagnóstico preventivo del riesgo comercial y protección frente a fraudes.'
  }
];

export const TRUST_STRIP = [
  { value: 'M.P. 2-2279', label: 'Matrícula Profesional' },
  { value: 'Penal & Civil', label: 'Litigación Estratégica' },
  { value: 'Investigación Criminal', label: 'Diplomatura Especializada' },
  { value: 'Riesgo & Seguridad', label: 'Prevención Corporativa y Digital' }
];

export const PRACTICE_AREAS = [
  {
    id: 'derecho-penal',
    number: '01',
    category: 'TRIBUNALES DE RÍO CUARTO & FUERO FEDERAL',
    title: 'Derecho Penal',
    tagline: 'Asistencia urgente, libertad ambulatoria y defensa técnica rigurosa.',
    image: '/images/tribunales-rio-cuarto.jpg',
    legalRefs: ['Código Penal', 'Ley 23.737', 'Art. 210 C.P.'],
    description:
      'Actuación inmediata en causas provinciales y federales, resguardando la presunción de inocencia y el debido proceso desde el primer acto.',
    highlights: [
      'Defensa en delitos contra la propiedad, robo y hurto',
      'Competencia federal y narcomenudeo (Ley 23.737)',
      'Excarcelaciones, indagatorias y control de prueba'
    ],
    whatsappPrompt:
      'Hola Dra. Elsa Cellucci, necesito realizar una consulta sobre Derecho Penal.'
  },
  {
    id: 'investigacion-criminal',
    number: '02',
    category: 'CRIMINOLOGÍA & PRUEBA',
    title: 'Investigación Criminal',
    tagline: 'Auditoría pericial, trazabilidad patrimonial y delitos complejos.',
    image: '/images/investigation-desk.jpg',
    legalRefs: ['Lavado de Activos', 'Delitos Económicos', 'Pericias'],
    description:
      'Metodología científica para detectar fisuras probatorias, auditar cadenas de custodia y desmontar imputaciones infundadas.',
    highlights: [
      'Lavado de activos e investigación patrimonial',
      'Delincuencia económica y delitos de cuello blanco',
      'Reconstrucción técnica del hecho y contraperitajes'
    ],
    whatsappPrompt:
      'Hola Dra. Elsa Cellucci, quisiera consultar por Investigación Criminal / Delitos Complejos.'
  },
  {
    id: 'derecho-civil',
    number: '03',
    category: 'FUERO CIVIL & PATRIMONIAL • CÓRDOBA',
    title: 'Derecho Civil',
    tagline: 'Protección de activos, contratos, daños y gestión efectiva de cobros.',
    image: '/images/palacio-justicia-cordoba.jpg',
    legalRefs: ['Contratos', 'Responsabilidad Civil', 'Cobranzas'],
    description:
      'Soluciones jurídicas claras para resguardar el patrimonio personal y comercial, prevenir litigios y ejecutar créditos con eficacia.',
    highlights: [
      'Cobranzas judiciales y extrajudiciales',
      'Redacción y blindaje de contratos civiles y comerciales',
      'Reclamos y defensas por daños y perjuicios'
    ],
    whatsappPrompt:
      'Hola Dra. Elsa Cellucci, deseo consultar por asesoramiento en Derecho Civil.'
  },
  {
    id: 'valuacion-riesgo',
    number: '04',
    category: 'DIAGNÓSTICO PREVENTIVO • RÍO CUARTO & REGIÓN',
    title: 'Valuación del Riesgo',
    tagline: 'Detección temprana de vulnerabilidades legales y operativas.',
    image: '/images/rio-cuarto-puente.jpg',
    legalRefs: ['Mapa de Riesgo', 'Prevención Situacional', 'Empresas'],
    description:
      'Medimos la exposición jurídica y delictiva de empresas, comercios y patrimonios para desactivar contingencias antes de que ocurran.',
    highlights: [
      'Matrices de riesgo legal, patrimonial y operativo',
      'Estrategias de prevención situacional del delito',
      'Protocolos de respuesta ante incidentes críticos'
    ],
    whatsappPrompt:
      'Hola Dra. Elsa Cellucci, me interesa solicitar una Valuación del Riesgo.'
  },
  {
    id: 'asesoria-seguridad',
    number: '05',
    category: 'BLINDAJE COMERCIAL EN RÍO CUARTO',
    title: 'Asesoría de Seguridad',
    tagline: 'Protocolos legales frente a falsos inspectores, fraudes y extorsiones.',
    image: '/images/rio-cuarto-nocturna.jpg',
    legalRefs: ['Alerta Comercios', 'Protocolos', 'Denuncia Penal'],
    description:
      'Respaldo jurídico-operativo para titulares de comercios y equipos de trabajo ante maniobras engañosas o presiones ilegales.',
    highlights: [
      'Actuación ante falsos inspectores y exigencias ilegales',
      'Verificación de actas, credenciales y defensa ante clausuras',
      'Capacitación preventiva para comercios y organizaciones'
    ],
    whatsappPrompt:
      'Hola Dra. Elsa Cellucci, quisiera consultar por Asesoría de Seguridad Comercial.'
  },
  {
    id: 'ciberdelitos',
    number: '06',
    category: 'ENTORNO DIGITAL',
    title: 'Ciberdelitos & Fraude Digital',
    tagline: 'Respuesta urgente ante phishing, estafas virtuales y evidencia digital.',
    image: '/images/corporate-security.jpg',
    legalRefs: ['Phishing', 'Evidencia Digital', 'Estafas Online'],
    description:
      'Asistencia inmediata frente a ataques informáticos y fraudes bancarios, asegurando trazas digitales para la acción penal y patrimonial.',
    highlights: [
      'Acciones urgentes por phishing y vaciamiento de cuentas',
      'Preservación técnica y legal de evidencia digital',
      'Denuncias por suplantación de identidad y extorsión en red'
    ],
    whatsappPrompt:
      'Hola Dra. Elsa Cellucci, necesito asesoramiento por Ciberdelitos / Estafa Digital.'
  },
  {
    id: 'gestion-administrativa',
    number: '07',
    category: 'TRÁMITES PÚBLICOS, PRIVADOS & DIGITALES',
    title: 'Asesoría y Gestión Administrativa',
    tagline: 'Todo tipo de trámites públicos, privados y digitales sin vueltas. ¡Lo hacemos por vos!',
    image: '/images/hero-office.jpg',
    legalRefs: ['Trámites Públicos', 'Gestiones Privadas', 'Presentaciones Online'],
    description:
      'Todo tipo de trámites públicos, privados y digitales sin vueltas. ¡Lo hacemos por vos! Gestionamos formularios, reclamos, turnos y presentaciones online con respaldo legal.',
    highlights: [
      'Formularios, turnos y presentaciones digitales ante organismos',
      'Reclamos administrativos públicos y privados con respaldo legal',
      'Gestión integral sin vueltas para ahorrarte tiempo y traslados'
    ],
    ctaLabel: 'Consultar ahora',
    whatsappPrompt:
      'Hola Dra. Elsa Cellucci, quiero consultar ahora por Asesoría y Gestión Administrativa (trámites).'
  }
];

export const FEATURED_COMPACT_SERVICE = {
  areaTitle: 'Asesoría y Gestión Administrativa',
  eyebrow: 'GESTIÓN ÁGIL CON RESPALDO LEGAL',
  title: 'Asesoría y Gestión Administrativa',
  text: 'Todo tipo de trámites públicos, privados y digitales sin vueltas. ¡Lo hacemos por vos! Gestionamos formularios, reclamos, turnos y presentaciones online con respaldo legal.',
  pills: ['Formularios & Turnos', 'Reclamos Públicos y Privados', 'Presentaciones Online'],
  cta: 'Consultar ahora'
};

export const EDITORIAL_POSTS = [
  {
    id: 'narcotrafico-ley-23737',
    category: 'LEY 23.737 • PENAL FEDERAL',
    title: 'Delito de Narcotráfico',
    accentWord: 'Marco legal y competencia',
    hook: 'Las claves entre justicia federal, narcomenudeo y los errores más frecuentes al auditar una causa.',
    bullets: [
      'Tipificación penal, tenencia, transporte y escala punitiva (Ley 23.737)',
      'Competencia: Justicia Federal vs. Desfederalización (Narcomenudeo)',
      'Agravantes legales, cadena de comercialización y trazabilidad patrimonial'
    ],
    deepDive:
      'Uno de los errores más frecuentes al analizar investigaciones vinculadas al narcotráfico es observar únicamente el eslabón operativo sin auditar la competencia jurisdiccional, la legalidad de las requisas o allanamientos y la investigación patrimonial conexa. Una defensa rigurosa exige controlar desde el primer acta la cadena de custodia.'
  },
  {
    id: 'alerta-comercios-inspectores',
    category: 'ALERTA COMERCIOS • PREVENCIÓN',
    title: 'Falsos Inspectores',
    accentWord: 'Protocolo de resguardo comercial',
    hook: 'Ningún agente oficial puede exigir dinero en efectivo ni mercadería bajo amenaza de clausura.',
    bullets: [
      'Exigí siempre credencial oficial vigente y orden verificable',
      'Nunca entregues dinero en mano ni abones supuestas multas en el acto',
      'Ante cualquier duda, registrá datos sin confrontar, verificá y denunciá'
    ],
    deepDive:
      'Las maniobras extorsivas mediante falsos inspectores se apoyan en la sorpresa y el temor a una clausura inmediata. Contar con un protocolo claro para titulares y empleados neutraliza el engaño y permite activar de inmediato la denuncia penal.'
  },
  {
    id: 'dolo-eventual-vs-culpa',
    category: 'DOGMÁTICA PENAL',
    title: 'Dolo Eventual vs. Culpa',
    accentWord: 'La frontera de la imputación',
    hook: 'Aceptar el riesgo probable o confiar en evitarlo: una distinción técnica que cambia toda la escala penal.',
    comparisonLeft: {
      heading: 'DOLO EVENTUAL',
      body: 'Representa el daño como probable y ACEPTA el riesgo.',
      quote: '“Sé que puede pasar y sigo igual.”'
    },
    comparisonRight: {
      heading: 'CULPA',
      body: 'Advierte el peligro pero CONFÍA en poder evitarlo.',
      quote: '“Sé que puede pasar, pero creo que no ocurrirá.”'
    },
    deepDive:
      'La frontera entre el dolo eventual y la culpa con representación define diferencias drásticas en la pena y en la libertad durante el proceso. Se demuestra con indicadores objetivos de riesgo y pericias técnicas, no con suposiciones.'
  },
  {
    id: 'asociacion-ilicita-lavado',
    category: 'ART. 210 C.P. • DELITOS COMPLEJOS',
    title: 'Asociación Ilícita',
    accentWord: 'Estructura y criminalidad económica',
    hook: 'Cuándo existe realmente una organización permanente y cómo se diferencia de la simple coautoría.',
    bullets: [
      'Acuerdo de tres o más personas con permanencia organizativa estable',
      'Distinción técnica frente a la participación criminal ocasional',
      'Vínculo con lavado de activos, logística compleja y delitos económicos'
    ],
    deepDive:
      'En la práctica judicial suele abusarse del Art. 210 C.P. para agravar imputaciones grupales sin estructura estable ni pluralidad indeterminada de planes. El análisis técnico-dogmático permite desmontar calificaciones excesivas.'
  }
];
