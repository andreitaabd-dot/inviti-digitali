const INVITO_CONFIG = {

  /* =========================
     DATI EVENTO
  ========================= */

  tipoEvento: "compleanno",

  nomeFesteggiato: "Dafne e Pietro",
  eta: "4 anni",

  titolo: "Il magico compleanno di Dafne e Pietro",
  sottotitolo: "Un'avventura tra ragnatele e oceano",

  descrizione1: "Sei invitato a festeggiare",
  descrizione2: "i nostri 4 anni!",

  giorno: "24",
  mese: "Gennaio",
  anno: "2027",
  giornoSettimana: "Domenica",
  ora: "16:30",

  testoFinale: "Ti aspettiamo per vivere insieme un pomeriggio magico tra ragnatele, onde del mare e tanta allegria!",


  /* =========================
     LUOGO / MAPPA
  ========================= */

  luogoNome: "Oratorio Don Bosco",
  indirizzoMaps: "Oratorio Don Bosco, Via Istria 5, 40139 Bologna",


  /* =========================
     WHATSAPP
  ========================= */

  whatsappNumero: "",

  whatsappMessaggio:
    "Ciao! Confermo la mia presenza al compleanno di Dafne e Pietro!",


  /* =========================
     SAVE THE DATE / CALENDARIO
  ========================= */

  calendario: {
    attivo: true,

    titolo: "4° Compleanno di Dafne e Pietro",

    descrizione: "Festa di compleanno di Dafne e Pietro presso Oratorio Don Bosco, Via Istria 5, 40139 Bologna",

    inizio: "20270124T163000",
    fine: "20270124T193000"
  },


  /* =========================
     DRESS CODE
  ========================= */

  dresscode: {
  attivo: true,
  titolo: "Dove parcheggiare",
  testo: "Per vostra comodità, è disponibile un ampio parcheggio presso l'ARCI Benassi di Bologna.",
  immagine: "dresscode.jpg"
},


  /* =========================
     FOTO / GALLERIA
  ========================= */

  foto: {
    attivo: false,

    // titolo: "Foto della festa",
    // testo: "",
    // link: ""
  },


  /* =========================
     IMMAGINI
  ========================= */

  immagini: {

    sfondoCover: "bg-cover.jpg",
    sfondoInvito: "bg-invito.jpg",

    envelope: "envelope.png",

    decorazioneTop: "personaggio.png",

    preview: "preview.jpg",

    musica: "music.mp3"
  },


  /* =========================
     VIDEO INTRO
  ========================= */

  introVideo: {
    attivo: false,

    // file: "intro.mp4"
  },


  /* =========================
     BUSTA / COVER
  ========================= */

  cover: {

    testoBottoneApri: "Apri la busta",

    decorazioneTop: {
      attiva: true,
      immagine: "personaggio.png",

      width: "130px",
      top: "1px",
      left: "50%"
    },

    envelope: {
      immagine: "envelope.png",
      width: "290px"
    }
  },


  /* =========================
     MUSICA
  ========================= */

  musica: {
    attiva: true,
    file: "music.mp3",
    mostraIconaAudio: true,
    icona: "🔊"
  },


  /* =========================
     EFFETTI ANIMATI

     Disponibili:
     confetti
     balloons
     sparkles
     disco
  ========================= */

  effetti: [
    "confetti",
    "sparkles"

    // "balloons",
    // "disco"
  ],


  /* =========================
     PULSANTI
  ========================= */

  pulsanti: {

    whatsapp: {
      attivo: false,
      testo: "Conferma",
      icona: "icons/conferma.png"
    },

    maps: {
      attivo: true,
      testo: "Mappa",
      icona: "icons/mappa.png"
    },

    calendario: {
      attivo: true,
      testo: "Salva data",
      icona: "icons/calendario.png"
    },

    dresscode: {
  attivo: true,
  testo: "Parcheggio",
  icona: "icons/dresscode.png"
},

    foto: {
      attivo: false
    }
  },


  /* =========================
     TEMA GRAFICO
     SPIDEY / VAIANA
  ========================= */

  tema: {

    colorePrimario: "#C92538",
    coloreSecondario: "#008C9E",
    coloreTesto: "#12365A",

    coloreCard: "rgba(255,255,255,0.82)",
    coloreCardBordo: "rgba(224,175,75,0.85)",

    fontTitolo: "'Quicksand', sans-serif",
    fontTesto: "'Quicksand', sans-serif",

    grandezzaTitolo: "34px",
    grandezzaNome: "36px"
  },


  /* =========================
     FONT ALTERNATIVI

     Principessa:
     'Great Vibes', cursive

     Elegante:
     'Cinzel', serif

     Bambini:
     'Quicksand', sans-serif

     Fiabesco:
     'Cormorant Garamond', serif
  ========================= */


  /* =========================
     WHATSAPP PREVIEW / META
  ========================= */

  meta: {

    title: "Dafne e Pietro - 4 anni 🕷️🌺",

    description:
      "Sei invitato al magico compleanno di Dafne e Pietro!",

    image:
      "https://invitiwow.com/inviti/dafne-pietro/preview.jpg?v=1",

    url:
      "https://invitiwow.com/inviti/dafne-pietro/"
  }

};