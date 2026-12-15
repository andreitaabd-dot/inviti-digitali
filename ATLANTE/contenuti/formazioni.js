
window.registraSezione("formazioni", `
<section class="section" id="formazioni" data-group="formazione">

<style>
#formazioni {
  --fm-blue:#123a55;
  --fm-teal:#0c8b96;
  --fm-muted:#547182;
  --fm-border:#dce9ef;
}

#formazioni .fm-intro {
  color:var(--fm-muted);
  font-size:14px;
  line-height:1.85;
  margin:16px 0 25px;
}

#formazioni .fm-course {
  border:1px solid var(--fm-border);
  border-radius:20px;
  background:#fff;
  overflow:hidden;
  margin:25px 0;
  box-shadow:0 6px 25px rgba(13,57,79,.06);
}

#formazioni .fm-course-header {
  background:linear-gradient(130deg,#103651,#0c8294);
  padding:28px;
  color:#fff;
}

#formazioni .fm-course-header h3 {
  color:#fff;
  font-size:25px;
  line-height:1.25;
  margin:13px 0;
}

#formazioni .fm-course-header p {
  color:#e4f6f7;
  font-size:13px;
  line-height:1.8;
  max-width:750px;
}

#formazioni .fm-category {
  display:inline-block;
  background:rgba(255,255,255,.17);
  border:1px solid rgba(255,255,255,.28);
  color:#fff;
  padding:7px 12px;
  border-radius:25px;
  font-size:11px;
  font-weight:800;
}

#formazioni .fm-course-actions {
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  gap:10px;
  margin-top:20px;
}

#formazioni .fm-button {
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:8px;
  padding:12px 17px;
  border-radius:11px;
  font-size:13px;
  font-weight:800;
  text-decoration:none;
  cursor:pointer;
  border:0;
  font-family:inherit;
}

#formazioni .fm-button-video {
  color:#143a51;
  background:#ffc15a;
}

#formazioni .fm-button-guide {
  color:#164458;
  background:#edf7f9;
}

#formazioni .fm-course-inner {
  padding:24px;
}

#formazioni .fm-study {
  margin-top:22px;
  border-top:1px solid var(--fm-border);
  padding-top:24px;
}

#formazioni .fm-study[hidden] {
  display:none !important;
}

#formazioni .fm-section {
  margin:25px 0 35px;
}

#formazioni .fm-title {
  color:var(--fm-blue);
  font-size:21px;
  margin:0 0 15px;
}

#formazioni .fm-paragraph {
  font-size:13px;
  line-height:1.9;
  color:var(--fm-muted);
  margin:12px 0;
}

#formazioni .fm-grid {
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:13px;
  margin:17px 0;
}

#formazioni .fm-grid-two {
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:13px;
  margin:17px 0;
}

#formazioni .fm-card {
  background:#f4fafc;
  border:1px solid var(--fm-border);
  border-radius:15px;
  padding:19px;
  min-width:0;
}

#formazioni .fm-card.green {
  background:#effaf5;
  border-color:#d5ecdf;
}

#formazioni .fm-card.gold {
  background:#fff8e9;
  border-color:#f0e2bf;
}

#formazioni .fm-card.purple {
  background:#f6f1ff;
  border-color:#e5ddf6;
}

#formazioni .fm-card h4 {
  color:var(--fm-blue);
  font-size:16px;
  margin:10px 0;
}

#formazioni .fm-card p {
  color:var(--fm-muted);
  font-size:12px;
  line-height:1.8;
  margin:8px 0;
}

#formazioni .fm-card-icon {
  display:block;
  font-size:29px;
}

#formazioni .fm-note {
  background:#e9f8f4;
  border-left:4px solid #14a395;
  border-radius:10px;
  padding:17px;
  margin:19px 0;
  color:#315d57;
  font-size:13px;
  line-height:1.85;
}

#formazioni .fm-warning {
  background:#fff8e8;
  border-left:4px solid #d5a042;
  border-radius:10px;
  padding:17px;
  margin:19px 0;
  color:#745d32;
  font-size:13px;
  line-height:1.85;
}

#formazioni .fm-quote {
  background:#f2f8fc;
  padding:20px;
  border-radius:15px;
  border-left:4px solid #128b9b;
  font-size:16px;
  line-height:1.7;
  font-weight:750;
  color:#1b5166;
  margin:20px 0;
}

#formazioni .fm-list {
  color:var(--fm-muted);
  font-size:13px;
  line-height:1.95;
  padding-left:22px;
}

#formazioni .fm-list li {
  margin:8px 0;
}

#formazioni .fm-social {
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:12px;
  margin:18px 0;
}

#formazioni .fm-social-item {
  display:flex;
  gap:12px;
  align-items:flex-start;
  background:#f6fafc;
  border:1px solid var(--fm-border);
  border-radius:14px;
  padding:16px;
}

#formazioni .fm-social-item .symbol {
  font-size:26px;
  flex:none;
}

#formazioni .fm-social-item strong {
  display:block;
  color:var(--fm-blue);
  font-size:14px;
  margin-bottom:5px;
}

#formazioni .fm-social-item p {
  margin:0;
  color:var(--fm-muted);
  font-size:12px;
  line-height:1.8;
}

#formazioni .fm-exercise {
  background:#f5f2ff;
  border:1px solid #e5dcfa;
  border-radius:17px;
  padding:21px;
  margin:18px 0;
}

#formazioni .fm-exercise h4 {
  color:#3e356e;
  font-size:17px;
  margin:5px 0 14px;
}

#formazioni .fm-exercise p,
#formazioni .fm-exercise li {
  font-size:13px;
  color:#625c7b;
  line-height:1.85;
}

#formazioni .fm-check {
  display:flex;
  gap:10px;
  align-items:flex-start;
  margin:12px 0;
  font-size:13px;
  line-height:1.75;
  color:#435f70;
  cursor:pointer;
}

#formazioni .fm-check input {
  accent-color:#0c8796;
  margin-top:4px;
}

#formazioni .fm-check input:checked + span {
  text-decoration:line-through;
  opacity:.65;
}

#formazioni .fm-quiz {
  background:#f7fbfd;
  border:1px solid var(--fm-border);
  padding:18px;
  border-radius:14px;
  margin:13px 0;
}

#formazioni .fm-quiz h4 {
  color:var(--fm-blue);
  font-size:14px;
  line-height:1.7;
  margin:0 0 11px;
}

#formazioni .fm-quiz details {
  padding:11px 13px;
  background:white;
  border:1px solid #e2edf1;
  border-radius:10px;
  margin-top:10px;
}

#formazioni .fm-quiz summary {
  cursor:pointer;
  color:#087b8c;
  font-size:12px;
  font-weight:800;
}

#formazioni .fm-quiz details p {
  color:var(--fm-muted);
  line-height:1.85;
  font-size:12px;
}

#formazioni .fm-glossary {
  border:1px solid var(--fm-border);
  border-radius:12px;
  margin:9px 0;
  padding:13px 16px;
  background:#fff;
}

#formazioni .fm-glossary summary {
  cursor:pointer;
  color:var(--fm-blue);
  font-size:13px;
  font-weight:800;
}

#formazioni .fm-glossary p {
  font-size:12px;
  color:var(--fm-muted);
  line-height:1.8;
  margin:10px 0 0;
}

#formazioni .fm-divider {
  height:1px;
  border:0;
  background:#e2edf1;
  margin:30px 0;
}

#formazioni .fm-final {
  padding:24px;
  border-radius:17px;
  background:linear-gradient(140deg,#103852,#0f8795);
  color:#fff;
  margin:25px 0;
}

#formazioni .fm-final h3 {
  color:white;
  font-size:20px;
  margin:0 0 12px;
}

#formazioni .fm-final p {
  color:#e5f6f7;
  font-size:13px;
  line-height:1.85;
}

#formazioni .fm-top {
  text-align:right;
  margin:20px 0;
}

#formazioni .fm-top a {
  font-size:12px;
  text-decoration:none;
  font-weight:750;
  color:#0e7f8b;
}

@media(max-width:760px) {
  #formazioni .fm-grid,
  #formazioni .fm-grid-two,
  #formazioni .fm-social {
    grid-template-columns:1fr;
  }
  #formazioni .fm-course-header {
    padding:20px;
  }
  #formazioni .fm-course-inner {
    padding:17px;
  }
  #formazioni .fm-course-header h3 {
    font-size:22px;
  }
}
</style>

<div class="section-head">
  <span class="kicker">Biblioteca del Team · Formazione continua</span>
  <h2>Video e materiali formativi</h2>
  <p>
    Una biblioteca in continua crescita con le registrazioni
    delle formazioni, guide di studio, strategie pratiche
    ed esercizi per approfondire gli argomenti.
  </p>
</div>

<div class="section-body">

<p class="fm-intro">
  Scegli una formazione, guarda il video e, quando vuoi
  approfondire, apri la relativa guida di studio.
  <br><br>
  I materiali sono organizzati per argomento
  e possono essere consultati anche separatamente dai video.
</p>

<!-- ===================================================
     FORMAZIONE 01
=================================================== -->

<article class="fm-course" id="formazione-personal-branding">

  <div class="fm-course-header">

    <span class="fm-category">
      FORMAZIONE 01 · SOCIAL MEDIA
    </span>

    <h3>
      📱 Personal Branding e
      Social Media Marketing
    </h3>

    <p>
      Come costruire la propria identità online,
      scegliere i canali giusti, comunicare valore
      e utilizzare i social in modo strategico
      nell'attività di network marketing.
    </p>

    <div class="fm-course-actions">

      <a class="fm-button fm-button-video"
         href="https://youtu.be/U4-C3OWW7wg"
         target="_blank"
         rel="noopener noreferrer">
        ▶ Guarda il video
      </a>

      <button type="button"
              class="fm-button fm-button-guide"
              data-fm-toggle="personal-branding"
              aria-expanded="false"
              aria-controls="fm-guida-personal-branding">
        📖 Apri guida di studio ▾
      </button>

    </div>

  </div>

  <div class="fm-course-inner">

    <p class="fm-paragraph">
      <strong>In questa formazione imparerai:</strong>
      la differenza tra pubblicare e costruire un brand,
      le priorità operative, le caratteristiche dei
      principali social, come scegliere una nicchia
      e come iniziare a creare contenuti autentici.
    </p>

    <div class="fm-study"
         id="fm-guida-personal-branding"
         hidden>

      <!-- LEZIONE 01 -->

      <div class="fm-section">

        <h3 class="fm-title">
          01 · I falsi miti dei social
        </h3>

        <p class="fm-paragraph">
          Uno degli errori più comuni è pensare che basti
          aprire un profilo, pubblicare qualche video
          e aspettare risultati immediati.
        </p>

        <div class="fm-quote">
          💡 Avere un profilo social non significa
          avere una strategia di comunicazione.
        </div>

        <div class="fm-grid">

          <div class="fm-card">
            <span class="fm-card-icon">🚀</span>
            <h4>Mito: risultati immediati</h4>
            <p>
              Non è realistico aspettarsi risultati
              economici straordinari in pochi giorni
              soltanto pubblicando contenuti.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">❤️</span>
            <h4>Mito: servono tanti like</h4>
            <p>
              Le visualizzazioni e i like non raccontano
              da soli la qualità delle relazioni.
              Molte persone osservano senza interagire.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">👥</span>
            <h4>Mito: più follower, più clienti</h4>
            <p>
              Una community piccola e interessata
              può essere più utile di un pubblico
              numeroso ma poco coinvolto.
            </p>
          </div>

        </div>

        <div class="fm-note">
          <strong>🏪 La metafora del negozio</strong>
          <br>
          I social sono come la vetrina di un negozio.
          Se non spieghi cosa offri, a chi ti rivolgi
          e perché qualcuno dovrebbe fermarsi,
          la semplice presenza online serve a poco.
        </div>

      </div>

      <!-- LEZIONE 02 -->

      <div class="fm-section">

        <h3 class="fm-title">
          02 · Gestire il tempo: meno scrolling, più azione
        </h3>

        <p class="fm-paragraph">
          La formazione sottolinea il rischio dello
          <strong>scrolling passivo</strong>:
          trascorrere molto tempo a guardare i contenuti
          degli altri senza svolgere attività
          utili al proprio progetto.
        </p>

        <div class="fm-grid-two">

          <div class="fm-card gold">
            <span class="fm-card-icon">📱</span>
            <h4>Tempo disperso</h4>
            <p>
              Aprire TikTok o Instagram senza un obiettivo,
              scorrere video per ore e rimandare
              le attività programmate.
            </p>
          </div>

          <div class="fm-card green">
            <span class="fm-card-icon">📅</span>
            <h4>Tempo organizzato</h4>
            <p>
              Pianificare contenuti,
              preparare più video in una sessione,
              rispondere ai contatti e seguire
              gli appuntamenti.
            </p>
          </div>

        </div>

        <h4>Che cosa sono le APR?</h4>

        <p class="fm-paragraph">
          APR significa
          <strong>Azioni Producenti Reddito</strong>.
          Nella formazione vengono utilizzate
          per identificare le attività commerciali
          direttamente collegate
          allo sviluppo del business.
        </p>

        <div class="fm-grid">

          <div class="fm-card">
            <span class="fm-card-icon">💬</span>
            <h4>Conversazioni</h4>
            <p>
              Parlare con persone interessate
              e costruire relazioni autentiche.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">📨</span>
            <h4>Inviti</h4>
            <p>
              Invitare a conoscere il servizio
              o partecipare a una presentazione.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">🎥</span>
            <h4>Presentazioni</h4>
            <p>
              Organizzare incontri, Zoom
              e approfondimenti con chi
              desidera saperne di più.
            </p>
          </div>

        </div>

        <div class="fm-note">
          <strong>📌 Il batching</strong>
          <br>
          Significa produrre più contenuti
          in una stessa sessione.
          Per esempio, dedicare un momento
          della settimana alla registrazione
          di più video invece di doverne
          creare uno nuovo ogni giorno.
        </div>

      </div>

      <!-- LEZIONE 03 -->

      <div class="fm-section">

        <h3 class="fm-title">
          03 · I social come follow-up collettivo
        </h3>

        <p class="fm-paragraph">
          La tua pagina può diventare uno spazio
          in cui chi ti ha già conosciuto
          continua a scoprire informazioni,
          esempi e risposte alle proprie domande.
        </p>

        <div class="fm-card">

          <h4>🔄 Esempio pratico</h4>

          <ol class="fm-list">
            <li>
              Parli con una persona
              interessata a Travel Advantage.
            </li>
            <li>
              La persona visita il tuo profilo
              Instagram o TikTok.
            </li>
            <li>
              Trova video e contenuti
              che spiegano i servizi,
              le esperienze e le domande comuni.
            </li>
            <li>
              Decide se approfondire
              e può tornare a contattarti.
            </li>
          </ol>

        </div>

        <div class="fm-quote">
          ✨ Prima di proporre qualcosa,
          costruisci fiducia.
        </div>

        <p class="fm-paragraph">
          La formazione invita a sviluppare
          competenza e autorevolezza:
          non limitarsi a pubblicare offerte,
          ma conoscere realmente ciò
          di cui si parla.
        </p>

        <div class="fm-warning">
          <strong>Importante:</strong>
          essere autorevoli non significa
          presentarsi come professionisti
          con qualifiche che non si possiedono.
          Se racconti una destinazione
          che non hai visitato personalmente,
          puoi condividere informazioni ricercate,
          distinguendole dalla tua esperienza diretta.
        </div>

      </div>

      <!-- LEZIONE 04 -->

      <div class="fm-section">

        <h3 class="fm-title">
          04 · Quale social scegliere?
        </h3>

        <p class="fm-paragraph">
          Nella formazione si consiglia
          di padroneggiare un canale per volta,
          anziché cercare di essere presenti
          ovunque fin dall'inizio.
        </p>

        <div class="fm-social">

          <div class="fm-social-item">
            <span class="symbol">👥</span>
            <div>
              <strong>Facebook</strong>
              <p>
                Utile per coltivare relazioni
                con contatti già conosciuti,
                pubblicare testi e immagini,
                condividere esperienze
                e invitare alle presentazioni.
              </p>
            </div>
          </div>

          <div class="fm-social-item">
            <span class="symbol">📸</span>
            <div>
              <strong>Instagram</strong>
              <p>
                Comunicazione visiva:
                Reel, storie e caroselli.
                Richiede attenzione
                all'identità grafica
                e alla coerenza dei contenuti.
              </p>
            </div>
          </div>

          <div class="fm-social-item">
            <span class="symbol">🎵</span>
            <div>
              <strong>TikTok</strong>
              <p>
                Video rapidi, comunicazione
                più spontanea e dirette.
                Può essere utile
                per sperimentare formati
                e raccontare esperienze.
              </p>
            </div>
          </div>

          <div class="fm-social-item">
            <span class="symbol">💼</span>
            <div>
              <strong>LinkedIn</strong>
              <p>
                Ambiente professionale,
                adatto a conversazioni
                lavorative e contatti
                orientati al business.
              </p>
            </div>
          </div>

          <div class="fm-social-item">
            <span class="symbol">▶️</span>
            <div>
              <strong>YouTube</strong>
              <p>
                Contenuti di approfondimento,
                tutorial e video
                che possono continuare
                a essere consultati nel tempo.
              </p>
            </div>
          </div>

        </div>

        <div class="fm-exercise">
          <h4>✍️ Esercizio: scegli il tuo canale principale</h4>
          <p>
            Rispondi a queste domande:
          </p>
          <ol>
            <li>Su quale social ti senti più a tuo agio?</li>
            <li>Dove si trova il pubblico a cui vuoi parlare?</li>
            <li>Preferisci scrivere, registrare video o creare immagini?</li>
          </ol>
          <p>
            Scegli un canale principale e inizia da quello.
          </p>
        </div>

      </div>

      <!-- LEZIONE 05 -->

      <div class="fm-section">

        <h3 class="fm-title">
          05 · I tre pilastri del Personal Brand
        </h3>

        <p class="fm-paragraph">
          Il Personal Brand non è il logo
          di Travel Advantage o MWR Life.
          <br>
          <strong>Il brand sei tu:</strong>
          la tua storia, i tuoi valori,
          ciò che offri e la fiducia
          che costruisci nel tempo.
        </p>

        <div class="fm-grid">

          <div class="fm-card">
            <span class="fm-card-icon">🪞</span>
            <h4>1. Identità</h4>
            <p>
              Chi sei?
              Qual è la tua storia?
              Quali sono le tue passioni,
              i tuoi valori e le tue esperienze?
            </p>
          </div>

          <div class="fm-card green">
            <span class="fm-card-icon">🎁</span>
            <h4>2. Valore</h4>
            <p>
              Perché una persona
              dovrebbe seguirti?
              Quale problema
              puoi aiutarla a risolvere?
            </p>
          </div>

          <div class="fm-card gold">
            <span class="fm-card-icon">🤝</span>
            <h4>3. Reputazione</h4>
            <p>
              Sei coerente
              con quello che comunichi?
              Rispondi alle persone?
              Le informazioni che condividi
              sono affidabili?
            </p>
          </div>

        </div>

        <div class="fm-note">
          <strong>💡 Una domanda importante</strong>
          <br>
          Se domani Travel Advantage
          non comparisse più nella tua biografia,
          le persone saprebbero ancora
          chi sei e perché seguirti?
          <br><br>
          È questo il concetto centrale
          del Personal Branding.
        </div>

      </div>

      <!-- LEZIONE 06 -->

      <div class="fm-section">

        <h3 class="fm-title">
          06 · Scegliere una nicchia di mercato
        </h3>

        <p class="fm-paragraph">
          Parlare genericamente di viaggi
          significa rivolgersi a un pubblico
          molto ampio.
          <br><br>
          Scegliere una
          <strong>nicchia</strong>
          significa concentrarsi
          su un gruppo con esigenze precise.
        </p>

        <div class="fm-grid-two">

          <div class="fm-card">
            <span class="fm-card-icon">🌍</span>
            <h4>Comunicazione generica</h4>
            <p>
              "Parlo di viaggi
              e opportunità."
              <br><br>
              È un messaggio ampio,
              ma non chiarisce
              a chi vuoi rivolgerti.
            </p>
          </div>

          <div class="fm-card green">
            <span class="fm-card-icon">🎯</span>
            <h4>Comunicazione mirata</h4>
            <p>
              "Aiuto le famiglie
              a organizzare vacanze
              adatte alle loro esigenze."
              <br><br>
              Il pubblico comprende
              meglio il valore
              dei tuoi contenuti.
            </p>
          </div>

        </div>

        <h4>Esempi citati nella formazione</h4>

        <div class="fm-grid-two">

          <div class="fm-card purple">
            <h4>🌸 Parto con mamma</h4>
            <p>
              Progetto di Patrizia,
              rivolto a madri
              interessate alla formazione,
              alla crescita personale
              e alla possibilità
              di lavorare da casa.
            </p>
          </div>

          <div class="fm-card green">
            <h4>🧭 Missione Explora</h4>
            <p>
              Progetto di Katy,
              dedicato ai viaggi in famiglia,
              con particolare attenzione
              alle esigenze delle famiglie
              con bambini neurodivergenti.
            </p>
          </div>

        </div>

        <div class="fm-exercise">

          <h4>✍️ Esercizio: trova la tua nicchia</h4>

          <p>Completa mentalmente questa frase:</p>

          <div class="fm-quote">
            "Aiuto __________
            a __________
            attraverso __________."
          </div>

          <p>
            Il risultato deve essere
            coerente con la tua storia
            e con ciò che puoi realmente offrire.
          </p>

        </div>

      </div>

      <!-- LEZIONE 07 -->

      <div class="fm-section">

        <h3 class="fm-title">
          07 · Rendere riconoscibile il tuo brand
        </h3>

        <p class="fm-paragraph">
          Un brand riconoscibile
          si costruisce anche
          con piccoli elementi ricorrenti.
        </p>

        <div class="fm-grid">

          <div class="fm-card">
            <span class="fm-card-icon">🎨</span>
            <h4>Colori</h4>
            <p>
              Una palette coerente
              rende i contenuti
              più riconoscibili.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">🔤</span>
            <h4>Caratteri e grafica</h4>
            <p>
              Utilizzare uno stile visivo
              abbastanza costante
              crea continuità.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">☕</span>
            <h4>Piccoli rituali</h4>
            <p>
              Gesti o momenti
              che il pubblico
              finisce per associare
              alla tua persona.
            </p>
          </div>

        </div>

        <div class="fm-note">
          <strong>☕ Esempio dalla formazione</strong>
          <br>
          Patrizia utilizza la tazzina di caffè
          come elemento ricorrente nelle storie.
          <br><br>
          Non serve inventarsi qualcosa di artificiale:
          un rituale funziona meglio
          quando appartiene davvero
          alla propria quotidianità.
        </div>

      </div>

      <!-- LEZIONE 08 -->

      <div class="fm-section">

        <h3 class="fm-title">
          08 · Come iniziare a registrare video
        </h3>

        <p class="fm-paragraph">
          Non tutti si sentono a proprio agio
          davanti alla telecamera.
          La formazione propone
          un avvicinamento graduale.
        </p>

        <div class="fm-grid">

          <div class="fm-card">
            <span class="fm-card-icon">🎙️</span>
            <h4>Voiceover</h4>
            <p>
              Registra la tua voce
              mentre mostri immagini
              o video di viaggio.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">📱</span>
            <h4>Storie quotidiane</h4>
            <p>
              Utilizza le storie
              come esercizio
              per parlare
              in modo più spontaneo.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">😊</span>
            <h4>Parla a un amico</h4>
            <p>
              Immagina di raccontare
              qualcosa a una persona
              che conosci,
              invece di recitare
              davanti al telefono.
            </p>
          </div>

        </div>

        <div class="fm-exercise">

          <h4>🎬 Esercizio pratico: racconta la tua storia</h4>

          <p>Prepara un breve racconto seguendo questa traccia:</p>

          <ol>
            <li>Chi sono?</li>
            <li>Che cosa cercavo prima?</li>
            <li>Come ho conosciuto questo progetto?</li>
            <li>Perché ho scelto di iniziare?</li>
            <li>Che cosa desidero costruire?</li>
          </ol>

          <p>
            Non è necessario pubblicare
            subito il primo tentativo.
            Puoi registrarlo soltanto
            per esercitarti.
          </p>

        </div>

      </div>

      <!-- ESERCIZI -->

      <hr class="fm-divider">

      <div class="fm-section">

        <h3 class="fm-title">
          ✅ Metti in pratica la formazione
        </h3>

        <p class="fm-paragraph">
          Utilizza questa checklist
          per organizzare le attività
          dopo aver visto il video.
        </p>

        <div class="fm-card">

          <label class="fm-check">
            <input type="checkbox">
            <span>Ho identificato il social principale da utilizzare.</span>
          </label>

          <label class="fm-check">
            <input type="checkbox">
            <span>Ho scritto chi sono e quali valori voglio comunicare.</span>
          </label>

          <label class="fm-check">
            <input type="checkbox">
            <span>Ho definito la nicchia a cui voglio rivolgermi.</span>
          </label>

          <label class="fm-check">
            <input type="checkbox">
            <span>Ho scelto alcuni elementi visivi ricorrenti.</span>
          </label>

          <label class="fm-check">
            <input type="checkbox">
            <span>Ho organizzato un momento per creare contenuti.</span>
          </label>

          <label class="fm-check">
            <input type="checkbox">
            <span>Ho distinto il tempo per i social dalle APR.</span>
          </label>

          <label class="fm-check">
            <input type="checkbox">
            <span>Ho preparato una prima versione della mia storia personale.</span>
          </label>

          <label class="fm-check">
            <input type="checkbox">
            <span>Ho provato a registrare un video o un voiceover.</span>
          </label>

        </div>

        <p class="fm-paragraph">
          Le spunte servono come esercizio di studio
          e non vengono salvate in modo permanente.
        </p>

      </div>

      <!-- QUIZ -->

      <div class="fm-section">

        <h3 class="fm-title">
          🧠 Quiz di verifica
        </h3>

        <p class="fm-paragraph">
          Prova a rispondere
          prima di aprire la soluzione.
        </p>

        <div class="fm-quiz">
          <h4>1. Perché tanti follower non garantiscono risultati?</h4>
          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Perché il numero di follower
              non indica automaticamente
              il livello di interesse o di fiducia.
              È importante costruire
              una community pertinente
              e relazioni reali.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>2. Cosa significa APR?</h4>
          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Azioni Producenti Reddito.
              Nella formazione indica
              le attività commerciali prioritarie
              come conversazioni,
              inviti, presentazioni
              e follow-up.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>3. Che cos'è il follow-up collettivo?</h4>
          <details>
            <summary>Mostra la risposta</summary>
            <p>
              È l'utilizzo della pagina social
              come spazio in cui le persone
              già interessate possono continuare
              a conoscere il servizio,
              ricevere informazioni
              e approfondire i dubbi.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>4. Quali sono i tre pilastri del Personal Branding?</h4>
          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Identità, Valore e Reputazione.
              Definiscono chi sei,
              cosa offri e quale fiducia
              costruisci nel tempo.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>5. Perché scegliere una nicchia?</h4>
          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Per parlare in modo più specifico
              a persone con interessi
              ed esigenze riconoscibili,
              anziché utilizzare
              una comunicazione generica.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>6. Come può iniziare chi teme la telecamera?</h4>
          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Può partire da voiceover,
              brevi storie e registrazioni
              di prova, introducendo
              gradualmente il proprio volto.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>7. Che differenza c'è tra Facebook e TikTok secondo la formazione?</h4>
          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Facebook viene presentato
              come utile per i contatti caldi,
              testi e immagini;
              TikTok come più orientato
              a video rapidi, dirette
              e comunicazione spontanea.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>8. Come rendere riconoscibile un brand?</h4>
          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Utilizzando con coerenza
              colori, stile grafico,
              linguaggio ed elementi
              autentici ricorrenti.
            </p>
          </details>
        </div>

      </div>

      <!-- APPROFONDIMENTO -->

      <div class="fm-section">

        <h3 class="fm-title">
          ✍️ Domande per approfondire
        </h3>

        <div class="fm-card purple">
          <ol class="fm-list">
            <li>
              Come puoi evitare
              lo scrolling passivo
              e proteggere il tempo
              dedicato alle APR?
            </li>
            <li>
              Come puoi costruire
              autorevolezza senza limitarti
              a pubblicare offerte?
            </li>
            <li>
              In cosa si distingue
              il tuo brand personale
              dai marchi Travel Advantage
              e MWR Life?
            </li>
            <li>
              Quale nicchia
              sarebbe più coerente
              con la tua esperienza?
            </li>
            <li>
              Come puoi adattare
              gli stessi argomenti
              ai diversi canali social?
            </li>
          </ol>
        </div>

      </div>

      <!-- GLOSSARIO -->

      <div class="fm-section">

        <h3 class="fm-title">
          📚 Glossario della formazione
        </h3>

        <details class="fm-glossary">
          <summary>APR</summary>
          <p>
            Azioni Producenti Reddito:
            conversazioni, inviti,
            presentazioni e follow-up
            legati allo sviluppo dell'attività.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Autenticità</summary>
          <p>
            Comunicare in modo coerente
            con la propria vita e i propri valori,
            senza costruire una personalità artificiale.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Carosello</summary>
          <p>
            Pubblicazione composta
            da più immagini o slide
            che l'utente può scorrere.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Follow-up collettivo</summary>
          <p>
            Utilizzo dei contenuti social
            per mantenere informate
            più persone già interessate
            al proprio progetto.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Identità di Brand</summary>
          <p>
            L'insieme di storia,
            valori e caratteristiche
            che rendono riconoscibile
            una persona o un progetto.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Nicchia</summary>
          <p>
            Segmento specifico di pubblico
            a cui si rivolge
            la comunicazione.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Onnipresenza</summary>
          <p>
            Strategia che mira
            alla presenza su più piattaforme.
            La formazione consiglia
            di svilupparla gradualmente.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Personal Branding</summary>
          <p>
            Costruzione della propria
            identità professionale e pubblica
            attraverso valore,
            coerenza e reputazione.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Reputazione</summary>
          <p>
            Percezione di affidabilità
            che le persone sviluppano
            attraverso contenuti,
            comportamenti e interazioni.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Scrolling passivo</summary>
          <p>
            Tempo trascorso
            a scorrere contenuti social
            senza un obiettivo preciso.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Storytelling</summary>
          <p>
            Racconto della propria storia
            e delle proprie esperienze
            per comunicare valori
            e creare connessione.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Vetrina social</summary>
          <p>
            Metafora che paragona
            un profilo social
            alla vetrina di un negozio,
            che deve rendere chiaro
            il valore offerto.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Voiceover</summary>
          <p>
            Tecnica che utilizza
            una voce registrata
            sopra immagini o video,
            senza necessità
            di apparire in camera.
          </p>
        </details>

      </div>

      <!-- CONCLUSIONE -->

      <div class="fm-final">

        <h3>🌟 Il messaggio principale della formazione</h3>

        <p>
          Non serve diventare virali
          per costruire un progetto sui social.
          <br><br>
          Serve conoscere il proprio pubblico,
          comunicare valore,
          organizzare il tempo
          e sviluppare relazioni autentiche.
          <br><br>
          <strong>
            Il Personal Brand si costruisce
            con identità, competenza,
            costanza e reputazione.
          </strong>
        </p>

      </div>

      <p class="fm-paragraph">
        <strong>Fonte della guida:</strong>
        report di studio elaborato con NotebookLM
        dall'audio della formazione
        "Strategie di Personal Branding e Social Media Marketing".
        Il contenuto è stato riorganizzato graficamente
        per ATLANTE.
      </p>

      <div class="fm-top">
        <a href="#formazione-personal-branding">
          ↑ Torna all'inizio della formazione
        </a>
      </div>

    </div>

  </div>

</article>

<!-- FUTURE FORMAZIONI:
     aggiungere qui le prossime schede.
-->

</div>
</section>
`);

(function () {
  function initFormazioni() {
    const section = document.getElementById("formazioni");

    if (!section || section.dataset.fmReady === "1") {
      return;
    }

    section.dataset.fmReady = "1";

    section.querySelectorAll("[data-fm-toggle]").forEach(button => {
      button.addEventListener("click", function () {

        const id = this.getAttribute("data-fm-toggle");
        const guide = document.getElementById("fm-guida-" + id);

        if (!guide) return;

        const opening = guide.hidden;

        guide.hidden = !opening;
        this.setAttribute("aria-expanded", String(opening));

        this.textContent = opening
          ? "📕 Nascondi guida di studio ▴"
          : "📖 Apri guida di studio ▾";

      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFormazioni);
  } else {
    initFormazioni();
  }
})();
