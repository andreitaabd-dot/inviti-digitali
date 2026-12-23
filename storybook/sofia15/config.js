const INVITO_CONFIG = {

  /* =========================
     META WHATSAPP / FACEBOOK
  ========================= */

  meta: {
    title: "I miei 15 anni - Sofia Sanchez Estacio",
    description: "23 gennaio 2027 · Ti aspettiamo per festeggiare i miei 15 anni!",
    image: "https://invitiwow.com/storybook/sofia15/preview.jpg?v=1",
    url: "https://invitiwow.com/storybook/sofia15/"
  },

  /* =========================
     TEMA GRAFICO GENERALE
     Lavanda, lilla e argento
  ========================= */

  tema: {
    colorePrimario: "#7865AD",
    coloreSecondario: "#C0C0C0",
    coloreTesto: "#51436D",

    coloreCard: "rgba(250,248,255,0.82)",
    coloreCardBordo: "rgba(255,255,255,0.38)",

    fontTitolo: "'Cormorant Garamond', serif",
    fontTesto: "'Poppins', sans-serif",

    grandezzaTitolo: "52px",
    grandezzaNome: "38px"
  },

  /* =========================
     VIDEO INTRODUTTIVO
  ========================= */

  intro: {
    attivo: true,
    video: "intro.mp4",
    mostraFlashFinale: true
  },

  /* =========================
     MUSICA
     Indila - Love Story
  ========================= */

  musica: {
    attiva: true,
    file: "music.mp3",
    mostraIconaAudio: true,
    iconaAttiva: "🔊",
    iconaDisattiva: "🔇"
  },

  /* =========================
     EFFETTI ANIMATI
  ========================= */

  effetti: [
    "sparkles"
  ],

  /* =========================
     DATI GENERALI EVENTO
  ========================= */

  evento: {
    nome: "Sofia Sanchez Estacio",
    occasione: "I miei 15 anni",

    giorno: "23",
    mese: "gennaio",
    anno: "2027",
    giornoSettimana: "Sabato",
    ora: "20:00"
  },

  /* =========================
     CONFERMA WHATSAPP
  ========================= */

  whatsapp: {
    numero: "393519525569",
    messaggio: "Ciao! Confermo la mia presenza alla festa per i 15 anni di Sofia del 23 gennaio.",
    testoPulsante: "Conferma la presenza"
  },

  /* =========================
     MAPPA
  ========================= */

  maps: {
    nomeLuogo: "",
    indirizzo: "Via Giosuè Carducci 39, Sesto San Giovanni",
    link: "https://www.google.com/maps/search/?api=1&query=Via+Giosu%C3%A8+Carducci+39%2C+Sesto+San+Giovanni",
    testoPulsante: "Come arrivare"
  },

  /* =========================
     MODULI
  ========================= */

  moduli: {

    /* =========================
       FOTO PRINCIPALE
    ========================= */

    hero: {
      attivo: true,

      sfondo: "hero-bg.jpg",
      card: "hero-card.png",
      foto: "hero.jpg",

      titolo: "I miei 15 anni",
      nome: "Sofia Sanchez Estacio",
      frase: "Un sogno, un’emozione e un giorno indimenticabile da celebrare.",

      animazione: "fade",

      stile: {
       
        coloreNome: "#7865AD",
        coloreTesto: "#51436D",

        coloreTitolo: "#625B75",
        ombraTitolo: "0 1px 4px rgba(255,255,255,0.95)",
        ombraNome: "0 2px 5px rgba(255,255,255,0.85)",
        ombraTesto: "0 1px 3px rgba(255,255,255,1)",

        sfondoFrase: "rgba(250,248,255,0.76)"
      }
    },

    /* =========================
       PRESENTAZIONE E DEDICA
    ========================= */

    presentazione: {
      attivo: true,

      sfondo: "presentazione-bg.jpg",
      card: "pergamena.png",

     frase: "",
genitori: "",
testo: "",
      animazione: "zoom",

      stile: {
        coloreTitolo: "#7865AD",
        coloreNome: "#7865AD",
        coloreTesto: "#51436D",
        coloreAccento: "#C0C0C0",

        ombraTitolo: "0 1px 3px rgba(255,255,255,0.9)",
        ombraTesto: "0 1px 2px rgba(255,255,255,0.8)"
      }
    },

    /* =========================
       CONTO ALLA ROVESCIA
    ========================= */

    countdown: {
      attivo: true,

      sfondo: "countdown-bg.jpg",
      card: "countdown-card.png",

      titolo: "Manca pochissimo!",
      dataEvento: "2027-01-23T20:00:00+01:00",

      etichette: {
        giorni: "Giorni",
        ore: "Ore",
        minuti: "Minuti",
        secondi: "Secondi"
      },

      testoConcluso: "Il grande giorno è arrivato!",
      animazione: "fade"
    },

    /* =========================
       GALLERIA FOTOGRAFICA
    ========================= */

    gallery: {
      attivo: false,

      sfondo: "gallery-bg.jpg",
      card: "gallery-card.png",

      titolo: "Un po’ della mia storia",
      testo: "Momenti che custodirò per sempre nel mio cuore.",

      foto: [],
      animazione: "slide"
    },

    /* =========================
       DATA, ORA E LUOGO
    ========================= */

    eventoInfo: {
      attivo: true,

      sfondo: "evento-bg.jpg",
      card: "evento-card.png",

      titolo: "Dettagli dell’evento",
      testo: "Festeggia con noi questo giorno così speciale.",

      mostraData: true,
      mostraOra: true,
      mostraLuogo: true,
      mostraMappa: true,

      animazione: "fade",

      stile: {
        coloreTitolo: "#7865AD",
        coloreTesto: "#51436D",
        coloreAccento: "#C0C0C0",

        ombraTitolo: "0 1px 3px rgba(255,255,255,0.95)",
        ombraTesto: "none",

        sfondoTitolo: "rgba(250,248,255,0.80)",
        sfondoTesto: "rgba(250,248,255,0.74)"
      }
    },

    /* =========================
       PROGRAMMA DELLA FESTA
    ========================= */

    itinerary: {
      attivo: true,

      sfondo: "itinerary-bg.jpg",
      card: "itinerary-card.png",

      titolo: "Programma della festa",
      testo: "Ecco tutti i momenti speciali che vivremo insieme.",

      eventi: [
        {
          ora: "20:00",
          titolo: "Accoglienza degli invitati",
          descrizione: "",
          icona: "🥂"
        },
        {
          ora: "20:30",
          titolo: "Arrivo di Sofia in limousine",
          descrizione: "",
          icona: "🚘"
        },
        {
          ora: "20:45",
          titolo: "Discorso di benvenuto",
          descrizione: "",
          icona: "🎤"
        },
        {
          ora: "21:00",
          titolo: "Dedica a Sofia",
          descrizione: "Da parte del papà e della nonna",
          icona: "💖"
        },
        {
          ora: "21:15",
          titolo: "Brindisi",
          descrizione: "",
          icona: "🥂"
        },
        {
          ora: "21:30",
          titolo: "Cambio delle scarpe",
          descrizione: "",
          icona: "👠"
        },
        {
          ora: "21:45",
          titolo: "Valzer con il papà",
          descrizione: "",
          icona: "💃"
        },
        {
          ora: "22:00",
          titolo: "Ballo a sorpresa o coreografia",
          descrizione: "",
          icona: "✨"
        },
        {
          ora: "22:30",
          titolo: "Cena",
          descrizione: "",
          icona: "🍽️"
        },
        {
          ora: "23:30",
          titolo: "Taglio della torta e consegna dei ricordini",
          descrizione: "",
          icona: "🎂"
        },
        {
          ora: "00:00",
          titolo: "L’ora della follia",
          descrizione: "",
          icona: "🎉"
        },
        {
          ora: "00:30",
          titolo: "Ballo libero",
          descrizione: "",
          icona: "🪩"
        },
        {
          ora: "01:30",
          titolo: "Ballo libero e musica per tutti",
          descrizione: "",
          icona: "🎶"
        },
        {
          ora: "02:00",
          titolo: "Fine della festa",
          descrizione: "",
          icona: "🌙"
        }
      ],

      animazione: "slide",

      stile: {
        coloreTitolo: "#7865AD",
        coloreTesto: "#51436D",
        coloreAccento: "#7865AD",

        ombraTitolo: "0 1px 3px rgba(255,255,255,0.95)",
        ombraTesto: "none",

        sfondoTitolo: "rgba(250,248,255,0.80)",
        sfondoTesto: "rgba(250,248,255,0.74)"
      }
    },

    /* =========================
       REGALI
       Sezione disattivata perché
       il messaggio è già presente
       nella presentazione.
    ========================= */

    gift: {
      attivo: false,

      sfondo: "gift-bg.jpg",
      card: "gift-card.png",

      titolo: "Un pensiero speciale",
      testo: "La vostra presenza è il regalo più bello. Se desiderate farmi un pensiero, accetterò con affetto una busta chiusa.",

      animazione: "zoom"
    },

    /* =========================
       BAMBINI
    ========================= */

    kids: {
      attivo: false,

      sfondo: "kids-bg.jpg",
      card: "kids-card.png",

      titolo: "",
      testo: "",

      animazione: "zoom",

      stile: {
        coloreTitolo: "#7865AD",
        coloreTesto: "#51436D",
        coloreAccento: "#C0C0C0",

        ombraTitolo: "0 1px 3px rgba(255,255,255,0.95)",
        ombraTesto: "none",

        sfondoTitolo: "rgba(250,248,255,0.80)",
        sfondoTesto: "rgba(250,248,255,0.74)"
      }
    },

    /* =========================
       ABBIGLIAMENTO
    ========================= */

    dresscode: {
      attivo: true,

      sfondo: "dresscode-bg.jpg",
      card: "dresscode-card.png",

      titolo: "Dresscode",
      testo: "Formale",

      immagine: "dresscode.jpg",
      mostraPulsante: false,
      testoPulsante: "Vedi Dresscode",

      animazione: "fade",

      stile: {
        coloreTitolo: "#7865AD",
        coloreTesto: "#51436D",
        coloreAccento: "#C0C0C0",

        ombraTitolo: "0 1px 3px rgba(255,255,255,0.95)",
        ombraTesto: "none",

        sfondoTitolo: "rgba(250,248,255,0.80)",
        sfondoTesto: "rgba(250,248,255,0.74)"
      }
    },

    /* =========================
       CONFERMA DELLA PRESENZA
    ========================= */

    rsvp: {
      attivo: true,

      sfondo: "rsvp-bg.jpg",
      card: "rsvp-card.png",

      titolo: "Conferma la tua presenza",
      testo: "Per favore, conferma la tua presenza entro il 1° gennaio.",

      mostraWhatsapp: true,
      animazione: "zoom"
    },

    /* =========================
       FOTO FINALE
    ========================= */

    finale: {
      attivo: true,

      sfondo: "final-bg.jpg",
      card: "final-card.png",
      foto: "finale.jpg",

      titolo: "Sofia",
      frase: "Ti aspettiamo per condividere insieme questo giorno indimenticabile!",

      animazione: "fade",

      stile: {
        coloreTitolo: "#C0C0C0",
        coloreNome: "#7865AD",
        coloreTesto: "#51436D",

        ombraTitolo: "0 1px 3px rgba(255,255,255,0.9)",
        ombraNome: "0 2px 5px rgba(255,255,255,0.85)",
        ombraTesto: "0 1px 3px rgba(255,255,255,1)",

        sfondoFrase: "rgba(250,248,255,0.76)"
      }
    }

  }

};