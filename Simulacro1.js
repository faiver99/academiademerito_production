// Archivo: preguntas.js
// Estructura: 30 Básicas + 60 Específicas + 40 Comportamentales = 130 preguntas.

window.bank1 = [
    // ==========================================
    // --- BÁSICAS (1-30) ---
    // ==========================================
    {
    id: 1,
    type: "basica",
    simulacro: "Simulacro 1",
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
    justificacion: "El artículo 88 de la Constitución Política consagra la Acción Popular como el mecanismo idóneo para la protección de los derechos e intereses colectivos, relacionados con el patrimonio, el espacio, la seguridad y la salubridad públicos, la moralidad administrativa y el medio ambiente. La Tutela (A) es para derechos fundamentales individuales, y la de Cumplimiento (C) es para exigir la aplicación de una ley o acto administrativo. [1]"
  },
  {
    id: 2,
    type: "basica",
    simulacro: "Simulacro 1",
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
    justificacion: "El artículo 125 de la Constitución Política establece que el ingreso a los cargos de carrera y el ascenso en los mismos, se harán previo cumplimiento de los requisitos y condiciones que fije la ley para determinar los méritos y calidades de los aspirantes. Ignorar la lista de elegibles vulnera el mérito y el derecho a la igualdad. [2]"
  },
  {
    id: 3,
    type: "basica",
    simulacro: "Simulacro 1",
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
    justificacion: "El Decreto Ley 2037 de 2019 creó la Dirección de Información, Análisis y Reacción Inmediata (DIARI), cuya función principal es el análisis de macrodatos (Big Data) para alertar sobre riesgos inminentes de pérdida de recursos públicos y coordinar la reacción inmediata. [3]"
  },
  {
    id: 4,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Estructura y Funcionamiento de la CGR",
    dimension: "Recuerdo",
    caso: "Se requiere capacitar a todos los nuevos auditores de la CGR en las recientes actualizaciones normativas del procedimiento administrativo sancionatorio fiscal.",
    enunciado: "Según la estructura organizacional de la Entidad (Ley 1807 de 2016), ¿qué dependencia tiene como objeto impartir la formación, capacitación y actualización de los servidores de la CGR?",
    opciones: {
      A: "El Centro de Estudios Fiscales (CEF).",
      B: "El Fondo de Bienestar Social.",
      C: "La Unidad de Investigaciones Especiales contra la Corrupción.",
      D: "La Gerencia Departamental Colegiada."
    },
    RespuestaCorrecta: "A",
    justificacion: "La Ley 1807 de 2016 y los decretos de estructura establecen que el Centro de Estudios Fiscales (CEF) es la dependencia académica de la CGR encargada de la capacitación técnica y actualización normativa de los funcionarios. [4]"
  },
  {
    id: 5,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Normatividad Relativa a PQRS (Ley 1755 de 2015)",
    dimension: "Aplicación",
    caso: "Un ciudadano radica un derecho de petición ante su dependencia el día 1 de septiembre solicitando copias de unos informes de auditoría (petición de documentos).",
    enunciado: "De conformidad con la Ley 1755 de 2015, ¿cuál es el plazo máximo legal que tiene la entidad para resolver esta petición específica de documentos o información?",
    opciones: {
      A: "Quince (15) días hábiles.",
      B: "Treinta (30) días hábiles.",
      C: "Diez (10) días hábiles.",
      D: "Cinco (5) días hábiles."
    },
    RespuestaCorrecta: "C",
    justificacion: "El artículo 14 de la Ley 1437 (sustituido por la Ley 1755 de 2015) establece que la regla general para resolver peticiones es de 15 días, pero consagra excepciones: las peticiones de documentos y de información deberán resolverse dentro de los diez (10) días siguientes a su recepción. Si no se responde en ese plazo, se entiende aceptada la solicitud y los documentos deben entregarse en 3 días. [5]"
  },
  {
    id: 6,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Normatividad Relativa a PQRS (Petición Incompleta)",
    dimension: "Análisis",
    caso: "Llega a su escritorio una queja contra un contratista, pero el ciudadano omitió mencionar el municipio, el nombre del contrato o cualquier dato que permita identificar la obra afectada. El escrito es ambiguo.",
    enunciado: "Según el Código de Procedimiento Administrativo (CPACA), ¿qué actuación debe realizar usted como funcionario responsable?",
    opciones: {
      A: "Rechazar la petición de plano mediante acto administrativo motivado.",
      B: "Requerir al peticionario dentro de los diez (10) días siguientes a la fecha de radicación para que la complete; si no lo hace en un mes, decretar el desistimiento.",
      C: "Archivar el documento en el expediente de \"anónimos\" sin darle trámite.",
      D: "Trasladar el documento a la Fiscalía General de la Nación."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 17 de la Ley 1755 (Peticiones incompletas y desistimiento tácito) obliga a la autoridad a requerir al peticionario dentro de los 10 días siguientes a la recepción para que aclare o complete su solicitud. Solo operará el desistimiento si pasa un mes sin respuesta del ciudadano. [6]"
  },
  {
    id: 7,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Normatividad Relativa a PQRS (Peticiones Prioritarias)",
    dimension: "Aplicación",
    caso: "Un periodista que realiza una investigación sobre desvío de fondos en el sector salud radica un derecho de petición solicitando información general a la CGR, invocando su calidad de periodista.",
    enunciado: "Según la Ley 1755 de 2015, ¿cómo debe tramitarse esta solicitud?",
    opciones: {
      A: "Debe dársele un trato preferencial y prioritario por ser realizada por un periodista para el ejercicio de su actividad.",
      B: "Debe someterse al plazo estándar de 15 días, pues todos los ciudadanos son iguales ante la ley.",
      C: "Debe negarse la información para no entorpecer investigaciones fiscales en curso.",
      D: "Debe cobrarse el costo de la búsqueda de información dado que es para fines comerciales."
    },
    RespuestaCorrecta: "A",
    justificacion: "El artículo 20 de la Ley 1755 de 2015 señala taxativamente las \"Peticiones prioritarias\", indicando que \"Si la petición la realiza un periodista, para el ejercicio de su actividad, se tramitará preferencialmente\". [7]"
  },
  {
    id: 8,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Gestión Documental (Acuerdo 001 de 2024 AGN - Radicación)",
    dimension: "Procedimental",
    caso: "Un proveedor entrega una factura física y una carta remisoria en la recepción de la entidad. El funcionario encargado debe oficializar el ingreso de estos documentos al sistema.",
    enunciado: "¿Cuál es el procedimiento archivístico que permite asignar un número consecutivo, fecha y hora de recibo, activando los términos de ley para su respuesta?",
    opciones: {
      A: "La Transferencia Documental.",
      B: "La Foliación.",
      C: "La Radicación de comunicaciones oficiales.",
      D: "La Descripción Archivística."
    },
    RespuestaCorrecta: "C",
    justificacion: "El Glosario del Acuerdo 001 de 2024 define la \"Radicación de comunicaciones oficiales\" como el procedimiento por medio del cual las entidades asignan un número consecutivo a las comunicaciones recibidas o producidas, dejando constancia de fecha y hora para oficializar su trámite y controlar los vencimientos legales. [8]"
  },
  {
    id: 9,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Gestión Documental (Acuerdo 001 de 2024 AGN - Expediente Electrónico)",
    dimension: "Comprensión",
    caso: "Al tramitar un proceso fiscal en un entorno de \"Cero Papel\", todas las pruebas, autos y memoriales se han generado en PDF nativo dentro del Sistema de Gestión de Documentos Electrónicos (SGDEA) de la CGR.",
    enunciado: "Según las directrices del AGN para la conformación de expedientes electrónicos, ¿cuál es el equivalente funcional a la foliación física y a la hoja de control que garantiza la integridad y el orden de estos documentos digitales?",
    opciones: {
      A: "El escaneo de los documentos impresos.",
      B: "La asociación de los documentos a un Índice Electrónico firmado.",
      C: "El uso de contraseñas en cada archivo PDF.",
      D: "La copia de seguridad en un disco duro externo."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 4.3.1.8 (numeral 4) del Acuerdo 001 de 2024 establece expresamente que: \"Para los documentos electrónicos, el equivalente funcional de la foliación será su asociación a un índice electrónico\". [9]"
  },
  {
    id: 10,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Gestión Documental (Acuerdo 001 de 2024 AGN - Reconstrucción)",
    dimension: "Análisis",
    caso: "Al realizar un inventario en el Archivo de Gestión, el responsable detecta que se extraviaron 50 folios correspondientes a las pruebas de un contrato dentro de un expediente de control fiscal.",
    enunciado: "Una vez reportada la pérdida al superior y a la Fiscalía, ¿qué instrumento técnico debe elaborarse para determinar exactamente qué se perdió e iniciar la recuperación?",
    opciones: {
      A: "Un acta de eliminación de documentos.",
      B: "Una nueva Tabla de Retención Documental.",
      C: "Un diagnóstico integral de los expedientes afectados.",
      D: "Un recibo de caja menor."
    },
    RespuestaCorrecta: "C",
    justificacion: "El artículo 9.3.4 y 9.3.6 del Acuerdo 001 de 2024 dispone que, advertida la pérdida total o parcial, se debe realizar un \"diagnóstico integral\" de los mismos, verificando inventarios, sistemas de registro e instrumentos de consulta para identificar con precisión qué debe ser reconstruido. [10]"
  },
  {
    id: 11,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Código General Disciplinario (Deberes)",
    dimension: "Aplicación",
    caso: "Un funcionario de la CGR ejerce como supervisor de un contrato de suministro de papelería. Al finalizar el mes, recibe las resmas de papel, pero en lugar de resguardarlas adecuadamente, las deja en el pasillo, donde se dañan por una gotera.",
    enunciado: "A la luz de la Ley 1952 de 2019, ¿qué deber legal incumplió directamente el funcionario?",
    opciones: {
      A: "Capacitarse y actualizarse en el área donde desempeña su función.",
      B: "Denunciar los delitos y contravenciones.",
      C: "Responder por la conservación de los útiles, equipos y bienes confiados a su guarda o administración.",
      D: "Actuar con imparcialidad."
    },
    RespuestaCorrecta: "C",
    justificacion: "El numeral 23 del artículo 38 de la Ley 1952 de 2019 (Código General Disciplinario) establece como deber explícito del servidor público: \"Responder por la conservación de los útiles, equipos, muebles y bienes confiados a su guarda o administración y rendir cuenta oportuna de su utilización\". [11]"
  },
  {
    id: 12,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Código General Disciplinario (Prohibiciones)",
    dimension: "Análisis",
    caso: "El jefe de una dependencia obliga a sus subalternos a vender boletas de una rifa particular organizada por él mismo, aprovechando su jerarquía para exigirles que colaboren \"por el bienestar de la oficina\".",
    enunciado: "De acuerdo con la Ley 1952 de 2019, esta conducta constituye:",
    opciones: {
      A: "El ejercicio legítimo del liderazgo.",
      B: "Una falta gravísima relacionada con contratación pública.",
      C: "Una violación a la prohibición de solicitar, exigir o aceptar dádivas, beneficios o utilizar el cargo para participar en actividades ajenas a la función pública.",
      D: "Un conflicto de intereses válido."
    },
    RespuestaCorrecta: "C",
    justificacion: "El artículo 39 del CGD prohíbe expresamente a los servidores públicos solicitar, exigir, inducir u obtener dádivas, así como \"Intimidar o coaccionar a una persona\" o ejercer actividades que comporten recibir beneficios incompatibles con la institución. [12]"
  },
  {
    id: 13,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Código General Disciplinario (Impedimentos)",
    dimension: "Aplicación",
    caso: "Un profesional universitario es designado para sustanciar un auto dentro de una indagación preliminar. Al revisar los sujetos de control, se da cuenta de que el principal investigado es la persona con quien él tiene un litigio civil activo por los linderos de una finca.",
    enunciado: "¿Cómo debe proceder el servidor público para garantizar el debido proceso y la moralidad administrativa?",
    opciones: {
      A: "Continuar con el proceso asegurando fallar a favor del Estado.",
      B: "Declararse impedido inmediatamente por tener un interés particular y directo en la actuación o enemistad grave, separándose del conocimiento del asunto.",
      C: "Pedirle permiso verbal al Contralor para seguir con el caso.",
      D: "Renunciar a la Contraloría."
    },
    RespuestaCorrecta: "B",
    justificacion: "El CGD (artículo sobre conflicto de intereses/impedimentos, concordante con el Art. 11 de la Ley 1437) ordena que todo servidor que conozca de un asunto en el que tenga interés directo, litigio pendiente o enemistad grave, debe declarar su impedimento por escrito para separarse del asunto, protegiendo el principio de imparcialidad. [13]"
  },
  {
    id: 14,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Ofimática (Microsoft Excel - Fórmulas de Conteo)",
    dimension: "Procedimental",
    caso: "Usted descargó un reporte en Excel de la base de datos de auditorías. En la columna D (\"Estado\") hay 500 filas. Algunas celdas dicen \"Abierto\", otras \"Cerrado\" y algunas están completamente vacías.",
    enunciado: "¿Qué función de Excel debe utilizar si necesita saber exactamente cuántas celdas de ese rango contienen información (es decir, que no están vacías), independientemente de si el texto es \"Abierto\" o \"Cerrado\"?",
    opciones: {
      A: "=CONTAR()",
      B: "=CONTAR.BLANCO()",
      C: "=CONTARA()",
      D: "=SUMA()"
    },
    RespuestaCorrecta: "C",
    justificacion: "En Excel, la función CONTARA cuenta cuántos valores no vacíos (alfanuméricos, textos, símbolos) hay en un rango. CONTAR solo cuenta números; CONTAR.BLANCO cuenta celdas vacías, y SUMA realiza operaciones aritméticas. [14]"
  },
  {
    id: 15,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Ofimática (Microsoft Excel - Lógica)",
    dimension: "Análisis",
    caso: "En la celda F2 tiene la fecha límite de vencimiento de un término legal, y en la celda G2 tiene la fecha de entrega real del documento. Usted necesita que en la celda H2 aparezca la palabra \"ALERTA\" si la fecha de entrega (G2) es mayor a la fecha límite (F2), y que aparezca \"A TIEMPO\" si es menor o igual.",
    enunciado: "¿Cuál es la sintaxis correcta de la fórmula a usar en H2?",
    opciones: {
      A: "=SI(G2>F2; \"ALERTA\"; \"A TIEMPO\")",
      B: "=BUSCARV(G2>F2; \"ALERTA\"; \"A TIEMPO\")",
      C: "=SI(G2>F2; ALERTA; A TIEMPO)",
      D: "=CONTAR.SI(G2>F2; \"ALERTA\")"
    },
    RespuestaCorrecta: "A",
    justificacion: "La función SI realiza pruebas lógicas. La sintaxis correcta es =SI(prueba_lógica; valor_si_verdadero; valor_si_falso). Además, las palabras de texto que se desean imprimir deben ir obligatoriamente entre comillas (\" \"). La opción C no tiene comillas, lo que generaría un error de #¡NOMBRE!. [15]"
  },
  {
    id: 16,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Ofimática (Microsoft Word - Formato de Párrafo)",
    dimension: "Aplicación",
    caso: "Al redactar un auto de responsabilidad fiscal en Microsoft Word, le solicitan que la cita textual de una ley (un párrafo de 5 renglones) destaque visualmente del resto del documento mediante un desplazamiento del texto entero hacia la derecha.",
    enunciado: "¿Qué herramienta de configuración de párrafo debe utilizar para lograr este efecto correctamente?",
    opciones: {
      A: "Presionar la barra espaciadora varias veces al inicio de cada línea.",
      B: "Modificar la \"Sangría\" izquierda e interlineado en la configuración de Párrafo.",
      C: "Cambiar el tamaño de la fuente a un número más pequeño.",
      D: "Insertar un salto de sección."
    },
    RespuestaCorrecta: "B",
    justificacion: "Para desplazar bloques enteros de texto hacia la derecha o izquierda en Word de manera uniforme y profesional, se utiliza la herramienta de Sangría (Indent) del menú Párrafo. Usar la barra espaciadora (A) es una mala práctica ofimática que desconfigura la alineación al imprimir o cambiar de formato. [16]"
  },
  {
    id: 17,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Conceptos Básicos de Control Fiscal (Decreto 403 de 2020)",
    dimension: "Análisis",
    caso: "Durante el análisis de una inversión pública en salud, el equipo auditor observa que los recursos fueron girados legalmente, los contratos se firmaron correctamente, pero el programa de vacunación no redujo la tasa de mortalidad infantil como estaba previsto en los estudios.",
    enunciado: "¿Qué principio del control fiscal se está evaluando prioritariamente en este caso al examinar el cumplimiento de los fines y metas sociales del Estado?",
    opciones: {
      A: "El principio de Equidad.",
      B: "El principio de Eficacia.",
      C: "El principio de Economía.",
      D: "El principio de Valoración de Costos Ambientales."
    },
    RespuestaCorrecta: "B",
    justificacion: "En el control fiscal (Constitución, Ley 42, D. 403), la Eficacia determina que los resultados logrados de manera oportuna guarden relación con sus objetivos y el cumplimiento de las metas proyectadas. Si no se reduce la tasa de mortalidad, no hubo eficacia en el gasto público. (Economía es costos, Equidad es distribución). [17]"
  },
  {
    id: 18,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Conceptos Básicos de Control Fiscal (Sujetos de Control)",
    dimension: "Recuerdo",
    caso: "Un fondo de empleados de una empresa privada recauda dineros provenientes de aportes parafiscales (tasas obligatorias por ley) para administrar programas sociales.",
    enunciado: "¿Tiene la Contraloría General de la República competencia para vigilar a este fondo privado?",
    opciones: {
      A: "No, la CGR está imposibilitada para auditar a entidades del sector privado.",
      B: "Sí, la CGR ejerce vigilancia y control fiscal sobre particulares o entidades privadas que manejen fondos o bienes de la Nación.",
      C: "Solo si el presidente de la República emite un decreto autorizándolo.",
      D: "La vigilancia de los particulares corresponde exclusivamente a la Superintendencia Financiera."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 267 de la Constitución y el Decreto 403 establecen explícitamente que la vigilancia y el control fiscal de la CGR incluyen el seguimiento a la gestión fiscal de \"los particulares o entidades que manejen fondos o bienes de la Nación\", como es el caso de los parafiscales. [18]"
  },
  {
    id: 19,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Conceptos Básicos de Control Fiscal (Control Preventivo)",
    dimension: "Aplicación",
    caso: "La DIARI alerta mediante analítica de datos que un municipio está a punto de firmar un contrato con una empresa \"fachada\" (empresa de papel), configurando un riesgo inminente de daño fiscal antes de que se ejecute el pago.",
    enunciado: "Según el Acto Legislativo 04 de 2019 y el Decreto 403 de 2020, ¿qué instrumento debe expedir la CGR para ejercer su control concomitante y preventivo en este caso?",
    opciones: {
      A: "Un Auto de embargo preventivo de las cuentas del municipio.",
      B: "Una \"Advertencia\" al gestor fiscal (Alcalde) para que evalúe y tome medidas autónomas para evitar el daño.",
      C: "Una resolución ordenando al Alcalde la adjudicación del contrato a la segunda mejor oferta.",
      D: "Una condena fiscal de pago inmediato."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Acto Legislativo 04 de 2019 estipula que el control concomitante y preventivo tiene carácter excepcional y no vinculante (no implica coadministración). Se realiza en forma de advertencia al gestor fiscal para que adopte las medidas necesarias. [19]"
  },
  {
    id: 20,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Estructura y Funcionamiento de la CGR (SINACOF)",
    dimension: "Comprensión",
    caso: "Ante la disparidad de métodos de auditoría entre la CGR y las contralorías departamentales y municipales, se expide un conjunto de directrices nacionales para unificar las normas de control fiscal.",
    enunciado: "¿Cuál es el nombre del sistema orgánico encargado de esta armonización y estandarización a nivel nacional?",
    opciones: {
      A: "Sistema Integrado de Información Financiera (SIIF).",
      B: "Modelo Integrado de Planeación y Gestión (MIPG).",
      C: "Sistema Nacional de Control Fiscal (SINACOF).",
      D: "Sistema de Gestión Documental (SGDEA)."
    },
    RespuestaCorrecta: "C",
    justificacion: "El Decreto Ley 403 de 2020 creó e implementó el SINACOF (Sistema Nacional de Control Fiscal), cuyo objeto fundamental es la armonización, estandarización y unificación del ejercicio del control fiscal entre la CGR y las Contralorías Territoriales. [20]"
  },
  {
    id: 21,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Transparencia y Acceso a la Información (Ley 1712 de 2014)",
    dimension: "Análisis",
    caso: "Un ciudadano solicita ver los planos estructurales de la bóveda de seguridad del Banco de la República. La entidad niega la solicitud emitiendo un acto motivado en el cual demuestra que entregar esa información causaría un daño presente, probable y específico a la \"Defensa y Seguridad Nacional\".",
    enunciado: "Bajo qué categoría de excepción de la Ley 1712 se ampara válidamente esta negativa?",
    opciones: {
      A: "Información Pública Reservada.",
      B: "Información Pública Clasificada.",
      C: "Información de Transparencia Activa.",
      D: "Secreto Profesional."
    },
    RespuestaCorrecta: "A",
    justificacion: "El artículo 19 de la Ley 1712 define la Información Pública Reservada como aquella que se exceptúa del acceso público por daños a intereses públicos, como la defensa y seguridad nacional. La Información Clasificada (B) protege derechos privados (intimidad, datos personales, secreto comercial). [21]"
  },
  {
    id: 22,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Transparencia y Acceso a la Información (Ley 1712 de 2014)",
    dimension: "Procedimental",
    caso: "El Archivo General de la Nación dictamina que ciertos documentos generados por una entidad poseen información exceptuada del acceso público. Para evitar improvisaciones al negar solicitudes, la entidad debe crear un inventario público de estos documentos inasequibles.",
    enunciado: "¿Cómo se llama el instrumento archivístico obligatorio en el que deben registrarse estos documentos según el Decreto 103 de 2015?",
    opciones: {
      A: "Esquema de Publicación.",
      B: "Índice de Información Clasificada y Reservada.",
      C: "Cuadro de Clasificación Documental.",
      D: "Registro de Activos de Información."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 40 del Decreto 103 de 2015 (y lineamientos de Ley 1712) exige a los sujetos obligados levantar y publicar un Índice de Información Clasificada y Reservada, para que la entidad y el ciudadano conozcan de antemano qué información está restringida y por qué. [22]"
  },
  {
    id: 23,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Ofimática (Microsoft Excel - Errores)",
    dimension: "Recuerdo",
    caso: "Usted construye una fórmula en Excel para dividir el presupuesto ejecutado (A2) entre el número de contratistas de la dependencia (B2). La fórmula es =A2/B2. Sin embargo, en el municipio evaluado no hubo ningún contratista ese año (B2=0). Al dar Enter, la celda muestra un texto de error con un símbolo numeral (#).",
    enunciado: "¿Cuál es el mensaje de error exacto que Excel desplegará en esta situación?",
    opciones: {
      A: "#¡VALOR!",
      B: "#¡REF!",
      C: "#¡DIV/0!",
      D: "#¿NOMBRE?"
    },
    RespuestaCorrecta: "C",
    justificacion: "Excel muestra el error #¡DIV/0! cuando una fórmula intenta dividir un número por cero o por una celda vacía. El error #¡REF! aparece cuando se borran celdas vinculadas; #¡VALOR! por usar texto en fórmulas matemáticas, y #¿NOMBRE? por escribir mal la función. [23]"
  },
  {
    id: 24,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Atención al Ciudadano (Atención Inclusiva)",
    dimension: "Aplicación",
    caso: "Un ciudadano con discapacidad auditiva y dificultades en el habla se acerca a la ventanilla de la Contraloría a solicitar información sobre cómo interponer una denuncia.",
    enunciado: "De acuerdo con el protocolo de servicio al ciudadano, ¿qué acción concreta facilita la atención a esta persona si no se cuenta con un intérprete de lengua de señas disponible inmediatamente?",
    opciones: {
      A: "Hablarle lentamente en voz alta esperando que lea los labios.",
      B: "Usar apoyos visuales, escribir el mensaje en un papel o formato de forma clara y permitir que el ciudadano escriba sus inquietudes, manteniendo el contacto visual.",
      C: "Remitirlo obligatoriamente a que envíe un correo electrónico desde su casa.",
      D: "Llamar a los guardias de seguridad para que lo acompañen a la salida."
    },
    RespuestaCorrecta: "B",
    justificacion: "Los protocolos de atención inclusiva en el servicio público (Ej. Guía AGN/Función Pública) indican que, ante personas sordas o con discapacidad auditiva, si no hay intérprete, el medio más idóneo es la escritura (papel/medios digitales) y los apoyos visuales, asegurando contacto visual para facilitar la comunicación. [24]"
  },
  {
    id: 25,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Código General Disciplinario (Deberes de Publicación)",
    dimension: "Recuerdo",
    caso: "El equipo de comunicaciones de la entidad discute con el área de contratación sobre qué información de los procesos licitatorios se debe publicar físicamente en las oficinas.",
    enunciado: "Según el numeral 27 del artículo 38 del CGD, ¿qué obligación específica tienen los servidores públicos respecto a las licitaciones desiertas y contratos adjudicados?",
    opciones: {
      A: "Solo publicarlos en el SECOP II.",
      B: "Publicar en sitio visible de la dependencia y en la página web, una vez por mes, en lenguaje sencillo, una lista de licitaciones declaradas desiertas y contratos adjudicados (objeto, valor y adjudicatario).",
      C: "Enviarlas por correo certificado a la Procuraduría.",
      D: "Publicar la información exclusivamente en periódicos de circulación nacional."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 38 (Deberes), numeral 27 de la Ley 1952 de 2019 establece literalmente: \"Publicar en las dependencias de la respectiva entidad, en sitio visible, y en la página web, una vez por mes, en lenguaje sencillo y accesible al ciudadano común, una lista de las licitaciones declaradas desiertas y de los contratos adjudicados...\". [25]"
  },
  {
    id: 26,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Normatividad Relativa a PQRS (Traslados y Competencia)",
    dimension: "Análisis",
    caso: "A la cuenta de correo de PQRS de la Contraloría llega un Derecho de Petición donde un estudiante solicita la expedición de su diploma universitario, trámite que evidentemente corresponde a la Universidad Nacional y no a la CGR.",
    enunciado: "De acuerdo con el CPACA (Ley 1755), el funcionario de la CGR que revisa el correo debe:",
    opciones: {
      A: "Archivar el correo por tratarse de un error del remitente.",
      B: "Emitir una respuesta de fondo negando el diploma.",
      C: "Informar de inmediato al interesado que la CGR no es competente y remitir la petición a la Universidad Nacional en un plazo máximo de cinco (5) días.",
      D: "Esperar 15 días y luego reenviarla al Ministerio de Educación."
    },
    RespuestaCorrecta: "C",
    justificacion: "El artículo 21 del CPACA, sustituido por la Ley 1755 de 2015, estipula sobre el \"Funcionario sin competencia\": \"Si la autoridad a quien se dirige la petición no es la competente, se informará de inmediato al interesado... y dentro de los cinco (5) días siguientes remitirá la petición al competente\". [26]"
  },
  {
    id: 27,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Ofimática (Microsoft Word - Seguridad)",
    dimension: "Aplicación",
    caso: "Usted elaboró una plantilla de formato institucional en Word que será usada por varios auditores. Necesita asegurarse de que los usuarios solo puedan rellenar los espacios en blanco designados (formularios), sin poder alterar los encabezados, logos ni el texto principal del documento.",
    enunciado: "¿Qué funcionalidad de Microsoft Word permite alcanzar este objetivo?",
    opciones: {
      A: "La opción \"Restringir edición\" ubicada en la pestaña \"Revisar\", marcando la protección para permitir solo \"Rellenando formularios\".",
      B: "Guardar el archivo con el nombre \"Plantilla Definitiva.docx\".",
      C: "Ponerle una contraseña de apertura al archivo desde \"Guardar Como\".",
      D: "Convertir todo el texto en una imagen pegada en el documento."
    },
    RespuestaCorrecta: "A",
    justificacion: "La funcionalidad Restringir edición en Word (dentro de la cinta de \"Revisar\") permite bloquear el texto general y autorizar excepciones específicas (como solo permitir la edición de campos de formulario predefinidos o comentarios), manteniendo la integridad de la plantilla original. [27]"
  },
  {
    id: 28,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Constitución Política (Estructura del Estado - Ministerio Público)",
    dimension: "Recuerdo",
    caso: "Un grupo de ciudadanos quiere interponer una queja contra la policía por presuntos abusos a los Derechos Humanos y fallas disciplinarias. Dudan a qué entidad acudir para que vigile la conducta de estos servidores públicos.",
    enunciado: "De acuerdo con la Constitución, ¿cuál es el máximo organismo del Ministerio Público encargado de vigilar la conducta oficial de quienes desempeñan funciones públicas y defender los intereses de la sociedad?",
    opciones: {
      A: "La Contraloría General de la República.",
      B: "La Fiscalía General de la Nación.",
      C: "La Procuraduría General de la Nación.",
      D: "La Corte Constitucional."
    },
    RespuestaCorrecta: "C",
    justificacion: "El artículo 277 de la Constitución rige la CGR (Control Fiscal), pero el artículo 277 y siguientes otorgan a la Procuraduría General de la Nación (junto con la Defensoría del Pueblo y Personerías, que conforman el Ministerio Público) la competencia suprema para vigilar la conducta oficial de los servidores públicos (control disciplinario) y proteger los Derechos Humanos. [28]"
  },
  {
    id: 29,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Gestión Documental (Principios Archivísticos - Acuerdo 001/2024)",
    dimension: "Comprensión",
    caso: "Un contratista de archivo nuevo decide reorganizar físicamente los expedientes de la entidad. En lugar de mantener juntos los documentos de una misma oficina productora (Ej: Dirección Financiera), decide mezclar todos los documentos de la entidad ordenándolos estrictamente en orden alfabético por tema (A-Z).",
    enunciado: "¿Qué principio archivístico universal se vulneró con esta acción?",
    opciones: {
      A: "El principio de eficiencia.",
      B: "El principio de economía procesal.",
      C: "El principio de procedencia.",
      D: "El principio de transparencia."
    },
    RespuestaCorrecta: "C",
    justificacion: "El Principio de Procedencia es la regla fundamental de la organización archivística que indica que los documentos producidos por una dependencia no deben mezclarse con los producidos por otras. Cada oficina productora forma un fondo, sección o subsección independiente (Acuerdo 001/2024 AGN). [29]"
  },
  {
    id: 30,
    type: "basica",
    simulacro: "Simulacro 1",
    competencia: "Atención al Ciudadano (Protocolos - Manejo de la ira)",
    dimension: "Aplicación",
    caso: "Un ciudadano llega a la oficina de quejas muy enfadado y alzando la voz porque su trámite lleva meses retrasado. El funcionario de atención se siente atacado personalmente.",
    enunciado: "Según el Manual de Atención al Ciudadano, ¿cuál es el comportamiento inicial que el servidor público debe adoptar para desescalar la situación?",
    opciones: {
      A: "Alzar la voz al mismo nivel del ciudadano para imponer respeto e invocar la autoridad.",
      B: "Mantener la calma, conservar un tono de voz suave, dejar que el ciudadano se desahogue sin interrumpirlo y demostrar empatía usando frases como \"lo comprendo\".",
      C: "Ignorar completamente al ciudadano, dándole la espalda hasta que se calme por sí solo.",
      D: "Amenazar al ciudadano con iniciarle un proceso penal por irrespeto a la autoridad."
    },
    RespuestaCorrecta: "B",
    justificacion: "El protocolo para atención a personas alteradas (Manual de Atención al Ciudadano) recomienda: mantener el autocontrol, no tomar las expresiones a título personal, cuidar el tono de voz, escuchar atentamente sin interrumpir, y usar frases empáticas como \"lo comprendo\" o \"qué pena\" para calmar la situación y generar confianza. [30]"
  },
  // --- ESPECÍFICAS (31-90) ---
  {
    id: 31,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Probatorio (Rechazo de Pruebas)",
    dimension: "Análisis",
    caso: "En el marco de un proceso de responsabilidad fiscal, el apoderado del investigado aporta como prueba documental un extenso registro de facturas de un contrato diferente al que se está investigando, el cual no guarda ninguna relación lógica ni fáctica con el presunto daño patrimonial.",
    enunciado: "Según los principios probatorios del Código General del Proceso (aplicables supletoriamente), ¿qué decisión fundamentada debe tomar el investigador frente a esta prueba específica?",
    opciones: {
      A: "Admitirla y valorarla en el fallo bajo el principio constitucional de presunción de inocencia.",
      B: "Rechazarla de plano mediante providencia motivada, por tratarse de una prueba manifiestamente impertinente e inconducente.",
      C: "Solicitar al perito que verifique la autenticidad de las facturas antes de decidir si la admite o no.",
      D: "Trasladar el documento a la Fiscalía General de la Nación para que determine su pertinencia."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Artículo 168 del Código General del Proceso (CGP) determina el rechazo de plano de las pruebas. Establece que 'El juez rechazará, mediante providencia motivada, las pruebas ilícitas, las notoriamente impertinentes, las inconducentes y las manifiestamente superfluas o inútiles' [1]."
  },
  {
    id: 32,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Probatorio (Valoración Documental)",
    dimension: "Aplicación",
    caso: "Para defenderse de un hallazgo por sobrecostos, el supervisor de un contrato aporta al expediente un informe técnico de 50 páginas. Sin embargo, en la audiencia, el supervisor solicita formalmente que el fallador solo valore la página 15 (que resalta una atenuante a su favor) y que ignore jurídicamente las conclusiones desfavorables del resto del informe.",
    enunciado: "A la luz del Código General del Proceso, ¿cómo opera la eficacia de esta prueba documental aportada?",
    opciones: {
      A: "Se aplica la indivisibilidad de la prueba; la prueba que resulte del documento público o privado comprende todo su contenido, tanto lo favorable como lo desfavorable.",
      B: "Se acoge la solicitud del supervisor aplicando el principio del 'In dubio pro reo' a la valoración documental.",
      C: "El documento pierde total validez probatoria por haber sido aportado de manera condicionada por la parte.",
      D: "Se debe dividir el documento físicamente y crear un cuaderno anexo de pruebas descartadas."
    },
    RespuestaCorrecta: "A",
    justificacion: "El Artículo 250 del CGP sobre la indivisibilidad y alcance probatorio indica que la prueba documental es indivisible y comprende todo su contenido (incluso lo meramente enunciativo si tiene relación directa con lo dispositivo). Las partes no pueden fragmentar un mismo documento para tomar lo útil y desechar lo que los incrimina [3]."
  },
  {
    id: 33,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Probatorio (Práctica de Testimonios)",
    dimension: "Procedimental",
    caso: "En una audiencia de un procedimiento verbal de responsabilidad fiscal, el abogado defensor del contratista le formula al testigo principal la siguiente interrogante: '¿No considera usted, en su opinión personal, que el exalcalde es un funcionario sumamente deshonesto?'.",
    enunciado: "Como director de la audiencia, y con base en las reglas probatorias del testimonio (CGP), ¿cuál es la actuación inmediata procedente frente a esta pregunta?",
    opciones: {
      A: "Permitir que el testigo responda para garantizar el principio de contradicción y libre expresión.",
      B: "Obligar al testigo a responder únicamente con un 'Sí' o un 'No'.",
      C: "Rechazar la pregunta porque tiende a provocar conceptos u opiniones subjetivas del declarante que no aclaran su percepción de los hechos.",
      D: "Suspender la audiencia y compulsar copias disciplinarias contra el abogado."
    },
    RespuestaCorrecta: "C",
    justificacion: "El Artículo 212 del CGP (Rechazo de preguntas y práctica del interrogatorio) señala expresamente que el juez 'Rechazará también las preguntas que tiendan a provocar conceptos del declarante que no sean necesarios para precisar o aclarar sus percepciones, excepto cuando se trate de una persona especialmente calificada' [4]."
  },
  {
    id: 34,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Probatorio (Dictamen Pericial)",
    dimension: "Análisis",
    caso: "Un perito ingeniero, designado en un proceso fiscal, presenta su dictamen para calcular el daño en una vía. La defensa objeta el dictamen porque demuestra que el perito usó una fórmula analítica (un experimento de software) que nunca antes se había utilizado en la profesión para este tipo de topografías.",
    enunciado: "Según el Artículo 226 del CGP, ¿qué exigencia obligatoria debía haber cumplido el perito en su dictamen al usar esta fórmula no convencional?",
    opciones: {
      A: "Ninguna, la metodología de los peritos goza de reserva profesional y no puede ser revelada a las partes procesales.",
      B: "Declarar expresamente que los exámenes y métodos efectuados son diferentes a los del ejercicio regular de su profesión y explicar la justificación técnica de la variación.",
      C: "Solicitar autorización escrita a la Sociedad Colombiana de Ingenieros antes de presentar el dictamen en el proceso fiscal.",
      D: "Renunciar a su calidad de perito por impedimento técnico."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Art. 226 del CGP (Contenido del dictamen), en su numeral 9, obliga al perito a 'Declarar si los exámenes, métodos, experimentos e investigaciones efectuados son diferentes respecto de aquellos que utiliza en el ejercicio regular de su profesión u oficio. En caso de que sea diferente, deberá explicar la justificación de la variación' [5]."
  },
  {
    id: 35,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Probatorio (Contradicción de la Prueba)",
    dimension: "Comprensión",
    caso: "El equipo auditor recauda unos comprobantes de egreso que demuestran pagos dobles por el mismo concepto y los anexa al expediente. El fallador decide emitir fallo condenatorio inmediato sin darle oportunidad al gestor fiscal de ver ni pronunciarse sobre esos comprobantes, argumentando economía procesal.",
    enunciado: "¿Qué principio rector de la actividad probatoria y constitucional se vulneró directamente con esta actuación?",
    opciones: {
      A: "El principio de oficiosidad, ya que el Estado aportó la prueba.",
      B: "El principio de necesidad de la prueba, puesto que las facturas no son idóneas.",
      C: "El principio de publicidad y contradicción de la prueba, núcleo esencial del debido proceso.",
      D: "El principio de concentración procesal."
    },
    RespuestaCorrecta: "C",
    justificacion: "El Artículo 164 del CGP y el Art. 29 de la Constitución establecen que toda prueba debe estar sometida a la publicidad y contradicción de las partes. No se puede basar una decisión en pruebas que la contraparte no ha tenido la oportunidad procesal de conocer, controvertir o refutar [6]."
  },
  {
    id: 36,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Probatorio (Documentos en idioma extranjero)",
    dimension: "Procedimental",
    caso: "En la defensa material de un proceso de responsabilidad fiscal por la importación irregular de equipos médicos, el representante legal anexa los contratos originales estructurados íntegramente en idioma alemán, sin ningún anexo adicional.",
    enunciado: "Según el Código General del Proceso (Art. 251), ¿qué requisito le falta a este documento para que pueda apreciarse válidamente como prueba en Colombia?",
    opciones: {
      A: "Ser apostillado en el consulado alemán y protocolizado mediante escritura pública.",
      B: "Obrar en el expediente con su correspondiente traducción efectuada por el Ministerio de Relaciones Exteriores, por un intérprete oficial o por traductor designado por el juez.",
      C: "Estar firmado digitalmente por un cónsul colombiano.",
      D: "Los documentos comerciales internacionales se aprecian tal cual, en virtud de los tratados de libre comercio."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Art. 251 del CGP determina estrictamente: 'Para que los documentos extendidos en idioma distinto del castellano puedan apreciarse como prueba se requiere que obren en el proceso con su correspondiente traducción efectuada por el Ministerio de Relaciones Exteriores, por un intérprete oficial o por traductor designado por el juez' [7]."
  },
  {
    id: 37,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Estatuto Anticorrupción (Procedimiento Verbal)",
    dimension: "Recuerdo",
    caso: "En una entidad territorial se detecta un elefante blanco donde los presupuestos objetivos y la prueba documental arrojan certeza preliminar sobre el daño patrimonial y los posibles responsables. Se decide activar la ruta ágil de la Ley 1474 de 2011.",
    enunciado: "¿Cómo se llama el acto administrativo motivado con el cual se da inicio formal al procedimiento verbal de responsabilidad fiscal?",
    opciones: {
      A: "Auto de Indagación Preliminar.",
      B: "Auto de Apertura de Responsabilidad Fiscal e Imputación.",
      C: "Auto de Formulación de Pliego de Cargos.",
      D: "Resolución de Acusación Fiscal."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Artículo 97 de la Ley 1474 de 2011 establece el Procedimiento Verbal, determinando que cuando exista prueba evidente, el proceso se iniciará profiriendo el Auto de apertura de responsabilidad fiscal e imputación, fusionando las etapas del proceso ordinario [8]."
  },
  {
    id: 38,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Estatuto Anticorrupción (Medidas Cautelares)",
    dimension: "Aplicación",
    caso: "Un Contralor Delegado emite Auto de Apertura de Responsabilidad Fiscal contra un contratista y, en el mismo acto, decreta el embargo preventivo de las propiedades inmuebles del implicado en la Oficina de Instrumentos Públicos, con el fin de proteger el resarcimiento del daño.",
    enunciado: "Según la Ley 1474 de 2011 y la Ley 610, ¿es legalmente procedente decretar esta medida cautelar en esa etapa temprana del proceso?",
    opciones: {
      A: "No, las medidas cautelares solo pueden decretarse cuando exista fallo debidamente ejecutoriado (es decir, en el cobro coactivo).",
      B: "Sí, el decreto de medidas cautelares sobre los bienes del presunto responsable es legalmente procedente en cualquier momento a partir de la expedición del auto de apertura o imputación.",
      C: "No, porque el embargo de bienes de particulares vulnera la presunción de inocencia; solo pueden embargarse cuentas públicas.",
      D: "Sí, pero requiere autorización previa de un Juez Administrativo del Circuito."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Artículo 103 de la Ley 1474 (que ajustó el Art. 12 de la Ley 610) indica claramente que en el trámite del proceso (ordinario o verbal), con la expedición del auto de apertura o imputación, la CGR podrá decretar el embargo y secuestro preventivo de bienes para garantizar el recaudo del daño [9]."
  },
  {
    id: 39,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Notificaciones (CPACA y Ley 2080)",
    dimension: "Procedimental",
    caso: "Dentro de las etapas procesales, el fallador expide una decisión de fondo que debe notificarse personalmente al secretario de hacienda departamental. La CGR tiene la dirección de correo institucional oficial de esa secretaría para fines judiciales.",
    enunciado: "A partir de las modificaciones de la Ley 2080 de 2021 al CPACA sobre el uso de TIC, ¿cuál es el medio principal y preferente para efectuar esta notificación personal?",
    opciones: {
      A: "La remisión física de citación mediante servicio postal certificado al despacho de la Gobernación.",
      B: "La notificación personal realizada mediante mensaje dirigido al buzón de correo electrónico de notificaciones de la entidad y/o del sujeto procesal.",
      C: "La publicación en la página web de la Contraloría mediante estado electrónico.",
      D: "La notificación por aviso en un periódico de amplia circulación nacional."
    },
    RespuestaCorrecta: "B",
    justificacion: "Las reformas recientes al CPACA (Art. 56 y siguientes, potenciados por la Ley 2080) priorizaron los medios digitales. La regla general actual es que la notificación personal se surtirá preferentemente mediante mensaje dirigido al correo electrónico registrado o al buzón de notificaciones judiciales de la entidad pública involucrada [10]."
  },
  {
    id: 40,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Estatuto Anticorrupción (Audiencias - Procedimiento verbal)",
    dimension: "Análisis",
    caso: "El investigado y su apoderado asisten a la audiencia de descargos dentro de un procedimiento verbal de responsabilidad fiscal. Durante la sesión, se le otorga la palabra para que presente sus descargos de viva voz y aporte las pruebas que pretende hacer valer.",
    enunciado: "Según las reglas de concentración procesal de la Ley 1474 de 2011, si la CGR niega en ese momento una prueba solicitada por el investigado, ¿cómo y cuándo debe notificarse e interponerse el recurso contra esa negativa?",
    opciones: {
      A: "Se notifica por estado al día siguiente y tiene 5 días para apelar por escrito.",
      B: "Se notifica en estrados (en la misma audiencia) y el recurso de reposición y/o apelación debe interponerse y sustentarse oralmente allí mismo.",
      C: "La negativa probatoria en audiencia verbal no admite ningún recurso.",
      D: "Se suspende la audiencia por 10 días para que el abogado radique la apelación en ventanilla."
    },
    RespuestaCorrecta: "B",
    justificacion: "En los procesos y procedimientos verbales (Ley 1474), opera el principio de oralidad y concentración. Las decisiones tomadas en audiencia se notifican en estrados y los recursos procedentes (reposición/apelación) deben interponerse y sustentarse de manera inmediata y verbal durante la misma sesión procesal [11]."
  },
  {
    id: 41,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Estatuto Anticorrupción (Secretaría Técnica Moralización)",
    dimension: "Recuerdo",
    caso: "Usted es designado para representar a la Contraloría en una subcomisión de apoyo de la Comisión Nacional de Moralización, entidad encargada de coordinar las directrices de política pública contra la corrupción en Colombia.",
    enunciado: "De acuerdo con el Artículo 69 de la Ley 1474 de 2011, ¿qué entidad tiene asignada por ley la Secretaría Técnica de dicha Comisión Nacional de Moralización?",
    opciones: {
      A: "La Secretaría de Transparencia de la Presidencia de la República.",
      B: "El Despacho del Contralor General de la República.",
      C: "La Fiscalía General de la Nación.",
      D: "El Ministerio de Justicia y del Derecho."
    },
    RespuestaCorrecta: "A",
    justificacion: "El artículo 69 de la Ley 1474 de 2011 señala de forma literal que 'La Secretaría Técnica de la Comisión Nacional de Moralización y de sus subcomisiones técnicas será ejercida por la Secretaría de Transparencia de la Presidencia de la República' [12]."
  },
  {
    id: 42,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Estatuto Anticorrupción (Control Excepcional)",
    dimension: "Análisis",
    caso: "Una veeduría ciudadana inscrita legalmente radica una solicitud para que la CGR asuma el control fiscal excepcional de un proyecto en el municipio de Soacha, desplazando a la contraloría territorial, debido a falta de garantías locales.",
    enunciado: "Según las facultades de control excepcional, y los parámetros de la Ley 1474 / D. 403, ¿qué condición se requiere sobre esta veeduría para que la CGR acepte la solicitud ciudadana?",
    opciones: {
      A: "Que la veeduría esté patrocinada por un partido político.",
      B: "Que la solicitud esté firmada obligatoriamente por el alcalde de Soacha.",
      C: "Que se trate de veedurías ciudadanas debidamente inscritas o de un número plural de ciudadanos equivalente por lo menos al 5% del censo electoral local.",
      D: "Las veedurías tienen prohibido solicitar control excepcional; solo puede hacerlo el Congreso."
    },
    RespuestaCorrecta: "C",
    justificacion: "Constitucionalmente y bajo el Estatuto (Ley 1474 Art 122 / Ley 42), el control excepcional territorial procede a solicitud del gobierno territorial, comisiones del Congreso, y la ciudadanía mediante veedurías ciudadanas constituidas o aglomeraciones representativas (tradicionalmente no menor a un porcentaje censal o representación comunitaria avalada) [13]."
  },
  {
    id: 43,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "PRF (Objeto de la Ley 610)",
    dimension: "Comprensión",
    caso: "Un grupo de periodistas exige a la CGR que, al emitir el fallo de responsabilidad fiscal por el colapso de un puente, condene al contratista a 10 años de prisión y lo inhabilite de por vida para ejercer cargos públicos.",
    enunciado: "Según el Artículo 1 de la Ley 610 de 2000, ¿por qué son jurídicamente inviables estas pretensiones ciudadanas dentro del proceso fiscal?",
    opciones: {
      A: "Porque el proceso de responsabilidad fiscal es de carácter estrictamente resarcitorio (compensar el daño patrimonial), no tiene carácter sancionatorio ni penal (cárcel).",
      B: "Porque la CGR solo puede imponer penas de prisión hasta de 5 años.",
      C: "Porque la inhabilidad debe imponerla la Procuraduría de manera conjunta en la misma providencia.",
      D: "Porque el colapso del puente fue un acto de contratistas privados y no de gestores públicos."
    },
    RespuestaCorrecta: "A",
    justificacion: "El Artículo 1 de la Ley 610 define el PRF indicando que tiene como 'objeto establecer la responsabilidad (...) para obtener la indemnización de los daños que se hayan causado', y que esta responsabilidad 'es eminentemente resarcitoria y no tiene carácter sancionatorio'. Las penas privativas son de la órbita penal (Fiscalía) [14]."
  },
  {
    id: 44,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "PRF (Elementos de la Responsabilidad Fiscal)",
    dimension: "Análisis",
    caso: "En la indagación de un pago irregular, se demuestra plenamente: 1) que hubo una pérdida injustificada de $500 millones (Daño) y 2) que el gerente firmó los giros (Conducta). Sin embargo, se comprobó que el software del banco fue hackeado por un tercero externo ajeno a la entidad y al gerente, quien falsificó las autorizaciones sin que el gerente pudiera preverlo ni evitarlo.",
    enunciado: "¿Qué elemento esencial de la responsabilidad fiscal se rompe en este caso impidiendo que se dicte fallo condenatorio contra el gerente?",
    opciones: {
      A: "Se rompe el daño patrimonial.",
      B: "Se rompe el elemento de la conducta dolosa.",
      C: "Se rompe el Nexo Causal entre la conducta del gerente y el daño producido (Configuración de eximente por fuerza mayor/tercero).",
      D: "Ninguno, el gerente debe pagar por ser el representante legal y responder objetivamente."
    },
    RespuestaCorrecta: "C",
    justificacion: "El Artículo 5 de la Ley 610 establece los 3 elementos (Conducta dolosa o gravemente culposa, daño, y nexo causal). Si el daño es atribuible de manera exclusiva y determinante al hecho de un tercero o fuerza mayor, se rompe el nexo causal (relación causa-efecto) entre la acción del gestor y el detrimento, exonerándolo de RF [15]."
  },
  {
    id: 45,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "PRF (Daño Patrimonial)",
    dimension: "Recuerdo",
    caso: "Al proyectar el Auto de Imputación, el profesional debe definir jurídicamente el 'daño' para soportar el cargo.",
    enunciado: "De acuerdo con el Artículo 6 de la Ley 610 de 2000, ¿cuál es la definición exacta de Daño Patrimonial al Estado?",
    opciones: {
      A: "La intención premeditada de un servidor de robar dineros del Estado para su propio beneficio o de terceros.",
      B: "La lesión del patrimonio público, representada en el menoscabo, disminución, perjuicio, detrimento, pérdida, o uso indebido de los bienes o recursos públicos, producida por una gestión fiscal ineficiente, antieconómica, ineficaz o inoportuna.",
      C: "Todo error en la digitación de la contabilidad pública, aunque el dinero se encuentre en las cuentas.",
      D: "La pérdida de cualquier bien, independientemente de que se recupere inmediatamente por una póliza de seguro."
    },
    RespuestaCorrecta: "B",
    justificacion: "La opción B es la definición textual consagrada en el Artículo 6 de la Ley 610 de 2000 que tipifica el daño como la lesión real al patrimonio derivado de una gestión fiscal con vicios de antieconomía, ineficacia, etc [16]."
  },
  {
    id: 46,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "PRF (Caducidad de la Acción Fiscal)",
    dimension: "Aplicación",
    caso: "Se descubre hoy que un ministerio adjudicó un contrato con graves sobrecostos y lo liquidó a satisfacción el día 15 de julio de 2017. El expediente entra a su despacho hoy (año actual), y nunca se ha emitido un auto de apertura.",
    enunciado: "Conforme a la Ley 610 de 2000, ¿qué fenómeno impide legalmente que la CGR inicie hoy un Proceso de Responsabilidad Fiscal por esos hechos?",
    opciones: {
      A: "La caducidad, ya que han transcurrido más de cinco (5) años desde la ocurrencia del hecho o de la expedición del último acto (liquidación), término máximo para proferir el auto de apertura.",
      B: "La prescripción, debido a que pasaron tres años sin fallo.",
      C: "El desistimiento tácito por desidia del Estado.",
      D: "Ninguno, los delitos de sobrecostos son imprescriptibles en el control fiscal."
    },
    RespuestaCorrecta: "A",
    justificacion: "El Artículo 9 de la Ley 610 (Modificado estructuralmente por la Ley 1474/Ley 1952) dispone que la acción fiscal caducará si transcurren cinco (5) años contados desde la ocurrencia del hecho generador del daño, sin que se haya proferido auto de apertura del proceso de responsabilidad fiscal [17]."
  },
  {
    id: 47,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "PRF (Prescripción de la Acción Fiscal)",
    dimension: "Análisis",
    caso: "En un PRF, se expidió y notificó en debida forma el Auto de Apertura de Responsabilidad Fiscal el día 1 de marzo de 2018. El expediente quedó congelado en un anaquel y hoy, 6 años después, el investigador pretende dictar fallo de primera instancia.",
    enunciado: "Frente a la inactividad temporal del ente investigador, ¿qué declaratoria procede obligatoriamente en este caso procesal?",
    opciones: {
      A: "La prescripción de la acción fiscal, por haber transcurrido más de cinco (5) años contados a partir de la expedición del auto de apertura sin que se haya proferido fallo de responsabilidad fiscal en firme.",
      B: "La caducidad de la acción fiscal.",
      C: "Un fallo de responsabilidad fiscal por abandono.",
      D: "Remitir al Consejo de Estado para revivir términos."
    },
    RespuestaCorrecta: "A",
    justificacion: "La Prescripción en el PRF (Art. 9 Ley 610) se cuenta a partir de la expedición del Auto de Apertura, y el término es de cinco (5) años para proferir el fallo con responsabilidad ejecutoriado. Al pasar 6 años inactivos, la acción fiscal prescribió y debe declararse terminada la actuación [18]."
  },
  {
    id: 48,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "PRF (Carga de la Prueba)",
    dimension: "Comprensión",
    caso: "Durante un juicio fiscal, el auditor exige que el presunto responsable demuestre con facturas y peritajes que él NO causó el daño, invirtiendo el peso probatorio, y dictando fallo en su contra al ver que el investigado guardó silencio.",
    enunciado: "En el régimen de responsabilidad fiscal y administrativo, ¿en quién recae legal y constitucionalmente la carga de probar el daño, la conducta y el nexo causal?",
    opciones: {
      A: "En el investigado, quien debe desvirtuar la presunción de dolo del Estado.",
      B: "En el Ministerio Público (Procuraduría).",
      C: "En el Estado (la Contraloría), quien debe desvirtuar la presunción de inocencia y soportar con pruebas evidentes cada elemento de la responsabilidad.",
      D: "En el denunciante o ciudadano veedor que presentó la queja inicial."
    },
    RespuestaCorrecta: "C",
    justificacion: "La Corte Constitucional y la Ley 610 advierten que en derecho sancionatorio o de responsabilidad estatal prima el principio de presunción de inocencia (Art 29 CP). Es el Estado (Contraloría) el que tiene la carga de la prueba (onus probandi) para destruir esa presunción y probar la culpa grave, el daño y el nexo causal [19]."
  },
  {
    id: 49,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Contratación (Principios Generales)",
    dimension: "Análisis",
    caso: "Un Alcalde decide adjudicar un millonario contrato de obra a una empresa constructora propiedad de su amigo cercano. Para justificarlo, altera los pliegos de condiciones insertando requisitos excluyentes (Ej: 'La empresa debe tener su sede principal en la calle 4 del municipio'), dejando a su amigo como único oferente posible.",
    enunciado: "¿Qué principio rector de la contratación estatal y la función pública establecido en la Ley 80 se vulnera flagrantemente con la creación de pliegos sastre o chaleco?",
    opciones: {
      A: "El principio de planeación.",
      B: "El principio de selección objetiva y transparencia.",
      C: "El principio de celeridad.",
      D: "El principio de descentralización."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Artículo 24 y 29 de la Ley 80 y el Estatuto Anticorrupción protegen el principio de Selección Objetiva y Transparencia, que obligan a evaluar ofertas bajo reglas justas, claras, y prohíben exigir condiciones que imposibiliten la pluralidad de oferentes o que estén diseñadas para direccionar contratos [20]."
  },
  {
    id: 50,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Contratación (Uniones Temporales)",
    dimension: "Comprensión",
    caso: "Una Unión Temporal conformada por 'Empresa ALFA' (30%) y 'Empresa BETA' (70%) retrasa injustificadamente la obra. La entidad determina aplicar una multa pecuniaria de $10 millones por el incumplimiento.",
    enunciado: "De acuerdo con la naturaleza de las Uniones Temporales (Ley 80 de 1993), ¿cómo se aplica el cobro de esa multa entre los integrantes?",
    opciones: {
      A: "Responden solidariamente por partes iguales ($5 millones cada una).",
      B: "Deben pagar 3 millones ALFA y $7 millones BETA.",
      C: "Solo paga BETA por ser la de mayor participación.",
      D: "El Estado les perdona la multa pero caduca el contrato."
    },
    RespuestaCorrecta: "B",
    justificacion: "A diferencia del Consorcio (donde responden solidariamente en todo), el Art. 7 num 2 de la Ley 80 sobre Uniones Temporales señala que en las sanciones por el incumplimiento, 'se impondrán de acuerdo con la participación en la ejecución de cada uno de los miembros', aunque mantengan solidaridad frente al cumplimiento general del objeto [21]."
  },
  {
    id: 51,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Contratación (Modalidades de Selección)",
    dimension: "Aplicación",
    caso: "Una Gobernación requiere comprar resmas de papel, tóner, lápices y calculadoras de escritorio. Son bienes plenamente estandarizados en el mercado y no requieren diseños o complejidades técnicas. El presupuesto es de $300 millones, cifra que supera la menor cuantía de la entidad.",
    enunciado: "Según el Estatuto de Contratación (Ley 1150/2007), independientemente de la cuantía, ¿qué modalidad de selección debe utilizar imperativamente la entidad para la adquisición de estos bienes de características técnicas uniformes?",
    opciones: {
      A: "Licitación Pública.",
      B: "Concurso de Méritos.",
      C: "Selección Abreviada (mediante Subasta Inversa o compra por Bolsa de Productos/Acuerdo Marco).",
      D: "Contratación Directa por Urgencia."
    },
    RespuestaCorrecta: "C",
    justificacion: "El Art. 2, numeral 2, literal a) de la Ley 1150 de 2007 señala que la 'Selección abreviada' es la modalidad para aquellos casos de bienes y servicios de características técnicas uniformes y de común utilización, sin importar si su cuantía superaría normalmente la licitación. Se usa subasta inversa para privilegiar el menor precio [22]."
  },
  {
    id: 52,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Contratación (Capacidad Residual - Decreto 1082/2015)",
    dimension: "Recuerdo",
    caso: "El equipo auditor revisa si un contratista seleccionado para una obra pública contaba con la aptitud financiera legal suficiente para suscribir el nuevo contrato.",
    enunciado: "Según el Decreto 1082 de 2015, ¿cómo se define la 'Capacidad Residual' (K de contratación) que debe demostrar el oferente en contratos de obra pública?",
    opciones: {
      A: "Es la aptitud legal que tiene una empresa para liquidar obras en quiebra.",
      B: "Es la diferencia entre el saldo a favor en bancos y las deudas reportadas a la DIAN.",
      C: "Es la aptitud de un oferente para cumplir oportuna y cabalmente con el objeto de un contrato de obra, sin que sus otros compromisos contractuales vigentes afecten su habilidad de cumplir.",
      D: "Es el saldo restante de la póliza de cumplimiento."
    },
    RespuestaCorrecta: "C",
    justificacion: "El artículo 2.2.1.1.1.3.1 del Decreto 1082 de 2015 define la 'Capacidad Residual' como la aptitud de un oferente para cumplir con el objeto del contrato de obra, descontando (restando) el valor de los demás contratos que tenga en ejecución en el momento de presentar la oferta [23]."
  },
  {
    id: 53,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Contratación Estatal (Reglas de Adendas)",
    dimension: "Procedimental",
    caso: "El área de contratación de una alcaldía advierte, a falta de dos (2) días hábiles para cerrar la Licitación Pública, que los pliegos de condiciones definitivos tienen un error aritmético grave. Quieren emitir una adenda modificatoria del pliego.",
    enunciado: "Según el Estatuto Anticorrupción (Ley 1474, Mod. Art 30 Ley 80) ¿Es procedente la emisión de dicha adenda?",
    opciones: {
      A: "Sí, para salvaguardar el erario se puede emitir adendas hasta 1 hora antes del cierre.",
      B: "No, la ley prohíbe taxativamente expedir adendas para modificar pliegos dentro de los tres (3) días anteriores en que se tiene previsto el cierre del proceso, obligando a revocar u ordenar una extensión formal previa a ese bloqueo.",
      C: "Sí, siempre que se apruebe en la audiencia de riesgos.",
      D: "No, porque las adendas solo existen en contratación directa."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Art. 89 de la Ley 1474 de 2011 estableció la restricción ineludible de que 'En todo caso no podrán expedirse adendas dentro de los tres (3) días anteriores en que se tiene previsto el cierre del proceso de selección...' [24]."
  },
  {
    id: 54,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Contratación (Urgencia Manifiesta)",
    dimension: "Análisis",
    caso: "Se desborda un río y arrasa con una escuela pública. La entidad territorial necesita contratar el suministro inmediato de carpas y maquinaria amarilla para salvar vidas y restablecer la movilidad en horas.",
    enunciado: "Bajo la Ley 80 de 1993, ¿qué figura excepcional permite saltarse el proceso licitatorio para contratar de manera directa e inmediata estos insumos?",
    opciones: {
      A: "La figura de 'Convenio Interadministrativo de Colaboración'.",
      B: "La declaratoria del estado de Conmoción Interior.",
      C: "La declaratoria de Urgencia Manifiesta (mediante acto administrativo).",
      D: "El Concurso de Méritos exprés."
    },
    RespuestaCorrecta: "C",
    justificacion: "El Artículo 42 de la Ley 80 de 1993 consagra la figura de la Urgencia Manifiesta, aplicable cuando la continuidad del servicio exige el suministro de bienes urgentes frente a situaciones excepcionales (calamidades, desastres, etc.), habilitando excepcionalmente la 'Contratación Directa' (Art 2 Ley 1150) [25]."
  },
  {
    id: 55,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho de Petición (Términos de Información)",
    dimension: "Recuerdo",
    caso: "Un estudiante universitario radica en la ventanilla de la Contraloría una petición formal solicitando acceder y copiar los informes de auditoría del municipio correspondientes al año 2020.",
    enunciado: "Conforme a las excepciones temporales establecidas en la Ley 1755 de 2015, ¿cuál es el plazo máximo para dar respuesta a esta petición de 'documentos y de información'?",
    opciones: {
      A: "Quince (15) días hábiles.",
      B: "Veinte (20) días hábiles.",
      C: "Treinta (30) días hábiles.",
      D: "Diez (10) días hábiles."
    },
    RespuestaCorrecta: "D",
    justificacion: "El artículo 14 de la Ley 1437 (sustituido por Ley 1755) indica la regla general de 15 días, pero impone una excepción para las peticiones de documentos y de información, ordenando que deberán resolverse dentro de los diez (10) días siguientes a su recepción [26]."
  },
  {
    id: 56,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho de Petición (Petición Oscura o Incompleta)",
    dimension: "Procedimental",
    caso: "Un ciudadano envía una petición a la CGR en la cual manifiesta: 'Solicito investigar la obra', sin dar ningún detalle sobre el contrato, el lugar, o la entidad ejecutora.",
    enunciado: "De acuerdo con la normatividad de petición (Art. 17 CPACA/Ley 1755), el funcionario debe requerir al ciudadano para que la complete. Si el ciudadano es notificado de este requerimiento y no responde completando la información, ¿en qué plazo legal operará el 'desistimiento tácito' procediendo el archivo?",
    opciones: {
      A: "En el plazo de un (1) mes contado desde el día siguiente al requerimiento.",
      B: "En el plazo de diez (10) días hábiles.",
      C: "En el plazo de seis (6) meses.",
      D: "Al día siguiente del requerimiento."
    },
    RespuestaCorrecta: "A",
    justificacion: "El Art. 17 de la Ley 1755 estipula que al requerir al peticionario y 'Transcurrido el término de un (1) mes desde la fecha del requerimiento, sin que el peticionario presente la información (...) se entenderá que ha desistido de la petición o de la actuación' [27]."
  },
  {
    id: 57,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Administrativo (Silencio Administrativo Positivo)",
    dimension: "Análisis",
    caso: "Un particular solicita copias de un contrato estatal a un ministerio. Pasan veinte (20) días hábiles y la entidad, por negligencia, guarda silencio absoluto y no rechaza la solicitud ni entrega los documentos.",
    enunciado: "Frente a la omisión en esta petición específica (solicitud de copias/documentos), ¿qué efecto jurídico consagrado en la Ley 1755 ampara al ciudadano?",
    opciones: {
      A: "Opera el Silencio Administrativo Negativo para demandar nulidad.",
      B: "Se debe interponer una Acción de Cumplimiento.",
      C: "Se entenderá que la petición ha sido aceptada; en consecuencia, las copias o documentos deberán entregarse dentro de los tres (3) días siguientes.",
      D: "El ciudadano pierde su derecho a reclamar la información."
    },
    RespuestaCorrecta: "C",
    justificacion: "El inciso final del Artículo 14 de la Ley 1755/2015 sanciona el silencio frente a la entrega de documentos disponiendo: 'Si en ese lapso [10 días] no se ha dado respuesta al peticionario, se entenderá, para todos los efectos legales, que la respectiva solicitud ha sido aceptada... y la administración no podrá negar la entrega de dichos documentos... [entregándolos en 3 días]' [28]."
  },
  {
    id: 58,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Administrativo (Traslado por Competencia)",
    dimension: "Aplicación",
    caso: "Usted labora en la CGR y revisa una PQRS recién recibida. Al leerla, nota que el ciudadano pide que le devuelvan su motocicleta inmovilizada, trámite netamente policial de la Secretaría de Movilidad.",
    enunciado: "De conformidad con el artículo 21 de la Ley 1437, ¿cuál es el plazo máximo que tiene la CGR para informar al interesado sobre su incompetencia y remitir la petición a la Secretaría de Movilidad?",
    opciones: {
      A: "Un plazo máximo de diez (10) días hábiles.",
      B: "Un plazo máximo de quince (15) días hábiles.",
      C: "Un plazo máximo de cinco (5) días siguientes a la recepción.",
      D: "La CGR no remite documentos; simplemente los rechaza y archiva."
    },
    RespuestaCorrecta: "C",
    justificacion: "El CPACA modificado señala respecto al Funcionario sin competencia (Art. 21): 'Si la autoridad a quien se dirige la petición no es la competente, se informará de inmediato al interesado... y dentro de los cinco (5) días siguientes remitirá la petición al competente' [29]."
  },
  {
    id: 59,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Administrativo (Principios CPACA)",
    dimension: "Recuerdo",
    caso: "En una actuación administrativa, el funcionario le exige a un ciudadano una serie de fotocopias de su cédula y recibos físicos, documentos que ya reposan en otra dependencia de la misma entidad.",
    enunciado: "Según el Artículo 3 del CPACA (Ley 1437), al exigir requisitos adicionales o constancias que ya posee la propia administración, ¿qué principio de las actuaciones administrativas se está violando de manera evidente?",
    opciones: {
      A: "El principio de moralidad.",
      B: "El principio de economía (que exige proceder con austeridad de trámites y no exigir más documentos o copias de los estrictamente necesarios o que la entidad ya posea).",
      C: "El principio de buena fe.",
      D: "El principio de participación."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Numeral 12 del Artículo 3 del CPACA detalla el principio de Economía, indicando que las autoridades no exigirán más documentos y copias que los estrictamente necesarios, ni autenticaciones, ni requisitos que la misma entidad ya tenga bajo su custodia, optimizando el tiempo y recursos de los administrados [30]."
  },
  {
    id: 60,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Administrativo (Medios de Control - Nulidad)",
    dimension: "Análisis",
    caso: "Un Gobernador emite un decreto estableciendo 'toque de queda' de carácter general para todo el departamento, lo cual afecta la movilidad de todos los habitantes por igual, sustentado en falsa motivación normativa.",
    enunciado: "Si un ciudadano busca que la jurisdicción contencioso-administrativa deje sin efectos este acto administrativo de carácter general y abstracto, ¿cuál es el medio de control judicial que debe invocar según la Ley 1437 de 2011?",
    opciones: {
      A: "Medio de control de Reparación Directa.",
      B: "Medio de control de Nulidad y Restablecimiento del Derecho.",
      C: "Medio de control de Controversias Contractuales.",
      D: "Medio de control de Nulidad Simple."
    },
    RespuestaCorrecta: "D",
    justificacion: "El Artículo 137 de la Ley 1437/2011 establece el medio de control de Nulidad, mediante el cual 'Toda persona podrá solicitar por sí, o por medio de representante, que se declare la nulidad de los actos administrativos de carácter general' procediendo contra actos abstractos que vulneren la Constitución y la ley, sin buscar indemnización particular [31]."
  },
  {
    id: 61,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Gestión Documental (Acuerdo 001 de 2024 AGN - Expedientes)",
    dimension: "Aplicación",
    caso: "En la Contraloría Delegada, se tramita un proceso de responsabilidad fiscal que contiene documentos impresos (actas con firmas manuscritas) y documentos nativos digitales (audios y pruebas electrónicas), conformando un 'Expediente Híbrido'. El auditor debe cerrar el expediente para su transferencia primaria.",
    enunciado: "Según el Acuerdo 001 de 2024, ¿qué mecanismo técnico es indispensable para garantizar el vínculo archivístico e integridad entre las partes físicas y electrónicas de este expediente?",
    opciones: {
      A: "Escanear todo el papel e imprimir todos los correos para dejar solo un expediente netamente físico.",
      B: "Crear una referencia cruzada en la hoja de control física y en el índice electrónico que relacione y describa los documentos de naturaleza diferente.",
      C: "Almacenar los documentos electrónicos en un CD y graparlo obligatoriamente al primer folio físico.",
      D: "Eliminar la parte física tras un año, conservando únicamente la parte electrónica por economía."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 4.3.2.5 (Parágrafo 2) del Acuerdo 001 de 2024 del AGN establece que en los expedientes híbridos 'en la hoja de control y en el índice electrónico, debe existir una referencia cruzada que relacione y describa los documentos de naturaleza diferente (físico y electrónico) con el fin de garantizar su integridad y vínculo archivístico' [32]."
  },
  {
    id: 62,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Transparencia y Acceso a la Información (Ley 1712 / D. 103 de 2015)",
    dimension: "Análisis",
    caso: "Un veedor ciudadano solicita a la CGR copia de un informe de auditoría. El funcionario advierte que, si bien el 90% del informe es información pública, un 10% contiene datos personales sensibles y secretos comerciales de un tercero que están clasificados por ley.",
    enunciado: "De acuerdo con la Ley de Transparencia, ¿cómo debe proceder el servidor público frente a esta solicitud?",
    opciones: {
      A: "Negar la totalidad del informe argumentando que el documento es indivisible y prima la reserva del 10%.",
      B: "Tachar o anonimizar los apartes clasificados del documento para suprimir la información protegida y entregar el resto de la información pública.",
      C: "Entregar el informe completo pero hacerle firmar al veedor un pacto de confidencialidad.",
      D: "Trasladar la petición al tercero afectado para que él decida si se entrega el informe."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 31 del Decreto 103 de 2015 (reglamentario de la Ley 1712) consagra el principio de divulgación parcial: 'Si un mismo acto o documento contiene información que puede ser divulgada e información clasificada o reservada, el sujeto obligado debe revelar los datos no protegidos... Los sujetos obligados podrán tachar los apartes clasificados o reservados, anonimizar, transliterar o editar el documento' [33]."
  },
  {
    id: 63,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Administrativo (CPACA - Recursos)",
    dimension: "Procedimental",
    caso: "En el marco de un trámite administrativo sancionatorio interno en la CGR, se profiere un auto de trámite que rechaza de plano una nulidad. El investigado interpone recurso de reposición, el cual es resuelto confirmando la decisión inicial, sin añadir ningún argumento o punto nuevo. Inconforme, el investigado interpone inmediatamente recurso de apelación contra este último auto que resolvió la reposición.",
    enunciado: "Según el Artículo 243 del CPACA (Ley 1437), ¿cómo debe tramitarse este recurso de apelación?",
    opciones: {
      A: "Debe concederse en el efecto suspensivo para garantizar el debido proceso.",
      B: "Debe remitirse a la Sala de lo Contencioso Administrativo del Consejo de Estado.",
      C: "Debe rechazarse por improcedente, ya que contra las providencias que deciden los recursos de reposición no procede recurso alguno, salvo que contengan puntos no decididos.",
      D: "Debe concederse como un recurso de queja subsidiario."
    },
    RespuestaCorrecta: "C",
    justificacion: "El numeral 3 del artículo 243 de la Ley 1437 de 2011 (CPACA) establece expresamente que son in-apelables las providencias 'que decidan los recursos de reposición, salvo que contengan puntos no decididos en el auto recurrido, caso en el cual podrán interponerse los recursos procedentes respecto de los puntos nuevos' [34]."
  },
  {
    id: 64,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Contratación Estatal (Decreto 1082 - Acuerdos Marco)",
    dimension: "Aplicación",
    caso: "La Contraloría General requiere comprar una flota de vehículos estándar para sus directivos a nivel nacional. Al revisar el portal de Colombia Compra Eficiente (CCE), verifican que existe un 'Acuerdo Marco de Precios' vigente para la adquisición de vehículos de esas características exactas.",
    enunciado: "Según el Decreto 1082 de 2015, ¿qué modalidad o procedimiento de selección debe aplicar la entidad obligatoriamente?",
    opciones: {
      A: "Licitación Pública Nacional.",
      B: "Selección Abreviada mediante el mecanismo de compra por catálogo derivado del Acuerdo Marco de Precios.",
      C: "Contratación Directa por Urgencia Manifiesta.",
      D: "Concurso de Méritos abierto."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Decreto 1082 de 2015 (y Ley 1150) obliga a las entidades sometidas al Estatuto General a utilizar la Selección Abreviada mediante la compra por catálogo cuando exista un Acuerdo Marco de Precios diseñado por Colombia Compra Eficiente para la adquisición de bienes y servicios de características técnicas uniformes y de común utilización [35]."
  },
  {
    id: 65,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Contratación Estatal (Concurso de Méritos)",
    dimension: "Análisis",
    caso: "Una Gobernación lanza una convocatoria para contratar los diseños, planos y el proyecto arquitectónico de la nueva sede de su asamblea departamental. Se estipula que ganará la oferta que ofrezca el diseño más económico.",
    enunciado: "A la luz de la Ley 1150 de 2007, ¿es legal la condición estipulada en los pliegos?",
    opciones: {
      A: "Sí, porque en toda contratación estatal prima el principio de economía y el menor precio ofertado.",
      B: "No, porque para proyectos de arquitectura y consultoría se debe usar el Concurso de Méritos, modalidad donde la ley prohíbe taxativamente incluir el precio como factor de escogencia.",
      C: "Sí, siempre que la oferta se presente bajo la modalidad de Licitación Pública.",
      D: "No, los proyectos de arquitectura solo pueden ser adjudicados mediante contratación directa a agremiaciones de arquitectos."
    },
    RespuestaCorrecta: "B",
    justificacion: "El numeral 3 del artículo 2 de la Ley 1150 de 2007 define el 'Concurso de méritos' como la modalidad prevista para la selección de consultores o proyectos (como los de arquitectura), evaluando capacidad intelectual y experiencia. La misma ley prohíbe que en los concursos de méritos el precio sea un factor de evaluación o escogencia [36]."
  },
  {
    id: 66,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Proceso de Responsabilidad Fiscal (Ley 610 - Contradicción)",
    dimension: "Procedimental",
    caso: "Se inicia un Proceso de Responsabilidad Fiscal ordinario. Durante la indagación preliminar, el implicado solicita que se le permita aportar pruebas documentales para desvirtuar el daño, pero el investigador se lo niega aduciendo que la indagación es secreta.",
    enunciado: "Según el artículo 32 de la Ley 610 de 2000, ¿a partir de qué momento procesal exacto el investigado tiene la oportunidad legal para controvertir y aportar pruebas?",
    opciones: {
      A: "Únicamente a partir de la etapa de los alegatos de conclusión.",
      B: "Exclusivamente después del fallo de primera instancia, mediante el recurso de apelación.",
      C: "A partir de la exposición espontánea en la indagación preliminar, o a partir de la notificación del auto de apertura del proceso de responsabilidad fiscal.",
      D: "A partir del momento en que se profiere el Auto de Imputación de cargos."
    },
    RespuestaCorrecta: "C",
    justificacion: "El artículo 32 de la Ley 610 de 2000 consagra literalmente que 'El investigado podrá controvertir las pruebas a partir de la exposición espontánea en la indagación preliminar, o a partir de la notificación del auto de apertura del proceso de responsabilidad fiscal' [37]."
  },
  {
    id: 67,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Proceso de Responsabilidad Fiscal (Ley 610 - Nulidades)",
    dimension: "Análisis",
    caso: "El abogado de un gestor fiscal detecta una grave violación al debido proceso (vulneración del derecho de defensa) originada en la etapa de imputación, pero el proceso ya se encuentra en la fase final, al Despacho para dictar fallo definitivo.",
    enunciado: "Conforme al artículo 38 de la Ley 610 de 2000, ¿es procesalmente oportuno proponer la nulidad en este momento?",
    opciones: {
      A: "Sí, podrán proponerse causales de nulidad hasta antes de proferirse el fallo definitivo.",
      B: "No, las nulidades solo pueden proponerse dentro de los cinco (5) días siguientes al auto de apertura.",
      C: "No, porque precluyó la etapa probatoria; deberá alegarlo ante la jurisdicción contencioso-administrativa.",
      D: "Sí, pero solo si el fallo resulta condenatorio."
    },
    RespuestaCorrecta: "A",
    justificacion: "El artículo 38 de la Ley 610 de 2000 (modificado en su inciso por el Decreto 403 de 2020) determina sobre el término para proponer nulidades: 'Podrán proponerse causales de nulidad hasta antes de proferirse el fallo definitivo' [38]."
  },
  {
    id: 68,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Proceso de Responsabilidad Fiscal (Ley 610 - Boletín)",
    dimension: "Recuerdo",
    caso: "Tras agotar todas las instancias, la CGR profiere un fallo con responsabilidad fiscal contra un exgerente. El fallo queda en firme y debidamente ejecutoriado, pero el exgerente se niega a pagar la obligación indemnizatoria.",
    enunciado: "Según el artículo 60 de la Ley 610 de 2000, ¿qué consecuencia legal y administrativa inmediata acarrea esta situación para el responsable fiscal frente al control público?",
    opciones: {
      A: "La cancelación de todos sus pasaportes y visas por orden de la CGR.",
      B: "La inclusión trimestral de su nombre en el Boletín de Responsables Fiscales de la CGR, lo cual genera inhabilidad para contratar con el Estado y ejercer cargos públicos.",
      C: "La condena a pena privativa de la libertad no menor a tres años.",
      D: "El embargo permanente e imprescriptible de sus pensiones alimenticias."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 60 de la Ley 610 de 2000 dispone que la CGR publicará con periodicidad trimestral un boletín que contendrá los nombres de las personas naturales o jurídicas a quienes se les haya dictado fallo con responsabilidad fiscal en firme y ejecutoriado y no hayan satisfecho la obligación [39]."
  },
  {
    id: 69,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Probatorio (CGP - Dictamen Pericial)",
    dimension: "Aplicación",
    caso: "En un PRF, la defensa aporta el dictamen de un perito contable externo. En el documento, el perito anota sus conclusiones, pero omite por completo informar o explicar si su método de cálculo contable difiere del estándar avalado por la Junta Central de Contadores para ese tipo de auditorías.",
    enunciado: "Según el Artículo 226 del CGP, ¿qué exigencia normativa ineludible incumplió el perito en la presentación de su dictamen?",
    opciones: {
      A: "Omitió solicitarle permiso al Juez para emitir el documento.",
      B: "Incumplió el deber de declarar si los métodos efectuados son diferentes respecto de los que utiliza en el ejercicio regular de su profesión y, de ser así, explicar la justificación de la variación.",
      C: "Omitió autenticar el dictamen en una notaría pública.",
      D: "Omitió el cobro de sus honorarios profesionales en el cuerpo del texto."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 226 del CGP (Contenido del dictamen), numeral 9, obliga al perito a 'Declarar si los exámenes, métodos, experimentos e investigaciones efectuados son diferentes respecto de aquellos que utiliza en el ejercicio regular de su profesión u oficio. En caso de que sea diferente, deberá explicar la justificación de la variación' [40]."
  },
  {
    id: 70,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Estatuto Anticorrupción (Ley 1474 - Proceso Verbal)",
    dimension: "Análisis",
    caso: "En la audiencia de descargos de un Procedimiento Verbal de Responsabilidad Fiscal, el investigado solicita la práctica de tres testimonios. El Director del proceso, al analizar la solicitud in situ, considera que dichas pruebas son totalmente inconducentes para el esclarecimiento del daño.",
    enunciado: "Según las reglas del proceso verbal (Art. 100 Ley 1474 de 2011), ¿cómo debe proceder el director del proceso para negar estas pruebas sin viciar la actuación?",
    opciones: {
      A: "Negarlas mediante simple silencio administrativo a lo largo de la audiencia.",
      B: "Negar su práctica profiriendo una decisión motivada en la misma audiencia (notificada en estrados).",
      C: "Suspender la audiencia por 15 días hábiles para redactar un acto administrativo complejo y publicarlo en el periódico.",
      D: "Aceptar obligatoriamente los testimonios bajo el principio de favorabilidad procesal."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 100 de la Ley 1474 de 2011 regula las audiencias en el procedimiento verbal, dictando que 'La negativa a decretar y practicar pruebas, por inconducentes, impertinentes o superfluas, debe ser motivada' y, dadas las características de oralidad, esto se decide y notifica en la respectiva audiencia [41]."
  },
  {
    id: 71,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Contratación Estatal (Ley 80 - Liquidación de Contratos)",
    dimension: "Comprensión",
    caso: "Un contrato de suministro de raciones alimentarias escolares, que se prolongó por un año lectivo (tracto sucesivo), ha finalizado su plazo de ejecución. El supervisor y el contratista se reúnen para elaborar y firmar el Acta de Liquidación Bilateral.",
    enunciado: "Según el artículo 60 de la Ley 80 de 1993, ¿qué contenido o efecto jurídico esencial debe quedar plasmado en dicha acta de liquidación?",
    opciones: {
      A: "La prórroga automática del contrato por un año adicional.",
      B: "Los acuerdos, conciliaciones y transacciones a que llegaren las partes para poner fin a las divergencias presentadas y poder declararse a paz y salvo.",
      C: "Las multas disciplinarias impuestas al interventor del proyecto.",
      D: "La declaratoria de Urgencia Manifiesta para pagar los saldos pendientes."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 60 de la Ley 80 de 1993 ordena que en los contratos de tracto sucesivo que requieren liquidación, 'En el acta de liquidación constarán los acuerdos, conciliaciones y transacciones a que llegaren las partes para poner fin a las divergencias presentadas y poder declararse a paz y salvo' [42]."
  },
  {
    id: 72,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Contratación Estatal (Decreto 1082 - Menor Cuantía)",
    dimension: "Procedimental",
    caso: "Una entidad estatal apertura un proceso de Selección Abreviada de Menor Cuantía. Vencido el término de tres (3) días hábiles, se constata que se recibieron veinte (20) manifestaciones formales de interés para participar en el proceso.",
    enunciado: "De acuerdo con las reglas de esta modalidad en el Decreto 1082 de 2015, ¿qué procedimiento facultativo tiene la entidad para limitar el número de oferentes con quienes continuará el proceso?",
    opciones: {
      A: "Puede seleccionar a los primeros 10 que llegaron por derecho de turno.",
      B: "Puede hacer un sorteo público (si lo estableció en los pliegos) para seleccionar un máximo de diez (10) interesados con quienes continuará el Proceso de Contratación.",
      C: "Debe obligatoriamente declarar desierto el proceso por exceso de oferentes.",
      D: "Debe transferir el proceso a Licitación Pública debido al alto volumen de interesados."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 2.2.1.2.1.2.20 del Decreto 1082 de 2015 dicta sobre la selección abreviada de menor cuantía que 'Si la Entidad Estatal recibe más de diez (10) manifestaciones de interés puede continuar el proceso o hacer un sorteo para seleccionar máximo diez (10) interesados con quienes continuará el Proceso' [43]."
  },
  {
    id: 73,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Régimen Disciplinario (Ley 1952 - Cierre de Investigación)",
    dimension: "Procedimental",
    caso: "En una investigación disciplinaria contra un auditor de la CGR, el funcionario investigador ha recaudado todas las pruebas ordenadas y dicta un auto de sustanciación declarando 'Cerrada la investigación'.",
    enunciado: "Conforme al Código General Disciplinario (Ley 1952 / Ley 2094), ¿cuál es el paso procesal inmediatamente siguiente que debe ordenar dicho auto para garantizar la defensa?",
    opciones: {
      A: "Ordenar la destitución fulminante del servidor público.",
      B: "Correr traslado por el término de diez (10) días para que los sujetos procesales puedan presentar alegatos previos a la evaluación de la investigación.",
      C: "Remitir el expediente de inmediato a la Fiscalía para revisión penal.",
      D: "Archivar definitivamente el caso por prescripción presunta."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 220 de la Ley 1952 de 2019 (Alegatos precalificatorios) indica: '...el funcionario de conocimiento, mediante decisión de sustanciación declarará cerrada la investigación y ordenará correr traslado por el término de diez (10) días para que los sujetos procesales puedan presentar alegatos previos a la evaluación' [44]."
  },
  {
    id: 74,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Contratación Estatal (Capacidad Residual)",
    dimension: "Aplicación",
    caso: "Usted revisa los requisitos habilitantes de un proponente en una Licitación de Obra Pública. El presupuesto oficial estimado de la entidad es de $500 millones y los pliegos contemplan otorgar un anticipo de $100 millones.",
    enunciado: "Según la fórmula establecida en el Decreto 1082 de 2015, ¿cuál será la Capacidad Residual del Proceso de Contratación exigida para este caso (asumiendo un plazo de ejecución menor a 12 meses)?",
    opciones: {
      A: "$600 millones.",
      B: "$500 millones.",
      C: "$400 millones.",
      D: "$100 millones."
    },
    RespuestaCorrecta: "C",
    justificacion: "El artículo 2.2.1.1.1.6.2 del Decreto 1082 de 2015 establece textualmente la fórmula: 'Capacidad Residual del Proceso de Contratación = Presupuesto oficial estimado - Anticipo'. Por lo tanto, $500 millones (Presupuesto) - $100 millones (Anticipo) = $400 millones [45]."
  },
  {
    id: 75,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Administrativo (CPACA - Peticiones entre autoridades)",
    dimension: "Recuerdo",
    caso: "El Director de Investigaciones Fiscales de la CGR le oficia un requerimiento de documentos y expedientes directamente al gerente del Hospital Departamental (otra autoridad del Estado), necesario para fundamentar un proceso auditor en curso.",
    enunciado: "Según el Artículo 30 de la Ley 1437 de 2011 (Sustituido por Ley 1755), ¿qué término perentorio tiene el gerente del hospital para resolver y remitir la información a la CGR?",
    opciones: {
      A: "Treinta (30) días hábiles por su complejidad institucional.",
      B: "Quince (15) días hábiles, como regla general para todos.",
      C: "Un término no mayor de diez (10) días.",
      D: "Cinco (5) días por ser un requerimiento de un órgano de control."
    },
    RespuestaCorrecta: "C",
    justificacion: "El artículo 30 de la Ley 1755 de 2015 (Peticiones entre autoridades) estipula de forma explícita que 'Cuando una autoridad formule una petición de información o de documentos a otra, esta deberá resolverla en un término no mayor de diez (10) días' [46]."
  },
  {
    id: 76,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Gestión Documental (AGN - Eliminación de Documentos)",
    dimension: "Análisis",
    caso: "La CGR va a proceder con la eliminación de 500 cajas de documentos administrativos que, según su TRD, cumplieron su ciclo vital y carecen de valor secundario. Antes de triturarlos, publican en su sitio web el inventario documental de lo que será eliminado. Varios ciudadanos y veedores envían observaciones oponiéndose a la destrucción.",
    enunciado: "De acuerdo con el Acuerdo 001 de 2024 del AGN, si el sujeto obligado recibe observaciones ciudadanas argumentando valor histórico, ¿qué acción debe ejecutar respecto al proceso de eliminación?",
    opciones: {
      A: "Omitir las observaciones si no vienen respaldadas por un juez de la República.",
      B: "Proceder con la eliminación acelerada antes de que se inicie una acción de tutela.",
      C: "Tendrá 30 días hábiles para solicitar concepto técnico al Archivo General de la Nación (o Consejo Territorial) sobre la pertinencia de suspender el proceso, remitiéndoles copia de las observaciones.",
      D: "Entregar los documentos originales a los ciudadanos que se opusieron."
    },
    RespuestaCorrecta: "C",
    justificacion: "El artículo 4.5.5, numeral 3, del Acuerdo 001 de 2024, determina que si el sujeto recibe observaciones directas de ciudadanos sobre un proceso de eliminación, 'contará con treinta (30) días hábiles para solicitar concepto técnico a los Consejos Territoriales... o al AGN sobre la pertinencia de suspender el proceso de eliminación' [47]."
  },
  {
    id: 77,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Estatuto Anticorrupción (Inhabilidades)",
    dimension: "Aplicación",
    caso: "Una empresa constructora presenta su oferta para un contrato de interventoría. Al revisar su certificado de Cámara de Comercio y el RUP, se evidencia que ha sido objeto de la imposición en firme de seis (6) multas por incumplimiento en diferentes contratos con alcaldías municipales ocurridas durante los últimos dos años.",
    enunciado: "Según el Artículo 90 de la Ley 1474 de 2011, ¿qué consecuencia jurídica se deriva de estos antecedentes para la empresa?",
    opciones: {
      A: "Ninguna, ya que las multas fueron con alcaldías locales y no con el orden nacional.",
      B: "Queda inhabilitada temporalmente por incumplimiento reiterado para participar en el proceso de selección.",
      C: "Puede participar, pero se le restan 50 puntos en la calificación final de la oferta.",
      D: "Se le debe exigir una póliza de garantía por el 200% del valor del contrato."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 90 de la Ley 1474 (Inhabilidad por incumplimiento reiterado) establece textualmente que quedará inhabilitado el contratista que incurra en: 'Haber sido objeto de imposición de cinco (5) o más multas durante la ejecución de uno o varios contratos, con una o varias entidades estatales, durante los últimos tres (3) años' [48]."
  },
  {
    id: 78,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Probatorio (CGP - Práctica de Interrogatorio)",
    dimension: "Recuerdo",
    caso: "En la audiencia de versión libre dentro de un PRF, el apoderado del investigado le solicita al funcionario de la CGR permiso para someter a interrogatorio a los testigos de cargo. El funcionario accede.",
    enunciado: "De acuerdo con el Artículo 202 del Código General del Proceso (CGP), ¿cuál es el límite numérico de preguntas que el apoderado puede formular en su interrogatorio de parte?",
    opciones: {
      A: "Un máximo de diez (10) preguntas.",
      B: "El interrogatorio no podrá exceder de veinte (20) preguntas, pero el juez/funcionario podrá adicionarlo con las que estime convenientes.",
      C: "Un máximo de cincuenta (50) preguntas.",
      D: "No existe límite numérico en el derecho colombiano."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 202 del CGP (Requisitos del interrogatorio) establece como regla precisa que 'El interrogatorio no podrá exceder de veinte (20) preguntas, pero el juez podrá adicionarlo con las que estime convenientes' [49]."
  },
  {
    id: 79,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "PQRS (Desistimiento tácito - Ley 1755)",
    dimension: "Aplicación",
    caso: "La oficina de quejas recibe una solicitud ciudadana inconexa y sin firmas. El día 5 del mes, la oficina le envía un requerimiento formal al ciudadano pidiéndole que aclare y complete la información, pero transcurre más de un (1) mes sin recibir ninguna respuesta o subsanación de su parte.",
    enunciado: "De acuerdo con el artículo 17 de la Ley 1437 (sustituido por Ley 1755), ¿qué actuación procede administrativamente a continuación?",
    opciones: {
      A: "Contestar de fondo usando inferencias o presunciones sobre la voluntad del ciudadano.",
      B: "Decretar el desistimiento y el archivo de la petición mediante acto administrativo motivado.",
      C: "Suspender el término indefinidamente hasta que el ciudadano aparezca.",
      D: "Reportar al ciudadano a las centrales de riesgo por desgaste de la administración pública."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 17 de la Ley 1755 de 2015 sobre Peticiones incompletas dicta: 'Transcurrido el término de un (1) mes desde la fecha del requerimiento, sin que el peticionario presente la información o documentos... se entenderá que ha desistido de la petición... [se] decretará el desistimiento y el archivo de la petición' [50]."
  },
  {
    id: 80,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Control Fiscal (Decreto 403 / Intervención)",
    dimension: "Análisis",
    caso: "El Agente Interventor designado por la CGR para intervenir una contraloría departamental ineficiente presenta su informe final al vencimiento de los 6 meses de plazo inicial, recomendando que se necesita más tiempo para corregir el desgreño administrativo hallado.",
    enunciado: "Según el Artículo 43 del Decreto 403 de 2020, ¿qué plazo tiene el Contralor General de la República para decidir sobre la prórroga de esta intervención una vez recibido el informe?",
    opciones: {
      A: "Dentro de los diez (10) días siguientes al recibo del informe y antes de la terminación del plazo.",
      B: "Dentro del mes siguiente a la radicación en el Congreso.",
      C: "Dos (2) días hábiles prorrogables.",
      D: "La intervención no admite prórrogas legales bajo ninguna circunstancia."
    },
    RespuestaCorrecta: "A",
    justificacion: "El artículo 43 del Decreto 403 de 2020 estipula claramente: 'Dentro de los diez (10) días siguientes al recibo del informe presentado por el Agente interventor y antes de la terminación del plazo de intervención, el Contralor General de la República decidirá sobre su prórroga' [51]."
  },
  {
    id: 81,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Ley de Transparencia (Inventarios de Información)",
    dimension: "Recuerdo",
    caso: "Para dar cumplimiento al modelo de gobierno abierto y a la Ley 1712 de 2014, el área de sistemas y archivo consolida la lista detallada de los documentos, contratos e informes institucionales que por motivos de defensa nacional no pueden publicarse libremente.",
    enunciado: "Según el artículo 40 del Decreto 103 de 2015, ¿qué nombre recibe el instrumento que publica las razones y detalles de los documentos que se exceptúan del acceso ciudadano?",
    opciones: {
      A: "Esquema de Publicación Institucional.",
      B: "Cuadro de Clasificación Documental CGR.",
      C: "Índice de Información Clasificada y Reservada.",
      D: "Tabla de Retención Criptográfica."
    },
    RespuestaCorrecta: "C",
    justificacion: "El artículo 40 del Decreto 103 de 2015 se titula 'Contenido del índice de Información Clasificada y Reservada', definiendo este como el instrumento normativo (inventario) donde se registran y justifican los documentos protegidos contra la divulgación general bajo la Ley de Transparencia [52]."
  },
  {
    id: 82,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Código General Disciplinario (Deberes)",
    dimension: "Procedimental",
    caso: "El área de infraestructura de la CGR adelanta diversos procesos contractuales. Algunos se adjudican a proponentes seleccionados y otros se declaran desiertos por falta de requisitos o proponentes. Un periodista reclama que la CGR no difunde los resultados de dichos procesos.",
    enunciado: "Según el artículo 38, numeral 27 de la Ley 1952 de 2019, ¿de qué forma específica y obligatoria debe la entidad cumplir con su deber de informar a la ciudadanía sobre estos procesos?",
    opciones: {
      A: "Enviando correos masivos diarios a la base de datos de todos los proveedores registrados en Cámara de Comercio.",
      B: "Publicando en sitio visible de la dependencia y en la página web, una vez por mes, en lenguaje sencillo, una lista de las licitaciones declaradas desiertas y de los contratos adjudicados.",
      C: "Publicando exclusivamente los contratos que superen la licitación pública en medios televisivos.",
      D: "El Estado tiene reserva legal sobre las licitaciones desiertas para proteger la imagen institucional."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Numeral 27 del Artículo 38 del CGD consagra como deber ineludible: 'Publicar en las dependencias... en sitio visible, y en la página web, una vez por mes, en lenguaje sencillo y accesible al ciudadano común, una lista de las licitaciones declaradas desiertas y de los contratos adjudicados...' [53]."
  },
  {
    id: 83,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Probatorio (CGP - Despachos Comisorios)",
    dimension: "Análisis",
    caso: "Un Contralor Provincial en Boyacá requiere tomar declaración a un testigo que reside en Cundinamarca y solicita mediante 'Despacho Comisorio' al Juez o autoridad local de Cundinamarca que practique dicha diligencia probatoria por él. Para facilitar el trabajo del juez comisionado, el secretario del Contralor envía por correo certificado el expediente físico original.",
    enunciado: "A la luz del Artículo 39 del Código General del Proceso, ¿fue correcta la actuación del secretario al remitir el expediente original?",
    opciones: {
      A: "Sí, es correcto porque garantiza la autenticidad probatoria en el despacho comisorio.",
      B: "No, la actuación vulneró la ley, la cual dispone expresamente que en ningún caso se remitirá al comisionado el expediente original; debe enviarse una reproducción o copia.",
      C: "Sí, siempre y cuando se levante un acta de entrega y se asegure la carga con una póliza.",
      D: "No, los despachos comisorios solo proceden de forma digital a través de correo electrónico."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Artículo 39 del CGP que regula el otorgamiento de la comisión dicta: 'El despacho que se libre llevará una reproducción del contenido de aquella... y de las demás que soliciten las partes... En ningún caso se remitirá al comisionado el expediente original' [54]."
  },
  {
    id: 84,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Contratación Estatal (Decreto 1082 - Desempate Mipyme)",
    dimension: "Aplicación",
    caso: "En una Licitación de suministros, se presenta un empate en el primer lugar entre dos proponentes. Uno de ellos es un 'Consorcio' conformado por una Gran Empresa (80%) y una Microempresa 'Mipyme' (20%). El Consorcio exige ganar el desempate invocando su composición plural con la Mipyme.",
    enunciado: "Según el Decreto 1082 de 2015 (y sus modificaciones de inclusión, ej. Ley 2069/D.1860), ¿cumple este Consorcio el requisito para beneficiarse del factor de desempate por ser Mipyme?",
    opciones: {
      A: "Sí, la sola presencia de una Mipyme en cualquier porcentaje otorga el beneficio absoluto.",
      B: "No, para que el proponente plural se beneficie de la condición Mipyme, la participación de esta(s) debe ser de por lo menos el veinticinco por ciento (25%).",
      C: "No, los consorcios no tienen derecho a factores de desempate, solo las promesas de sociedad.",
      D: "Sí, siempre y cuando la Mipyme sea la representante legal del consorcio."
    },
    RespuestaCorrecta: "B",
    justificacion: "El artículo 2.2.1.2.4.2.14 (Numeral 10.1 y similares normativas de fomento Mipyme del D.1082) señala que cuando la oferta es presentada por un proponente plural, se preferirá siempre que: 'Esté conformado por al menos una Mipyme... que tenga una participación de por lo menos el veinticinco por ciento (25%) en el proponente plural' [55]."
  },
  {
    id: 85,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Ofimática (Excel - Funciones y Errores)",
    dimension: "Análisis",
    caso: "En un reporte de liquidación de auditorías, usted usa la función BUSCARV para cruzar los NITs de una matriz a otra. Si un NIT de la lista de búsqueda no se encuentra en la base de datos principal, Excel arroja visualmente el error '#N/D' o '#N/A', lo cual ensucia el reporte gerencial que debe imprimir.",
    enunciado: "¿Qué función anidada le permite interceptar ese error específico para que, en caso de no hallar el dato, la celda quede en blanco o muestre un texto como 'No Existe' en lugar del error del sistema?",
    opciones: {
      A: "La función CONCATENAR().",
      B: "La función CONTAR.BLANCO().",
      C: "La función SI.ERROR().",
      D: "La función HALLAR()."
    },
    RespuestaCorrecta: "C",
    justificacion: "La función SI.ERROR() evalúa una expresión o fórmula (como BUSCARV). Si la fórmula resulta en un error de Excel (#N/A, #¡DIV/0!, etc.), devuelve el valor especificado por el usuario (ej. un espacio en blanco '', o un texto 'No existe'); de lo contrario devuelve el resultado correcto de la fórmula [56]."
  },
  {
    id: 86,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Gestión Documental (AGN - Reconstrucción de expedientes)",
    dimension: "Procedimental",
    caso: "Usted es el custodio de un archivo de procesos fiscales. Tras una emergencia (inundación del depósito), se evidencia la pérdida física total de cinco expedientes de la Unidad de Cobro Coactivo. Inmediatamente usted reporta el siniestro a sus superiores.",
    enunciado: "De acuerdo con el Acuerdo 001 de 2024, ¿cuál es el paso técnico-archivístico que debe realizar a continuación para iniciar la reconstrucción?",
    opciones: {
      A: "Sancionar disciplinariamente al técnico encargado de la bodega.",
      B: "Declarar mediante acta el archivo definitivo y absolución del cobro de esos expedientes.",
      C: "Proceder a verificar los instrumentos de consulta y registro (ej. inventarios, FUID, bases de datos) con los que cuente la entidad para determinar exactamente qué documentos integraban los expedientes afectados.",
      D: "Fotocopiar cinco expedientes similares y cambiarles la carátula para suplir el volumen físico."
    },
    RespuestaCorrecta: "C",
    justificacion: "El artículo 9.3.3 del Acuerdo 001 de 2024 dicta: 'Determinación de la pérdida... se debe proceder a verificar los instrumentos de consulta y registro con los que cuente la entidad responsable de la custodia, para determinar los documentos que formaban parte del expediente' [57]."
  },
  {
    id: 87,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Conceptos Básicos de Control Fiscal (Banco de Prácticas)",
    dimension: "Comprensión",
    caso: "Durante el ciclo de capacitación en el SINACOF, a los nuevos auditores se les instruye sobre el repositorio y análisis de datos misionales diseñado para fortalecer el control cualitativo en la vigilancia del recurso público.",
    enunciado: "Según el Artículo 74 del Decreto 403 de 2020, ¿qué es el 'Banco de prácticas' y cuál es su objetivo institucional?",
    opciones: {
      A: "Es una cuenta fiduciaria donde la CGR guarda los fondos recuperados de los embargos.",
      B: "Es el conjunto de firmas de abogados avaladas para representar a los auditores en juicios penales.",
      C: "Es un repositorio de datos e información sobre malas y buenas prácticas de gestión fiscal, utilizado para evaluar la gestión y los resultados de los sujetos de control a nivel nacional y territorial.",
      D: "Es el simulador de capacitación de la Universidad Nacional."
    },
    RespuestaCorrecta: "C",
    justificacion: "El artículo 74 del D. 403 define explícitamente: 'La Contraloría General de la República conformará un banco de prácticas de gestión fiscal, integrado por datos e información sobre malas y buenas prácticas, el cual será utilizado para evaluar la gestión y los resultados individuales o agregados de los sujetos de control' [58]."
  },
  {
    id: 88,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Derecho Probatorio (CGP - Acumulación de procesos)",
    dimension: "Análisis",
    caso: "En un Juzgado (o en un Despacho Fiscal que aplique el CGP por remisión) existen dos procesos declarativos en curso iniciados por diferentes demandantes pero contra el mismo demandado, versando sobre los mismos hechos patrimoniales. Las partes piden que se acumulen para evitar fallos contradictorios.",
    enunciado: "Conforme al Artículo 148 del Código General del Proceso, ¿hasta qué límite o etapa procesal exacta es procedente decretar esta acumulación de procesos declarativos?",
    opciones: {
      A: "Hasta antes de proferirse el fallo definitivo de primera instancia.",
      B: "Hasta la etapa de los alegatos de conclusión exclusivamente.",
      C: "Hasta antes de señalarse fecha y hora para la audiencia inicial.",
      D: "Únicamente durante los primeros 5 días posteriores a la notificación de la demanda."
    },
    RespuestaCorrecta: "C",
    justificacion: "El Artículo 148 del CGP (Reglas de acumulación, Numeral 3: Disposiciones comunes) determina taxativamente que 'Las acumulaciones en los procesos declarativos procederán hasta antes de señalarse fecha y hora para la audiencia inicial' [59]."
  },
  {
    id: 89,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Estatuto Anticorrupción / CGP (Decisiones Probatorias)",
    dimension: "Aplicación",
    caso: "En un procedimiento fiscal verbal (Ley 1474), el auditor decide no acceder a la práctica de una inspección técnica solicitada por la parte investigada, alegando verbalmente: 'No la decreto por ser inútil a mis fines', pero sin entregar ningún soporte argumentativo fáctico o normativo.",
    enunciado: "¿Qué requisito legal insoslayable está violando el funcionario al denegar la prueba de esa manera?",
    opciones: {
      A: "La negativa a decretar y practicar pruebas, por inconducentes, impertinentes o superfluas, debe ser jurídicamente 'motivada' garantizando el debido proceso.",
      B: "El deber de consultar previamente a la Procuraduría antes de negar pruebas.",
      C: "La obligación de condenar en costas procesales a quien solicita pruebas inútiles.",
      D: "No viola nada; la facultad discrecional del director del proceso le permite negar pruebas de plano sin justificación."
    },
    RespuestaCorrecta: "A",
    justificacion: "El artículo 100 de la Ley 1474 de 2011 (así como el 168 del CGP) establecen rigurosamente que la negativa a decretar pruebas no es caprichosa: 'La negativa a decretar y practicar pruebas, por inconducentes, impertinentes o superfluas, debe ser motivada' (es decir, explicar las razones jurídicas y fácticas del rechazo) [60]."
  },
  {
    id: 90,
    type: "especifica",
    simulacro: "Simulacro 1",
    competencia: "Ofimática (Excel - Fórmulas de Subtotales)",
    dimension: "Recuerdo",
    caso: "Al revisar el libro 'Financiera.xlsx', nota que el auditor usó en la celda A20 la siguiente fórmula: =SUBTOTALES(9; A1:A19). El auditor argumenta que usa esa función en vez de la tradicional =SUMA() porque los datos tienen aplicados varios filtros (Slicers) en las cabeceras.",
    enunciado: "¿Qué operación matemática ordena realizar el parámetro '9' dentro de esta función específica en Excel?",
    opciones: {
      A: "Ejecutar un PROMEDIO sobre los datos no filtrados.",
      B: "Contar (CONTAR.SI) la cantidad de celdas numéricas visibles.",
      C: "Mostrar el valor MÁXIMO (MAX) de la matriz.",
      D: "Realizar una SUMA ignorando los valores de las filas que estén ocultas por el filtro."
    },
    RespuestaCorrecta: "D",
    justificacion: "En la función de Excel =SUBTOTALES(nº_de_función; referencia), el número 9 es el código estándar para la función 'SUMA' (Tabla 15 del manual de Excel). Su ventaja es que solo calcula sobre los datos visibles (filtrados), descartando automáticamente del cálculo las filas ocultas, lo cual no hace la función SUMA básica [2]."
  },

  // --- COMPORTAMENTALES (91-130) ---
  {
    id: 91,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Integridad Institucional",
    dimension: "Avanzado",
    caso: "En una auditoría, descubre un vacío procedimental que permite a los sujetos de control evadir reportes financieros sin romper explícitamente la ley. Su supervisor sugiere ignorarlo porque \"no es ilegal\".",
    enunciado: "¿Cómo actúa frente a este riesgo ético y procedimental?",
    opciones: {
      A: "Aplica la norma tal como está y realiza su auditoría con honestidad, reportando únicamente lo que estrictamente exige su manual de funciones.",
      B: "Discute el vacío con su equipo cercano y los insta a tener cuidado extra al revisar los documentos de ese gestor fiscal en particular.",
      C: "Promueve un espacio de diálogo organizacional, gestiona medidas preventivas y propone una actualización normativa para blindar a la Entidad frente a este riesgo."
    },
    RespuestaCorrecta: "C",
    justificacion: "El nivel avanzado exige promover prácticas de transparencia, ser un referente y gestionar medidas preventivas a nivel organizacional. La 'A' es Básico (enfoque individual) y la 'B' es Intermedio (enfoque en el equipo). [1]"
  },
  {
    id: 92,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Integridad Institucional",
    dimension: "Avanzado",
    caso: "Un contratista insiste en enviar obsequios a la oficina \"como muestra de agradecimiento\". Algunos compañeros consideran que, al ser de bajo valor, no hay problema en aceptarlos.",
    enunciado: "¿Qué comportamiento adopta usted ante esta situación?",
    opciones: {
      A: "Les aconseja a sus compañeros que no los acepten para evitar malentendidos que afecten el clima y la imagen del grupo de trabajo.",
      B: "Interviene orientando sobre las prohibiciones éticas, rechaza los obsequios, y lidera en el área una campaña preventiva sobre conflictos de interés y transparencia.",
      C: "Se abstiene de recibir el obsequio cumpliendo con su deber individual y ético, dejando que cada compañero asuma su propia responsabilidad."
    },
    RespuestaCorrecta: "B",
    justificacion: "Liderar campañas y orientar el comportamiento ético de toda el área corresponde al nivel Avanzado (referente organizacional). [2]"
  },
  {
    id: 93,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Integridad Institucional",
    dimension: "Avanzado",
    caso: "Usted nota que un compañero utiliza información confidencial de la CGR para asesorar informalmente a un amigo suyo que es contratista del Estado.",
    enunciado: "Frente a este comportamiento, usted decide:",
    opciones: {
      A: "Denunciar el hecho ante las instancias de control interno y proponer a la dirección reforzar los protocolos de confidencialidad y ética del área.",
      B: "Hablar con su compañero para que deje de hacerlo, advirtiéndole que esa conducta afecta el clima ético del equipo.",
      C: "Mantener intacta su propia honestidad absteniéndose de compartir información con ese compañero."
    },
    RespuestaCorrecta: "A",
    justificacion: "El nivel avanzado denuncia, gestiona el riesgo y propone fortalecimiento ético a nivel entidad. [3]"
  },
  {
    id: 94,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Integridad Institucional",
    dimension: "Avanzado",
    caso: "Durante el empalme con un nuevo funcionario, nota que él desconoce las políticas de prevención del daño antijurídico y ética pública.",
    enunciado: "¿Cuál es su proceder frente al nuevo compañero?",
    opciones: {
      A: "Le entrega los manuales físicos para que él los lea en su tiempo libre y cumpla con su responsabilidad.",
      B: "Lo incluye en el grupo de trabajo y le explica brevemente cómo se manejan esos temas en el equipo.",
      C: "Asume un rol de mentor, transfiriendo activamente los valores del servicio público y promoviendo su apropiación como referente de integridad."
    },
    RespuestaCorrecta: "C",
    justificacion: "El nivel avanzado se erige como \"modelo de conducta a seguir\" que promueve activamente el comportamiento ético en otros. [4]"
  },
  {
    id: 95,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Integridad Institucional",
    dimension: "Avanzado",
    caso: "El equipo está bajo gran presión política externa para archivar rápidamente una indagación fiscal que involucra a un alto funcionario.",
    enunciado: "¿De qué manera garantiza la integridad en este escenario?",
    opciones: {
      A: "Rechaza la presión individualmente y continúa su labor de sustanciación con rectitud.",
      B: "Promueve el diálogo con su equipo para mantener un ambiente de trabajo honesto pese a la presión.",
      C: "Mantiene su criterio técnico inamovible, eleva la situación a las instancias superiores y propone estrategias institucionales para blindar la independencia de la auditoría."
    },
    RespuestaCorrecta: "C",
    justificacion: "El nivel avanzado aborda el problema sistémicamente, protegiendo la misión y blindando el proceso a nivel institucional. [5]"
  },
  {
    id: 96,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Orientación al Logro",
    dimension: "Avanzado",
    caso: "La meta anual de descongestión de expedientes aumentó un 40%, pero el equipo cuenta con los mismos recursos limitados y sistemas lentos.",
    enunciado: "¿De qué manera asume usted este nuevo desafío?",
    opciones: {
      A: "Revisa los recursos disponibles y propone indicadores para que el equipo pueda evaluar mensualmente cómo va el progreso.",
      B: "Implementa métodos analíticos nuevos y herramientas TIC que transforman el proceso, buscando superar los estándares y mitigando los riesgos operativos.",
      C: "Muestra compromiso y trabaja horas extra para cumplir fielmente con la cuota aumentada que le corresponde."
    },
    RespuestaCorrecta: "B",
    justificacion: "El nivel avanzado de Orientación al Logro implica \"implementar métodos encaminados a superar estándares\" e \"identificar riesgos\". [6]"
  },
  {
    id: 97,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Orientación al Logro",
    dimension: "Avanzado",
    caso: "Un proyecto de innovación tecnológica en el cual usted participa se encuentra estancado por barreras burocráticas internas.",
    enunciado: "¿Cómo orienta su comportamiento frente a este obstáculo?",
    opciones: {
      A: "Interviene proponiendo mejoras radicales en el flujo de trabajo, articulando a las áreas involucradas para destrabar el proceso y superar las metas iniciales del proyecto.",
      B: "Supera las barreras que están bajo su control directo, mostrando persistencia en sus tareas individuales.",
      C: "Define nuevas acciones e indicadores dentro de su equipo para intentar avanzar con los recursos que sí tienen aprobados."
    },
    RespuestaCorrecta: "A",
    justificacion: "El nivel avanzado actúa como referente, superando estándares y mejorando continuamente la forma de realizar actividades de impacto. [7]"
  },
  {
    id: 98,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Orientación al Logro",
    dimension: "Avanzado",
    caso: "A final de mes, nota que los reportes de calidad de los fallos proyectados están un 10% por debajo del estándar de excelencia exigido por la Contraloría.",
    enunciado: "¿Cuál es su respuesta ante este indicador?",
    opciones: {
      A: "Trabaja con mayor empeño en sus propios proyectos para asegurarse de que sus fallos no tengan errores.",
      B: "Diseña e implementa una nueva plantilla de control de calidad preventiva que optimiza el proceso de toda el área y eleva el rendimiento general por encima del estándar.",
      C: "Habla con su equipo para reconocer el problema y definir indicadores de revisión cruzada entre compañeros."
    },
    RespuestaCorrecta: "B",
    justificacion: "Crear implementaciones sistémicas para \"superar expectativas establecidas\" refleja el máximo nivel de desarrollo de esta competencia. [8]"
  },
  {
    id: 99,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Orientación al Logro",
    dimension: "Avanzado",
    caso: "Un nuevo lineamiento le exige reducir el tiempo de respuesta de derechos de petición de 15 a 5 días hábiles, lo cual parece imposible.",
    enunciado: "¿Cómo enfrenta esta exigencia normativa?",
    opciones: {
      A: "Identifica los cuellos de botella, rediseña el proceso interno de recolección de firmas y supera las expectativas logrando respuestas en 4 días, sirviendo de referente.",
      B: "Define acciones concretas diarias y utiliza acertadamente los recursos disponibles para intentar acercarse lo más posible a los 5 días.",
      C: "Demuestra motivación y responde sus asignaciones lo más rápido que su capacidad individual le permite."
    },
    RespuestaCorrecta: "A",
    justificacion: "El nivel avanzado no solo intenta cumplir, sino que innova el método y supera la meta fijada, convirtiéndose en modelo de gestión. [9]"
  },
  {
    id: 100,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Orientación al Logro",
    dimension: "Avanzado",
    caso: "Durante el seguimiento a un macroproyecto nacional, los datos recolectados no son suficientes para emitir un juicio definitivo sobre el detrimento.",
    enunciado: "¿Cuál es su curso de acción para lograr el objetivo?",
    opciones: {
      A: "Emite el informe con los datos que tiene a la mano, cumpliendo con la fecha límite de su tarea individual.",
      B: "Coordina con su grupo para solicitar otra prórroga justificada mientras evalúan el logro de la meta con los datos actuales.",
      C: "Gestiona proactivamente nuevas fuentes de información, diseña una estrategia de recolección alternativa y alcanza resultados de calidad que evitan el riesgo de un fallo inhibitorio."
    },
    RespuestaCorrecta: "C",
    justificacion: "El nivel avanzado \"identifica riesgos que podrían interferir en el logro de resultados y propone acciones para gestionarlos\" asegurando la calidad total. [10]"
  },
  {
    id: 101,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Orientación al Servicio",
    dimension: "Avanzado",
    caso: "Un líder comunitario presenta una queja compleja sobre una obra que requiere información de tres gerencias departamentales distintas.",
    enunciado: "¿Cómo gestiona la solicitud del ciudadano?",
    opciones: {
      A: "Asume la responsabilidad integral de la solución, articula a las tres gerencias para consolidar la información y se asegura proactivamente de la total satisfacción del ciudadano.",
      B: "Mantiene una actitud empática, le explica la estructura de la CGR y le ayuda a redactar las tres peticiones independientes para cada gerencia.",
      C: "Atiende al ciudadano con amabilidad, le entrega la información exclusiva de su gerencia y cumple el trámite formal de traslado por competencia."
    },
    RespuestaCorrecta: "A",
    justificacion: "El nivel Avanzado \"asume la responsabilidad directa o indirecta\" y va más allá (\"haciendo esfuerzos adicionales\") para garantizar la satisfacción del grupo de valor. [11]"
  },
  {
    id: 102,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Orientación al Servicio",
    dimension: "Avanzado",
    caso: "Ciudadanos de zonas rurales manifiestan que los fallos de responsabilidad fiscal son incomprensibles por su alto contenido técnico.",
    enunciado: "¿Qué acción toma frente a esta barrera de servicio?",
    opciones: {
      A: "Redacta sus próximas respuestas utilizando lenguaje sencillo para que quienes le escriben a usted entiendan mejor.",
      B: "Propone a su equipo revisar juntos los textos antes de enviarlos para hacerlos más amigables.",
      C: "Propone e impulsa un proyecto en la delegada para implementar \"Lenguaje Claro\" en todas las comunicaciones formales, impactando positivamente la atención a nivel institucional."
    },
    RespuestaCorrecta: "C",
    justificacion: "El nivel Avanzado propone \"acciones de mejora continua\" impactando a un gran volumen de clientes y promoviendo una cultura de servicio de alto alcance. [12]"
  },
  {
    id: 103,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Orientación al Servicio",
    dimension: "Avanzado",
    caso: "Una veeduría ciudadana solicita constantemente reuniones de seguimiento presenciales que interrumpen la labor auditora del equipo.",
    enunciado: "¿Cómo equilibra el servicio al ciudadano con sus metas operativas?",
    opciones: {
      A: "Los atiende cordialmente unos minutos y les pide que radiquen sus inquietudes por escrito por la ventanilla única.",
      B: "Diseña y les ofrece un mecanismo de seguimiento virtual (dashboard) de fácil acceso, que resuelve su necesidad de información en tiempo real y optimiza el tiempo de la Entidad.",
      C: "Mantiene una actitud empática y acuerda con el equipo turnarse para atenderlos cada vez que vengan."
    },
    RespuestaCorrecta: "B",
    justificacion: "Proveer alternativas innovadoras de solución que satisfagan al cliente y mejoren el proceso de la entidad es un comportamiento de nivel Avanzado. [13]"
  },
  {
    id: 104,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Orientación al Servicio",
    dimension: "Avanzado",
    caso: "Usted nota que la plataforma web para el registro de denuncias ciudadanas es confusa y genera que las personas abandonen el trámite.",
    enunciado: "¿Cómo orienta su actuar ante esta falencia?",
    opciones: {
      A: "Formula y eleva un proyecto de rediseño de usabilidad de la plataforma a la oficina de tecnología, haciendo seguimiento para que mejore la experiencia del usuario a nivel nacional.",
      B: "Participa en las encuestas internas indicando la falla y pide a su grupo de trabajo estar atentos a ayudar a los ciudadanos que llamen confundidos.",
      C: "Usa un lenguaje claro y amable para guiar paso a paso al ciudadano por teléfono cuando se comunique frustrado."
    },
    RespuestaCorrecta: "A",
    justificacion: "El nivel Avanzado \"sugiere e implementa acciones de mejora continua en la atención\". [14]"
  },
  {
    id: 105,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Orientación al Servicio",
    dimension: "Avanzado",
    caso: "Un ciudadano con discapacidad auditiva acude a su despacho para solicitar información sobre cómo intervenir en una audiencia fiscal.",
    enunciado: "Según el enfoque de servicio incluyente, ¿cómo atiende esta necesidad?",
    opciones: {
      A: "Le pide amablemente mediante señas básicas que vuelva con un acompañante que pueda interpretar.",
      B: "Implementa de inmediato herramientas visuales o escritas para entender su necesidad integralmente, y eleva la solicitud para que la Entidad incorpore protocolos de accesibilidad en las audiencias.",
      C: "Escucha empáticamente (leyendo sus escritos) y busca apoyo en un compañero que conozca algo de lenguaje de señas para salir del paso."
    },
    RespuestaCorrecta: "B",
    justificacion: "Asumir el esfuerzo adicional para resolver la situación inmediata y proponer mejoras organizacionales de inclusión (Avanzado). [15]"
  },
  {
    id: 106,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Conciencia de Equipo",
    dimension: "Avanzado",
    caso: "Su área (Responsabilidad Fiscal) requiere insumos urgentes del área de Cobro Coactivo. Ellos están retrasados y esto pone en riesgo el indicador de su propia gerencia.",
    enunciado: "¿Cómo actúa frente a la situación del otra área?",
    opciones: {
      A: "Gestiona la interdependencia, acercándose al área de Cobro Coactivo para establecer una mesa de trabajo conjunta y facilitar el flujo de la información, garantizando la meta institucional.",
      B: "Informa a su jefe sobre el retraso de la otra dependencia para que no castiguen los indicadores de su equipo, fomentando la comprensión interna.",
      C: "Entrega la parte que le corresponde de su trabajo a tiempo, demostrando actitud positiva y dejando constancia del retraso ajeno."
    },
    RespuestaCorrecta: "A",
    justificacion: "El nivel Avanzado en Conciencia de Equipo exige \"evaluar las relaciones de interdependencia\" y liderar \"acciones conjuntas a nivel organizacional\". [16]"
  },
  {
    id: 107,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Conciencia de Equipo",
    dimension: "Avanzado",
    caso: "Se crea un equipo multidisciplinario temporal con funcionarios de tres delegadas distintas para investigar un \"elefante blanco\". Las diferencias de enfoques generan choques iniciales.",
    enunciado: "¿Cuál es su rol en la consolidación de este nuevo equipo?",
    opciones: {
      A: "Respeta las ideas de todos y se concentra en aportar su conocimiento individual con actitud empática.",
      B: "Conoce los objetivos del comité temporal y adopta estrategias internas para que su delegada quede bien posicionada.",
      C: "Actúa como articulador, gestionando la diversidad de criterios para construir un marco de trabajo colaborativo que consolide al equipo y asegure el cumplimiento de la investigación integral."
    },
    RespuestaCorrecta: "C",
    justificacion: "Ser articulador y líder en la formación de equipos con interdependencias complejas caracteriza el nivel Avanzado. [17]"
  },
  {
    id: 108,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Conciencia de Equipo",
    dimension: "Avanzado",
    caso: "Un compañero de su grupo está sobrecargado de trabajo por una incapacidad médica de otro funcionario, lo que amenaza el cumplimiento de todo el equipo.",
    enunciado: "¿Cómo demuestra su conciencia organizacional en este caso?",
    opciones: {
      A: "Promueve una reorganización temporal de las cargas, asume responsabilidades estratégicas de su compañero y lidera acciones conjuntas para que el proceso no se detenga.",
      B: "Se ofrece a ayudarle en sus tiempos libres reconociendo la importancia de la meta común del grupo.",
      C: "Anima a su compañero con actitud positiva y propositiva para que termine sus tareas pronto."
    },
    RespuestaCorrecta: "A",
    justificacion: "En el nivel Avanzado el servidor \"valora y promueve acciones conjuntas... asume la responsabilidad del sistema\". [18]"
  },
  {
    id: 109,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Conciencia de Equipo",
    dimension: "Avanzado",
    caso: "Al proyectar el Plan de Acción, usted nota que una actividad propuesta por su área duplicará innecesariamente las funciones de otra dependencia.",
    enunciado: "¿Cómo procede para asegurar la visión sistémica?",
    opciones: {
      A: "Omite la observación, ya que su deber es asegurar que su área tenga protagonismo y cumpla sus propias metas.",
      B: "Se reúne con la otra dependencia para rediseñar la actividad, buscando sinergias, compartiendo aciertos y optimizando los recursos de la Entidad como un todo.",
      C: "Sugiere a su jefe revisar la actividad para evitar conflictos intergrupales y mantener un buen clima laboral en su equipo."
    },
    RespuestaCorrecta: "B",
    justificacion: "Identificar la interdependencia organizativa y gestionar la colaboración transversal para el beneficio de la Entidad (Avanzado). [19]"
  },
  {
    id: 110,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Aprendizaje Continuo",
    dimension: "Avanzado",
    caso: "La CGR adquiere acceso a una sofisticada base de datos internacional (Big Data) para el rastreo de bienes. Aún no hay capacitaciones formales.",
    enunciado: "¿Cómo aborda esta nueva herramienta?",
    opciones: {
      A: "Se adapta al cambio intentando usarla con sus conocimientos actuales para resolver problemas cotidianos.",
      B: "Identifica las áreas que debe reforzar, pide apoyo a un compañero de sistemas y aplica lo aprendido en sus auditorías.",
      C: "Gestiona de manera autónoma su aprendizaje mediante foros y tutoriales externos, domina la plataforma y diseña una estrategia para transferir activamente ese conocimiento a toda la Contraloría."
    },
    RespuestaCorrecta: "C",
    justificacion: "El nivel Avanzado \"gestiona el desarrollo profesional usando TIC\" y fomenta la transferencia a nivel de \"la Entidad\". [20]"
  },
  {
    id: 111,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Aprendizaje Continuo",
    dimension: "Avanzado",
    caso: "Se aprueba un nuevo Código General Disciplinario (Ley 1952) que cambia sustancialmente los procesos que usted maneja.",
    enunciado: "Frente a este cambio normativo inminente, ¿cuál es su reacción?",
    opciones: {
      A: "Asume una actitud proactiva, estudia a fondo la nueva ley de forma autónoma y elabora una cartilla comparativa que difunde a través de los canales institucionales para actualizar a sus pares.",
      B: "Identifica los artículos clave que afectan su trabajo directo y los aplica cuidadosamente con su equipo de trabajo.",
      C: "Muestra disposición para adaptarse y espera a que el Centro de Estudios Fiscales (CEF) lance el curso oficial."
    },
    RespuestaCorrecta: "A",
    justificacion: "La actitud de actualización autónoma, proactividad frente al cambio y transferencia masiva de conocimiento es el pilar del nivel Avanzado. [21]"
  },
  {
    id: 112,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Aprendizaje Continuo",
    dimension: "Avanzado",
    caso: "Usted regresa de una comisión de estudios en el exterior sobre \"Auditorías Forenses Ambientales\", un tema novedoso en Colombia.",
    enunciado: "¿Qué hace con el conocimiento adquirido tras su regreso?",
    opciones: {
      A: "Fomenta activamente la gestión del conocimiento creando comunidades de práctica y proponiendo un nuevo modelo metodológico institucional basado en sus aprendizajes.",
      B: "Comparte informalmente sus apuntes y experiencias con los compañeros más cercanos de su equipo de trabajo.",
      C: "Lo aplica rigurosamente en la elaboración de sus propios informes de auditoría para mejorar su desempeño individual."
    },
    RespuestaCorrecta: "A",
    justificacion: "Impactar y transformar el modelo institucional compartiendo conocimiento estratégico a nivel macro es nivel Avanzado. [22]"
  },
  {
    id: 113,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Aprendizaje Continuo",
    dimension: "Avanzado",
    caso: "Durante el confinamiento o la adopción de esquemas híbridos, el uso de Microsoft Teams y SharePoint se vuelve obligatorio para los expedientes. Usted no domina estas herramientas de la nube.",
    enunciado: "¿Cómo asume esta brecha digital?",
    opciones: {
      A: "Solicita pacientemente que le sigan enviando los documentos por correo electrónico mientras logra adaptarse.",
      B: "Reconoce su falencia y pide a los miembros de su equipo que le den indicaciones paso a paso para no atrasarlos.",
      C: "Tiene una actitud permanente de cambio, se inscribe en cursos virtuales gratuitos, domina las plataformas y rápidamente promueve flujos de trabajo colaborativos eficientes en su área."
    },
    RespuestaCorrecta: "C",
    justificacion: "Gestionar autónomamente con TIC y promover la eficiencia en el entorno son descriptores de desarrollo Avanzado. [23]"
  },
  {
    id: 114,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Integridad Institucional",
    dimension: "Avanzado",
    caso: "Un alto directivo le insinúa que modifique una cifra en un informe estadístico para que el balance de la delegada se vea más favorable de cara a la rendición de cuentas.",
    enunciado: "Ante esta insinuación, usted decide:",
    opciones: {
      A: "Informar la anomalía por los canales oficiales de denuncia y proponer la automatización del reporte estadístico para evitar manipulaciones manuales futuras, promoviendo la transparencia.",
      B: "Negarse a hacerlo y discutir la situación internamente con su equipo para alertarlos sobre la exigencia del directivo.",
      C: "Mantener sus cifras intactas para proteger su honestidad, pero guardar silencio para evitar problemas jerárquicos."
    },
    RespuestaCorrecta: "A",
    justificacion: "Prevenir la corrupción mediante mecanismos organizacionales y reportar con firmeza es integridad Avanzada. [24]"
  },
  {
    id: 115,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Orientación al Logro",
    dimension: "Avanzado",
    caso: "Su equipo tiene el reto de implementar el Modelo Integrado de Planeación y Gestión (MIPG) en su dependencia con altos estándares de calidad.",
    enunciado: "¿Cómo lidera su propio desempeño para esta implementación?",
    opciones: {
      A: "Define indicadores y evalúa el logro de la adopción del MIPG comparando los resultados de su equipo.",
      B: "Implementa métodos vanguardistas de gestión por procesos que superan ampliamente las exigencias del manual, asegurando un desempeño que se convierte en referente para otras dependencias.",
      C: "Trabaja arduamente, leyendo todo el manual de MIPG para que sus tareas individuales no presenten retrasos."
    },
    RespuestaCorrecta: "B",
    justificacion: "\"Implementar métodos encaminados a superar estándares\" y ser \"referente\" (Avanzado). [25]"
  },
  {
    id: 116,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Experticia Profesional",
    dimension: "Intermedio",
    caso: "En la evaluación de un contrato de infraestructura, el supervisor de obra presenta un modelo de cálculo de reajuste de precios (Fórmula Polinómica). Usted advierte una posible falencia matemática que otros pasaron por alto.",
    enunciado: "Desde su nivel Profesional, ¿cómo procede?",
    opciones: {
      A: "Elabora un modelo matemático predictivo a nivel internacional y propone cambiar la ley de contratación pública colombiana.",
      B: "Aplica su conocimiento técnico estrictamente en sus responsabilidades rutinarias, informando a su jefe para que él decida si contrata un ingeniero externo.",
      C: "Genera credibilidad sustentando objetivamente el error con base en su saber específico, aportando una solución alternativa y precisa que previene el riesgo probatorio en el proceso."
    },
    RespuestaCorrecta: "C",
    justificacion: "El nivel Intermedio en Experticia Profesional exige \"aportar soluciones alternativas en lo que refiere a sus saberes específicos\", generando credibilidad y sirviendo de soporte a la toma de decisiones. (A es Avanzado, B es Básico). [26]"
  },
  {
    id: 117,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Experticia Profesional",
    dimension: "Intermedio",
    caso: "Debe redactar un auto de imputación complejo que requiere cruzar normas contables y de responsabilidad fiscal pura. Usted es abogado, pero no contador.",
    enunciado: "¿De qué manera aplica su experticia en este contexto interdisciplinario?",
    opciones: {
      A: "Se limita a redactar la parte jurídica y deja en blanco la parte contable para no comprometer su firma.",
      B: "Reconoce la necesidad de la interdisciplinariedad, acepta y consulta puntos de vista del contador de su equipo para complementar su saber jurídico, y estructura un análisis integral y riguroso.",
      C: "Crea un nuevo departamento de auditoría forense multidisciplinario para toda la Contraloría."
    },
    RespuestaCorrecta: "B",
    justificacion: "El nivel Intermedio exige \"Reconocer la interdisciplinariedad y aceptar puntos de vista alternativos al propio que complementen su saber específico\". [27]"
  },
  {
    id: 118,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Experticia Profesional",
    dimension: "Intermedio",
    caso: "Se presentan constantes demandas de nulidad contra los actos administrativos que expide su área debido a debilidades en la motivación técnica.",
    enunciado: "¿Cómo utiliza su experiencia profesional frente a esta debilidad del área?",
    opciones: {
      A: "Revisa cuidadosamente los documentos de la oficina y corrige aquellos en los que usted participa directamente.",
      B: "Se posiciona como el máximo experto nacional en nulidades y dicta conferencias magistrales en todas las entidades del Estado.",
      C: "Anticípa los problemas previsibles propios de su especialidad jurídica, aporta sus conocimientos previos y redacta minutas o formatos robustos que eviten fallas jurídicas en las decisiones de su equipo."
    },
    RespuestaCorrecta: "C",
    justificacion: "\"Aporta soluciones alternativas en lo que refiere a sus saberes... e informa su experiencia en el proceso de toma de decisiones\" (Intermedio). [28]"
  },
  {
    id: 119,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Comunicación Efectiva",
    dimension: "Intermedio",
    caso: "Un gestor fiscal auditado le envía múltiples correos confusos solicitando aclaraciones sobre por qué se le abrió un hallazgo con incidencia disciplinaria.",
    enunciado: "Desde su rol profesional, ¿cómo aborda la comunicación con este ciudadano/gestor?",
    opciones: {
      A: "Escucha sus quejas verbalmente cuando llama y le lee la norma textualmente para no comprometerse.",
      B: "Genera confianza redactando una respuesta clara, concisa y objetiva; adaptando la complejidad jurídica en un texto comprensible que explica asertivamente los fundamentos del hallazgo.",
      C: "Estructura una gran red interinstitucional de comunicación política para calmar al gestor y sus asesores."
    },
    RespuestaCorrecta: "B",
    justificacion: "El nivel Intermedio en Comunicación Efectiva pide \"Redactar con claridad textos, informes... para hacer efectiva y sencilla la comprensión por parte de sus interlocutores\" y \"Generar confianza con un estilo objetivo\". (A es Básico, C es Avanzado). [29]"
  },
  {
    id: 120,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Comunicación Efectiva",
    dimension: "Intermedio",
    caso: "En una mesa de trabajo interna, hay un fuerte desacuerdo técnico sobre cómo valorar una prueba pericial. El tono de la reunión comienza a elevarse.",
    enunciado: "¿Cómo interviene usted utilizando la comunicación?",
    opciones: {
      A: "Comunica sus opiniones con asertividad e inteligencia emocional, argumentando de forma objetiva sus puntos de vista técnicos para llegar a un acuerdo constructivo con sus compañeros.",
      B: "Formula preguntas abiertas a todos para calmar el ambiente y se limita a escuchar pasivamente.",
      C: "Implementa una estrategia de transformación cultural y diseño de redes de diálogo para la alta gerencia."
    },
    RespuestaCorrecta: "A",
    justificacion: "\"Comunica con asertividad e inteligencia emocional tanto los acuerdos como los desacuerdos, buscando siempre el logro de los objetivos trazados\". (Nivel Intermedio). [30]"
  },
  {
    id: 121,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Comunicación Efectiva",
    dimension: "Intermedio",
    caso: "Debe presentar un denso informe de seguimiento presupuestal ante el Comité Directivo de la CGR, el cual tiene un tiempo muy limitado para escucharlo.",
    enunciado: "¿De qué manera transmite la información?",
    opciones: {
      A: "Lee textualmente el documento de 50 páginas de principio a fin asegurando no omitir ningún número.",
      B: "Diseña y lidera un nuevo sistema nacional de informes automatizados que reemplaza las reuniones presenciales.",
      C: "Consolida y estructura la información clave en gráficas, cuadros y presentaciones ejecutivas precisas, adaptando su estilo para hacer efectiva y sencilla la comprensión de la alta dirección."
    },
    RespuestaCorrecta: "C",
    justificacion: "\"Redacta con claridad textos, informes, cuadros o gráficas para hacer efectiva la comprensión\" (Intermedio). [31]"
  },
  {
    id: 122,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Pensamiento Conceptual",
    dimension: "Intermedio",
    caso: "En la revisión de un contrato de suministro de raciones escolares (PAE), usted recibe una gran cantidad de facturas, actas y denuncias de padres de familia que parecen inconexas.",
    enunciado: "¿Cómo procesa y utiliza esta información?",
    opciones: {
      A: "Organiza las facturas por fecha, hace un inventario descriptivo básico y se lo entrega a su jefe.",
      B: "Analiza eficientemente los datos, relacionando de manera sistemática y lógica las quejas con las fechas de pago y las inconsistencias de las facturas para estructurar un modelo argumentativo sólido de posible daño patrimonial.",
      C: "Transforma estructuralmente la matriz de evaluación del PAE a nivel del Ministerio de Educación formulando nuevos arquetipos pedagógicos."
    },
    RespuestaCorrecta: "B",
    justificacion: "El Pensamiento Conceptual Intermedio exige \"Analizar de manera eficiente la información significativa, relacionando de manera sistemática y lógica las causas y los efectos\". (A es Básico, C es Avanzado). [32]"
  },
  {
    id: 123,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Pensamiento Conceptual",
    dimension: "Intermedio",
    caso: "Su dependencia evidencia que el 60% de los fallos de cobro coactivo fracasan por prescripción de términos, un problema recurrente.",
    enunciado: "¿Cómo aborda conceptualmente esta problemática?",
    opciones: {
      A: "Valora la necesidad de conocer las causas de fondo (cuellos de botella en la notificación), y elabora propuestas técnicas basadas en esos datos para agilizar el flujo de los procesos en su área.",
      B: "Identifica qué fallos específicos prescribieron y redacta las resoluciones de archivo respectivas puntualmente.",
      C: "Crea un sistema prospectivo de inteligencia artificial que asuma automáticamente la labor de cobro de todos los despachos a nivel nacional."
    },
    RespuestaCorrecta: "A",
    justificacion: "\"Valora la necesidad de conocer las causas de las situaciones... y elabora documentos, modelos y propuestas que sean aplicables y respondan a las necesidades organizacionales\" (Intermedio). [33]"
  },
  {
    id: 124,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Experticia Profesional",
    dimension: "Intermedio",
    caso: "Se implementa el uso obligatorio del Sistema Electrónico para la Contratación Pública (SECOP II) para rastrear evidencias. Usted está acostumbrado a pedir todo en papel.",
    enunciado: "¿De qué manera alinea su experticia a este reto?",
    opciones: {
      A: "Descarga los manuales del SECOP II y espera a que sus superiores le den instrucciones paso a paso.",
      B: "Busca nuevas formas de aprendizaje, actualiza rápidamente su saber técnico en plataformas transaccionales y lo integra a su metodología forense para garantizar aportes rigurosos en su gestión diaria.",
      C: "Desarrolla un sistema alternativo de blockchain que suplanta al SECOP II dentro de la Contraloría."
    },
    RespuestaCorrecta: "B",
    justificacion: "\"Busca nuevas formas de aprendizaje y actualización continua que sean útiles para su desempeño... Aporta soluciones en sus saberes específicos\" (Intermedio). [34]"
  },
  {
    id: 125,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Pensamiento Conceptual",
    dimension: "Intermedio",
    caso: "Debe elaborar un Plan de Mejoramiento frente a una auditoría internacional. Los hallazgos tienen causas legales, humanas y tecnológicas interrelacionadas.",
    enunciado: "¿Cuál es su enfoque analítico para formular el plan?",
    opciones: {
      A: "Elabora un modelo conceptual interdisciplico que conecta lógicamente las deficiencias legales y tecnológicas, estructurando soluciones coherentes y aplicables para presentar al nivel directivo.",
      B: "Atiende superficialmente los componentes uno a uno y elabora una tabla general identificando los temas clave sin profundizar en sus relaciones.",
      C: "Diseña e implementa una nueva política pública internacional sobre calidad de la auditoría gubernamental."
    },
    RespuestaCorrecta: "A",
    justificacion: "Elaborar \"modelos y conceptos técnicos\" conectando lógicamente las relaciones y causas de la situación (Pensamiento Conceptual Intermedio). [35]"
  },
  {
    id: 126,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Comunicación Efectiva",
    dimension: "Intermedio",
    caso: "Su equipo descubre un detrimento patrimonial mediático. Los periodistas se contactan directamente con usted buscando filtraciones de información antes del fallo oficial.",
    enunciado: "¿Cómo gestiona esta situación comunicativa?",
    opciones: {
      A: "Comparte sus apuntes de forma extraoficial a los medios porque considera que la ciudadanía tiene derecho a saber.",
      B: "Escucha a los periodistas y evade el tema, guardando silencio absoluto y cortando la llamada bruscamente.",
      C: "Ejerce asertividad y estilo respetuoso, explicando objetivamente la reserva sumarial del proceso y orientándolos hacia los canales de prensa oficiales de la Contraloría para garantizar la integridad institucional."
    },
    RespuestaCorrecta: "C",
    justificacion: "\"Genera confianza en sus interlocutores por su estilo de comunicación respetuoso y objetivo... dando información veraz y oportuna (en este caso, la reserva legal)\" (Intermedio). [36]"
  },
  {
    id: 127,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Experticia Profesional",
    dimension: "Intermedio",
    caso: "El equipo auditor discute si un \"Adicional\" en un contrato de obra viola el límite del 50% legal. El ingeniero del equipo dice que físicamente sí, pero usted como abogado tiene dudas sobre la base del cálculo (salarios mínimos vs. valor inicial).",
    enunciado: "¿Cómo aporta a esta disyuntiva?",
    opciones: {
      A: "Informa de su experiencia específica en jurisprudencia contractual, asimilando también los conceptos del ingeniero, para ponderar soluciones rigurosas y blindar jurídicamente la decisión del equipo.",
      B: "Impone su criterio legal por encima del criterio técnico del ingeniero argumentando que la ley predomina sobre la física.",
      C: "Consulta los apuntes de la universidad para ver la regla general y deja que el ingeniero asuma la responsabilidad en el informe."
    },
    RespuestaCorrecta: "A",
    justificacion: "\"Informa su experiencia específica en el proceso de toma de decisiones... Asume la interdisciplinariedad aprendiendo puntos de vista diversos para ponderar soluciones\" (Intermedio). [37]"
  },
  {
    id: 128,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Pensamiento Conceptual",
    dimension: "Intermedio",
    caso: "La oficina de Control Interno le pide analizar por qué se están venciendo repetitivamente los términos de indagación en su grupo de trabajo, suministrándole 30 expedientes cerrados por caducidad.",
    enunciado: "¿Qué método de razonamiento aplica?",
    opciones: {
      A: "Separa los expedientes por fechas y redacta una lista enumerando los procesos vencidos sin emitir juicios de valor.",
      B: "Analiza las etapas procesales de los 30 casos, identifica un patrón recurrente (ej. cuellos de botella en notificaciones), relaciona causas y efectos de manera sistemática y emite un concepto técnico para corregir la falla en el equipo.",
      C: "Crea un nuevo marco normativo para la reforma procesal en Colombia, reemplazando la Ley 610."
    },
    RespuestaCorrecta: "B",
    justificacion: "\"Comprende situaciones e identifica puntos claves, realizando análisis de causas y consecuencias... elabora propuestas\" (Intermedio). [38]"
  },
  {
    id: 129,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Comunicación Efectiva",
    dimension: "Intermedio",
    caso: "Su jefe le encarga notificar de una decisión compleja y de impacto negativo a varios funcionarios de la entidad que verán afectadas sus funciones.",
    enunciado: "¿Cómo prepara la comunicación de esta decisión?",
    opciones: {
      A: "Les envía un memo formal impersonal con la resolución escaneada, esperando que la lean y la asimilen solos.",
      B: "Convoca una reunión y redacta/transmite el mensaje con claridad, tacto y empatía, argumentando objetivamente las razones institucionales, anticipando inquietudes y logrando una comunicación fluida.",
      C: "Realiza una estrategia comunicacional de mercadeo interno a nivel nacional con videos institucionales para maquillar el cambio."
    },
    RespuestaCorrecta: "B",
    justificacion: "\"Comunica con asertividad e inteligencia emocional tanto los acuerdos como los desacuerdos... consolidando la información de manera coherente y asertiva\". (Intermedio). [39]"
  },
  {
    id: 130,
    type: "comportamental",
    simulacro: "Simulacro 1",
    competencia: "Experticia Profesional",
    dimension: "Intermedio",
    caso: "Como auditor asignado, se le pide evaluar la implementación de políticas de seguridad digital (Gobierno Digital) en una entidad territorial.",
    enunciado: "Para garantizar un excelente desempeño profesional, usted:",
    opciones: {
      A: "Descarga un listado de chequeo básico de internet y lo aplica estrictamente como guía sin contextualizarlo a la entidad.",
      B: "Se convierte en el arquitecto de redes de ciberseguridad a nivel nacional diseñando los servidores de la Contraloría.",
      C: "Pone a disposición sus saberes previos, y proactivamente investiga las últimas regulaciones del MinTIC para aplicar un criterio de evaluación actualizado, anticipando vulnerabilidades en la entidad territorial auditada."
    },
    RespuestaCorrecta: "C",
    justificacion: "Gestiona la actualización de sus saberes expertos... anticipa problemas previsibles... aporta soluciones en lo que refiere a sus saberes específicos (Intermedio). [40]"
  }

  
];
