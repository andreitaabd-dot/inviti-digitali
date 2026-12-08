const INVITO_CONFIG = {

  /* =========================
     DATOS DEL EVENTO
  ========================= */

  tipoEvento: "navidad",

  nomeFesteggiato: "Adriana",
  eta: "",

  titolo: "¡Fiesta de Navidad!",

  sottotitolo: "¡Celebremos juntos la magia de la Navidad!",

  descrizione1: "Una noche llena de magia, alegría y momentos especiales.",
  descrizione2: "¡Ven a compartir conmigo una Navidad inolvidable!",

  giorno: "15",
  mese: "Diciembre",
  anno: "2026",
  giornoSettimana: "Martes",
  ora: "6:00 p. m.",

  testoFinale: "¡Te espero para celebrar juntos!",

  /* =========================
     LUGAR / MAPA
  ========================= */

  luogoNome: "Sala de la abu Paty",
  indirizzoMaps: "La Gruta 305, Selva Alegre, Cercado, Arequipa, Perú",

  /* =========================
     WHATSAPP
  ========================= */

  whatsappNumero: "51989339190",

  whatsappMessaggio: "¡Hola, Adriana! 🎄 Confirmo mi asistencia a la fiesta de Navidad ¡Nos vemos para celebrar juntos! ❤️",

  /* =========================
     GUARDAR FECHA / CALENDARIO
  ========================= */

  calendario: {
    attivo: true,
    titolo: "Fiesta de Navidad con Adriana",
    descrizione: "Celebración navideña en la Sala de la abu Paty. Código de vestimenta: rojo, verde o dorado, con vincha navideña.",
    inizio: "20261215T180000",

    // Hora de finalización provisional
    fine: "20261215T235900"
  },

  /* =========================
     DRESS CODE
  ========================= */

  dresscode: {
    attivo: true,
    titolo: "Dresscode",
    testo: "¡Ven con tu mejor look navideño! 🎄 Viste de rojo, verde o dorado y no olvides tu vincha navideña.",
    immagine: "dresscode.jpg"
  },

  /* =========================
     FOTOS / GALERÍA - DESACTIVADO
  ========================= */

  foto: {
    attivo: false,
    titolo: "Fotos de la fiesta",
    testo: "",
    link: ""
  },

  /* =========================
     IMÁGENES Y ARCHIVOS
  ========================= */

  immagini: {
    sfondoCover: "bg-cover.jpg",
    sfondoInvito: "bg-invito.jpg",
    envelope: "envelope.png",
    //decorazioneTop: "personaggio.png",
    preview: "preview.jpg",
    musica: "music.mp3"
  },

  /* =========================
     VIDEO INTRO PREMIUM
  ========================= */

  introVideo: {
    attivo: false,
    file: ""
  },

  /* =========================
     PORTADA / SOBRE
  ========================= */

  cover: {
    testoBottoneApri: "Abrir invitación",

    decorazioneTop: {
      attiva: false,
      immagine: "personaggio.png",
      width: "150px",
      top: "1px",
      left: "50%"
    },

    envelope: {
      immagine: "envelope.png",
      width: "280px"
    }
  },

  /* =========================
     MÚSICA
  ========================= */

  musica: {
    attiva: true,
    file: "music.mp3",
    mostraIconaAudio: true,
    icona: "🔊"
  },

  /* =========================
     EFECTOS ANIMADOS
  ========================= */

  effetti: ["sparkles"],

  /* =========================
     BOTONES / ICONOS PNG
  ========================= */

  pulsanti: {

    whatsapp: {
      attivo: true,
      testo: "Confirmar asistencia",
      icona: "icons/conferma.png"
    },

    maps: {
      attivo: true,
      testo: "Cómo llegar",
      icona: "icons/mappa.png"
    },

    calendario: {
      attivo: true,
      testo: "Guardar fecha",
      icona: "icons/calendario.png"
    },

    dresscode: {
      attivo: true,
      testo: "Dresscode",
      icona: "icons/dresscode.png"
    },

    foto: {
      attivo: false,
      testo: "Fotos",
      icona: "icons/foto.png"
    }
  },

  /* =========================
     TEMA GRÁFICO NAVIDEÑO
     ROJO / DORADO / NEGRO
  ========================= */

  tema: {
    colorePrimario: "#C8102E",
    coloreSecondario: "#D4AF37",
    coloreTesto: "#181818",

    coloreCard: "rgba(255,255,255,0.93)",
    coloreCardBordo: "rgba(212,175,55,0.85)",

    fontTitolo: "'Great Vibes', cursive",
    fontTesto: "'Poppins', sans-serif",

    grandezzaTitolo: "46px",
    grandezzaNome: "34px"
  },

  /* =========================
     WHATSAPP PREVIEW / META
  ========================= */

  meta: {
    title: "🎄 ¡Fiesta de Navidad! 🎀",
    description: "Celebremos juntos la magia de la Navidad",
     image: "https://invitiwow.com/inviti/adriana-42/preview.jpg?v=1",
    url: "https://invitiwow.com/inviti/adriana-42/"
  }
};
