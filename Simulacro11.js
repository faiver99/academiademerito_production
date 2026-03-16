// Archivo: Simulacro11.js
// SIMULACRO DE PRUEBA: 10 preguntas (3 Básicas + 6 Funcionales + 4 Comportamentales)

window.bank11 = [
  // ==================== BÁSICAS (3) ====================
  {
    id: 201,
    type: "basica",
    simulacro: "Simulacro 11",
    competencia: "Constitución Política (Mecanismos de Protección)",
    dimension: "Aplicación",
    caso: "Una comunidad rural observa que una obra pública financiada con recursos de la Nación lleva tres años abandonada. La estructura inconclusa está bloqueando el cauce de un río, generando un inminente desastre ambiental y afectando el patrimonio público.",
    enunciado: "Según el Título II de la Constitución Política, ¿cuál es la acción constitucional idónea que la comunidad puede interponer para proteger la moralidad administrativa y el medio ambiente?",
    opciones: {
      A: "La Acción de Tutela.",
      B: "La Acción Popular.",
      C: "La Acción de Cumplimiento.",
      D: "El Hábeas Corpus."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 88 de la Constitución Política consagra la Acción Popular como el mecanismo idóneo para la protección de los derechos e intereses colectivos, relacionados con el patrimonio, el espacio, la seguridad y la salubridad públicos, la moralidad administrativa y el medio ambiente."
  },
  {
    id: 202,
    type: "basica",
    simulacro: "Simulacro 11",
    competencia: "Constitución Política (Principios de la Función Pública)",
    dimension: "Análisis",
    caso: "El nominador de una entidad pública decide nombrar en un cargo de carrera administrativa, que se encuentra vacante definitivamente, a un amigo personal que no participó en el concurso de méritos, argumentando que goza de su entera confianza, desplazando a quien ocupó el primer lugar en la lista de elegibles.",
    enunciado: "¿Qué principio constitucional fundamental para el ingreso a los cargos del Estado se está vulnerando con esta decisión?",
    opciones: {
      A: "El principio de descentralización.",
      B: "El principio del Mérito e Igualdad.",
      C: "El principio de economía.",
      D: "El principio de celeridad."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 125 de la Constitución Política establece que el ingreso a los cargos de carrera debe cumplir con méritos y calidades. Ignorar la lista de elegibles vulnera el mérito y el derecho a la igualdad."
  },
  {
    id: 203,
    type: "basica",
    simulacro: "Simulacro 11",
    competencia: "Estructura y Funcionamiento de la CGR",
    dimension: "Aplicación",
    caso: "Durante el ciclo de seguimiento permanente, el Contralor General requiere procesar una base de datos de 5 millones de registros de contratación pública para identificar patrones de fraccionamiento de contratos y posibles beneficiarios finales ficticios en tiempo real.",
    enunciado: "De acuerdo con el Decreto 2037 de 2019, ¿a qué dependencia misional de la CGR debe remitirse este requerimiento analítico?",
    opciones: {
      A: "Al Centro de Estudios Fiscales (CEF).",
      B: "A la Dirección de Información, Análisis y Reacción Inmediata (DIARI).",
      C: "A la Contraloría Delegada para la Participación Ciudadana.",
      D: "A la Sala Fiscal y Sancionatoria."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Decreto Ley 2037 de 2019 creó la DIARI para análisis de macrodatos y alertar sobre riesgos inminentes de pérdida de recursos públicos."
  },

  // ==================== FUNCIONALES/ESPECÍFICAS (6) ====================
  {
    id: 204,
    type: "especifica",
    simulacro: "Simulacro 11",
    competencia: "Derecho Probatorio (Rechazo de Pruebas)",
    dimension: "Análisis",
    caso: "En el marco de un proceso de responsabilidad fiscal, el apoderado del investigado aporta como prueba documental un extenso registro de facturas de un contrato diferente al que se está investigando, el cual no guarda ninguna relación lógica ni fáctica con el presunto daño patrimonial.",
    enunciado: "Según los principios probatorios del Código General del Proceso, ¿qué decisión fundamentada debe tomar el investigador frente a esta prueba específica?",
    opciones: {
      A: "Admitirla y valorarla en el fallo bajo el principio constitucional de presunción de inocencia.",
      B: "Rechazarla de plano mediante providencia motivada, por tratarse de una prueba manifiestamente impertinente e inconducente.",
      C: "Solicitar al perito que verifique la autenticidad antes de decidir.",
      D: "Trasladar el documento a la Fiscalía General de la Nación."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Artículo 168 del CGP determina el rechazo de plano de pruebas notoriamente impertinentes, inconducentes y manifiestamente superfluas o inútiles."
  },
  {
    id: 205,
    type: "especifica",
    simulacro: "Simulacro 11",
    competencia: "Derecho Probatorio (Valoración Documental)",
    dimension: "Aplicación",
    caso: "Para defenderse de un hallazgo por sobrecostos, el supervisor de un contrato aporta un informe técnico de 50 páginas. Sin embargo, solicita que solo se valore la página 15 e ignore el resto.",
    enunciado: "A la luz del Código General del Proceso, ¿cómo opera la eficacia de esta prueba documental aportada?",
    opciones: {
      A: "Se aplica la indivisibilidad de la prueba; la prueba comprende todo su contenido, tanto lo favorable como lo desfavorable.",
      B: "Se acoge la solicitud aplicando el principio del 'In dubio pro reo'.",
      C: "El documento pierde total validez probatoria por ser condicionado.",
      D: "Se divide el documento y se crea un cuaderno de pruebas descartadas."
    },
    RespuestaCorrecta: "A",
    justificacion: "El Artículo 250 del CGP sobre la indivisibilidad indica que la prueba documental es indivisible y comprende todo su contenido, incluso lo desfavorable para la parte aportante."
  },
  {
    id: 206,
    type: "especifica",
    simulacro: "Simulacro 11",
    competencia: "Derecho Probatorio (Práctica de Testimonios)",
    dimension: "Procedimental",
    caso: "En una audiencia, el abogado defensor le formula al testigo la siguiente interrogante: '¿No considera usted que el exalcalde es un funcionario sumamente deshonesto?'.",
    enunciado: "Como director de la audiencia, y con base en las reglas probatorias del testimonio, ¿cuál es la actuación procedente frente a esta pregunta?",
    opciones: {
      A: "Permitir que el testigo responda para garantizar la contradicción.",
      B: "Obligar al testigo a responder solo 'Sí' o 'No'.",
      C: "Rechazar la pregunta porque tiende a provocar conceptos u opiniones subjetivas no necesarios.",
      D: "Suspender la audiencia y compulsar denuncias contra el abogado."
    },
    RespuestaCorrecta: "C",
    justificacion: "El Artículo 212 del CGP rechaza preguntas que tiendan a provocar conceptos no necesarios para precisar percepciones de los hechos."
  },
  {
    id: 207,
    type: "especifica",
    simulacro: "Simulacro 11",
    competencia: "Derecho Probatorio (Dictamen Pericial)",
    dimension: "Análisis",
    caso: "Un perito ingeniero presenta su dictamen para calcular un daño, pero la defensa objeta porque uso una fórmula analítica nunca antes utilizada en la profesión.",
    enunciado: "Según el Artículo 226 del CGP, ¿qué exigencia obligatoria debe cumplir el perito?",
    opciones: {
      A: "Ninguna, la metodología goza de reserva profesional.",
      B: "Declarar expresamente si los métodos son diferentes y explicar la justificación.",
      C: "Solicitar autorización a colegios profesionales antes de presentar el dictamen.",
      D: "Renunciar a su calidad de perito."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Art. 226 del CGP obliga al perito a declarar si los métodos son diferentes y explicar la justificación de la variación."
  },
  {
    id: 208,
    type: "especifica",
    simulacro: "Simulacro 11",
    competencia: "Derecho Probatorio (Contradicción de la Prueba)",
    dimension: "Comprensión",
    caso: "El equipo auditor recauda comprobantes que demuestran pagos dobles y los anexa al expediente. El fallador emite fallo condenatorio sin darle oportunidad al gestor fiscal de pronunciarse sobre esos comprobantes.",
    enunciado: "¿Qué principio rector se vulneró directamente con esta actuación?",
    opciones: {
      A: "El principio de oficiosidad.",
      B: "El principio de necesidad de la prueba.",
      C: "El principio de publicidad y contradicción de la prueba, núcleo esencial del debido proceso.",
      D: "El principio de concentración procesal."
    },
    RespuestaCorrecta: "C",
    justificacion: "La publicidad y contradicción son garantías fundamentales del debido proceso que permiten a las partes conocer y debatir la prueba."
  },

  // ==================== COMPORTAMENTALES (4) ====================
  {
    id: 209,
    type: "comportamental",
    simulacro: "Simulacro 11",
    competencia: "Integridad Institucional",
    dimension: "Avanzado",
    caso: "En una auditoría, descubre un vacío procedimental que permite a los sujetos de control evadir reportes financieros sin romper explícitamente la ley. Su supervisor sugiere ignorarlo porque 'no es ilegal'.",
    enunciado: "¿Cómo actúa frente a este riesgo ético y procedimental?",
    opciones: {
      A: "Aplica la norma tal como está y realiza su auditoría con honestidad.",
      B: "Discute el vacío con su equipo cercano e insta a tener cuidado extra.",
      C: "Promueve un espacio de diálogo organizacional, gestiona medidas preventivas y propone una actualización normativa."
    },
    RespuestaCorrecta: "C",
    justificacion: "El nivel avanzado promueve prácticas de transparencia, propone soluciones sistémicas y es referente organizacional."
  },
  {
    id: 210,
    type: "comportamental",
    simulacro: "Simulacro 11",
    competencia: "Integridad Institucional",
    dimension: "Avanzado",
    caso: "Un contratista insiste en enviar obsequios a la oficina como 'muestra de agradecimiento'. Algunos compañeros consideran que, al ser de bajo valor, no hay problema.",
    enunciado: "¿Qué comportamiento adopta frente a esta situación?",
    opciones: {
      A: "Les aconseja a sus compañeros que no los acepten.",
      B: "Interviene orientando sobre prohibiciones éticas, rechaza, y lidera una campaña preventiva.",
      C: "Se abstiene personalmente dejando que cada compañero asuma su responsabilidad."
    },
    RespuestaCorrecta: "B",
    justificacion: "Liderar campañas ética en el área corresponde al nivel Avanzado como referente organizacional."
  },
  {
    id: 211,
    type: "comportamental",
    simulacro: "Simulacro 11",
    competencia: "Orientación al Logro",
    dimension: "Avanzado",
    caso: "La meta anual de descongestión de expedientes aumentó 40%, pero el equipo tiene los mismos recursos limitados y sistemas lentos.",
    enunciado: "¿De qué manera asume este nuevo desafío?",
    opciones: {
      A: "Revisa recursos disponibles y propone indicadores para evaluar mensualmente el progreso.",
      B: "Implementa métodos analíticos nuevos y herramientas TIC que transforman el proceso, superando estándares.",
      C: "Muestra compromiso y trabaja horas extra para cumplir la cuota aumentada."
    },
    RespuestaCorrecta: "B",
    justificacion: "El nivel avanzado implementa métodos para superar estándares e identifica riesgos operativos."
  },
  {
    id: 212,
    type: "comportamental",
    simulacro: "Simulacro 11",
    competencia: "Orientación al Logro",
    dimension: "Avanzado",
    caso: "Un proyecto de innovación tecnológica en el cual participa está estancado por barreras burocráticas internas.",
    enunciado: "¿Cómo orienta su comportamiento frente a este obstáculo?",
    opciones: {
      A: "Interviene proponiendo mejoras radicales, articula áreas involucradas y supera las metas iniciales.",
      B: "Supera las barreras bajo su control directo mostrando persistencia.",
      C: "Define nuevas acciones e indicadores dentro de su equipo."
    },
    RespuestaCorrecta: "A",
    justificacion: "El nivel avanzado actúa como referente, articula dependencias y supera estándares de impacto."
  }
];