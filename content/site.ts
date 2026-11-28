// Todo el contenido editable del sitio vive acá.
// Para cambiar precios, textos, preguntas o links, editá solo este archivo.

// WhatsApp de Gabriela (+54 9 11 3167-4104).
// Flujo de reserva: botón "Reservar" -> pago en Mercado Pago -> /gracias -> WhatsApp.
const WHATSAPP = "5491131674104";
export const whatsapp = (mensaje: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

export const site = {
  nombre: "Gabriela Melman",
  titulo: "Gabriela Melman – Sexología estés donde estés",
  descripcion:
    "Lic. Gabriela Melman, psicóloga y sexóloga (MN 71.920). Atención online y presencial en psicología y sexología, estés donde estés.",
  url: "https://espaciopsii.com",
  lema: "Sexología estés donde estés",

  hero: {
    titulo: ["El Cambio Comienza", "en Uno Mismo"],
    subtitulo: "Atención en psicología y sexología, estés donde estés",
    boton: "Comenzar mi Viaje",
  },

  sobreMi: {
    nombre: "Lic. Gabriela Ariadna Melman",
    rol: ["Psicóloga y Sexóloga", "MN 71.920"],
    // **texto** = negrita
    parrafos: [
      "Siempre sentí una profunda curiosidad por **comprender la mente humana** y escuchar las historias de los demás.",
      "Con el tiempo entendí que esa inquietud tenía un nombre: **PSICOLOGÍA**.",
      "Desde entonces, elegí formarme y dedicarme a la práctica clínica, sosteniendo una **formación constante** que me permite acompañar cada proceso con compromiso y responsabilidad.",
    ],
    boton: "Reservar mi sesión",
  },

  formacion: {
    titulo: "¿Cuál es mi formación?",
    parrafos: [
      "Soy Licenciada en Psicología, con formación de posgrado en Psicoanálisis en la Universidad de Buenos Aires y formación en Sexología en la Sociedad Argentina de Sexualidad Humana (SASH).",
      "Cuento con amplia experiencia en el trabajo clínico y sostengo una formación permanente, participando en espacios de estudio y supervisión actualizándome constantemente.",
    ],
  },

  sesiones: {
    titulo: "Reservá tu Sesión",
    nota: "Pago seguro con Mercado Pago. Después coordinamos el turno por WhatsApp.",
    // `id` es la URL del botón (/reservar/<id>) y lo que se ve en Mercado Pago. `precio` es lo que se cobra.
    items: [
      {
        id: "individual",
        icono: "individual",
        titulo: "Sesión individual",
        modalidad: "Online o presencial",
        precio: 100, // TODO: PRUEBA de Mercado Pago, volver a 60000
        detalle: "por sesión",
        puntos: [
          "Un espacio cuidado para hablar de vos con libertad y sin juicios.",
          "Un acompañamiento pensado para vos y lo que estás atravesando.",
          "Turno confirmado al realizar la reserva.",
        ],
      },
      {
        id: "pareja",
        icono: "pareja",
        titulo: "Sesión de pareja",
        modalidad: "Online o presencial",
        precio: 75000,
        detalle: "por sesión",
        puntos: [
          "Herramientas para dialogar, comprender(se) y conectar mejor.",
          "Un espacio cuidado para pensar lo que está pasando entre ustedes.",
          "Turno confirmado al realizar la reserva.",
        ],
      },
    ],
  },

  testimonios: {
    titulo: "¿Qué Dicen los Pacientes?",
    subtitulo: "Voces que reflejan el poder del acompañamiento y la escucha",
    items: [
      {
        texto:
          "Gabriela me ayudó a entender mi sexualidad sin juicios. Sentí un espacio seguro y contenedor desde la primera sesión",
        autor: "Mariano P., Buenos Aires",
      },
      {
        texto:
          "Excelente acompañamiento. Gabriela transmite calidez y empatía, y me ayudó a reconectarme con mi pareja y conmigo mismo",
        autor: "Lucía M., Córdoba",
      },
      {
        texto:
          "Las sesiones con Gabriela me dieron claridad y confianza para hablar de temas que antes me incomodaban. Muy profesional.",
        autor: "Pablo R., Rosario",
      },
    ],
  },

  cierre: {
    titulo: "Estás a un paso de reconectar con vos y con tu deseo.",
    texto: "Un espacio de escucha, acompañamiento y transformación te espera.",
    boton: "Comenzar mi Viaje",
  },

  faq: {
    titulo: "Preguntas Frecuentes",
    items: [
      {
        pregunta: "¿Cómo se confirma el turno?",
        respuesta:
          "Elegís tu sesión y la abonás con Mercado Pago. Una vez acreditado el pago, me escribís por WhatsApp y coordinamos juntos el día y horario.",
      },
      {
        pregunta: "¿Cómo es una primera sesión?",
        respuesta:
          "En la primera sesión vamos a hablar sobre qué te trae a terapia y profundizar en lo que te preocupa. A partir de ahí, empezamos a pensar juntos cómo trabajar aquello que hoy te está afectando. También es un espacio para evaluar si puedo ayudarte y si te sentís cómodo/a con mi forma de trabajo.",
      },
      {
        pregunta: "¿La terapia es online o presencial?",
        respuesta:
          "La terapia puede realizarse de forma online o presencial. Inicialmente, las primeras entrevistas se realizan de manera virtual para evaluar el motivo de consulta y confirmar si puedo ayudarte. Luego, si corresponde, se puede continuar de forma presencial o seguimos bajo la modalidad virtual.",
      },
      {
        pregunta: "¿Cuánto dura el proceso?",
        respuesta:
          "Cada proceso es personal y variable. Hay personas que en pocas sesiones logran trabajar aquello que las trae y otras que eligen profundizar más en lo que les sucede. La duración siempre dependerá de tus tiempos y de lo que desees trabajar.",
      },
      {
        pregunta: "¿Trabajás con un enfoque específico?",
        respuesta:
          "Trabajo desde una mirada psicoanalítica poniendo el foco en comprender lo que te sucede en profundidad. Mi formación en sexología amplía el abordaje cuando aparecen cuestiones relacionadas con la sexualidad.",
      },
      {
        pregunta: "¿Qué pasa si no sé bien qué me pasa?",
        respuesta:
          "Es algo que ocurre muy seguido. No siempre se llega a terapia con algo claramente definido. En el espacio terapéutico podemos ir poniendo en palabras y construyendo eso que hoy sentís pero no sabés bien cómo nombrar. No es necesario tener todo claro para empezar.",
      },
      {
        pregunta: "¿Tengo que “llegar con algo” preparado?",
        respuesta:
          "No es necesario. No hace falta traer algo preparado ni saber de antemano qué decir. La sesión es un espacio para poder ir construyendo aquello que te preocupa, te pasa o querés trabajar.",
      },
      {
        pregunta: "¿Es lo mismo terapia psicológica que sexológica?",
        respuesta:
          "No son lo mismo. Son dos formaciones distintas. La terapia psicológica aborda lo emocional, los vínculos y aquello que te genera malestar en tu vida en general. La sexología se enfoca en temas relacionados con la sexualidad, el deseo y el cuerpo. En la práctica, muchas veces estas dimensiones están conectadas. Por eso el trabajo es integral, permitiendo comprender mejor lo que te sucede y abordarlo de manera más completa.",
      },
    ],
  },

  necesitoTerapia: {
    titulo: "¿Cómo sé que necesito terapia?",
    intro:
      "Esta es una guía breve para orientarte. Respondé mentalmente estas preguntas, con la mayor sinceridad, para evaluar si podría servirte comenzar terapia.",
    preguntas: [
      "¿Sentís que hace tiempo algo te pesa pero no sabés bien cómo explicarlo?",
      "¿Te encontrás repitiendo situaciones o vínculos que te lastiman?",
      "¿Sentís que te cuesta disfrutar como antes?",
      "¿Hay cosas que no podés hablar con nadie aunque te gustaría?",
      "¿La ansiedad, la culpa o la inseguridad aparecen con frecuencia?",
      "¿Tu vida sexual o tu deseo te generan dudas o incomodidad?",
    ],
    cierre: "Si te identificaste con alguna, puede ser un buen momento para empezar.",
    boton: "Reservar mi sesión",
  },

  redes: {
    instagram: "https://www.instagram.com/psi.gabrielamelman/",
    youtube: "https://www.youtube.com/@GabrielaMelman",
  },
};
