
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

/* Social Media Academy: un corso con tre moduli */
#formazioni .fm-academy-nav {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:18px 0}
#formazioni .fm-academy-nav a {display:block;text-decoration:none;padding:14px;border:1px solid #dce9ef;border-radius:13px;background:#f4fafc;color:#123a55;font-size:12px;font-weight:800;line-height:1.55}
#formazioni .fm-academy-nav a:hover {background:#e8f7f8}
#formazioni .fm-module {border:1px solid #dce9ef;border-radius:17px;margin:23px 0;overflow:hidden;background:white}
#formazioni .fm-module > summary {cursor:pointer;list-style:none;padding:21px 23px;background:#f0f8fa;color:#123a55;font-size:17px;font-weight:800}
#formazioni .fm-module > summary::-webkit-details-marker {display:none}
#formazioni .fm-module > summary:after {content:'  ▾';color:#0c8b96}
#formazioni .fm-module[open] > summary:after {content:'  ▴'}
#formazioni .fm-module-body {padding:20px 23px}
#formazioni .fm-video-box {aspect-ratio:16/9;width:100%;margin:16px 0 23px;background:#0e273b;border-radius:13px;overflow:hidden}
#formazioni .fm-video-box iframe {width:100%;height:100%;border:0;display:block}
#formazioni .fm-module-meta {font-size:12px;color:#547182;line-height:1.8;margin:0 0 12px}
#formazioni .fm-mini-title {color:#123a55;font-size:17px;margin:21px 0 10px}
#formazioni .fm-task {margin:14px 0;padding:16px 18px;background:#f5f2ff;border-radius:12px;border:1px solid #e5dcfa}
#formazioni .fm-task strong {color:#453776}
@media(max-width:760px){#formazioni .fm-academy-nav{grid-template-columns:1fr}#formazioni .fm-module-body{padding:15px}#formazioni .fm-module > summary{padding:16px}}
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


<!-- ===================================================
     FORMAZIONE 02 — UN CORSO, TRE MODULI
=================================================== -->
<article class="fm-course" id="formazione-social-academy">
  <div class="fm-course-header">
    <span class="fm-category">FORMAZIONE 02 · PERCORSO IN 3 MODULI</span>
    <h3>📱 Social Media Academy</h3>
    <p>Un percorso progressivo per costruire un profilo riconoscibile, creare contenuti utili e organizzare le conversazioni nate dai social. I tre moduli appartengono allo stesso corso e possono essere aperti singolarmente.</p>
    <div class="fm-course-actions"><a class="fm-button fm-button-video" href="#fm-social-modulo-1">▶ Inizia dal modulo 1</a></div>
  </div>
  <div class="fm-course-inner">
    <p class="fm-paragraph"><strong>Come seguire il corso:</strong> guarda un video alla volta, leggi la guida del modulo, svolgi l'attività pratica e verifica la comprensione con le domande finali. I video sono registrazioni formative; le guide riassumono e riorganizzano i concetti didattici emersi dalle trascrizioni.</p>
    <nav class="fm-academy-nav" aria-label="Moduli Social Media Academy">
      <a href="#fm-social-modulo-1">01 · Profilo, pubblico e contenuti</a>
      <a href="#fm-social-modulo-2">02 · Analisi dei profili e Reel</a>
      <a href="#fm-social-modulo-3">03 · Organizzazione, dirette e follow-up</a>
    </nav>

    <details class="fm-module" id="fm-social-modulo-1" open>
      <summary>Modulo 1 · Costruire il profilo e imparare a comunicare</summary>
      <div class="fm-module-body">
        <p class="fm-module-meta">🎬 Video 1 · Circa 68 minuti · <a href="https://youtu.be/Se0XV6DrPVo" target="_blank" rel="noopener noreferrer">Apri su YouTube</a></p>
        <div class="fm-video-box"><iframe src="https://www.youtube-nocookie.com/embed/Se0XV6DrPVo" title="Social Media Academy – Modulo 1" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
        <h4 class="fm-mini-title">🎯 Obiettivo del modulo</h4>
        <p class="fm-paragraph">Definire a chi vuoi parlare, quale messaggio comunicare e come rendere chiaro il tuo profilo prima di concentrarti sulla pubblicazione.</p>
        <h4 class="fm-mini-title">1. Parti dalla mappa del tuo messaggio</h4>
        <p class="fm-paragraph">Il punto di partenza non è il numero di follower: è capire chi sei, chi vuoi raggiungere e perché qualcuno dovrebbe seguire i tuoi contenuti. La formazione propone di preparare una mappa concettuale del messaggio e solo dopo organizzare il profilo.</p>
        <div class="fm-grid-two">
          <div class="fm-card"><span class="fm-card-icon">👥</span><h4>Pubblico</h4><p>Persone che amano viaggiare, cercano consigli concreti o vogliono conoscere un progetto collegato al turismo: scegli il gruppo a cui parlare con maggiore chiarezza.</p></div>
          <div class="fm-card green"><span class="fm-card-icon">🧭</span><h4>Messaggio</h4><p>Una promessa realistica e utile: esperienze, suggerimenti, risposte e spiegazioni. Evita descrizioni vaghe e messaggi puramente promozionali.</p></div>
        </div>
        <h4 class="fm-mini-title">2. Il profilo deve presentarti in pochi secondi</h4>
        <p class="fm-paragraph">Nome, immagine, biografia e storie in evidenza lavorano insieme. Nella formazione vengono suggerite raccolte di storie che aiutino i visitatori a conoscerti e a capire che cosa offre la piattaforma. Se parli sia di viaggi sia di opportunità professionale, distingui i due filoni senza confonderli.</p>
        <div class="fm-note"><strong>💡 Esempio pratico</strong><br>Un profilo orientato ai viaggi può mostrare chi sei, esperienze personali, consigli di viaggio e una raccolta dedicata alla piattaforma. La presentazione dell'attività può essere spiegata in uno spazio separato, per chi è interessato.</div>
        <h4 class="fm-mini-title">3. Pubblicare con una struttura chiara</h4>
        <p class="fm-paragraph">Non serve affidarsi a grandi quantità di video ogni giorno. La formazione dà importanza a contenuti comprensibili, all'attenzione nei primi secondi e alla capacità di mantenere l'interesse fino alla fine.</p>
        <div class="fm-grid">
          <div class="fm-card"><span class="fm-card-icon">🎣</span><h4>Gancio</h4><p>Apri con una domanda, un problema reale o un'informazione utile.</p></div>
          <div class="fm-card"><span class="fm-card-icon">🎬</span><h4>Sviluppo</h4><p>Mostra un esempio semplice, una spiegazione o un confronto verificabile.</p></div>
          <div class="fm-card"><span class="fm-card-icon">💬</span><h4>Invito all'azione</h4><p>Invita a commentare o chiedere maggiori informazioni, senza forzature.</p></div>
        </div>
        <h4 class="fm-mini-title">4. Rendere il video accessibile e riconoscibile</h4>
        <p class="fm-paragraph">Titolo, descrizione, parole chiave e sottotitoli aiutano a chiarire l'argomento. Anche il tono visivo e il formato devono essere coerenti con il pubblico. Osserva i contenuti che ti piacciono, ma adatta la tecnica alla tua identità senza copiare.</p>
        <div class="fm-task"><strong>✍️ Esercizio del modulo 1</strong><ol class="fm-list"><li>Scrivi a chi vuoi parlare in una frase.</li><li>Prepara una biografia con identità, argomento e motivo per seguirti.</li><li>Progetta tre storie in evidenza: chi sono, viaggi, piattaforma.</li><li>Scrivi uno script di 30 secondi con gancio, esempio e invito all'azione.</li></ol></div>
        <div class="fm-quiz"><h4>🧠 Verifica rapida</h4><p class="fm-paragraph">Da cosa conviene partire: pubblicare ogni giorno o definire pubblico e messaggio?</p><details><summary>Mostra la risposta</summary><p>Prima definire pubblico e messaggio: la pubblicazione diventa più coerente e comprensibile.</p></details></div>
        <div class="fm-quiz"><h4>🧠 Verifica rapida</h4><p class="fm-paragraph">A cosa servono il gancio iniziale e i sottotitoli?</p><details><summary>Mostra la risposta</summary><p>Il gancio attira l'attenzione; i sottotitoli rendono chiaro e più accessibile il contenuto.</p></details></div>
      </div>
    </details>

    <details class="fm-module" id="fm-social-modulo-2">
      <summary>Modulo 2 · Analizzare il profilo e creare Reel con un obiettivo</summary>
      <div class="fm-module-body">
        <p class="fm-module-meta">🎬 Video 2 · Circa 63 minuti · <a href="https://youtu.be/RIKwEdXyExM" target="_blank" rel="noopener noreferrer">Apri su YouTube</a></p>
        <div class="fm-video-box"><iframe src="https://www.youtube-nocookie.com/embed/RIKwEdXyExM" title="Social Media Academy – Modulo 2" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
        <h4 class="fm-mini-title">🎯 Obiettivo del modulo</h4>
        <p class="fm-paragraph">Rivedere un profilo esistente o appena creato, individuare cosa comunica e progettare Reel diversi in base al risultato che vuoi ottenere.</p>
        <h4 class="fm-mini-title">1. Revisione pratica del profilo</h4>
        <p class="fm-paragraph">La seconda formazione riparte dal lavoro fatto sui profili e mostra esempi concreti di presentazioni, biografie e collegamenti. Controlla se una persona che non ti conosce capisce subito il tema del profilo e come approfondirlo.</p>
        <div class="fm-grid-two">
          <div class="fm-card"><span class="fm-card-icon">🔎</span><h4>Controllo di chiarezza</h4><p>Foto leggibile, nome riconoscibile, biografia semplice, argomenti coerenti e link pertinenti.</p></div>
          <div class="fm-card green"><span class="fm-card-icon">🔗</span><h4>Percorso del visitatore</h4><p>Chi vede un Reel deve riuscire a passare al tuo profilo e trovare facilmente le informazioni promesse.</p></div>
        </div>
        <h4 class="fm-mini-title">2. Tipologie di Reel e obiettivi</h4>
        <p class="fm-paragraph">Nel video si parla di quattro tipologie di Reel da alternare. La distinzione pratica è nell'obiettivo: attirare persone nuove, offrire valore, costruire fiducia e aprire conversazioni. Il contenuto va scelto in funzione del risultato, non soltanto delle visualizzazioni.</p>
        <div class="fm-grid-two">
          <div class="fm-card"><h4>🌍 Farsi scoprire</h4><p>Curiosità o consigli su una destinazione che possano raggiungere persone che non ti seguono.</p></div>
          <div class="fm-card green"><h4>🎁 Dare valore</h4><p>Spiegare un accorgimento concreto, un confronto o un errore comune da evitare.</p></div>
          <div class="fm-card purple"><h4>❤️ Costruire fiducia</h4><p>Raccontare un'esperienza personale, mostrando come sei arrivata a una scelta.</p></div>
          <div class="fm-card gold"><h4>💬 Avviare un dialogo</h4><p>Rispondere a una domanda frequente e invitare chi è interessato a chiedere dettagli.</p></div>
        </div>
        <h4 class="fm-mini-title">3. Problemi reali, senza promesse irrealistiche</h4>
        <p class="fm-paragraph">La formazione insiste sulla comunicazione credibile. Puoi parlare di bisogni quotidiani, budget e desiderio di viaggiare, ma evita affermazioni su guadagni garantiti o risultati improbabili. Se mostri prezzi e risparmi, verifica sempre date, condizioni e disponibilità del confronto.</p>
        <div class="fm-warning"><strong>⚠️ Attenzione ai messaggi commerciali</strong><br>Non trasformare una possibilità in una promessa. Racconta ciò che puoi documentare e non dare per certo un risultato economico o uno sconto valido per tutti.</div>
        <h4 class="fm-mini-title">4. Dalla singola idea al piano editoriale</h4>
        <p class="fm-paragraph">Non tutti i Reel devono vendere qualcosa. Alterna contenuti informativi, personali e conversazionali. Misura non soltanto like e visualizzazioni, ma anche domande, salvataggi e qualità delle conversazioni.</p>
        <div class="fm-task"><strong>✍️ Esercizio del modulo 2</strong><ol class="fm-list"><li>Rivedi la biografia con gli occhi di un visitatore nuovo.</li><li>Prepara quattro idee di Reel: scoperta, valore, fiducia e conversazione.</li><li>Per ogni Reel scrivi gancio, messaggio, esempio e invito all'azione.</li><li>Verifica che nessuna frase prometta risultati non dimostrabili.</li></ol></div>
        <div class="fm-quiz"><h4>🧠 Verifica rapida</h4><p class="fm-paragraph">Perché alternare Reel con obiettivi differenti?</p><details><summary>Mostra la risposta</summary><p>Per farsi conoscere, dimostrare utilità, creare fiducia e favorire conversazioni, senza pubblicare soltanto messaggi promozionali.</p></details></div>
        <div class="fm-quiz"><h4>🧠 Verifica rapida</h4><p class="fm-paragraph">È corretto promettere un guadagno specifico per attirare persone?</p><details><summary>Mostra la risposta</summary><p>No. I risultati non sono garantiti; le affermazioni devono essere accurate e verificabili.</p></details></div>
      </div>
    </details>

    <details class="fm-module" id="fm-social-modulo-3">
      <summary>Modulo 3 · Organizzare il lavoro, le dirette e i follow-up</summary>
      <div class="fm-module-body">
        <p class="fm-module-meta">🎬 Video 3 · Circa 76 minuti · <a href="https://youtu.be/PZL6kHzkUQY" target="_blank" rel="noopener noreferrer">Apri su YouTube</a></p>
        <div class="fm-video-box"><iframe src="https://www.youtube-nocookie.com/embed/PZL6kHzkUQY" title="Social Media Academy – Modulo 3" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
        <h4 class="fm-mini-title">🎯 Obiettivo del modulo</h4>
        <p class="fm-paragraph">Trasformare le idee in un metodo sostenibile: preparazione dei video, inviti all'azione, dirette, organizzazione dei contatti e follow-up rispettosi.</p>
        <h4 class="fm-mini-title">1. Ottimizzare il tempo di produzione</h4>
        <p class="fm-paragraph">La formazione suggerisce di non ricominciare da zero ogni volta che devi pubblicare. Raccogli idee e domande frequenti, prepara script brevi, registra più contenuti insieme e distribuisci il lavoro in momenti distinti.</p>
        <div class="fm-grid">
          <div class="fm-card"><h4>🗂️ Raccolta idee</h4><p>Annota domande, esperienze e suggerimenti di viaggio.</p></div>
          <div class="fm-card green"><h4>📝 Preparazione</h4><p>Scrivi gancio, spiegazione ed eventuale invito finale.</p></div>
          <div class="fm-card purple"><h4>🎬 Registrazione</h4><p>Realizza più contenuti in una sessione e monta in un secondo momento.</p></div>
        </div>
        <h4 class="fm-mini-title">2. Call to action e dirette</h4>
        <p class="fm-paragraph">Una call to action è una richiesta semplice rivolta a chi guarda: salvare, commentare o scrivere per approfondire. Durante le dirette, mantieni chiaro il tema, mostra esempi comprensibili e rispondi alle domande senza forzare l'interesse delle persone.</p>
        <div class="fm-note"><strong>💡 Esempio</strong><br>«Se ti interessa capire come confronto le soluzioni per i miei viaggi, scrivimi e ti spiego come faccio». È un invito alla conversazione, non una promessa di risparmio per tutti.</div>
        <h4 class="fm-mini-title">3. Organizzare i contatti</h4>
        <p class="fm-paragraph">La terza formazione affronta la classificazione dei contatti e l'uso di etichette per ricordare in quale fase si trova una conversazione. Separare chi ha chiesto informazioni, chi ha già visto una presentazione e chi desidera essere ricontattato aiuta a non ripetere messaggi indistinti.</p>
        <div class="fm-grid-two">
          <div class="fm-card"><h4>🏷️ Etichette utili</h4><p>Nuova richiesta, informazioni inviate, appuntamento concordato, follow-up, non interessato.</p></div>
          <div class="fm-card gold"><h4>📅 Promemoria</h4><p>Segna ciò che la persona ha chiesto e quando preferisce essere ricontattata. Rispetta sempre un rifiuto.</p></div>
        </div>
        <h4 class="fm-mini-title">4. Follow-up come prosecuzione del dialogo</h4>
        <p class="fm-paragraph">Il follow-up non deve diventare inseguimento: serve a riprendere una conversazione esistente, chiedere se ci sono domande e offrire chiarimenti utili. Personalizza il messaggio in base a ciò che la persona ha realmente espresso.</p>
        <div class="fm-quote">💬 Prima ascolta, poi rispondi. Una relazione autentica vale più di una sequenza di messaggi automatici.</div>
        <div class="fm-task"><strong>✍️ Esercizio del modulo 3</strong><ol class="fm-list"><li>Raccogli dieci idee per contenuti a partire da domande reali.</li><li>Prepara tre script brevi e organizza una sessione di registrazione.</li><li>Scrivi due inviti all'azione diversi: uno per un Reel e uno per una diretta.</li><li>Definisci tre etichette per i contatti e un modello di follow-up rispettoso.</li></ol></div>
        <div class="fm-quiz"><h4>🧠 Verifica rapida</h4><p class="fm-paragraph">Che vantaggio offre registrare più video nella stessa sessione?</p><details><summary>Mostra la risposta</summary><p>Riduce il tempo speso a preparare ogni singola registrazione e aiuta a mantenere una pubblicazione sostenibile.</p></details></div>
        <div class="fm-quiz"><h4>🧠 Verifica rapida</h4><p class="fm-paragraph">Che cosa distingue un buon follow-up da un messaggio insistente?</p><details><summary>Mostra la risposta</summary><p>Il buon follow-up parte dall'interesse espresso, offre informazioni pertinenti e rispetta tempi e volontà della persona.</p></details></div>
      </div>
    </details>

    <details class="fm-section fm-glossary-container">
      <summary class="fm-title">📚 Glossario del corso</summary>
      <div class="fm-glossary-content">
        <p><strong>Gancio (hook):</strong> La prima frase o immagine di un contenuto, pensata per chiarire subito il tema e catturare l'attenzione.</p>
        <p><strong>Reel:</strong> Video breve verticale, distribuito tramite le funzionalità social dedicate.</p>
        <p><strong>Call to action (CTA):</strong> Invito esplicito a compiere un'azione, ad esempio commentare, salvare o chiedere informazioni.</p>
        <p><strong>Batching:</strong> Preparazione o registrazione di più contenuti in un'unica sessione di lavoro.</p>
        <p><strong>Follow-up:</strong> Contatto successivo a una conversazione precedente, finalizzato a chiarire dubbi o proseguire il dialogo quando gradito.</p>
        <p><strong>Algoritmo:</strong> Insieme di sistemi che contribuiscono a selezionare e ordinare i contenuti mostrati agli utenti; il funzionamento varia nel tempo.</p>
      </div>
    </details>
    <div class="fm-final"><h3>🎓 Hai concluso Social Media Academy?</h3><p>Rivedi il tuo profilo, pianifica quattro Reel con obiettivi differenti e prepara una routine sostenibile per creare contenuti e seguire le conversazioni. Non servono promesse straordinarie: contano utilità, chiarezza e continuità.</p></div>
    <p class="fm-paragraph"><strong>Materiali di riferimento:</strong> registrazioni Social 1, Social 2 e Social 3, con guide didattiche rielaborate dalle rispettive trascrizioni Zoom. Gli esempi di applicazione sono proposte pratiche di studio.</p>
    <div class="fm-top"><a href="#formazione-social-academy">↑ Torna all'inizio del corso</a></div>
  </div>
</article>


<!-- ===========================================
     FORMAZIONE 03 — DALL'INVITO AL CLOSING
     Corso testuale: 4 moduli richiudibili
=========================================== -->

<style>
#formazioni .fm-sales-module {
  border:1px solid #dce9ef;
  border-radius:15px;
  margin:15px 0;
  overflow:hidden;
  background:#fff;
}
#formazioni .fm-sales-module > summary {
  cursor:pointer;
  list-style:none;
  padding:20px;
  font-size:16px;
  font-weight:800;
  color:#123a55;
  background:#f0f8fa;
}
#formazioni .fm-sales-module > summary::-webkit-details-marker {
  display:none;
}
#formazioni .fm-sales-module > summary::after {
  content:" +";
  float:right;
  color:#0c8b96;
}
#formazioni .fm-sales-module[open] > summary::after {
  content:" −";
}
#formazioni .fm-sales-body {
  padding:20px;
}
#formazioni .fm-sales-body h4 {
  color:#123a55;
  margin:23px 0 10px;
}
#formazioni .fm-sales-example {
  background:#e9f8f4;
  border-left:4px solid #14a395;
  border-radius:10px;
  padding:16px;
  margin:15px 0;
  color:#315d57;
  font-size:13px;
  line-height:1.85;
}
#formazioni .fm-sales-task {
  background:#f5f2ff;
  border:1px solid #e5dcfa;
  border-radius:12px;
  padding:17px;
  margin:20px 0;
  font-size:13px;
  line-height:1.85;
}
#formazioni .fm-sales-quiz {
  background:#f4fafc;
  border-radius:12px;
  padding:17px;
  margin:15px 0;
  font-size:13px;
  line-height:1.8;
}
#formazioni .fm-sales-quiz details {
  margin-top:10px;
}
#formazioni .fm-sales-quiz summary {
  cursor:pointer;
  color:#0c8b96;
  font-weight:800;
}
@media(max-width:700px) {
  #formazioni .fm-sales-body {
    padding:15px;
  }
}
</style>

<article class="fm-course" id="formazione-invito-closing">

  <div class="fm-course-header">
    <span class="fm-category">
      FORMAZIONE 03 · CORSO PRATICO
    </span>

    <h3>🤝 Dall'invito al closing</h3>

    <p>
      Impara a creare un primo contatto naturale,
      accompagnare una persona alla presentazione,
      costruire fiducia e gestire le decisioni
      e i follow-up con professionalità.
    </p>

    <p>
      📖 Corso di studio · 4 moduli ·
      Esempi, esercizi e verifiche
    </p>
  </div>

  <div class="fm-course-inner">

    <p class="fm-paragraph">
      Questa guida rielabora i contenuti di una
      serie di formazioni del team dedicate a invito,
      presentazione, edificazione e closing.
      I moduli possono essere studiati
      separatamente e non richiedono un video.
    </p>

    <!-- MODULO 1 -->

    <details class="fm-sales-module">
      <summary>01 · L'invito: creare curiosità</summary>

      <div class="fm-sales-body">

        <h4>🎯 Obiettivo</h4>
        <p class="fm-paragraph">
          Imparare a contattare una persona
          in modo personalizzato, senza trasformare
          il primo messaggio in una presentazione
          completa del progetto.
        </p>

        <h4>1. Parti dalla lista contatti</h4>
        <p class="fm-paragraph">
          Prima di scrivere, riprendi la tua lista
          contatti e considera le informazioni
          che la persona ti ha condiviso:
          interessi, passioni, esigenze e obiettivi.
          Annota solo informazioni pertinenti,
          raccolte in modo rispettoso.
        </p>

        <div class="fm-grid-two">
          <div class="fm-card">
            <h4>🌍 Interesse nei viaggi</h4>
            <p>
              Ama viaggiare, sta organizzando
              una vacanza oppure è curioso
              di conoscere nuove destinazioni.
            </p>
          </div>
          <div class="fm-card green">
            <h4>💼 Interesse nel business</h4>
            <p>
              Sta esplorando nuove attività,
              vuole informazioni su un progetto
              indipendente oppure cerca
              un'attività compatibile con
              i propri impegni.
            </p>
          </div>
        </div>

        <h4>2. Personalizza il messaggio</h4>
        <p class="fm-paragraph">
          La formazione sottolinea l'importanza
          di non mandare lo stesso testo identico
          a tutti. Il messaggio dovrebbe avere
          un motivo concreto e comprensibile.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Esempio: persona che ama viaggiare</strong>
          <p>
            «Ciao! Mi sono ricordata che ti piace
            tantissimo viaggiare. Sto utilizzando
            una piattaforma internazionale dedicata
            ai viaggi e ho pensato che potrebbe
            interessarti conoscerla.
            Ti va se ti racconto di cosa si tratta?»
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>💬 Esempio: interesse nel business</strong>
          <p>
            «Ciao! Mi ricordo che tempo fa mi avevi
            detto che stavi valutando nuove opportunità.
            Sto portando avanti un progetto nel
            settore turistico e ho pensato a te.
            Ti andrebbe di capire come funziona?»
          </p>
        </div>

        <h4>3. L'invito non è la presentazione</h4>
        <p class="fm-paragraph">
          Durante l'invito non serve spiegare
          ogni servizio, abbonamento, qualifica
          o modalità di compenso.
          Il primo obiettivo è comprendere
          se esiste un interesse reale.
        </p>

        <div class="fm-note">
          <strong>💡 Concetto chiave</strong>
          <p>
            Un invito efficace è breve,
            personale e lascia spazio
            alla risposta della persona.
            Incuriosire non significa
            nascondere informazioni importanti.
          </p>
        </div>

        <h4>4. Concorda il passo successivo</h4>
        <p class="fm-paragraph">
          Se la persona è interessata, proponi
          una breve videochiamata oppure un video
          informativo. Chiedi quando preferisce
          riceverlo o guardarlo, evitando di
          inviare materiale senza accordarsi.
        </p>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio pratico</strong>
          <ol class="fm-list">
            <li>
              Scegli tre persone realmente
              interessate ai viaggi o al business.
            </li>
            <li>
              Per ciascuna scrivi il motivo
              per cui hai pensato a lei.
            </li>
            <li>
              Prepara tre inviti brevi
              e differenti.
            </li>
            <li>
              Controlla che ogni messaggio
              contenga una domanda semplice
              a cui sia possibile rispondere.
            </li>
          </ol>
        </div>

        <div class="fm-sales-quiz">
          <strong>🧠 Verifica</strong>
          <p>
            Perché è meglio non utilizzare
            un messaggio identico per tutti?
          </p>
          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Perché interessi ed esigenze cambiano.
              Un invito personalizzato dimostra
              ascolto e rende più pertinente
              la conversazione.
            </p>
          </details>
        </div>
      </div>
    </details>

    <!-- MODULO 2 -->

    <details class="fm-sales-module">
      <summary>02 · La presentazione: accompagnare la persona</summary>

      <div class="fm-sales-body">

        <h4>🎯 Obiettivo</h4>
        <p class="fm-paragraph">
          Imparare a organizzare una presentazione,
          utilizzare correttamente gli strumenti
          informativi e comprendere quali aspetti
          interessano alla persona.
        </p>

        <h4>1. Scegli lo strumento adatto</h4>
        <p class="fm-paragraph">
          La formazione propone l'utilizzo di
          video informativi e presentazioni.
          Lo strumento può variare in base
          al contatto e alla situazione:
          per qualcuno è più utile guardare
          un video, per altri una videochiamata
          permette di chiarire immediatamente
          le domande.
        </p>

        <div class="fm-grid-two">
          <div class="fm-card">
            <h4>🎥 Video</h4>
            <p>
              Utile quando la persona preferisce
              guardare le informazioni in autonomia,
              in un momento concordato.
            </p>
          </div>
          <div class="fm-card green">
            <h4>🖥️ Videochiamata</h4>
            <p>
              Utile per ascoltare le esigenze,
              fare domande e spiegare gli aspetti
              che richiedono chiarimenti.
            </p>
          </div>
        </div>

        <h4>2. Non anticipare tutta la presentazione</h4>
        <p class="fm-paragraph">
          Evita di inviare molti messaggi
          contenenti spiegazioni frammentate.
          Concorda il momento della presentazione
          e lascia che la persona possa
          comprendere il quadro generale.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Esempio</strong>
          <p>
            «Ti posso mostrare come funziona
            la piattaforma. Preferisci fare
            una breve videochiamata oppure
            guardare prima il video informativo?»
          </p>
        </div>

        <h4>3. Scopri cosa ha suscitato interesse</h4>
        <p class="fm-paragraph">
          Dopo la presentazione, invece di
          ripetere tutte le caratteristiche,
          chiedi quale parte abbia attirato
          maggiormente l'attenzione.
          La formazione propone di distinguere
          soprattutto tra interesse nei viaggi
          e interesse nell'attività.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Domanda utile</strong>
          <p>
            «Cosa ti ha incuriosito di più:
            la parte dedicata ai viaggi,
            quella dell'attività oppure entrambe?»
          </p>
        </div>

        <h4>4. Ascolta e chiarisci</h4>
        <p class="fm-paragraph">
          Una volta identificato l'interesse,
          chiedi cosa vorrebbe approfondire.
          Rispondi utilizzando informazioni
          verificabili, soprattutto quando
          si parla di prezzi, condizioni
          degli abbonamenti o compensi.
        </p>

        <div class="fm-warning">
          <strong>⚠️ Attenzione</strong>
          <p>
            Non promettere risparmi o guadagni
            garantiti. I prezzi dipendono
            dalle condizioni delle prenotazioni
            e i risultati economici possono variare.
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio pratico</strong>
          <ol class="fm-list">
            <li>
              Prepara una spiegazione di un minuto
              sulla piattaforma Travel Advantage.
            </li>
            <li>
              Scegli quale strumento utilizzeresti
              per una persona interessata ai viaggi.
            </li>
            <li>
              Prepara tre domande per capire
              quali aspetti desidera approfondire.
            </li>
          </ol>
        </div>

        <div class="fm-sales-quiz">
          <strong>🧠 Verifica</strong>
          <p>
            Qual è l'obiettivo della conversazione
            dopo una presentazione?
          </p>
          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Capire cosa interessa alla persona,
              ascoltare eventuali dubbi
              e darle informazioni pertinenti
              per valutare la proposta.
            </p>
          </details>
        </div>
      </div>
    </details>

    <!-- MODULO 3 -->

    <details class="fm-sales-module">
      <summary>03 · L'edificazione: costruire credibilità</summary>

      <div class="fm-sales-body">

        <h4>🎯 Obiettivo</h4>
        <p class="fm-paragraph">
          Imparare a presentare in modo credibile
          una persona, un servizio o il progetto,
          creando le condizioni per un confronto
          professionale e trasparente.
        </p>

        <h4>1. Che cosa significa edificare?</h4>
        <p class="fm-paragraph">
          Nella formazione, edificare significa
          valorizzare la credibilità e
          la competenza di chi partecipa
          a una presentazione.
          Non significa fare complimenti
          esagerati o inventare risultati.
        </p>

        <h4>2. Presenta la persona che ti affianca</h4>
        <p class="fm-paragraph">
          Quando chiedi supporto a uno sponsor
          o a una persona più esperta,
          spiega perché hai scelto proprio
          quel collaboratore e quale contributo
          può offrire alla conversazione.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Esempio di edificazione</strong>
          <p>
            «Ti presento una persona del nostro team
            che conosce bene la piattaforma
            e che può aiutarti a chiarire
            le domande sul suo funzionamento.
            Mi fa piacere che possiamo
            confrontarci insieme.»
          </p>
        </div>

        <h4>3. Presenta anche il tuo contatto</h4>
        <p class="fm-paragraph">
          L'edificazione funziona in entrambe
          le direzioni. Quando coinvolgi
          un'altra persona del team, presenta
          il tuo contatto con rispetto,
          evitando di condividere dettagli
          personali che non desidera
          rendere pubblici.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Esempio</strong>
          <p>
            «Ti presento una persona interessata
            a conoscere meglio la piattaforma.
            Ama viaggiare e vorrebbe capire
            come confrontare le offerte
            e quali servizi sono disponibili.»
          </p>
        </div>

        <h4>4. Il valore della collaborazione</h4>
        <p class="fm-paragraph">
          La formazione sottolinea che
          chiedere aiuto a un collaboratore
          esperto è parte del percorso
          di apprendimento, soprattutto
          quando si è all'inizio.
          Osservare una presentazione,
          prendere appunti e fare pratica
          aiuta a sviluppare autonomia.
        </p>

        <h4>5. La chiamata a tre: ruoli e responsabilità</h4>
        <p class="fm-paragraph">
          La chiamata a tre coinvolge il prospect, lo sponsor diretto
          (chi ha invitato il contatto) e il leader o upline che lo affianca.
          Lo sponsor organizza la chiamata, invia il link e conduce il confronto.
          È il ponte tra il prospect e il leader e rimane il suo punto di riferimento.
        </p>
        <div class="fm-card">
          <h4>👤 Prospect</h4>
          <p>È il protagonista della conversazione: esprime esigenze, obiettivi, dubbi e domande.</p>
        </div>
        <div class="fm-grid-two">
          <div class="fm-card">
            <h4>🤝 Sponsor diretto</h4>
            <p>Apre la chiamata, presenta entrambe le persone, pone domande,
              racconta la propria esperienza e conduce il closing.</p>
          </div>
          <div class="fm-card green">
            <h4>🎓 Leader / Upline</h4>
            <p>Interviene quando serve una competenza maggiore, chiarisce i dubbi
              e sostiene lo sponsor senza sostituirsi a lui.</p>
          </div>
        </div>
        <h4>6. La doppia edificazione nella pratica</h4>
        <p class="fm-paragraph">
          All'apertura presenta il leader spiegando il vostro rapporto e il motivo
          per cui lo hai coinvolto. Presenta poi il prospect valorizzando ciò che
          conosci di lui e il motivo del suo interesse. Entrambi devono sentirsi a proprio agio.
        </p>
        <div class="fm-sales-example">
          <strong>💬 Esempio di apertura</strong>
          <p>«Ti presento [nome], la persona che mi ha fatto conoscere il progetto
            e che mi sta affiancando nel mio percorso. Le ho chiesto di essere qui
            per aiutarci a chiarire eventuali domande.»</p>
          <p>«[Nome del leader], ti presento [nome del prospect]. Ci siamo conosciuti
            parlando di viaggi e vorrebbe capire meglio come funziona la piattaforma.»</p>
        </div>
        <h4>7. Dall'affiancamento all'autonomia</h4>
        <p class="fm-paragraph">
          Nelle prime una, due o tre chiamate il leader può mostrare al nuovo
          collaboratore come condurre il closing. Dalla quarta, secondo il metodo
          proposto nella formazione, lo sponsor prende la conduzione e il leader
          rimane un ospite di supporto. Allenati con simulazioni prima delle chiamate.
          Quando costruirai un team, dovrai saper trasmettere lo stesso metodo ai tuoi collaboratori.
        </p>

        <div class="fm-note">
          <strong>💡 Regola pratica</strong>
          <p>
            Valorizza solo competenze,
            esperienze e risultati
            che conosci e puoi confermare.
            La fiducia nasce da informazioni
            autentiche.
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio pratico</strong>
          <ol class="fm-list">
            <li>
              Scrivi una breve presentazione
              di una persona del team.
            </li>
            <li>
              Indica due competenze reali
              che può mettere a disposizione.
            </li>
            <li>
              Prepara una presentazione
              rispettosa del tuo contatto.
            </li>
            <li>
              Simula una videochiamata
              con un altro componente del team.
            </li>
          </ol>
        </div>

        <div class="fm-sales-quiz">
          <strong>🧠 Verifica</strong>
          <p>
            Edificare significa attribuire
            risultati importanti a qualcuno
            anche quando non sono verificati?
          </p>
          <details>
            <summary>Mostra la risposta</summary>
            <p>
              No. Significa presentare
              in modo credibile esperienze
              e competenze reali,
              senza inventare risultati.
            </p>
          </details>
        </div>
      </div>
    </details>

    <!-- MODULO 4 -->

    <details class="fm-sales-module">
      <summary>04 · Closing e follow-up: aiutare a decidere</summary>

      <div class="fm-sales-body">

        <h4>🎯 Obiettivo</h4>
        <p class="fm-paragraph">
          Comprendere come concludere
          una presentazione, rispondere
          alle domande e concordare
          un eventuale passo successivo,
          senza esercitare pressioni.
        </p>

        <h4>La struttura della chiamata di closing</h4>
        <p class="fm-paragraph">
          La durata indicativa è di 20–25 minuti. Non è un limite rigido:
          se il prospect desidera approfondire, la conversazione può durare di più.
          Evita invece di prolungarla con un monologo.
        </p>
        <ol class="fm-list">
          <li><strong>Apertura e doppia edificazione (2–3 minuti):</strong> presenta le persone e crea un clima sereno.</li>
          <li><strong>Scoperta (5–7 minuti):</strong> poni domande per comprendere esigenze e obiettivi.</li>
          <li><strong>Testimonianza (circa 5 minuti):</strong> racconta perché hai iniziato, cosa stai facendo e la tua esperienza nella community.</li>
          <li><strong>Dubbi e domande:</strong> coinvolgi il leader quando necessario.</li>
          <li><strong>Chiusura:</strong> chiarisci la decisione e concorda un eventuale passo successivo.</li>
        </ol>
        <div class="fm-note">
          <strong>💡 La regola 70/30</strong>
          <p>Indicativamente il 70% della conversazione è dedicato al prospect
            e il restante 30% agli interventi dello sponsor e del leader.
            Ascoltare è più importante che ripetere la presentazione.</p>
        </div>
        <h4>Domande strategiche e visione</h4>
        <p class="fm-paragraph">Non concentrarti sulla tua qualifica o sulla necessità
          di ottenere un'iscrizione. Cerca di capire perché la persona ha accettato
          l'invito e quali possibilità desidera valutare.</p>
        <div class="fm-sales-example">
          <strong>💬 Domande da utilizzare</strong>
          <ul class="fm-list">
            <li>Che cosa ti ha incuriosito della presentazione?</li>
            <li>Che cosa fai oggi e che cosa ti piacerebbe fare realmente?</li>
            <li>Quali sono i tuoi obiettivi? Come ti vedi tra un anno?</li>
            <li>Quale aspetto della piattaforma o dell'attività vorresti approfondire?</li>
          </ul>
        </div>
        <p class="fm-paragraph">Aiutare a sviluppare una visione significa collegare
          le possibilità concrete del progetto agli obiettivi espressi dal prospect,
          senza presentare risparmi o guadagni futuri come risultati garantiti.</p>

        <h4>1. Riparti da ciò che interessa</h4>
        <p class="fm-paragraph">
          Il closing non consiste nel
          ripetere tutta la presentazione.
          Riprendi gli aspetti che
          la persona ha trovato utili
          e chiedi se ha ancora domande.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Esempio</strong>
          <p>
            «Mi dicevi che ti interessava
            soprattutto la possibilità
            di confrontare le offerte
            per i tuoi viaggi.
            C'è qualcosa che vorresti
            approfondire prima di decidere?»
          </p>
        </div>

        <h4>2. Ascolta dubbi e obiezioni</h4>
        <p class="fm-paragraph">
          Durante la formazione vengono
          affrontati anche i dubbi relativi
          al costo, al tempo e alla paura
          di non riuscire a svolgere
          un'attività nuova.
          Prima di rispondere,
          cerca di capire la preoccupazione
          reale della persona.
        </p>

        <div class="fm-grid-two">
          <div class="fm-card">
            <h4>💰 Dubbi economici</h4>
            <p>
              Illustra costi, condizioni
              e servizi con precisione.
              Non minimizzare un impegno
              economico per la persona.
            </p>
          </div>
          <div class="fm-card green">
            <h4>⏰ Dubbi sul tempo</h4>
            <p>
              Spiega quali attività richiede
              il progetto e lascia che
              la persona valuti la propria
              disponibilità effettiva.
            </p>
          </div>
        </div>

        <div class="fm-note">
          <strong>💡 Gestire le obiezioni durante la chiamata a tre</strong>
          <p>Ascolta senza interrompere o contraddire. Chiedi chiarimenti prima di
            rispondere. Se non conosci una risposta, coinvolgi il leader oppure
            verifica l'informazione prima di comunicarla.</p>
        </div>

        <h4>3. Comprendi quanto è interessata</h4>
        <p class="fm-paragraph">
          Nella trascrizione viene proposto
          anche un metodo di valutazione
          dell'interesse su una scala da
          1 a 10. Può essere utile
          per individuare dubbi ancora aperti,
          senza utilizzarlo per forzare
          un cambiamento di decisione.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Esempio</strong>
          <p>
            «Da 1 a 10, quanto ti sembra
            interessante questa possibilità?
            Cosa ti aiuterebbe a capire
            meglio se fa per te?»
          </p>
        </div>

        <h4>4. Concludi con chiarezza</h4>
        <p class="fm-paragraph">
          Alla fine della conversazione
          cerca di capire quale sia
          la decisione della persona:
          desidera procedere,
          vuole approfondire,
          preferisce riflettere
          oppure non è interessata?
        </p>

        <div class="fm-sales-example">
          <strong>💬 Possibile chiusura</strong>
          <p>
            «Abbiamo visto insieme
            come funziona la piattaforma.
            Ti interessa approfondire
            qualche aspetto oppure
            preferisci prenderti del tempo?»
          </p>
        </div>

        <h4>5. Il follow-up</h4>
        <p class="fm-paragraph">
          Se la persona desidera riflettere,
          puoi concordare un momento
          per risentirvi.
          Un follow-up efficace
          riprende ciò che è stato discusso,
          risponde alle domande
          e rispetta eventuali rifiuti.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Messaggio WhatsApp</strong>
          <p>
            «Ciao! Come concordato,
            ti riscrivo dopo la nostra
            chiacchierata su Travel Advantage.
            Sei riuscita a valutare
            le informazioni?
            Se hai domande, sono qui.»
          </p>
        </div>

        <div class="fm-warning">
          <strong>⚠️ Da ricordare</strong>
          <p>
            Non tutti decidono subito
            e non tutti sono interessati.
            Un no va rispettato.
            Non promettere guadagni
            e non utilizzare urgenze
            o pressioni artificiali.
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio pratico</strong>
          <ol class="fm-list">
            <li>
              Scrivi tre domande per
              comprendere i dubbi di una persona.
            </li>
            <li>
              Simula una conversazione
              con qualcuno interessato
              solo alla parte viaggi.
            </li>
            <li>
              Prepara un follow-up
              per chi desidera pensarci.
            </li>
            <li>
              Prepara una risposta rispettosa
              per chi non è interessato.
            </li>
            <li>Simula una chiamata a tre di 20–25 minuti, alternando i ruoli di prospect, sponsor e leader.</li>
            <li>Verifica quanto spazio hai lasciato al prospect rispetto alla regola 70/30.</li>
          </ol>
        </div>

        <div class="fm-sales-quiz">
          <strong>🧠 Verifica</strong>
          <p>
            Qual è un buon risultato
            di una conversazione di closing?
          </p>
          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Una decisione consapevole,
              basata su informazioni chiare,
              anche quando la persona
              sceglie di non procedere.
            </p>
          </details>
        </div>
      </div>
    </details>

    <!-- GLOSSARIO COMPATTO -->

    <details class="fm-sales-module">
      <summary>📚 Glossario del corso</summary>

      <div class="fm-sales-body">
        <p class="fm-paragraph">
          <strong>Prospect:</strong>
          Persona potenzialmente interessata
          alla piattaforma o all'attività.
        </p>
        <p class="fm-paragraph">
          <strong>Invito:</strong>
          Primo contatto per capire
          se una persona desidera
          conoscere il progetto.
        </p>
        <p class="fm-paragraph">
          <strong>Edificazione:</strong>
          Presentazione credibile
          di una persona, un servizio
          o un progetto.
        </p>
        <p class="fm-paragraph">
          <strong>Closing:</strong>
          Fase conclusiva della conversazione,
          nella quale si chiariscono
          i dubbi e si comprende
          la decisione della persona.
        </p>
        <p class="fm-paragraph">
          <strong>Follow-up:</strong>
          Ricontatto concordato
          dopo una conversazione precedente.
        </p>
        <p class="fm-paragraph">
          <strong>Sponsor:</strong>
          Persona che introduce
          un nuovo collaboratore
          e può affiancarlo
          nel percorso di formazione.
        </p>
      </div>
    </details>

    <div class="fm-final">
      <h3>🎓 Hai completato il corso?</h3>
      <p>
        Metti in pratica le quattro fasi:
        ascolta, invita, presenta con chiarezza
        e accompagna la persona verso
        una decisione consapevole.
        <br><br>
        L'obiettivo non è convincere tutti,
        ma creare relazioni di fiducia.
      </p>
    </div>

    <p class="fm-paragraph">
      <strong>Materiale di riferimento:</strong>
      formazione interna su invito,
      presentazione, edificazione e closing
      del 15 ottobre 2025 e formazione sul closing
      di Nicole Gerardi e Alessia Zagaria del 18 dicembre 2025.
      Guida didattica rielaborata dalla
      trascrizione; esempi ed esercizi
      formulati per lo studio.
    </p>

    <div class="fm-top">
      <a href="#formazione-invito-closing">
        ↑ Torna all'inizio del corso
      </a>
    </div>

  </div>
</article>

<!-- FINE FORMAZIONE 03 -->




<!-- ===========================================
     FORMAZIONE 04 — GESTIRE LE OBIEZIONI
     Guida testuale · Senza video
=========================================== -->

<article class="fm-course" id="formazione-obiezioni">

  <div class="fm-course-header">
    <span class="fm-category">
      FORMAZIONE 04 · COMUNICAZIONE
    </span>

    <h3>💬 Come gestire le obiezioni</h3>

    <p>
      Impara ad ascoltare i dubbi, rispondere
      con empatia e affrontare le conversazioni
      con sicurezza, senza pressioni.
    </p>

    <p>📖 Guida pratica · 6 moduli · Esercizi e quiz</p>
  </div>

  <div class="fm-course-inner">

    <p class="fm-paragraph">
      Ricevere un'obiezione è normale.
      Una persona può avere dubbi, non aver compreso
      qualcosa oppure non essere interessata.
      Il nostro compito è ascoltare, capire
      e offrire informazioni utili, rispettando
      sempre la sua decisione.
    </p>

    <!-- MODULO 1 -->

    <details class="fm-sales-module">
      <summary>01 · Come affrontare un NO</summary>
      <div class="fm-sales-body">

        <h4>🎯 Non prenderla sul personale</h4>

        <p class="fm-paragraph">
          La formazione parte da un principio:
          ricevere un rifiuto non significa
          necessariamente aver sbagliato.
          Ogni persona ha priorità,
          disponibilità e necessità differenti.
        </p>

        <p class="fm-paragraph">
          A volte un NO significa semplicemente
          "non adesso". Altre volte indica
          una decisione definitiva.
          Non dobbiamo presumere quale sia:
          possiamo chiedere chiarimenti,
          lasciando spazio a una risposta libera.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Esempio</strong>
          <p>
            «Capisco, nessun problema.
            Posso chiederti se è qualcosa
            che non ti interessa oppure
            se preferisci non approfondire adesso?»
          </p>
        </div>

        <h4>🔑 Tre principi</h4>
        <ol class="fm-list">
          <li>Ascolta senza interrompere.</li>
          <li>Non rispondere mettendoti sulla difensiva.</li>
          <li>Rispetta il rifiuto e gli eventuali tempi della persona.</li>
        </ol>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio</strong>
          <p>
            Scrivi una risposta breve e rispettosa
            a un contatto che dice:
            «Grazie, ma non mi interessa».
          </p>
        </div>

        <div class="fm-sales-quiz">
          <strong>🧠 Verifica</strong>
          <p>Un NO deve sempre diventare un SÌ?</p>
          <details>
            <summary>Mostra la risposta</summary>
            <p>
              No. Si può chiarire un dubbio,
              ma la persona deve essere libera
              di decidere di non proseguire.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- MODULO 2 -->

    <details class="fm-sales-module">
      <summary>02 · Obiezione: "Non ho tempo"</summary>
      <div class="fm-sales-body">

        <h4>🎯 Comprendere la situazione reale</h4>

        <p class="fm-paragraph">
          Una delle obiezioni trattate nella
          formazione è la mancanza di tempo.
          Può riguardare il lavoro, i figli,
          la famiglia o altri impegni.
        </p>

        <p class="fm-paragraph">
          Prima di proporre soluzioni,
          bisogna capire se la persona desidera
          davvero valutare una nuova attività
          e quale disponibilità concreta possiede.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Risposta suggerita</strong>
          <p>
            «Ti capisco, anche organizzare
            la mia giornata non è sempre semplice.
            Se ti interessa approfondire,
            possiamo vedere insieme che tipo
            di impegno richiede questa attività
            e capire se è compatibile
            con i tuoi tempi».
          </p>
        </div>

        <h4>💡 Come approfondire</h4>
        <p class="fm-paragraph">
          La trascrizione suggerisce di utilizzare
          esperienze reali di persone con impegni
          simili. Una testimonianza può aiutare
          a comprendere come qualcuno si organizza,
          ma non garantisce che tutti possano
          ottenere gli stessi risultati.
        </p>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio</strong>
          <p>
            Prepara due domande per capire
            la disponibilità reale di una persona
            prima di proporre un approfondimento.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 3 -->

    <details class="fm-sales-module">
      <summary>03 · Obiezione: "Non ho soldi"</summary>
      <div class="fm-sales-body">

        <h4>🎯 Il costo è una preoccupazione legittima</h4>

        <p class="fm-paragraph">
          Nella formazione viene affrontato
          il dubbio economico legato
          alla sottoscrizione degli abbonamenti
          e all'avvio dell'attività.
        </p>

        <p class="fm-paragraph">
          È importante distinguere tra chi
          desidera comprendere meglio il valore
          dei servizi e chi non dispone
          effettivamente delle risorse economiche.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Risposta suggerita</strong>
          <p>
            «Capisco perfettamente.
            Prima di valutare qualsiasi spesa
            è importante conoscere tutti i costi.
            Se vuoi, possiamo rivedere
            le diverse opzioni e i servizi inclusi.
            Poi deciderai con tranquillità».
          </p>
        </div>

        <h4>⚠️ Attenzione alle promesse economiche</h4>

        <div class="fm-warning">
          <p>
            Non presentare eventuali guadagni
            come certi e non incoraggiare
            una persona a spendere denaro
            necessario alle sue esigenze essenziali.
          </p>
          <p>
            Quote, punti fedeltà, condizioni
            di rimborso e requisiti delle qualifiche
            devono essere spiegati utilizzando
            sempre le regole ufficiali aggiornate.
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio</strong>
          <p>
            Prepara una spiegazione trasparente
            dei costi della piattaforma,
            distinguendo costi iniziali,
            quote ricorrenti e benefici inclusi.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 4 -->

    <details class="fm-sales-module">
      <summary>04 · "Non so vendere" e "Non conosco nessuno"</summary>
      <div class="fm-sales-body">

        <h4>🎯 Non serve diventare un venditore aggressivo</h4>

        <p class="fm-paragraph">
          La trascrizione affronta la paura
          di non essere capaci di proporre
          un servizio o di parlare
          con altre persone.
        </p>

        <p class="fm-paragraph">
          Un punto di partenza utile è imparare
          a spiegare una piattaforma che si conosce,
          distinguere le sue caratteristiche
          dai suoi limiti e rispondere
          alle domande in modo sincero.
        </p>

        <div class="fm-sales-example">
          <strong>💬 "Non so vendere"</strong>
          <p>
            «Non devi diventare qualcun altro.
            Puoi cominciare conoscendo bene
            la piattaforma e imparando
            a raccontare la tua esperienza.
            Poi potrai valutare se ti piace
            anche l'attività di promozione».
          </p>
        </div>

        <h4>👥 "Non conosco nessuno"</h4>

        <p class="fm-paragraph">
          La formazione invita a non limitarsi
          ai contatti già conosciuti.
          Tuttavia, costruire relazioni
          non significa contattare indiscriminatamente
          chiunque.
        </p>

        <p class="fm-paragraph">
          I social possono aiutare a conoscere
          persone con interessi condivisi.
          Il primo obiettivo deve essere
          creare conversazioni autentiche,
          non ottenere immediatamente iscrizioni.
        </p>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio</strong>
          <p>
            Scrivi tre modi naturali
            per parlare di viaggi online
            senza inviare messaggi promozionali
            non richiesti.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 5 -->

    <details class="fm-sales-module">
      <summary>05 · "È uno schema piramidale?"</summary>
      <div class="fm-sales-body">

        <h4>🎯 Affrontare i dubbi sulla credibilità</h4>

        <p class="fm-paragraph">
          Nella formazione viene discussa
          una delle domande più delicate:
          la differenza tra un'attività
          di network marketing e uno
          schema piramidale illecito.
        </p>

        <p class="fm-paragraph">
          La presenza di una piattaforma
          o di servizi reali, da sola,
          non dimostra la legittimità
          di un modello commerciale.
          Per rispondere correttamente
          servono informazioni verificabili
          sulle attività, sui compensi
          e sulle condizioni contrattuali.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Risposta suggerita</strong>
          <p>
            «È una domanda importante
            e fai bene a chiedere.
            Possiamo guardare insieme
            come funzionano i servizi,
            quali sono i costi e
            come vengono calcolati i compensi,
            usando la documentazione ufficiale.
            Così puoi valutare con tutte
            le informazioni necessarie».
          </p>
        </div>

        <div class="fm-warning">
          <strong>⚠️ Da evitare</strong>
          <p>
            Non affermare che un'attività
            è sicuramente legale soltanto
            perché è internazionale,
            possiede un sito web
            o organizza eventi.
            Evita anche promesse generiche
            di rimborso totale:
            verifica prima le condizioni
            contrattuali applicabili.
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio</strong>
          <p>
            Individua nella documentazione
            ufficiale i costi, le regole
            di recesso e le condizioni
            per ricevere compensi.
            Prepara una spiegazione
            che distingua fatti verificati
            da opinioni personali.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 6 -->

    <details class="fm-sales-module">
      <summary>06 · La tecnica Feel–Felt–Found</summary>
      <div class="fm-sales-body">

        <h4>🎯 Una struttura per rispondere con empatia</h4>

        <p class="fm-paragraph">
          Nella parte finale della formazione
          viene presentata la tecnica
          Feel–Felt–Found, utilizzata
          per riconoscere una preoccupazione
          e condividere un'esperienza utile.
        </p>

        <div class="fm-grid">
          <div class="fm-card">
            <h4>1. FEEL · Capisco</h4>
            <p>
              Riconosci il dubbio
              senza sminuirlo.
            </p>
          </div>

          <div class="fm-card green">
            <h4>2. FELT · Ho provato</h4>
            <p>
              Condividi un'esperienza
              autentica, tua o di qualcuno
              che ha autorizzato
              a raccontarla.
            </p>
          </div>

          <div class="fm-card purple">
            <h4>3. FOUND · Ho scoperto</h4>
            <p>
              Spiega cosa hai imparato
              e lascia che la persona
              valuti se è utile anche a lei.
            </p>
          </div>
        </div>

        <div class="fm-sales-example">
          <strong>💬 Esempio pratico</strong>

          <p>
            <strong>FEEL:</strong>
            «Capisco che tu abbia dubbi
            sul tempo necessario».
          </p>

          <p>
            <strong>FELT:</strong>
            «Anche io, prima di iniziare,
            mi chiedevo come organizzarmi».
          </p>

          <p>
            <strong>FOUND:</strong>
            «Ho scoperto che pianificare
            alcune attività mi aiuta
            a gestire meglio il tempo.
            Se vuoi, posso mostrarti
            come mi organizzo».
          </p>
        </div>

        <h4>🔑 Il principio da ricordare</h4>
        <p class="fm-paragraph">
          Usa esperienze autentiche
          e non trasformare questa tecnica
          in un copione per convincere.
          Se non hai vissuto una determinata
          situazione, non inventare
          una testimonianza personale.
        </p>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio finale</strong>
          <ol class="fm-list">
            <li>Scegli un'obiezione reale.</li>
            <li>Scrivi una frase di comprensione.</li>
            <li>Condividi un'esperienza autentica.</li>
            <li>Proponi un chiarimento senza pressioni.</li>
          </ol>
        </div>

        <div class="fm-sales-quiz">
          <strong>🧠 Verifica</strong>
          <p>
            Qual è l'errore principale
            da evitare con Feel–Felt–Found?
          </p>
          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Inventare esperienze,
              ignorare le preoccupazioni
              oppure usare l'empatia
              per forzare una decisione.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- GLOSSARIO COMPATTO -->

    <details class="fm-sales-module">
      <summary>📚 Glossario del corso</summary>
      <div class="fm-sales-body">

        <p class="fm-paragraph">
          <strong>Obiezione:</strong>
          Dubbio, preoccupazione
          o motivo espresso per non procedere.
        </p>

        <p class="fm-paragraph">
          <strong>Resilienza:</strong>
          Capacità di affrontare difficoltà
          senza perdere equilibrio.
        </p>

        <p class="fm-paragraph">
          <strong>Prospect:</strong>
          Persona potenzialmente interessata
          a conoscere una proposta.
        </p>

        <p class="fm-paragraph">
          <strong>Feel–Felt–Found:</strong>
          Tecnica basata su comprensione,
          esperienza e apprendimento.
        </p>

        <p class="fm-paragraph">
          <strong>Follow-up:</strong>
          Ricontatto successivo concordato
          con una persona.
        </p>

      </div>
    </details>

    <!-- CONCLUSIONE -->

    <div class="fm-final">
      <h3>🎓 Hai completato la formazione!</h3>

      <p>
        Ricorda: ascolta prima di rispondere,
        verifica le informazioni e rispetta
        la decisione della persona.
        <br><br>
        L'obiettivo non è eliminare
        tutte le obiezioni, ma comunicare
        con maggiore chiarezza e fiducia.
      </p>
    </div>

    <p class="fm-paragraph">
      <strong>Fonte:</strong>
      formazione interna sulle obiezioni
      del 5 novembre 2025.
      Guida rielaborata dalla trascrizione,
      con esempi didattici adattati.
    </p>

    <div class="fm-top">
      <a href="#formazione-obiezioni">
        ↑ Torna all'inizio del corso
      </a>
    </div>

  </div>
</article>

<!-- FINE FORMAZIONE 04 -->


<!-- ===========================================
     FORMAZIONE 05 — COMUNICAZIONE CORRETTA
     Video fino a 35:17 + guida di studio
=========================================== -->

<article class="fm-course" id="formazione-comunicazione-corretta">

  <div class="fm-course-header">

    <span class="fm-category">
      FORMAZIONE 05 · COMUNICAZIONE
    </span>

    <h3>🗣️ Comunicazione corretta: cosa dire e cosa evitare</h3>

    <p>
      Impara a presentare Travel Advantage
      usando le parole giuste, evitando
      promesse fuorvianti e comunicando
      in modo chiaro e professionale.
    </p>

    <p>
      🎬 Video formativo · 35 minuti e 17 secondi ·
      Guida pratica
    </p>

  </div>

  <div class="fm-course-inner">

    <p class="fm-paragraph">
      Una comunicazione imprecisa può creare
      aspettative sbagliate sulle caratteristiche
      della piattaforma, sui risparmi e
      sull'attività dei Lifestyle Ambassador.
    </p>

    <p class="fm-paragraph">
      Questa formazione presenta le espressioni
      da evitare e le alternative più corrette
      quando comunichiamo sui social
      o parliamo direttamente con le persone.
    </p>

    <div style="width:100%;aspect-ratio:16/9;
                border-radius:14px;overflow:hidden;
                background:#102a40;margin:20px 0;">

      <iframe
        src="https://www.youtube-nocookie.com/embed/CWSHMgP82FU?end=2117&rel=0"
        title="Comunicazione corretta - Formazione"
        loading="lazy"
        style="width:100%;height:100%;border:0;"
        allow="accelerometer; autoplay; clipboard-write;
               encrypted-media; gyroscope;
               picture-in-picture; web-share"
        allowfullscreen>
      </iframe>

    </div>

    <div class="fm-note">
      <strong>🎬 Nota sul video</strong>
      <p>
        Per questo corso utilizziamo soltanto
        la prima parte della registrazione,
        fino al minuto 35:17.
        La successiva Challenge non fa parte
        della formazione.
      </p>
    </div>

    <!-- MODULO 1 -->

    <details class="fm-sales-module">
      <summary>01 · Chi siamo e cosa possiamo fare</summary>

      <div class="fm-sales-body">

        <h4>🎯 Il ruolo del Lifestyle Ambassador</h4>

        <p class="fm-paragraph">
          La formazione chiarisce che
          un Lifestyle Ambassador non è
          automaticamente un agente di viaggio,
          un consulente turistico
          o un'agenzia di viaggi.
        </p>

        <div class="fm-warning">
          <strong>❌ Comunicazione da evitare</strong>
          <p>
            «Sono un consulente di viaggi
            e posso prenotarti hotel
            e vacanze».
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Comunicazione corretta</strong>
          <p>
            «Sono una Lifestyle Ambassador
            e condivido una piattaforma
            internazionale che permette
            agli utenti di cercare e prenotare
            autonomamente servizi di viaggio».
          </p>
        </div>

        <h4>Il nostro ruolo</h4>

        <p class="fm-paragraph">
          Possiamo far conoscere Travel Advantage,
          mostrare il funzionamento della piattaforma
          e aiutare una persona a comprenderne
          le funzionalità.
        </p>

        <p class="fm-paragraph">
          La prenotazione viene effettuata
          dall'utente attraverso la piattaforma,
          secondo le condizioni previste.
        </p>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio</strong>
          <p>
            Scrivi una presentazione di 30 secondi
            in cui spieghi cosa fai
            senza definirti agente
            o consulente di viaggio.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 2 -->

    <details class="fm-sales-module">
      <summary>02 · Come parlare di prezzi e risparmi</summary>

      <div class="fm-sales-body">

        <h4>🎯 Evitare promesse generalizzate</h4>

        <p class="fm-paragraph">
          Nella registrazione viene spiegato
          che uno degli errori più comuni
          è presentare una percentuale
          di sconto come se fosse disponibile
          su ogni struttura e in ogni periodo.
        </p>

        <div class="fm-warning">
          <strong>❌ Comunicazione da evitare</strong>
          <p>
            «Con la nostra piattaforma
            risparmi sempre il 50%, il 60%
            o il 70% su tutti gli hotel».
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Comunicazione corretta</strong>
          <p>
            «La piattaforma offre prezzi
            e vantaggi esclusivi.
            Su alcune strutture si possono
            trovare risparmi anche importanti,
            ma dipende dalla destinazione,
            dalle date e dalla disponibilità».
          </p>
        </div>

        <h4>Prezzi all'ingrosso: attenzione alle parole</h4>

        <p class="fm-paragraph">
          La formazione invita a evitare
          l'affermazione secondo cui
          gli Ambassador venderebbero
          direttamente viaggi a prezzi
          all'ingrosso.
        </p>

        <div class="fm-warning">
          <strong>❌ Comunicazione da evitare</strong>
          <p>
            «Vendiamo viaggi a prezzi
            all'ingrosso».
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Comunicazione corretta</strong>
          <p>
            «Facciamo conoscere una piattaforma
            che permette di accedere
            a tariffe dedicate e confrontare
            diverse soluzioni di viaggio».
          </p>
        </div>

        <h4>Confronti di prezzo</h4>

        <p class="fm-paragraph">
          Quando si confrontano le offerte
          di Travel Advantage con quelle
          di altri siti, bisogna verificare
          che le condizioni siano equivalenti.
        </p>

        <ol class="fm-list">
          <li>Stessa struttura e tipologia di camera.</li>
          <li>Stesse date e numero di ospiti.</li>
          <li>Stesso trattamento e condizioni di cancellazione.</li>
          <li>Prezzi rilevati nello stesso momento.</li>
          <li>Eventuali imposte e costi aggiuntivi considerati.</li>
        </ol>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio</strong>
          <p>
            Prepara un confronto tra due offerte
            alberghiere e verifica che
            tutte le condizioni siano realmente
            confrontabili.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 3 -->

    <details class="fm-sales-module">
      <summary>03 · Punti Fedeltà, crediti e abbonamenti</summary>

      <div class="fm-sales-body">

        <h4>🎯 Non confondere punti e rimborsi</h4>

        <p class="fm-paragraph">
          Durante la formazione viene spiegato
          perché è importante descrivere
          correttamente il sistema dei
          Punti Fedeltà associati
          agli abbonamenti.
        </p>

        <div class="fm-warning">
          <strong>❌ Comunicazione da evitare</strong>
          <p>
            «La quota dell'abbonamento
            ti viene rimborsata completamente
            in denaro».
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Comunicazione corretta</strong>
          <p>
            «L'abbonamento permette
            di accumulare Punti Fedeltà,
            utilizzabili secondo le condizioni
            previste dalla piattaforma.
            I punti non equivalgono
            a un rimborso in contanti».
          </p>
        </div>

        <h4>Punti Fedeltà e Crediti Viaggio</h4>

        <div class="fm-grid-two">

          <div class="fm-card">
            <h4>⭐ Punti Fedeltà</h4>
            <p>
              Sono collegati alle condizioni
              dell'abbonamento e possono
              essere utilizzati per i viaggi
              secondo le regole del programma.
            </p>
          </div>

          <div class="fm-card green">
            <h4>🎁 Crediti Viaggio</h4>
            <p>
              Sono benefici distinti
              dai Punti Fedeltà,
              con regole proprie
              di maturazione e utilizzo.
            </p>
          </div>

        </div>

        <div class="fm-note">
          <strong>💡 Da ricordare</strong>
          <p>
            Quando spieghi gli abbonamenti,
            chiarisci sempre quali benefici
            sono inclusi, come possono
            essere utilizzati e quali
            limitazioni sono previste.
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio</strong>
          <p>
            Scrivi un breve messaggio WhatsApp
            per spiegare i Punti Fedeltà
            senza utilizzare la parola
            "rimborso in denaro".
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 4 -->

    <details class="fm-sales-module">
      <summary>04 · Compensi, bonus e affermazioni economiche</summary>

      <div class="fm-sales-body">

        <h4>🎯 Non confondere i bonus con uno stipendio</h4>

        <p class="fm-paragraph">
          Un altro tema centrale riguarda
          la presentazione dei compensi
          collegati all'attività indipendente.
        </p>

        <p class="fm-paragraph">
          Nella formazione viene spiegato
          che alcuni bonus dipendono
          dalle qualifiche e dai requisiti
          previsti dal piano compensi.
          Le condizioni possono cambiare
          in base all'evoluzione della rete.
        </p>

        <div class="fm-warning">
          <strong>❌ Comunicazione da evitare</strong>
          <p>
            «Avrai uno stipendio fisso mensile
            garantito».
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Comunicazione corretta</strong>
          <p>
            «Il piano compensi prevede
            bonus legati a specifici requisiti
            e qualifiche.
            Gli eventuali compensi
            non sono garantiti
            e possono variare nel tempo».
          </p>
        </div>

        <h4>Viaggiare non significa essere pagati per viaggiare</h4>

        <div class="fm-warning">
          <strong>❌ Comunicazione da evitare</strong>
          <p>
            «Travel Advantage mi paga
            per andare in vacanza».
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Comunicazione corretta</strong>
          <p>
            «Utilizzo una piattaforma
            che mi permette di cercare
            opportunità e vantaggi
            per i miei viaggi.
            Separatamente, esiste
            un'attività indipendente
            con un proprio piano compensi».
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio</strong>
          <p>
            Prepara una spiegazione
            della differenza tra benefici
            di viaggio e compensi economici.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 5 -->

    <details class="fm-sales-module">
      <summary>05 · Social, brand e collaborazioni</summary>

      <div class="fm-sales-body">

        <h4>🎯 Comunicare rispettando le regole</h4>

        <p class="fm-paragraph">
          La formazione affronta anche
          l'utilizzo del nome aziendale,
          la comunicazione sui social,
          le collaborazioni con altri brand
          e il rispetto delle regole interne.
        </p>

        <h4>Presentarsi correttamente</h4>

        <p class="fm-paragraph">
          È importante distinguere
          la propria attività indipendente
          dalla comunicazione ufficiale
          dell'azienda.
        </p>

        <div class="fm-warning">
          <strong>❌ Comunicazione da evitare</strong>
          <p>
            Utilizzare nomi, loghi o affermazioni
            che possano far credere
            di rappresentare ufficialmente
            l'azienda senza autorizzazione.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Comunicazione corretta</strong>
          <p>
            Presentarsi come Lifestyle Ambassador
            indipendente e utilizzare
            i materiali secondo le linee guida
            ufficiali applicabili.
          </p>
        </div>

        <h4>Collaborazioni con altri brand</h4>

        <p class="fm-paragraph">
          Nella trascrizione viene discusso
          il caso di chi realizza contenuti
          sponsorizzati per hotel
          o altre aziende legate ai viaggi.
        </p>

        <p class="fm-paragraph">
          Prima di accettare collaborazioni
          potenzialmente concorrenti,
          è opportuno verificare
          le condizioni contrattuali
          e chiedere chiarimenti
          all'assistenza ufficiale.
        </p>

        <div class="fm-note">
          <strong>💡 Consiglio pratico</strong>
          <p>
            Non presumere che utilizzare
            profili social differenti
            renda automaticamente consentita
            una collaborazione.
            Verifica sempre le regole applicabili.
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio</strong>
          <p>
            Controlla la biografia
            del tuo profilo social
            e verifica che descriva
            correttamente il tuo ruolo.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 6 -->

    <details class="fm-sales-module">
      <summary>06 · Etica professionale e buone pratiche</summary>

      <div class="fm-sales-body">

        <h4>🎯 Costruire rapporti professionali corretti</h4>

        <p class="fm-paragraph">
          La parte finale della formazione
          affronta anche il comportamento
          nei confronti di persone
          che fanno già parte
          di altre reti o team.
        </p>

        <p class="fm-paragraph">
          È importante rispettare
          i rapporti professionali esistenti,
          evitando pressioni o tentativi
          di aggirare le procedure
          di cambio sponsor eventualmente previste.
        </p>

        <div class="fm-sales-example">
          <strong>✅ Buona pratica</strong>
          <p>
            «Se fai già parte
            di Travel Advantage,
            per questioni relative
            al tuo percorso è meglio
            confrontarti con il tuo sponsor
            o con il supporto ufficiale».
          </p>
        </div>

        <h4>Abbonamento e servizi</h4>

        <p class="fm-paragraph">
          La formazione richiama
          anche l'importanza di spiegare
          con chiarezza le condizioni
          di accesso e utilizzo
          dei servizi legati
          all'abbonamento.
        </p>

        <p class="fm-paragraph">
          Prima di una prenotazione,
          l'utente deve conoscere
          le condizioni di validità,
          eventuali requisiti
          e conseguenze della disattivazione.
        </p>

        <div class="fm-sales-task">
          <strong>✍️ Esercizio</strong>
          <p>
            Prepara una breve checklist
            di informazioni da verificare
            prima di presentare
            un abbonamento a un nuovo utente.
          </p>
        </div>

      </div>
    </details>

    <!-- GLOSSARIO COMPATTO -->

    <details class="fm-sales-module">
      <summary>📚 Glossario del corso</summary>

      <div class="fm-sales-body">

        <p class="fm-paragraph">
          <strong>Lifestyle Ambassador:</strong>
          Collaboratore indipendente
          che promuove la conoscenza
          della piattaforma.
        </p>

        <p class="fm-paragraph">
          <strong>Punti Fedeltà:</strong>
          Punti previsti dal programma
          di abbonamento, soggetti
          alle relative condizioni di utilizzo.
        </p>

        <p class="fm-paragraph">
          <strong>Crediti Viaggio:</strong>
          Benefici distinti dai Punti Fedeltà,
          utilizzabili secondo
          le regole della piattaforma.
        </p>

        <p class="fm-paragraph">
          <strong>Compenso residuale:</strong>
          Compenso che può maturare
          al mantenimento di determinati
          requisiti del piano compensi.
        </p>

        <p class="fm-paragraph">
          <strong>Confronto omogeneo:</strong>
          Comparazione tra offerte
          con le stesse condizioni
          di prenotazione.
        </p>

      </div>
    </details>

    <!-- VERIFICA FINALE -->

    <details class="fm-sales-module">
      <summary>🧠 Verifica finale</summary>

      <div class="fm-sales-body">

        <div class="fm-sales-quiz">
          <strong>Domanda 1</strong>
          <p>
            Possiamo definirci
            consulenti di viaggio?
          </p>

          <details>
            <summary>Mostra la risposta</summary>
            <p>
              No, non sulla sola base
              del ruolo di Lifestyle Ambassador.
              Promuoviamo la conoscenza
              della piattaforma.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Domanda 2</strong>
          <p>
            Possiamo garantire
            uno sconto del 60%
            su tutte le strutture?
          </p>

          <details>
            <summary>Mostra la risposta</summary>
            <p>
              No. Il risparmio dipende
              da struttura, periodo,
              disponibilità e condizioni.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Domanda 3</strong>
          <p>
            I Punti Fedeltà sono
            un rimborso in contanti?
          </p>

          <details>
            <summary>Mostra la risposta</summary>
            <p>
              No. Sono punti con specifiche
              condizioni di utilizzo
              all'interno del programma.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Domanda 4</strong>
          <p>
            Possiamo promettere
            uno stipendio fisso garantito?
          </p>

          <details>
            <summary>Mostra la risposta</summary>
            <p>
              No. I compensi dipendono
              dalle regole e dai requisiti
              del piano compensi.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- CONCLUSIONE -->

    <div class="fm-final">

      <h3>🎓 Hai completato la formazione!</h3>

      <p>
        Comunicare correttamente significa
        descrivere i servizi per ciò che sono,
        mostrare vantaggi verificabili
        e non creare aspettative
        che non possiamo garantire.
        <br><br>
        Una comunicazione chiara
        protegge la fiducia delle persone
        e rende più professionale
        la nostra attività.
      </p>

    </div>

    <p class="fm-paragraph">
      <strong>Fonte:</strong>
      formazione interna del 4 dicembre 2025.
      Contenuti ricavati dalla trascrizione
      fino al minuto 35:17,
      escludendo la Challenge.
      Esempi ed esercizi rielaborati
      per finalità didattiche.
    </p>

    <div class="fm-top">
      <a href="#formazione-comunicazione-corretta">
        ↑ Torna all'inizio del corso
      </a>
    </div>

  </div>
</article>

<!-- FINE FORMAZIONE 05 -->


<!-- ===========================================
     FORMAZIONE 06 — VISION BOARD E OBIETTIVI
=========================================== -->

<article class="fm-course" id="formazione-vision-board">

  <div class="fm-course-header">

    <span class="fm-category">
      FORMAZIONE 06 · MINDSET E STRATEGIA
    </span>

    <h3>🎯 Vision Board e Obiettivi</h3>

    <p>
      Definisci la persona che vuoi diventare,
      visualizza i tuoi obiettivi e trasformali
      in un piano di azione concreto,
      misurabile e sostenibile nel tempo.
    </p>

    <p>
      🎬 Video formativo · Guida pratica ·
      Esercizi e pianificazione
    </p>

  </div>

  <div class="fm-course-inner">

    <p class="fm-paragraph">
      Avere un sogno non significa avere un piano.
      Per raggiungere un obiettivo dobbiamo
      sapere dove vogliamo arrivare,
      quali passi compiere e quali azioni
      realizzare ogni giorno.
    </p>

    <p class="fm-paragraph">
      In questa formazione Martina ci guida
      nella costruzione della Vision Board,
      mentre Nicole ci insegna a trasformare
      i nostri obiettivi in numeri,
      strategie e attività quotidiane.
    </p>

    <div style="width:100%;aspect-ratio:16/9;
                border-radius:14px;overflow:hidden;
                background:#102a40;margin:20px 0;">

      <iframe
        src="https://www.youtube-nocookie.com/embed/K_-LJ0JAEug?rel=0"
        title="Vision Board e Obiettivi"
        loading="lazy"
        style="width:100%;height:100%;border:0;"
        allow="accelerometer; autoplay; clipboard-write;
               encrypted-media; gyroscope;
               picture-in-picture; web-share"
        allowfullscreen>
      </iframe>

    </div>

    <div class="fm-note">
      <strong>🎯 Obiettivo della formazione</strong>
      <p>
        Al termine di questo percorso dovrai
        avere una Vision Board personale,
        un obiettivo a breve termine,
        un obiettivo annuale e un sistema
        per monitorare le tue azioni.
      </p>
    </div>

    <!-- MODULO 1 -->

    <details class="fm-sales-module">
      <summary>01 · Vision Board: chi vuoi diventare?</summary>

      <div class="fm-sales-body">

        <h4>Che cos'è una Vision Board?</h4>

        <p class="fm-paragraph">
          La Vision Board è una rappresentazione
          visiva dei nostri obiettivi.
          Può essere realizzata su un cartellone,
          una lavagna oppure in formato digitale.
        </p>

        <p class="fm-paragraph">
          Non è una semplice raccolta di immagini
          belle, ma uno strumento che ci ricorda
          perché stiamo lavorando e quale direzione
          vogliamo dare alla nostra vita.
        </p>

        <h4>Le tre domande fondamentali</h4>

        <ul>
          <li>Chi voglio diventare?</li>
          <li>Quale percorso devo intraprendere?</li>
          <li>Quali azioni devo iniziare a fare?</li>
        </ul>

        <div class="fm-note">
          <strong>💡 Ricorda</strong>
          <p>
            La Vision Board nasce da una riflessione
            personale. Se non abbiamo chiarezza
            dentro di noi, anche la nostra visione
            sarà confusa.
          </p>
        </div>

        <h4>Le otto aree della vita</h4>

        <div class="fm-sales-example">
          <strong>01 · Salute fisica e spirituale</strong>
          <p>
            Energia, alimentazione, attività fisica,
            serenità e benessere interiore.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>02 · Carriera e business</strong>
          <p>
            Crescita professionale, qualifiche,
            leadership, competenze e sviluppo
            della propria attività.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>03 · Ricchezza e finanze</strong>
          <p>
            Risparmio, indipendenza economica,
            gestione delle entrate e obiettivi
            finanziari personali.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>04 · Viaggi, esperienze e hobby</strong>
          <p>
            Destinazioni da visitare,
            nuove esperienze, passioni
            e tempo libero.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>05 · Amore e relazioni</strong>
          <p>
            Famiglia, figli, amicizie,
            relazione di coppia e tempo
            di qualità con le persone care.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>06 · Beni materiali</strong>
          <p>
            Casa, automobile e altri beni
            che desideriamo ottenere.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>07 · Crescita personale</strong>
          <p>
            Libri, corsi, nuove lingue,
            competenze e miglioramento personale.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>08 · Give Back</strong>
          <p>
            Volontariato, solidarietà,
            donazioni e contributo positivo
            alla vita delle altre persone.
          </p>
        </div>

        <div class="fm-note">
          <strong>✍️ Esercizio pratico</strong>
          <p>
            Seleziona le tre o quattro aree
            che rappresentano le tue priorità
            in questo momento della vita.
            Scrivi almeno un obiettivo
            per ciascuna area.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 2 -->

    <details class="fm-sales-module">
      <summary>02 · Come definire i propri obiettivi</summary>

      <div class="fm-sales-body">

        <h4>Le caratteristiche di un obiettivo</h4>

        <p class="fm-paragraph">
          Un obiettivo deve essere definito
          con precisione, affinché possiamo
          comprendere quando lo abbiamo raggiunto
          e quali azioni sono necessarie.
        </p>

        <ul>
          <li>
            <strong>Misurabile:</strong>
            stabilisci un risultato verificabile
            e una scadenza.
          </li>
          <li>
            <strong>Specifico:</strong>
            descrivi esattamente ciò che desideri.
          </li>
          <li>
            <strong>Personale:</strong>
            scegli qualcosa che desideri realmente,
            non qualcosa imposto dagli altri.
          </li>
          <li>
            <strong>Raggiungibile:</strong>
            considera la situazione di partenza
            e il tempo a disposizione.
          </li>
        </ul>

        <div class="fm-warning">
          <strong>❌ Obiettivo generico</strong>
          <p>
            Voglio guadagnare di più,
            viaggiare e avere successo.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Obiettivo concreto</strong>
          <p>
            Voglio raggiungere una determinata
            qualifica entro una data precisa,
            verificando ogni settimana
            i progressi della mia attività.
          </p>
        </div>

        <h4>Il metodo a ritroso</h4>

        <p class="fm-paragraph">
          Parti dal risultato finale e ricostruisci
          all'indietro tutti i passaggi necessari
          per raggiungerlo.
        </p>

        <div class="fm-sales-example">
          <strong>🏡 Esempio: acquistare una casa</strong>

          <ol>
            <li>Definire la casa desiderata.</li>
            <li>Calcolare le risorse economiche necessarie.</li>
            <li>Individuare il percorso professionale.</li>
            <li>Acquisire le competenze richieste.</li>
            <li>Iniziare dalle azioni realizzabili oggi.</li>
          </ol>
        </div>

        <p class="fm-paragraph">
          Ogni piccolo passaggio diventa
          un micro-obiettivo che ci avvicina
          progressivamente al risultato finale.
        </p>

        <div class="fm-note">
          <strong>✍️ Esercizio pratico</strong>
          <p>
            Scegli il tuo obiettivo principale.
            Individua almeno cinque passaggi
            intermedi e scrivi quale azione
            puoi iniziare a realizzare oggi.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 3 -->

    <details class="fm-sales-module">
      <summary>03 · Visualizzazione e costruzione della Vision Board</summary>

      <div class="fm-sales-body">

        <h4>Visualizzare il proprio obiettivo</h4>

        <p class="fm-paragraph">
          Prima di scegliere le immagini,
          dedica qualche minuto a immaginare
          di aver raggiunto il tuo obiettivo.
        </p>

        <ul>
          <li>Dove ti trovi?</li>
          <li>Con chi sei?</li>
          <li>Quali emozioni provi?</li>
          <li>Come sei vestito?</li>
          <li>Quali suoni, profumi e sensazioni percepisci?</li>
        </ul>

        <p class="fm-paragraph">
          Questo esercizio ti aiuta a comprendere
          meglio ciò che desideri e a scegliere
          immagini che rappresentano realmente
          il tuo obiettivo.
        </p>

        <h4>Come scegliere le immagini</h4>

        <ul>
          <li>
            Utilizza immagini che suscitano
            un coinvolgimento personale.
          </li>
          <li>
            Preferisci immagini nelle quali
            riesci a immedesimarti.
          </li>
          <li>
            Utilizza anche fotografie personali,
            quando rappresentano qualcosa
            che desideri mantenere.
          </li>
          <li>
            Dai maggiore spazio agli obiettivi
            più importanti.
          </li>
          <li>
            Aggiungi parole, date e frasi
            significative.
          </li>
        </ul>

        <h4>Materiale necessario</h4>

        <div class="fm-sales-example">
          <strong>✂️ Versione cartacea</strong>
          <p>
            Cartoncino, fotografie, ritagli,
            forbici, colla, pennarelli
            ed evidenziatori.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>💻 Versione digitale</strong>
          <p>
            Un documento digitale oppure
            una composizione grafica da utilizzare
            come sfondo del computer,
            del tablet o del telefono.
          </p>
        </div>

        <h4>Realizza la tua Vision Board</h4>

        <ol>
          <li>Prepara uno spazio tranquillo.</li>
          <li>Seleziona gli obiettivi prioritari.</li>
          <li>Organizza le immagini per importanza.</li>
          <li>Inserisci immagini e frasi significative.</li>
          <li>Posizionala in un luogo visibile ogni giorno.</li>
        </ol>

        <div class="fm-warning">
          <strong>⚠️ Non cercare la perfezione</strong>
          <p>
            La tua prima Vision Board non deve
            essere definitiva. Puoi modificarla
            quando cambiano le tue priorità.
            L'importante è iniziare.
          </p>
        </div>

        <div class="fm-note">
          <strong>🎯 Esercizio pratico</strong>
          <p>
            Dedica alcuni minuti alla realizzazione
            della tua Vision Board.
            Inizia dagli obiettivi principali
            e completala successivamente.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 4 -->

    <details class="fm-sales-module">
      <summary>04 · Dal sogno alla qualifica: pianificazione strategica</summary>

      <div class="fm-sales-body">

        <h4>Micro-obiettivi e macro-obiettivi</h4>

        <p class="fm-paragraph">
          Nicole propone di lavorare
          contemporaneamente su due orizzonti:
          un obiettivo a breve termine
          e un obiettivo da raggiungere
          nell'arco di un anno.
        </p>

        <div class="fm-sales-example">
          <strong>🎯 Micro-obiettivo</strong>
          <p>
            Raggiungere una qualifica entro
            il prossimo evento del team
            oppure entro una data precisa.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>🏆 Macro-obiettivo</strong>
          <p>
            Raggiungere una qualifica
            più avanzata entro dodici mesi.
          </p>
        </div>

        <h4>Analizza il tuo punto di partenza</h4>

        <ol>
          <li>Scegli la qualifica desiderata.</li>
          <li>Verifica i requisiti nel piano compensi.</li>
          <li>Accedi al tuo Back Office.</li>
          <li>Controlla i punti delle due gambe.</li>
          <li>Calcola i punti ancora necessari.</li>
          <li>Dividili per le settimane disponibili.</li>
        </ol>

        <div class="fm-sales-example">
          <strong>📊 Esempio di pianificazione</strong>

          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;">
              <tbody>
                <tr>
                  <td style="padding:10px;border-bottom:1px solid #dce9ef;">
                    Punti obiettivo
                  </td>
                  <td><strong>72</strong></td>
                </tr>
                <tr>
                  <td style="padding:10px;border-bottom:1px solid #dce9ef;">
                    Punti attuali
                  </td>
                  <td><strong>24</strong></td>
                </tr>
                <tr>
                  <td style="padding:10px;border-bottom:1px solid #dce9ef;">
                    Punti mancanti
                  </td>
                  <td><strong>48</strong></td>
                </tr>
                <tr>
                  <td style="padding:10px;border-bottom:1px solid #dce9ef;">
                    Settimane disponibili
                  </td>
                  <td><strong>8</strong></td>
                </tr>
                <tr>
                  <td style="padding:10px;">
                    Obiettivo settimanale
                  </td>
                  <td><strong>6 punti</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="fm-warning">
          <strong>⚠️ Attenzione ai requisiti</strong>
          <p>
            Il calcolo dei punti totali è uno
            strumento di pianificazione.
            Per ottenere una qualifica occorre
            rispettare anche la distribuzione
            dei punti nelle gambe e tutti
            gli altri requisiti del piano compensi.
          </p>
        </div>

        <h4>Calcolare il numero di presentazioni</h4>

        <p class="fm-paragraph">
          Nella formazione viene utilizzata
          una stima prudenziale di una iscrizione
          ogni dieci presentazioni.
        </p>

        <div class="fm-sales-example">
          <strong>📈 Esempio</strong>
          <ul>
            <li>Obiettivo: 1 iscrizione a settimana.</li>
            <li>Presentazioni stimate: 10.</li>
            <li>Obiettivo: 2 iscrizioni a settimana.</li>
            <li>Presentazioni stimate: 20.</li>
          </ul>
        </div>

        <p class="fm-paragraph">
          Questa proporzione è soltanto
          un'ipotesi di pianificazione.
          I risultati effettivi possono variare.
        </p>

        <p class="fm-paragraph">
          Non devi necessariamente condurre
          tutte le presentazioni personalmente.
          Puoi utilizzare anche le presentazioni
          organizzate dai leader e dal team,
          assicurandoti che i tuoi invitati partecipino.
        </p>

        <h4>Pianificazione annuale</h4>

        <ul>
          <li>Calcola i punti mancanti.</li>
          <li>Dividili per i dodici mesi disponibili.</li>
          <li>Definisci un obiettivo settimanale.</li>
          <li>Suddividi il percorso in tappe intermedie.</li>
          <li>Ricalcola gli obiettivi dopo ogni tappa.</li>
        </ul>

      </div>
    </details>

    <!-- MODULO 5 -->

    <details class="fm-sales-module">
      <summary>05 · Monitoraggio settimanale e autocorrezione</summary>

      <div class="fm-sales-body">

        <h4>Misurare i progressi</h4>

        <p class="fm-paragraph">
          Per comprendere se la strategia
          sta funzionando dobbiamo monitorare
          i risultati ogni settimana,
          considerando anche il lavoro del team.
        </p>

        <p class="fm-paragraph">
          Nella formazione vengono utilizzati
          i seguenti valori per il conteggio
          delle nuove iscrizioni:
        </p>

        <ul>
          <li>VIP: 1 punto.</li>
          <li>Elite: 6 punti.</li>
          <li>Turbo: 6 punti.</li>
        </ul>

        <div class="fm-sales-example">
          <strong>📋 Esempio di tabella settimanale</strong>

          <div style="overflow-x:auto;margin-top:12px;">
            <table style="width:100%;border-collapse:collapse;
                          text-align:center;font-size:13px;">
              <thead style="background:#edf7f9;">
                <tr>
                  <th style="padding:10px;">Attività</th>
                  <th>Sett. 1</th>
                  <th>Sett. 2</th>
                  <th>Sett. 3</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="padding:10px;">VIP</td>
                  <td>0</td>
                  <td>4</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Elite</td>
                  <td>1</td>
                  <td>0</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Turbo</td>
                  <td>0</td>
                  <td>0</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Obiettivo</td>
                  <td>5</td>
                  <td>5</td>
                  <td>5</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Punti ottenuti</td>
                  <td>6</td>
                  <td>4</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Saldo cumulativo</td>
                  <td style="background:#dcfce7;">+1</td>
                  <td style="background:#dcfce7;">0</td>
                  <td style="background:#fee2e2;">-5</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Risultato cumulativo</td>
                  <td>✅</td>
                  <td>✅</td>
                  <td>❌</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <h4>Come utilizzare il sistema dei colori</h4>

        <ul>
          <li>
            🟢 Verde: obiettivo raggiunto.
          </li>
          <li>
            🔴 Rosso: obiettivo non raggiunto.
          </li>
          <li>
            ➕ Saldo positivo: punti ottenuti
            oltre il target pianificato.
          </li>
          <li>
            ➖ Saldo negativo: punti da recuperare
            nelle settimane successive.
          </li>
        </ul>

        <div class="fm-sales-example">
          <strong>Esempio di recupero</strong>
          <p>
            Se il tuo obiettivo è di 12 punti
            settimanali e ne ottieni soltanto 6,
            avrai un deficit di 6 punti.
            Per recuperare il ritardo,
            il nuovo target della settimana
            successiva sarà di 18 punti.
          </p>
        </div>

        <div class="fm-note">
          <strong>💡 Autocorrezione</strong>
          <p>
            Se per diverse settimane non raggiungi
            gli obiettivi, analizza le azioni svolte.
            Non continuare automaticamente
            con una strategia che non funziona:
            individua cosa migliorare e confrontati
            con il tuo sponsor.
          </p>
        </div>

        <p class="fm-paragraph">
          Il saldo della tabella serve
          a monitorare il percorso personale
          e non sostituisce i conteggi ufficiali
          del Back Office.
        </p>

      </div>
    </details>

    <!-- MODULO 6 -->

    <details class="fm-sales-module">
      <summary>06 · Due obiettivi: clienti e Lifestyle Ambassador</summary>

      <div class="fm-sales-body">

        <h4>Non concentrarti soltanto sul business</h4>

        <p class="fm-paragraph">
          La nostra attività si sviluppa
          attraverso due direzioni complementari:
          far conoscere la piattaforma
          a chi desidera viaggiare e presentare
          l'opportunità a chi desidera
          sviluppare un'attività indipendente.
        </p>

        <div class="fm-sales-example">
          <strong>✈️ Obiettivo 1 · Clienti</strong>

          <ul>
            <li>Individua persone interessate ai viaggi.</li>
            <li>Chiedi quali destinazioni desiderano visitare.</li>
            <li>Mostra esempi concreti di comparazione.</li>
            <li>Condividi esperienze personali autentiche.</li>
            <li>Impara a utilizzare bene la piattaforma.</li>
            <li>Spiega i vantaggi dei diversi abbonamenti.</li>
          </ul>
        </div>

        <div class="fm-sales-example">
          <strong>🤝 Obiettivo 2 · Lifestyle Ambassador</strong>

          <ul>
            <li>
              Individua persone interessate
              a un'attività indipendente.
            </li>
            <li>Ascolta le loro esigenze.</li>
            <li>Condividi il progetto professionale.</li>
            <li>Mostra testimonianze autentiche del team.</li>
            <li>Invitale alle presentazioni.</li>
            <li>Accompagnale nel percorso decisionale.</li>
          </ul>
        </div>

        <div class="fm-warning">
          <strong>⚠️ Comunicare correttamente</strong>
          <p>
            Le testimonianze e i risultati
            delle altre persone non rappresentano
            una garanzia di guadagno.
            Anche i vantaggi della piattaforma
            devono essere presentati rispettando
            le condizioni applicabili.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 7 -->

    <details class="fm-sales-module">
      <summary>07 · Social media e calendario editoriale</summary>

      <div class="fm-sales-body">

        <h4>Formazione, pianificazione e azione</h4>

        <p class="fm-paragraph">
          I social media rappresentano
          uno strumento per raggiungere
          nuove persone e sviluppare relazioni.
          Non basta però conoscere la teoria:
          dobbiamo trasformarla in contenuti pubblicati.
        </p>

        <ol>
          <li>Studia le formazioni dedicate ai social.</li>
          <li>Definisci i contenuti da realizzare.</li>
          <li>Prepara un calendario settimanale.</li>
          <li>Organizza in anticipo il materiale.</li>
          <li>Pubblica con costanza.</li>
          <li>Analizza le interazioni ricevute.</li>
        </ol>

        <h4>Contenuti da alternare</h4>

        <ul>
          <li>Esperienze personali.</li>
          <li>Viaggi e destinazioni.</li>
          <li>Comparazioni verificabili.</li>
          <li>Storie e sondaggi.</li>
          <li>Box domande.</li>
          <li>Contenuti sulla propria attività.</li>
          <li>Dirette dedicate ai viaggi e al business.</li>
        </ul>

        <div class="fm-sales-example">
          <strong>📅 Esempio di calendario editoriale</strong>

          <div style="overflow-x:auto;margin-top:12px;">
            <table style="width:100%;border-collapse:collapse;
                          font-size:13px;">
              <thead style="background:#edf7f9;">
                <tr>
                  <th style="padding:10px;">Giorno</th>
                  <th>Contenuto</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="padding:10px;">Lunedì</td>
                  <td>Storia personale</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Martedì</td>
                  <td>Sondaggio sui viaggi</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Mercoledì</td>
                  <td>Reel con comparazione</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Giovedì</td>
                  <td>Box domande</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Venerdì</td>
                  <td>Contenuto sull'attività</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Sabato</td>
                  <td>Diretta dedicata ai viaggi</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Domenica</td>
                  <td>Pianificazione e analisi</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="fm-note">
          <strong>💡 Inizia gradualmente</strong>
          <p>
            Se non riesci a pubblicare ogni giorno,
            inizia con due contenuti a settimana.
            È meglio costruire una routine
            sostenibile che programmare
            molti contenuti senza pubblicarli.
          </p>
        </div>

        <p class="fm-paragraph">
          <a href="#formazione-social-academy">
            📱 Approfondisci con la Social Academy
          </a>
        </p>

      </div>
    </details>

    <!-- MODULO 8 -->

    <details class="fm-sales-module">
      <summary>08 · Esci dalla zona di comfort</summary>

      <div class="fm-sales-body">

        <h4>Quale azione non hai ancora fatto?</h4>

        <p class="fm-paragraph">
          Nicole invita ogni componente del team
          a individuare almeno un'azione concreta
          che non ha mai realizzato
          da quando ha iniziato l'attività.
        </p>

        <div class="fm-sales-example">
          <strong>💡 Alcune possibilità</strong>

          <ul>
            <li>Organizzare un Travel Party.</li>
            <li>Realizzare una diretta sui social.</li>
            <li>Iniziare a pubblicare video personali.</li>
            <li>Lavorare in un luogo pubblico.</li>
            <li>Avviare nuove conversazioni.</li>
            <li>Provare un nuovo metodo di promozione.</li>
          </ul>
        </div>

        <p class="fm-paragraph">
          Scegli un'attività che rappresenti
          un passo avanti rispetto
          alle tue abitudini attuali.
        </p>

        <div class="fm-note">
          <strong>✍️ Esercizio pratico</strong>

          <p>
            Completa queste quattro frasi:
          </p>

          <ul>
            <li>L'azione che non ho mai fatto è...</li>
            <li>Finora non l'ho fatta perché...</li>
            <li>Per iniziare mi serve...</li>
            <li>La realizzerò entro...</li>
          </ul>

          <p>
            Scrivi questa azione in grande
            e inseriscila nella tua Vision Board.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 9 -->

    <details class="fm-sales-module">
      <summary>09 · Il piano di azione quotidiano</summary>

      <div class="fm-sales-body">

        <h4>La proposta dei 30 minuti al giorno</h4>

        <p class="fm-paragraph">
          La formazione propone una routine
          quotidiana con un numero contenuto
          di attività, per favorire la costanza
          anche quando abbiamo poco tempo.
        </p>

        <div class="fm-sales-example">
          <strong>📋 Attività quotidiane</strong>

          <div style="overflow-x:auto;margin-top:12px;">
            <table style="width:100%;border-collapse:collapse;">
              <thead style="background:#edf7f9;">
                <tr>
                  <th style="padding:10px;text-align:left;">
                    Azione
                  </th>
                  <th>Target</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="padding:10px;">Nuovi inviti</td>
                  <td style="text-align:center;">3</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Presentazioni</td>
                  <td style="text-align:center;">1</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Closing</td>
                  <td style="text-align:center;">1</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Follow-up</td>
                  <td style="text-align:center;">2</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Inviti a Travel Party</td>
                  <td style="text-align:center;">2</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Nuova azione personale</td>
                  <td style="text-align:center;">Da definire</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p class="fm-paragraph">
          Le presentazioni possono essere
          anche quelle organizzate dal team.
          Il closing dovrebbe essere organizzato
          preferibilmente entro le 24-48 ore
          successive alla presentazione.
        </p>

        <h4>Organizza il tuo tempo</h4>

        <ul>
          <li>10 minuti al mattino.</li>
          <li>10 minuti al pomeriggio.</li>
          <li>10 minuti alla sera.</li>
        </ul>

        <p class="fm-paragraph">
          Puoi anche concentrare le attività
          in un unico momento della giornata.
          I trenta minuti rappresentano
          una proposta organizzativa:
          alcune presentazioni e conversazioni
          possono richiedere più tempo.
        </p>

        <h4>Tabella di monitoraggio quotidiano</h4>

        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;
                        text-align:center;font-size:12px;">
            <thead style="background:#edf7f9;">
              <tr>
                <th style="padding:10px;">Azione</th>
                <th>L</th>
                <th>M</th>
                <th>M</th>
                <th>G</th>
                <th>V</th>
                <th>S</th>
                <th>D</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding:10px;">Inviti</td>
                <td>□</td><td>□</td><td>□</td>
                <td>□</td><td>□</td><td>□</td><td>□</td>
              </tr>
              <tr>
                <td style="padding:10px;">Presentazioni</td>
                <td>□</td><td>□</td><td>□</td>
                <td>□</td><td>□</td><td>□</td><td>□</td>
              </tr>
              <tr>
                <td style="padding:10px;">Closing</td>
                <td>□</td><td>□</td><td>□</td>
                <td>□</td><td>□</td><td>□</td><td>□</td>
              </tr>
              <tr>
                <td style="padding:10px;">Follow-up</td>
                <td>□</td><td>□</td><td>□</td>
                <td>□</td><td>□</td><td>□</td><td>□</td>
              </tr>
              <tr>
                <td style="padding:10px;">Travel Party</td>
                <td>□</td><td>□</td><td>□</td>
                <td>□</td><td>□</td><td>□</td><td>□</td>
              </tr>
              <tr>
                <td style="padding:10px;">Nuova azione</td>
                <td>□</td><td>□</td><td>□</td>
                <td>□</td><td>□</td><td>□</td><td>□</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="fm-note">
          <strong>🎯 La costanza prima della quantità</strong>
          <p>
            È preferibile scegliere poche azioni
            e portarle a termine regolarmente,
            piuttosto che programmare troppe
            attività e non realizzarne nessuna.
          </p>
        </div>

        <p class="fm-paragraph">
          <a href="#formazione-invito-closing">
            🤝 Approfondisci la formazione
            Dall'invito al closing
          </a>
        </p>

      </div>
    </details>

    <!-- MODULO 10 -->

    <details class="fm-sales-module">
      <summary>10 · Compiti pratici e verifica finale</summary>

      <div class="fm-sales-body">

        <h4>📝 I sette compiti della formazione</h4>

        <div class="fm-sales-example">
          <strong>01 · Vision Board</strong>
          <p>
            Realizza o perfeziona la tua Vision Board
            seguendo le indicazioni di Martina.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>02 · Obiettivo a breve termine</strong>
          <p>
            Definisci la qualifica desiderata,
            la scadenza e i punti necessari.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>03 · Obiettivo annuale</strong>
          <p>
            Definisci il risultato che vuoi
            raggiungere entro dodici mesi.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>04 · Tabella settimanale</strong>
          <p>
            Prepara una tabella per monitorare
            punti, iscrizioni e progressi del team.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>05 · Calendario social</strong>
          <p>
            Organizza i contenuti da pubblicare
            durante la settimana.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>06 · Nuova azione</strong>
          <p>
            Individua un'attività mai realizzata
            e inseriscila nella tua Vision Board.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>07 · Tabella delle azioni quotidiane</strong>
          <p>
            Organizza e monitora inviti,
            presentazioni, closing, follow-up
            e altre attività.
          </p>
        </div>

        <div class="fm-note">
          <strong>📸 Condividi il tuo lavoro</strong>
          <p>
            Organizza la tua postazione
            con la Vision Board e le tabelle.
            Condividi il lavoro con il tuo sponsor
            o con il gruppo del team,
            rispettando la riservatezza
            dei tuoi obiettivi personali.
          </p>
        </div>

        <h4>🧠 Verifica le tue conoscenze</h4>

        <div class="fm-sales-quiz">
          <strong>Domanda 1</strong>
          <p>Qual è lo scopo della Vision Board?</p>

          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Mantenere visibili i propri obiettivi,
              ricordare le motivazioni personali
              e dare una direzione alle proprie azioni.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Domanda 2</strong>
          <p>È obbligatorio utilizzare tutte le otto aree?</p>

          <details>
            <summary>Mostra la risposta</summary>
            <p>
              No. Possiamo concentrarci
              sulle aree che rappresentano
              le nostre priorità attuali.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Domanda 3</strong>
          <p>In cosa consiste il metodo a ritroso?</p>

          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Partire dall'obiettivo finale
              e individuare all'indietro
              tutti i passaggi necessari
              per raggiungerlo.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Domanda 4</strong>
          <p>
            Se mancano 48 punti e abbiamo
            8 settimane, quale sarà
            il nostro target settimanale?
          </p>

          <details>
            <summary>Mostra la risposta</summary>
            <p>
              48 diviso 8 = 6 punti a settimana,
              considerando anche gli altri
              requisiti della qualifica.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Domanda 5</strong>
          <p>
            Una iscrizione ogni dieci presentazioni
            è un risultato garantito?
          </p>

          <details>
            <summary>Mostra la risposta</summary>
            <p>
              No. È una stima utilizzata
              per pianificare le attività.
              I risultati effettivi possono variare.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Domanda 6</strong>
          <p>
            Cosa dobbiamo fare se per diverse
            settimane non raggiungiamo il target?
          </p>

          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Analizzare le azioni svolte,
              individuare le criticità
              e modificare la strategia.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Domanda 7</strong>
          <p>
            Quali sono le due direzioni
            principali della nostra attività?
          </p>

          <details>
            <summary>Mostra la risposta</summary>
            <p>
              Far conoscere la piattaforma
              ai potenziali clienti e presentare
              l'opportunità ai potenziali
              Lifestyle Ambassador.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Domanda 8</strong>
          <p>
            È sufficiente realizzare una Vision Board
            per raggiungere i propri obiettivi?
          </p>

          <details>
            <summary>Mostra la risposta</summary>
            <p>
              No. La Vision Board indica
              la direzione, ma sono le azioni,
              la costanza e il monitoraggio
              a costruire il percorso.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- CONCLUSIONE -->

    <div class="fm-final">

      <h3>🎓 Hai completato la formazione!</h3>

      <p>
        La Vision Board rappresenta
        la direzione che vuoi dare alla tua vita.
        Gli obiettivi definiscono le tappe
        del tuo percorso.
        Le azioni quotidiane ti permettono
        di avanzare concretamente.
        <br><br>
        Non limitarti a visualizzare
        il futuro che desideri.
        Inizia a costruirlo, un giorno alla volta.
      </p>

    </div>

    <p class="fm-paragraph">
      <strong>Fonte:</strong>
      formazione interna Vision Board e Obiettivi
      del 27 agosto 2026,
      a cura di Martina e Nicole.
      Contenuti ricavati dalla trascrizione originale.
      Tabelle, esempi ed esercizi rielaborati
      per finalità didattiche.
    </p>

    <div class="fm-top">
      <a href="#formazione-vision-board">
        ↑ Torna all'inizio del corso
      </a>
    </div>

  </div>

</article>

<!-- FINE FORMAZIONE 06 -->

<!-- =====================================================
     FORMAZIONE 07 – LA PIATTAFORMA TRAVEL ADVANTAGE
====================================================== -->

<article class="fm-course" id="formazione-piattaforma">

  <div class="fm-course-header">
    <span class="fm-category">
      FORMAZIONE 07 · CONOSCENZA DEL PRODOTTO
    </span>

    <h3>🌍 La piattaforma Travel Advantage</h3>

    <p>
      Impara a conoscere e utilizzare tutte le funzionalità
      della piattaforma, per organizzare i tuoi viaggi
      e presentare correttamente i servizi ai potenziali clienti.
    </p>
  </div>

  <div class="fm-course-inner">

    <p class="fm-paragraph">
      <strong>In questa formazione</strong> Angelo Durante
      ci accompagna alla scoperta della piattaforma Travel Advantage,
      spiegando le differenze tra le varie sezioni,
      mostrando esempi pratici di ricerca e condividendo
      consigli utili per sfruttare al meglio i servizi disponibili.
    </p>

    <div class="fm-video">
      <iframe
        src="https://www.youtube-nocookie.com/embed/z3WaHDYX77c?rel=0"
        title="Formazione sulla piattaforma Travel Advantage"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write;
               encrypted-media; gyroscope; picture-in-picture;
               web-share"
        allowfullscreen>
      </iframe>
    </div>

    <div class="fm-note">
      <strong>🎓 Obiettivo della formazione</strong>
      <p>
        Conoscere il prodotto è fondamentale.
        Prima di presentare la piattaforma a un'altra persona,
        devi imparare a utilizzarla, conoscere le sue funzionalità
        e comprendere quali servizi possono rispondere
        alle diverse esigenze di viaggio.
      </p>
      <p>
        Ti consigliamo di seguire il video con la piattaforma
        aperta, ripetendo direttamente le ricerche
        e gli esercizi mostrati durante la formazione.
      </p>
    </div>

    <!-- MODULO 1 -->

    <details class="fm-sales-module">
      <summary>
        1️⃣ Conoscere le sezioni della piattaforma
      </summary>

      <div class="fm-sales-body">

        <p>
          Travel Advantage offre diversi servizi.
          È importante comprendere le caratteristiche
          di ogni sezione per sapere dove effettuare
          una determinata ricerca.
        </p>

        <ul>
          <li>
            <strong>Alberghi:</strong> hotel, resort,
            bed and breakfast e altre strutture ricettive.
          </li>
          <li>
            <strong>Life Experiences:</strong> esperienze
            di viaggio riservate ai membri che ne hanno accesso.
          </li>
          <li>
            <strong>Ville:</strong> ville, appartamenti
            e strutture indipendenti.
          </li>
          <li>
            <strong>Voli:</strong> collegamenti aerei
            nazionali e internazionali.
          </li>
          <li>
            <strong>Crociere:</strong> itinerari proposti
            da diverse compagnie di navigazione.
          </li>
          <li>
            <strong>Auto:</strong> noleggio di automobili.
          </li>
          <li>
            <strong>Lifestyle Mall:</strong> centro commerciale
            online con prodotti di diverse categorie.
          </li>
          <li>
            <strong>Trasferimenti:</strong> servizi di trasporto
            con conducente da un punto a un altro.
          </li>
          <li>
            <strong>Fughe:</strong> offerte e soggiorni
            con formule e servizi particolari.
          </li>
          <li>
            <strong>Trasporto su strada:</strong> principalmente
            autobus e treni.
          </li>
          <li>
            <strong>Attività:</strong> escursioni, attrazioni,
            tour, servizi aeroportuali e altre esperienze.
          </li>
          <li>
            <strong>Soggiorni:</strong> appartamenti
            e altre soluzioni di alloggio.
          </li>
          <li>
            <strong>Eventi:</strong> ricerca di biglietti
            per eventi disponibili.
          </li>
          <li>
            <strong>Travel Club:</strong> offerte dedicate
            ai membri abilitati, con particolari possibilità
            di utilizzo dei punti fedeltà.
          </li>
        </ul>

        <div class="fm-warning">
          <strong>⚠️ Attenzione alla classificazione</strong>
          <p>
            La categoria di una struttura dipende anche
            da come viene registrata dal proprietario
            o dal fornitore.
          </p>
          <p>
            Per questo motivo, una stessa tipologia di alloggio
            potrebbe comparire in sezioni differenti.
            Non tutte le strutture presenti nella sezione Ville,
            ad esempio, sono necessariamente ville di lusso.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 2 -->

    <details class="fm-sales-module">
      <summary>
        2️⃣ Alberghi, soggiorni, ville e fughe
      </summary>

      <div class="fm-sales-body">

        <p>
          Quando cerchi un alloggio, non limitarti
          necessariamente a una sola sezione.
          La stessa struttura potrebbe essere disponibile
          con condizioni differenti.
        </p>

        <h4>🏨 Alberghi</h4>

        <p>
          È la sezione principale per la ricerca
          di hotel e strutture ricettive.
          Controlla sempre le caratteristiche della camera,
          il trattamento incluso e le condizioni di prenotazione.
        </p>

        <h4>🏡 Soggiorni e ville</h4>

        <p>
          Sono particolarmente utili quando si cercano
          appartamenti, abitazioni indipendenti
          o sistemazioni per famiglie e gruppi.
        </p>

        <h4>🌴 Fughe</h4>

        <p>
          Questa sezione comprende offerte pensate
          soprattutto per soggiorni di relax,
          weekend e vacanze con formule particolari.
        </p>

        <p>
          Alcune offerte possono comprendere trattamenti
          all inclusive, accessi alla spa, massaggi
          o altri servizi aggiuntivi.
        </p>

        <p>
          Le precedenti promozioni lampo sono state
          integrate nella sezione Fughe, come spiegato
          durante la formazione.
        </p>

        <div class="fm-sales-example">
          <strong>💡 Esempio pratico</strong>
          <p>
            Un resort potrebbe essere disponibile nella sezione
            Alberghi con pernottamento e prima colazione,
            mentre nella sezione Fughe potrebbe offrire
            un weekend con trattamento all inclusive
            e accesso alla spa.
          </p>
          <p>
            Non confrontare soltanto il prezzo:
            verifica anche tutti i servizi inclusi.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 3 -->

    <details class="fm-sales-module">
      <summary>
        3️⃣ Come cercare e prenotare i voli
      </summary>

      <div class="fm-sales-body">

        <p>
          Durante la formazione Angelo mostra
          come effettuare diverse ricerche di voli
          e individuare le combinazioni più convenienti.
        </p>

        <h4>✈️ Andata e ritorno oppure voli separati?</h4>

        <p>
          Non dare per scontato che acquistare
          andata e ritorno insieme sia sempre
          la soluzione più economica.
        </p>

        <ul>
          <li>Cerca il volo di andata e ritorno.</li>
          <li>Effettua una ricerca per la sola andata.</li>
          <li>Effettua una ricerca per il solo ritorno.</li>
          <li>Confronta il costo complessivo.</li>
          <li>Verifica i bagagli e le condizioni tariffarie.</li>
          <li>
            Controlla eventuali crediti viaggio ottenibili
            e punti fedeltà utilizzabili.
          </li>
        </ul>

        <div class="fm-sales-example">
          <strong>💡 Esempio pratico</strong>
          <p>
            Una prenotazione di andata e ritorno
            potrebbe costare 400 €.
          </p>
          <p>
            Cercando separatamente, potresti trovare
            l'andata a 180 € e il ritorno a 170 €.
          </p>
          <p>
            In questo esempio il totale sarebbe di 350 €,
            con un risparmio di 50 €, a parità di condizioni.
          </p>
        </div>

        <h4>🧳 Bagagli e servizi aggiuntivi</h4>

        <p>
          Ogni compagnia aerea applica condizioni differenti.
          Verifica sempre quali bagagli sono inclusi
          nella tariffa selezionata.
        </p>

        <p>
          Per aggiungere bagagli o altri servizi non disponibili
          durante la prenotazione sulla piattaforma,
          potrebbe essere necessario rivolgersi
          direttamente alla compagnia aerea.
        </p>

        <div class="fm-warning">
          <strong>⚠️ Prima di acquistare</strong>
          <ul>
            <li>Controlla gli aeroporti di partenza e arrivo.</li>
            <li>Verifica gli orari e gli eventuali scali.</li>
            <li>Controlla i bagagli inclusi.</li>
            <li>Leggi le condizioni di modifica e cancellazione.</li>
            <li>
              Considera i rischi delle prenotazioni separate,
              soprattutto in presenza di coincidenze.
            </li>
          </ul>
        </div>

      </div>
    </details>

    <!-- MODULO 4 -->

    <details class="fm-sales-module">
      <summary>
        4️⃣ Viaggiatori, ospiti e fase di prenotazione
      </summary>

      <div class="fm-sales-body">

        <p>
          Una delle differenze importanti da comprendere
          riguarda i viaggiatori associati all'abbonamento
          e gli ospiti occasionali.
        </p>

        <h4>👤 Viaggiatori</h4>

        <p>
          Sono le persone associate all'account
          secondo le condizioni previste
          dalla tipologia di abbonamento.
        </p>

        <p>
          Durante la formazione vengono indicati:
        </p>

        <ul>
          <li><strong>VIP:</strong> 2 viaggiatori complessivi.</li>
          <li><strong>Elite:</strong> 5 viaggiatori complessivi.</li>
          <li><strong>Turbo:</strong> 5 viaggiatori complessivi.</li>
        </ul>

        <h4>👥 Ospiti occasionali</h4>

        <p>
          Sono le persone che accompagnano un viaggiatore
          in una determinata prenotazione, senza essere
          necessariamente associate stabilmente all'account.
        </p>

        <p>
          Le possibilità di prenotazione e il numero
          di ospiti consentiti dipendono dal servizio
          e dalle condizioni dell'abbonamento.
        </p>

        <h4>📝 Compilazione dei dati</h4>

        <ul>
          <li>Nome e cognome corretti.</li>
          <li>Dati corrispondenti ai documenti di viaggio.</li>
          <li>Nazionalità e informazioni richieste.</li>
          <li>Dati di contatto.</li>
          <li>Eventuali informazioni aggiuntive.</li>
        </ul>

        <h4>🛡️ Assicurazioni</h4>

        <p>
          Durante il checkout possono essere disponibili
          opzioni assicurative e protezioni
          relative alla cancellazione.
        </p>

        <p>
          Prima di selezionarle, consulta i documenti
          con i termini e le condizioni per comprendere
          cosa è coperto, quali sono le esclusioni
          e quando è possibile ottenere un rimborso.
        </p>

        <div class="fm-warning">
          <strong>⚠️ Non confondere le coperture</strong>
          <p>
            Un'assicurazione sanitaria di viaggio
            e una protezione per la cancellazione
            non sono necessariamente la stessa cosa.
            Verifica sempre le condizioni specifiche.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 5 -->

    <details class="fm-sales-module">
      <summary>
        5️⃣ Attività, escursioni e tour organizzati
      </summary>

      <div class="fm-sales-body">

        <p>
          La sezione Attività è una delle più versatili
          della piattaforma.
          Non contiene soltanto escursioni di poche ore,
          ma anche esperienze e itinerari di più giorni.
        </p>

        <h4>🎟️ Cosa possiamo trovare?</h4>

        <ul>
          <li>Biglietti per attrazioni turistiche.</li>
          <li>Visite guidate.</li>
          <li>Escursioni giornaliere.</li>
          <li>Tour gastronomici.</li>
          <li>Attività acquatiche.</li>
          <li>Tour organizzati di più giorni.</li>
          <li>Lounge aeroportuali.</li>
          <li>SIM e altri servizi per i viaggiatori.</li>
        </ul>

        <h4>🔎 Utilizzare i filtri</h4>

        <p>
          Puoi restringere la ricerca in base
          alla durata, alla categoria, ai punti di interesse
          e alle altre caratteristiche disponibili.
        </p>

        <h4>📞 Contattare direttamente l'organizzatore</h4>

        <p>
          Una funzionalità particolarmente utile
          è la possibilità di consultare le informazioni
          sull'operatore dell'attività.
        </p>

        <p>
          Quando sono disponibili i recapiti,
          puoi contattare l'organizzatore prima
          di effettuare la prenotazione per chiarire
          eventuali dubbi.
        </p>

        <div class="fm-sales-example">
          <strong>💡 Esempio pratico: tour in Vietnam</strong>
          <p>
            Durante la formazione viene mostrato
            un tour organizzato di sette giorni in Vietnam,
            comprendente anche voli interni.
          </p>
          <p>
            Questo dimostra che nella sezione Attività
            è possibile trovare itinerari articolati,
            non soltanto singole escursioni.
          </p>
          <p>
            Verifica sempre quali trasporti, pernottamenti,
            pasti e servizi sono effettivamente inclusi
            e quali devono essere acquistati separatamente.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 6 -->

    <details class="fm-sales-module">
      <summary>
        6️⃣ Trasferimenti, noleggio auto e crociere
      </summary>

      <div class="fm-sales-body">

        <h4>🚐 Trasferimenti</h4>

        <p>
          La sezione Trasferimenti permette di cercare
          servizi di trasporto con conducente,
          ad esempio da un aeroporto a un hotel.
        </p>

        <ul>
          <li>Seleziona il punto di partenza.</li>
          <li>Seleziona la destinazione.</li>
          <li>Indica la data e il numero di passeggeri.</li>
          <li>Seleziona la tipologia di veicolo.</li>
          <li>Confronta le soluzioni disponibili.</li>
        </ul>

        <p>
          Durante la formazione viene mostrata
          anche la possibilità di avviare più ricerche
          di trasferimenti e consultarne successivamente
          i risultati.
        </p>

        <h4>🚗 Noleggio auto</h4>

        <p>
          Prima di prenotare un'automobile,
          controlla attentamente le condizioni del fornitore,
          in particolare i requisiti relativi alla carta
          di credito, al deposito e alle assicurazioni.
        </p>

        <h4>🚢 Crociere</h4>

        <p>
          La piattaforma propone crociere
          di diverse compagnie di navigazione.
        </p>

        <p>
          Angelo spiega che le nuove collaborazioni
          commerciali possono migliorare le condizioni
          economiche offerte, anche per compagnie
          già presenti sulla piattaforma.
        </p>

        <div class="fm-note">
          <strong>📌 Da ricordare</strong>
          <p>
            La sezione Crociere richiede una conoscenza
            specifica delle tariffe, delle cabine
            e delle condizioni delle compagnie.
            In questa formazione viene introdotta,
            ma non approfondita nel dettaglio.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 7 -->

    <details class="fm-sales-module">
      <summary>
        7️⃣ Intelligenza artificiale e Smart Finder
      </summary>

      <div class="fm-sales-body">

        <p>
          Travel Advantage mette a disposizione
          strumenti che possono facilitare
          la ricerca e l'organizzazione dei viaggi.
        </p>

        <h4>🤖 Organizzazione del viaggio con l'AI</h4>

        <p>
          Attraverso lo strumento di intelligenza artificiale
          puoi indicare le tue preferenze di viaggio
          e ottenere una proposta personalizzata.
        </p>

        <ul>
          <li>Destinazione.</li>
          <li>Budget disponibile.</li>
          <li>Numero di viaggiatori.</li>
          <li>Preferenze di viaggio.</li>
          <li>Caratteristiche desiderate.</li>
        </ul>

        <p>
          La piattaforma genera una proposta
          che puoi successivamente modificare,
          selezionando altri alberghi
          o alternative disponibili.
        </p>

        <h4>🔍 Smart Finder</h4>

        <p>
          Smart Finder è particolarmente utile
          quando conosci la destinazione
          ma sei flessibile sulle date.
        </p>

        <p>
          Ti permette di individuare strutture
          e periodi potenzialmente più convenienti
          in base alle tue esigenze.
        </p>

        <div class="fm-sales-example">
          <strong>💡 Esempio pratico</strong>
          <p>
            Una persona desidera trascorrere
            qualche giorno a Parigi,
            ma non ha ancora scelto le date.
          </p>
          <p>
            Invece di effettuare manualmente
            numerose ricerche, può utilizzare Smart Finder
            per individuare un periodo più conveniente.
          </p>
        </div>

        <div class="fm-warning">
          <strong>⚠️ Importante</strong>
          <p>
            Una proposta generata dall'intelligenza artificiale
            non equivale necessariamente a un pacchetto
            turistico unico.
          </p>
          <p>
            Controlla sempre le condizioni
            di ogni singolo servizio prima di acquistare.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 8 -->

    <details class="fm-sales-module">
      <summary>
        8️⃣ Life Experiences e vacanza annuale
      </summary>

      <div class="fm-sales-body">

        <p>
          Le Life Experiences sono esperienze
          di viaggio dedicate ai membri
          che soddisfano i requisiti di accesso.
        </p>

        <p>
          Durante la formazione viene spiegato
          come individuare le esperienze
          per le quali è possibile utilizzare
          integralmente i punti fedeltà,
          secondo le condizioni previste.
        </p>

        <h4>🔓 Loyalty Unlock</h4>

        <p>
          Attraverso gli appositi filtri
          e il simbolo del lucchetto,
          puoi individuare le esperienze
          associate a questa funzionalità.
        </p>

        <p>
          Le esperienze idonee possono comprendere
          diverse tipologie di viaggio,
          incluse esperienze classiche, tematiche,
          deluxe e crociere.
        </p>

        <h4>📅 Il ciclo dei 12 mesi</h4>

        <p>
          Come spiegato da Angelo, il beneficio
          è collegato a un ciclo di 12 mesi
          e non soltanto alla quantità
          di punti fedeltà accumulati.
        </p>

        <div class="fm-sales-example">
          <strong>💡 Esempio pratico</strong>
          <p>
            Avere 2.000 punti fedeltà disponibili
            non significa poter prenotare automaticamente
            quattro esperienze da 500 punti.
          </p>
          <p>
            Occorre rispettare anche le condizioni
            e i cicli di utilizzo del beneficio.
          </p>
        </div>

        <h4>⏳ Continuità dell'abbonamento</h4>

        <p>
          Durante la formazione viene spiegato
          che il conteggio dei mesi può essere azzerato
          in caso di sospensione dell'account:
        </p>

        <ul>
          <li>30 giorni consecutivi di sospensione.</li>
          <li>90 giorni complessivi di sospensione in un anno.</li>
        </ul>

        <div class="fm-warning">
          <strong>⚠️ Verifica sempre il regolamento</strong>
          <p>
            Le condizioni illustrate si riferiscono
            alla data della formazione.
            Prima di prenotare o presentare il beneficio,
            verifica i requisiti aggiornati, la disponibilità
            e gli eventuali costi non inclusi.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 9 -->

    <details class="fm-sales-module">
      <summary>
        9️⃣ La garanzia del miglior prezzo al 150%
      </summary>

      <div class="fm-sales-body">

        <p>
          Una delle funzionalità approfondite
          durante la formazione è la garanzia
          del miglior prezzo.
        </p>

        <p>
          Secondo le condizioni illustrate,
          se trovi un albergo a un prezzo inferiore
          su un altro portale idoneo,
          puoi presentare una richiesta di verifica.
        </p>

        <p>
          Se la richiesta viene approvata,
          puoi ricevere il 150% della differenza
          sotto forma di crediti viaggio.
        </p>

        <h4>📋 Come presentare la richiesta</h4>

        <ol>
          <li>
            Individua la stessa struttura
            su Travel Advantage e su un altro portale.
          </li>
          <li>
            Verifica che tutte le condizioni
            siano equivalenti.
          </li>
          <li>
            Controlla che l'offerta concorrente
            sia effettivamente disponibile.
          </li>
          <li>
            Effettua la prenotazione
            su Travel Advantage.
          </li>
          <li>
            Conserva il link e gli screenshot
            dell'offerta concorrente.
          </li>
          <li>
            Invia la richiesta entro 24 ore,
            secondo le condizioni illustrate nel video.
          </li>
          <li>
            Attendi la verifica dell'assistenza.
          </li>
        </ol>

        <div class="fm-sales-example">
          <strong>💡 Esempio di calcolo</strong>
          <ul>
            <li>Travel Advantage: 500 €.</li>
            <li>Altro portale: 400 €.</li>
            <li>Differenza: 100 €.</li>
            <li>150% della differenza: 150 €.</li>
          </ul>
          <p>
            In caso di approvazione, il beneficio
            corrisponderebbe a 150 € di valore
            in crediti viaggio, non a un rimborso
            in denaro sulla carta di pagamento.
          </p>
        </div>

        <h4>🔎 Cosa deve coincidere?</h4>

        <ul>
          <li>La struttura.</li>
          <li>Le date del soggiorno.</li>
          <li>Il numero di ospiti.</li>
          <li>La tipologia di camera.</li>
          <li>La configurazione dei letti.</li>
          <li>Il trattamento incluso.</li>
          <li>Le condizioni di cancellazione.</li>
          <li>Le tasse e gli eventuali costi aggiuntivi.</li>
        </ul>

        <div class="fm-warning">
          <strong>⚠️ Errori da evitare</strong>
          <ul>
            <li>
              Confrontare offerte con condizioni differenti.
            </li>
            <li>
              Utilizzare prezzi riservati a programmi
              fedeltà o promozioni non idonee.
            </li>
            <li>
              Utilizzare il sito ufficiale dell'hotel
              come riferimento per la richiesta.
            </li>
            <li>
              Presentare offerte non più disponibili.
            </li>
            <li>
              Superare il termine previsto
              per l'invio della richiesta.
            </li>
          </ul>
          <p>
            Consulta sempre le condizioni ufficiali
            della garanzia prima di effettuare
            una prenotazione con l'obiettivo di richiederla.
          </p>
        </div>

        <h4>🚨 Attenzione all'ultima camera disponibile</h4>

        <p>
          Durante la formazione viene raccontato
          un caso in cui la richiesta non è stata accettata
          perché l'offerta concorrente non era più disponibile
          al momento della verifica.
        </p>

        <p>
          Uno screenshot non garantisce automaticamente
          l'approvazione della richiesta.
          L'assistenza deve poter verificare
          l'effettiva disponibilità dell'offerta.
        </p>

      </div>
    </details>

    <!-- MODULO 10 -->

    <details class="fm-sales-module">
      <summary>
        🔟 Come effettuare confronti corretti
      </summary>

      <div class="fm-sales-body">

        <p>
          Saper effettuare un confronto corretto
          è fondamentale sia per i propri viaggi
          sia per presentare la piattaforma
          a un potenziale cliente.
        </p>

        <h4>💻 Computer e dispositivi mobili</h4>

        <p>
          Alcuni portali possono mostrare prezzi differenti
          in base al dispositivo utilizzato.
        </p>

        <p>
          Può quindi essere utile verificare
          le offerte sia da computer
          sia da smartphone.
        </p>

        <h4>💰 Prezzo finale</h4>

        <p>
          Non confrontare soltanto il primo prezzo
          visualizzato nei risultati di ricerca.
        </p>

        <p>
          Controlla il totale della prenotazione,
          includendo tasse, supplementi
          ed eventuali costi obbligatori.
        </p>

        <h4>🛏️ Caratteristiche della camera</h4>

        <p>
          Due camere con un nome simile
          non sono necessariamente identiche.
        </p>

        <ul>
          <li>Letto matrimoniale oppure letti singoli.</li>
          <li>Camera standard oppure superior.</li>
          <li>Vista e posizione della camera.</li>
          <li>Numero di persone consentite.</li>
          <li>Trattamento incluso.</li>
          <li>Condizioni di cancellazione.</li>
        </ul>

        <div class="fm-sales-example">
          <strong>💡 Esempio pratico</strong>
          <p>
            Una camera da 300 € non è necessariamente
            più conveniente di una camera da 350 €
            se la prima non comprende la colazione
            oppure non è rimborsabile.
          </p>
          <p>
            Un confronto deve tenere conto
            del valore complessivo del servizio.
          </p>
        </div>

        <div class="fm-note">
          <strong>🎯 Regola fondamentale</strong>
          <p>
            Stessa struttura, stesse date,
            stessi ospiti, stessa camera,
            stesse condizioni e prezzo finale.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 11 -->

    <details class="fm-sales-module">
      <summary>
        1️⃣1️⃣ Fornitori, voucher e assistenza
      </summary>

      <div class="fm-sales-body">

        <p>
          Travel Advantage opera come piattaforma
          di distribuzione di servizi turistici,
          attraverso accordi con diversi fornitori.
        </p>

        <p>
          Non è direttamente il proprietario
          degli alberghi, la compagnia aerea
          o l'organizzatore di tutte le attività
          presenti sulla piattaforma.
        </p>

        <h4>📄 Il voucher di prenotazione</h4>

        <p>
          Dopo aver effettuato una prenotazione,
          consulta il voucher ricevuto.
        </p>

        <p>
          Al suo interno puoi trovare informazioni
          relative alla prenotazione
          e al fornitore che gestisce il servizio.
        </p>

        <div class="fm-sales-example">
          <strong>💡 Esempio pratico</strong>
          <p>
            Se contatti un hotel per verificare
            la tua prenotazione, potrebbe non risultare
            il nome Travel Advantage nel suo sistema.
          </p>
          <p>
            La prenotazione potrebbe essere registrata
            attraverso il fornitore indicato nel voucher.
          </p>
          <p>
            Per questo motivo è importante
            avere a disposizione i riferimenti
            corretti della prenotazione.
          </p>
        </div>

        <h4>🤝 Assistenza</h4>

        <p>
          In caso di dubbi o problemi,
          utilizza i canali di assistenza disponibili
          e conserva tutta la documentazione
          relativa alla prenotazione.
        </p>

        <div class="fm-warning">
          <strong>⚠️ Non promettere soluzioni garantite</strong>
          <p>
            In caso di cancellazione, overbooking
            o altri problemi, le soluzioni disponibili
            dipendono dalle circostanze,
            dal fornitore e dalle condizioni applicabili.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 12 -->

    <details class="fm-sales-module">
      <summary>
        1️⃣2️⃣ Come rispondere alle domande dei clienti
      </summary>

      <div class="fm-sales-body">

        <h4>❓ Perché i prezzi possono essere inferiori?</h4>

        <p>
          Durante la formazione Angelo spiega
          il funzionamento degli accordi commerciali
          con i fornitori e il modello di distribuzione
          attraverso il marketing relazionale.
        </p>

        <p>
          Questo modello può consentire
          condizioni economiche differenti
          rispetto ai tradizionali portali di prenotazione.
        </p>

        <div class="fm-sales-example">
          <strong>💡 Esempio illustrativo</strong>
          <p>
            Un fornitore propone una camera a 70 €.
            Un portale potrebbe venderla a 100 €,
            mentre un altro potrebbe proporla a 75 €.
          </p>
          <p>
            Il prezzo finale può variare in base
            agli accordi commerciali e ai margini
            applicati dai diversi intermediari.
          </p>
        </div>

        <h4>❓ Come guadagna l'azienda?</h4>

        <p>
          Durante la formazione vengono illustrate
          diverse componenti del modello commerciale:
        </p>

        <ul>
          <li>Gli abbonamenti dei membri.</li>
          <li>Le quote di attivazione previste.</li>
          <li>Gli accordi con i fornitori.</li>
          <li>I margini commerciali sui servizi.</li>
        </ul>

        <p>
          I punti fedeltà e i crediti viaggio
          rappresentano benefici utilizzabili
          secondo le condizioni della piattaforma,
          non denaro direttamente prelevabile.
        </p>

        <h4>❓ E se l'hotel mi offre lo stesso prezzo?</h4>

        <p>
          Può capitare che una struttura
          decida di applicare direttamente
          un prezzo simile a quello trovato
          su Travel Advantage.
        </p>

        <p>
          In questo caso non bisogna insistere
          né cercare di convincere la persona a tutti i costi.
        </p>

        <p>
          Possiamo spiegare che, oltre al prezzo,
          la piattaforma offre altri servizi
          e benefici, come i crediti viaggio
          eventualmente ottenibili e l'accesso
          all'assistenza per le prenotazioni.
        </p>

        <h4>🎟️ Utilizzare il Guest Pass</h4>

        <p>
          Quando una persona desidera provare
          la piattaforma senza sottoscrivere
          immediatamente un abbonamento,
          possiamo valutare la possibilità
          di offrirle un Guest Pass.
        </p>

        <p>
          Il Guest Pass permette di sperimentare
          il servizio secondo i limiti
          e le condizioni di utilizzo previste.
        </p>

        <div class="fm-note">
          <strong>🤝 Il nostro approccio</strong>
          <p>
            Il nostro compito è far conoscere
            il valore della piattaforma,
            offrire informazioni corrette
            e lasciare alla persona la libertà
            di scegliere la soluzione più adatta.
          </p>
        </div>

      </div>
    </details>

    <!-- MODULO 13 -->

    <details class="fm-sales-module">
      <summary>
        1️⃣3️⃣ Esercitazione pratica
      </summary>

      <div class="fm-sales-body">

        <p>
          Guardare la formazione non è sufficiente.
          Per acquisire sicurezza devi utilizzare
          personalmente la piattaforma.
        </p>

        <p>
          Completa queste esercitazioni
          prima di presentare i servizi
          a un potenziale cliente.
        </p>

        <div class="fm-sales-quiz">

          <p>
            <label>
              <input type="checkbox">
              Cerca un albergo e confrontalo
              con un altro portale alle stesse condizioni.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Cerca un appartamento nelle sezioni
              Alberghi, Ville e Soggiorni.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Esplora la sezione Fughe
              e individua un'offerta con servizi aggiuntivi.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Confronta un volo di andata e ritorno
              con due voli acquistati separatamente.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Cerca un tour organizzato di più giorni
              nella sezione Attività.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Individua le informazioni
              di contatto di un operatore.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Effettua una ricerca di trasferimento
              dall'aeroporto a un hotel.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Genera una proposta di viaggio
              utilizzando l'intelligenza artificiale.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Utilizza Smart Finder
              per cercare un periodo conveniente.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Esplora le Life Experiences
              e individua le offerte Loyalty Unlock.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Leggi le condizioni ufficiali
              della garanzia del miglior prezzo al 150%.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Impara a individuare il fornitore
              e i riferimenti presenti in un voucher.
            </label>
          </p>

        </div>

      </div>
    </details>

    <!-- MODULO 14 -->

    <details class="fm-sales-module">
      <summary>
        1️⃣4️⃣ Quiz di verifica
      </summary>

      <div class="fm-sales-body">

        <p>
          Rispondi alle domande prima di consultare
          le relative soluzioni.
        </p>

        <div class="fm-sales-quiz">

          <details>
            <summary>
              1. Perché una stessa struttura può comparire
              in sezioni differenti?
            </summary>
            <p>
              Perché la classificazione dipende anche
              da come la struttura viene registrata
              dal proprietario o dal fornitore.
            </p>
          </details>

          <details>
            <summary>
              2. Qual è la differenza tra Alberghi e Fughe?
            </summary>
            <p>
              La sezione Fughe può proporre soggiorni
              con formule particolari, offerte dedicate
              e servizi aggiuntivi rispetto
              alle normali prenotazioni alberghiere.
            </p>
          </details>

          <details>
            <summary>
              3. Conviene sempre acquistare insieme
              il volo di andata e ritorno?
            </summary>
            <p>
              No. È utile confrontare entrambe le possibilità,
              verificando prezzo, bagagli e condizioni.
            </p>
          </details>

          <details>
            <summary>
              4. Qual è la differenza tra viaggiatori
              e ospiti occasionali?
            </summary>
            <p>
              I viaggiatori sono associati all'account,
              mentre gli ospiti occasionali partecipano
              a una determinata prenotazione
              secondo le condizioni consentite.
            </p>
          </details>

          <details>
            <summary>
              5. Dove possiamo trovare tour organizzati
              di più giorni?
            </summary>
            <p>
              Nella sezione Attività,
              utilizzando i filtri di ricerca appropriati.
            </p>
          </details>

          <details>
            <summary>
              6. A cosa serve Smart Finder?
            </summary>
            <p>
              A individuare strutture e periodi
              potenzialmente più convenienti
              in base alle esigenze del viaggiatore.
            </p>
          </details>

          <details>
            <summary>
              7. Avere molti punti fedeltà permette
              di prenotare un numero illimitato
              di esperienze Loyalty Unlock?
            </summary>
            <p>
              No. Bisogna rispettare anche i requisiti
              e i cicli di utilizzo previsti.
            </p>
          </details>

          <details>
            <summary>
              8. La garanzia del 150% restituisce denaro?
            </summary>
            <p>
              Secondo le condizioni illustrate,
              il beneficio viene riconosciuto
              sotto forma di crediti viaggio,
              previa approvazione della richiesta.
            </p>
          </details>

          <details>
            <summary>
              9. È sufficiente uno screenshot
              per ottenere la garanzia del 150%?
            </summary>
            <p>
              No. L'assistenza deve verificare
              che l'offerta sia disponibile,
              equivalente e conforme alle condizioni.
            </p>
          </details>

          <details>
            <summary>
              10. Possiamo confrontare una camera rimborsabile
              con una non rimborsabile?
            </summary>
            <p>
              Possiamo valutarle come alternative,
              ma non presentarle come offerte
              con condizioni identiche.
            </p>
          </details>

          <details>
            <summary>
              11. Perché è importante conservare il voucher?
            </summary>
            <p>
              Perché contiene i riferimenti della prenotazione
              e le informazioni utili per identificare
              il fornitore e richiedere assistenza.
            </p>
          </details>

          <details>
            <summary>
              12. Cosa possiamo proporre a una persona
              che vuole provare la piattaforma
              senza abbonarsi immediatamente?
            </summary>
            <p>
              Un Guest Pass, se disponibile e idoneo
              alle sue esigenze, nel rispetto
              delle relative condizioni.
            </p>
          </details>

        </div>

      </div>
    </details>

    <!-- CONCLUSIONE -->

    <div class="fm-final">

      <h4>🌍 Conosci il prodotto, prima di condividerlo</h4>

      <p>
        Più utilizzi la piattaforma,
        più sarai in grado di comprenderne
        le funzionalità e rispondere
        alle esigenze delle persone.
      </p>

      <p>
        Non limitarti a conoscere i prezzi degli alberghi.
        Esplora tutte le sezioni, sperimenta gli strumenti,
        effettua confronti corretti e impara
        a leggere le condizioni di prenotazione.
      </p>

      <p>
        Non devi conoscere a memoria ogni singola funzione,
        ma devi sapere dove cercare le informazioni
        e come utilizzare gli strumenti disponibili.
      </p>

      <p>
        <strong>
          La conoscenza del prodotto genera sicurezza.
          L'esperienza personale genera credibilità.
        </strong>
      </p>

    </div>

    <div class="fm-note">
      <strong>📚 Fonte della formazione</strong>
      <p>
        Formazione interna sulla piattaforma Travel Advantage
        del 22 ottobre 2026, a cura di Angelo Durante,
        con la partecipazione di Nicole Gerardi e del team.
      </p>
      <p>
        I contenuti sono stati riorganizzati
        a partire dalla formazione originale.
        Gli esempi didattici sono stati adattati
        per facilitare la comprensione.
      </p>
      <p>
        Le funzionalità e le condizioni commerciali
        possono essere aggiornate nel tempo.
        Fare sempre riferimento alle informazioni
        ufficiali disponibili sulla piattaforma.
      </p>
    </div>

    <a class="fm-top" href="#formazioni">
      ↑ Torna alle formazioni
    </a>

  </div>

</article>

<!-- FINE FORMAZIONE 07 -->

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

    
    // Guida richiudibile per tutti i corsi successivi al primo
    section.querySelectorAll(".fm-course").forEach(course => {

      // Il primo corso ha già il suo pulsante
      if (course.querySelector("[data-fm-toggle]")) return;

      const header = course.querySelector(".fm-course-header");
      const content = course.querySelector(".fm-course-inner");

      if (!header || !content) return;

      // Rimuove il vecchio pulsante di avvio del modulo
      const oldButton = header.querySelector(
        'a[href="#fm-social-modulo-1"]'
      );
      if (oldButton) oldButton.remove();

      let actions = header.querySelector(".fm-course-actions");

      if (!actions) {
        actions = document.createElement("div");
        actions.className = "fm-course-actions";
        header.appendChild(actions);
      }

      const button = document.createElement("button");
      button.type = "button";
      button.className = "fm-button fm-button-guide";
      button.textContent = "📖 Apri guida di studio ▾";
      button.setAttribute("aria-expanded", "false");

      content.hidden = true;
      content.style.display = "none";

      button.addEventListener("click", () => {
        const opening = content.hidden;

        content.hidden = !opening;
        content.style.display = opening ? "" : "none";

        button.setAttribute("aria-expanded", String(opening));
        button.textContent = opening
          ? "📕 Chiudi guida di studio ▴"
          : "📖 Apri guida di studio ▾";
      });

      actions.appendChild(button);
    });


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
