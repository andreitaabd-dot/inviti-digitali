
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
  <span class="kicker">Biblioteca del equipo · Formación continua</span>
  <h2>Videos y materiales formativos</h2>
  <p>Una biblioteca en constante crecimiento con grabaciones de formaciones,
     guías de estudio, estrategias prácticas y ejercicios para profundizar en cada tema.</p>
</div>

<div class="section-body">

<p class="fm-intro">
  Elige una formación, mira el video y, cuando quieras profundizar,
  abre su guía de estudio.
  <br><br>
  Los materiales están organizados por temas y también
  se pueden consultar independientemente de los videos.
</p>

<!-- FORMACIÓN 01 -->

<article class="fm-course" id="formazione-personal-branding">

  <div class="fm-course-header">
    <span class="fm-category">
      FORMACIÓN 01 · REDES SOCIALES
    </span>

    <h3>📱 Personal Branding y Social Media Marketing</h3>

    <p>
      Cómo construir tu identidad en internet, elegir los canales adecuados,
      aportar valor y utilizar las redes sociales de forma estratégica
      en el network marketing.
    </p>

    <div class="fm-course-actions">
      <a
        class="fm-button fm-button-video"
        href="https://youtu.be/x_--x4aNKNM"
        target="_blank"
        rel="noopener noreferrer"
      >
        ▶ Ver el video
      </a>

      <button
        type="button"
        class="fm-button fm-button-guide"
        data-fm-toggle="personal-branding"
        aria-expanded="false"
        aria-controls="fm-guida-personal-branding"
      >
        📖 Abrir guía de estudio ▾
      </button>
    </div>
  </div>

  <div class="fm-course-inner">

    <p class="fm-paragraph">
      <strong>En esta formación aprenderás:</strong>
      la diferencia entre publicar y construir una marca,
      las prioridades operativas,
      las características de las principales redes sociales,
      cómo elegir un nicho
      y cómo empezar a crear contenidos auténticos.
    </p>

    <div class="fm-study" id="fm-guida-personal-branding" hidden>

      <!-- LECCIÓN 01 -->

      <div class="fm-section">
        <h3 class="fm-title">
          01 · Los falsos mitos de las redes sociales
        </h3>

        <p class="fm-paragraph">
          Uno de los errores más comunes es pensar que basta
          con abrir un perfil, publicar algunos videos
          y esperar resultados inmediatos.
        </p>

        <div class="fm-quote">
          💡 Tener un perfil en redes sociales no significa
          tener una estrategia de comunicación.
        </div>

        <div class="fm-grid">

          <div class="fm-card">
            <span class="fm-card-icon">🚀</span>
            <h4>Mito: resultados inmediatos</h4>
            <p>
              No es realista esperar resultados económicos
              extraordinarios en pocos días
              únicamente por publicar contenidos.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">❤️</span>
            <h4>Mito: hacen falta muchos «me gusta»</h4>
            <p>
              Las visualizaciones y los «me gusta»
              no reflejan por sí solos la calidad
              de las relaciones.
              Muchas personas observan sin interactuar.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">👥</span>
            <h4>Mito: más seguidores, más clientes</h4>
            <p>
              Una comunidad pequeña e interesada
              puede ser más útil que una audiencia
              numerosa pero poco comprometida.
            </p>
          </div>

        </div>

        <div class="fm-note">
          <strong>🏪 La metáfora de la tienda</strong>
          <br>
          Las redes sociales son como el escaparate de una tienda.
          Si no explicas qué ofreces, a quién te diriges
          y por qué alguien debería detenerse,
          estar presente en internet sirve de poco.
        </div>
      </div>

      <!-- LECCIÓN 02 -->

      <div class="fm-section">
        <h3 class="fm-title">
          02 · Gestionar el tiempo: menos scrolling, más acción
        </h3>

        <p class="fm-paragraph">
          La formación destaca el riesgo del
          <strong>scrolling pasivo</strong>:
          pasar mucho tiempo viendo contenidos
          de otras personas sin realizar actividades
          útiles para tu proyecto.
        </p>

        <div class="fm-grid-two">

          <div class="fm-card gold">
            <span class="fm-card-icon">📱</span>
            <h4>Tiempo desperdiciado</h4>
            <p>
              Abrir TikTok o Instagram sin un objetivo,
              desplazarse durante horas entre videos
              y posponer las actividades programadas.
            </p>
          </div>

          <div class="fm-card green">
            <span class="fm-card-icon">📅</span>
            <h4>Tiempo organizado</h4>
            <p>
              Planificar contenidos, preparar varios videos
              en una sola sesión, responder a los contactos
              y hacer seguimiento de las citas.
            </p>
          </div>

        </div>

        <h4>¿Qué son las APR?</h4>

        <p class="fm-paragraph">
          APR significa
          <strong>Acciones Productoras de Ingresos</strong>
          (en italiano, <em>Azioni Producenti Reddito</em>).
          En la formación se utiliza para identificar
          las actividades comerciales directamente
          relacionadas con el desarrollo del negocio.
        </p>

        <div class="fm-grid">

          <div class="fm-card">
            <span class="fm-card-icon">💬</span>
            <h4>Conversaciones</h4>
            <p>
              Hablar con personas interesadas
              y construir relaciones auténticas.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">📨</span>
            <h4>Invitaciones</h4>
            <p>
              Invitar a conocer el servicio
              o a participar en una presentación.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">🎥</span>
            <h4>Presentaciones</h4>
            <p>
              Organizar encuentros, reuniones por Zoom
              y explicaciones para quienes desean saber más.
            </p>
          </div>

        </div>

        <div class="fm-note">
          <strong>📌 El batching</strong>
          <br>
          Consiste en producir varios contenidos
          durante una misma sesión.
          Por ejemplo, dedicar un momento de la semana
          a grabar varios videos, en lugar de crear
          uno nuevo cada día.
        </div>
      </div>

      <!-- LECCIÓN 03 -->

      <div class="fm-section">
        <h3 class="fm-title">
          03 · Las redes sociales como seguimiento colectivo
        </h3>

        <p class="fm-paragraph">
          Tu página puede convertirse en un espacio
          donde las personas que ya te conocen
          siguen encontrando información,
          ejemplos y respuestas a sus preguntas.
        </p>

        <div class="fm-card">
          <h4>🔄 Ejemplo práctico</h4>

          <ol class="fm-list">
            <li>
              Hablas con una persona interesada
              en Travel Advantage.
            </li>
            <li>
              La persona visita tu perfil
              de Instagram o TikTok.
            </li>
            <li>
              Encuentra videos y contenidos que explican
              los servicios, las experiencias
              y las dudas habituales.
            </li>
            <li>
              Decide si quiere profundizar
              y puede volver a ponerse
              en contacto contigo.
            </li>
          </ol>
        </div>

        <div class="fm-quote">
          ✨ Antes de proponer algo, construye confianza.
        </div>

        <p class="fm-paragraph">
          La formación anima a desarrollar conocimientos
          y credibilidad: no limitarse a publicar ofertas,
          sino conocer realmente aquello de lo que hablas.
        </p>

        <div class="fm-warning">
          <strong>Importante:</strong>
          tener credibilidad no significa presentarte
          como un profesional con títulos que no posees.
          Si hablas de un destino que no has visitado,
          puedes compartir información investigada,
          diferenciándola de tu experiencia personal.
        </div>
      </div>

      <!-- LECCIÓN 04 -->

      <div class="fm-section">
        <h3 class="fm-title">
          04 · ¿Qué red social elegir?
        </h3>

        <p class="fm-paragraph">
          La formación recomienda dominar un canal a la vez,
          en lugar de intentar estar presente
          en todas las plataformas desde el principio.
        </p>

        <div class="fm-social">

          <div class="fm-social-item">
            <span class="symbol">👥</span>
            <div>
              <strong>Facebook</strong>
              <p>
                Útil para cuidar las relaciones con contactos
                que ya conoces, publicar textos e imágenes,
                compartir experiencias e invitar a presentaciones.
              </p>
            </div>
          </div>

          <div class="fm-social-item">
            <span class="symbol">📸</span>
            <div>
              <strong>Instagram</strong>
              <p>
                Comunicación visual: Reels, historias y carruseles.
                Requiere atención a la identidad gráfica
                y a la coherencia de los contenidos.
              </p>
            </div>
          </div>

          <div class="fm-social-item">
            <span class="symbol">🎵</span>
            <div>
              <strong>TikTok</strong>
              <p>
                Videos breves, comunicación más espontánea
                y directos. Puede ser útil para experimentar
                con formatos y contar experiencias.
              </p>
            </div>
          </div>

          <div class="fm-social-item">
            <span class="symbol">💼</span>
            <div>
              <strong>LinkedIn</strong>
              <p>
                Entorno profesional, adecuado para conversaciones
                de trabajo y contactos orientados a los negocios.
              </p>
            </div>
          </div>

          <div class="fm-social-item">
            <span class="symbol">▶️</span>
            <div>
              <strong>YouTube</strong>
              <p>
                Contenidos en profundidad, tutoriales
                y videos que pueden seguir consultándose
                con el tiempo.
              </p>
            </div>
          </div>

        </div>

        <div class="fm-exercise">
          <h4>✍️ Ejercicio: elige tu canal principal</h4>

          <p>Responde a estas preguntas:</p>

          <ol>
            <li>¿En qué red social te sientes más a gusto?</li>
            <li>¿Dónde se encuentra el público al que quieres dirigirte?</li>
            <li>¿Prefieres escribir, grabar videos o crear imágenes?</li>
          </ol>

          <p>
            Elige un canal principal y empieza por él.
          </p>
        </div>
      </div>

      <!-- LECCIÓN 05 -->

      <div class="fm-section">
        <h3 class="fm-title">
          05 · Los tres pilares de la marca personal
        </h3>

        <p class="fm-paragraph">
          Tu marca personal no es el logotipo
          de Travel Advantage ni el de MWR Life.
          <br>
          <strong>La marca eres tú:</strong>
          tu historia, tus valores, lo que ofreces
          y la confianza que construyes con el tiempo.
        </p>

        <div class="fm-grid">

          <div class="fm-card">
            <span class="fm-card-icon">🪞</span>
            <h4>1. Identidad</h4>
            <p>
              ¿Quién eres? ¿Cuál es tu historia?
              ¿Cuáles son tus pasiones,
              valores y experiencias?
            </p>
          </div>

          <div class="fm-card green">
            <span class="fm-card-icon">🎁</span>
            <h4>2. Valor</h4>
            <p>
              ¿Por qué debería seguirte alguien?
              ¿Qué problema puedes ayudarle a resolver?
            </p>
          </div>

          <div class="fm-card gold">
            <span class="fm-card-icon">🤝</span>
            <h4>3. Reputación</h4>
            <p>
              ¿Eres coherente con lo que comunicas?
              ¿Respondes a las personas?
              ¿Es fiable la información que compartes?
            </p>
          </div>

        </div>

        <div class="fm-note">
          <strong>💡 Una pregunta importante</strong>
          <br>
          Si mañana Travel Advantage desapareciera
          de tu biografía, ¿las personas seguirían
          sabiendo quién eres y por qué deberían seguirte?
          <br><br>
          Este es el concepto central del Personal Branding.
        </div>
      </div>

      <!-- LECCIÓN 06 -->

      <div class="fm-section">
        <h3 class="fm-title">
          06 · Elegir un nicho de mercado
        </h3>

        <p class="fm-paragraph">
          Hablar de viajes en general significa
          dirigirte a un público muy amplio.
          <br><br>
          Elegir un <strong>nicho</strong>
          significa centrarte en un grupo
          con necesidades concretas.
        </p>

        <div class="fm-grid-two">

          <div class="fm-card">
            <span class="fm-card-icon">🌍</span>
            <h4>Comunicación genérica</h4>
            <p>
              «Hablo de viajes y oportunidades».
              <br><br>
              Es un mensaje amplio, pero no aclara
              a quién quieres dirigirte.
            </p>
          </div>

          <div class="fm-card green">
            <span class="fm-card-icon">🎯</span>
            <h4>Comunicación dirigida</h4>
            <p>
              «Ayudo a las familias a organizar vacaciones
              adaptadas a sus necesidades».
              <br><br>
              El público comprende mejor
              el valor de tus contenidos.
            </p>
          </div>

        </div>

        <h4>Ejemplos mencionados en la formación</h4>

        <div class="fm-grid-two">

          <div class="fm-card purple">
            <h4>🌸 Parto con mamma</h4>
            <p>
              Proyecto de Patrizia, dirigido a madres
              interesadas en la formación,
              el crecimiento personal y la posibilidad
              de trabajar desde casa.
            </p>
          </div>

          <div class="fm-card green">
            <h4>🧭 Missione Explora</h4>
            <p>
              Proyecto de Katy, dedicado a los viajes
              en familia, con especial atención
              a las necesidades de las familias
              con niños neurodivergentes.
            </p>
          </div>

        </div>

        <div class="fm-exercise">
          <h4>✍️ Ejercicio: encuentra tu nicho</h4>
          <p>Completa mentalmente esta frase:</p>

          <div class="fm-quote">
            «Ayudo a __________ a __________
            a través de __________».
          </div>

          <p>
            El resultado debe ser coherente
            con tu historia y con lo que realmente
            puedes ofrecer.
          </p>
        </div>
      </div>

      <!-- LECCIÓN 07 -->

      <div class="fm-section">
        <h3 class="fm-title">
          07 · Haz que tu marca sea reconocible
        </h3>

        <p class="fm-paragraph">
          Una marca reconocible también se construye
          con pequeños elementos que se repiten.
        </p>

        <div class="fm-grid">

          <div class="fm-card">
            <span class="fm-card-icon">🎨</span>
            <h4>Colores</h4>
            <p>
              Una paleta coherente hace que los contenidos
              sean más reconocibles.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">🔤</span>
            <h4>Tipografías y diseño gráfico</h4>
            <p>
              Utilizar un estilo visual bastante constante
              crea continuidad.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">☕</span>
            <h4>Pequeños rituales</h4>
            <p>
              Gestos o momentos que el público acaba
              asociando a tu persona.
            </p>
          </div>

        </div>

        <div class="fm-note">
          <strong>☕ Ejemplo de la formación</strong>
          <br>
          Patrizia utiliza la tacita de café
          como elemento recurrente en sus historias.
          <br><br>
          No es necesario inventar algo artificial:
          un ritual funciona mejor cuando forma parte
          de tu vida cotidiana.
        </div>
      </div>

      <!-- LECCIÓN 08 -->

      <div class="fm-section">
        <h3 class="fm-title">
          08 · Cómo empezar a grabar videos
        </h3>

        <p class="fm-paragraph">
          No todo el mundo se siente cómodo
          delante de una cámara.
          La formación propone un acercamiento gradual.
        </p>

        <div class="fm-grid">

          <div class="fm-card">
            <span class="fm-card-icon">🎙️</span>
            <h4>Voz en off</h4>
            <p>
              Graba tu voz mientras muestras
              imágenes o videos de viajes.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">📱</span>
            <h4>Historias cotidianas</h4>
            <p>
              Utiliza las historias como ejercicio
              para hablar de forma más espontánea.
            </p>
          </div>

          <div class="fm-card">
            <span class="fm-card-icon">😊</span>
            <h4>Habla con un amigo</h4>
            <p>
              Imagina que cuentas algo
              a alguien que conoces,
              en lugar de interpretar un papel
              delante del teléfono.
            </p>
          </div>

        </div>

        <div class="fm-exercise">
          <h4>🎬 Ejercicio práctico: cuenta tu historia</h4>

          <p>
            Prepara una historia breve siguiendo este esquema:
          </p>

          <ol>
            <li>¿Quién soy?</li>
            <li>¿Qué buscaba antes?</li>
            <li>¿Cómo conocí este proyecto?</li>
            <li>¿Por qué decidí empezar?</li>
            <li>¿Qué quiero construir?</li>
          </ol>

          <p>
            No es necesario publicar el primer intento enseguida.
            Puedes grabarlo solamente para practicar.
          </p>
        </div>
      </div>

      <!-- EJERCICIOS -->

      <hr class="fm-divider">

      <div class="fm-section">
        <h3 class="fm-title">
          ✅ Pon en práctica la formación
        </h3>

        <p class="fm-paragraph">
          Utiliza esta lista de verificación para organizar
          las actividades después de ver el video.
        </p>

        <div class="fm-card">
          <label class="fm-check">
            <input type="checkbox">
            <span>He identificado mi red social principal.</span>
          </label>

          <label class="fm-check">
            <input type="checkbox">
            <span>He escrito quién soy y qué valores quiero comunicar.</span>
          </label>

          <label class="fm-check">
            <input type="checkbox">
            <span>He definido el nicho al que quiero dirigirme.</span>
          </label>

          <label class="fm-check">
            <input type="checkbox">
            <span>He elegido algunos elementos visuales recurrentes.</span>
          </label>

          <label class="fm-check">
            <input type="checkbox">
            <span>He reservado un momento para crear contenidos.</span>
          </label>

          <label class="fm-check">
            <input type="checkbox">
            <span>He diferenciado el tiempo dedicado a las redes sociales de las APR.</span>
          </label>

          <label class="fm-check">
            <input type="checkbox">
            <span>He preparado una primera versión de mi historia personal.</span>
          </label>

          <label class="fm-check">
            <input type="checkbox">
            <span>He probado a grabar un video o una voz en off.</span>
          </label>
        </div>

        <p class="fm-paragraph">
          Las casillas son un ejercicio de estudio
          y no se guardan permanentemente.
        </p>
      </div>

      <!-- CUESTIONARIO -->

      <div class="fm-section">
        <h3 class="fm-title">
          🧠 Cuestionario de repaso
        </h3>

        <p class="fm-paragraph">
          Intenta responder antes de abrir la solución.
        </p>

        <div class="fm-quiz">
          <h4>
            1. ¿Por qué tener muchos seguidores no garantiza resultados?
          </h4>
          <details>
            <summary>Mostrar la respuesta</summary>
            <p>
              Porque el número de seguidores no indica
              automáticamente el nivel de interés o confianza.
              Es importante construir una comunidad relevante
              y relaciones reales.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>2. ¿Qué significa APR?</h4>
          <details>
            <summary>Mostrar la respuesta</summary>
            <p>
              Acciones Productoras de Ingresos.
              En esta formación son las actividades
              comerciales prioritarias: conversaciones,
              invitaciones, presentaciones y seguimiento.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>3. ¿Qué es el seguimiento colectivo?</h4>
          <details>
            <summary>Mostrar la respuesta</summary>
            <p>
              Es utilizar tu página en redes sociales
              como espacio donde las personas
              ya interesadas pueden seguir conociendo
              el servicio, recibir información
              y resolver dudas.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>
            4. ¿Cuáles son los tres pilares del Personal Branding?
          </h4>
          <details>
            <summary>Mostrar la respuesta</summary>
            <p>
              Identidad, Valor y Reputación.
              Definen quién eres, qué ofreces
              y qué confianza construyes con el tiempo.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>5. ¿Por qué elegir un nicho?</h4>
          <details>
            <summary>Mostrar la respuesta</summary>
            <p>
              Para comunicarte de forma más específica
              con personas cuyos intereses
              y necesidades puedes identificar,
              en vez de utilizar mensajes genéricos.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>
            6. ¿Cómo puede empezar alguien que tiene miedo a la cámara?
          </h4>
          <details>
            <summary>Mostrar la respuesta</summary>
            <p>
              Puede empezar con voz en off,
              historias breves y grabaciones de prueba,
              mostrando su rostro gradualmente.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>
            7. ¿Qué diferencia hay entre Facebook y TikTok
            según la formación?
          </h4>
          <details>
            <summary>Mostrar la respuesta</summary>
            <p>
              Facebook se presenta como útil para contactos
              cercanos, textos e imágenes;
              TikTok está más orientado a videos rápidos,
              directos y comunicación espontánea.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>8. ¿Cómo hacer que una marca sea reconocible?</h4>
          <details>
            <summary>Mostrar la respuesta</summary>
            <p>
              Utilizando de manera coherente colores,
              estilo gráfico, lenguaje
              y elementos auténticos recurrentes.
            </p>
          </details>
        </div>
      </div>

      <!-- PREGUNTAS DE PROFUNDIZACIÓN -->

      <div class="fm-section">
        <h3 class="fm-title">
          ✍️ Preguntas para profundizar
        </h3>

        <div class="fm-card purple">
          <ol class="fm-list">
            <li>
              ¿Cómo puedes evitar el scrolling pasivo
              y proteger el tiempo dedicado a las APR?
            </li>
            <li>
              ¿Cómo puedes construir credibilidad
              sin limitarte a publicar ofertas?
            </li>
            <li>
              ¿En qué se distingue tu marca personal
              de las marcas Travel Advantage y MWR Life?
            </li>
            <li>
              ¿Qué nicho sería más coherente
              con tu experiencia?
            </li>
            <li>
              ¿Cómo puedes adaptar los mismos temas
              a diferentes redes sociales?
            </li>
          </ol>
        </div>
      </div>

      <!-- GLOSARIO -->

      <div class="fm-section">
        <h3 class="fm-title">
          📚 Glosario de la formación
        </h3>

        <details class="fm-glossary">
          <summary>APR</summary>
          <p>
            Acciones Productoras de Ingresos:
            conversaciones, invitaciones, presentaciones
            y seguimiento relacionados
            con el desarrollo de la actividad.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Autenticidad</summary>
          <p>
            Comunicar de forma coherente
            con tu vida y tus valores,
            sin construir una personalidad artificial.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Carrusel</summary>
          <p>
            Publicación formada por varias imágenes
            o diapositivas que el usuario puede deslizar.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Seguimiento colectivo</summary>
          <p>
            Uso de los contenidos de redes sociales
            para mantener informadas
            a varias personas que ya están interesadas
            en tu proyecto.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Identidad de marca</summary>
          <p>
            Conjunto de historia, valores
            y características que hacen reconocible
            a una persona o un proyecto.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Nicho</summary>
          <p>
            Segmento específico de público
            al que se dirige la comunicación.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Omnipresencia</summary>
          <p>
            Estrategia que busca estar presente
            en varias plataformas.
            La formación recomienda desarrollarla
            gradualmente.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Personal Branding</summary>
          <p>
            Construcción de tu identidad profesional
            y pública a través del valor,
            la coherencia y la reputación.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Reputación</summary>
          <p>
            Percepción de fiabilidad
            que las personas desarrollan
            mediante tus contenidos,
            comportamientos e interacciones.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Scrolling pasivo</summary>
          <p>
            Tiempo dedicado a desplazarse
            entre contenidos de redes sociales
            sin un objetivo concreto.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Storytelling</summary>
          <p>
            Narración de tu propia historia
            y experiencias para transmitir valores
            y conectar con las personas.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Escaparate en redes sociales</summary>
          <p>
            Metáfora que compara un perfil
            en redes sociales con el escaparate
            de una tienda, que debe comunicar
            claramente el valor que ofrece.
          </p>
        </details>

        <details class="fm-glossary">
          <summary>Voz en off (voiceover)</summary>
          <p>
            Técnica que utiliza una voz grabada
            sobre imágenes o videos,
            sin necesidad de aparecer
            frente a la cámara.
          </p>
        </details>
      </div>

      <!-- CONCLUSIÓN -->

      <div class="fm-final">
        <h3>
          🌟 El mensaje principal de la formación
        </h3>

        <p>
          No necesitas volverte viral
          para construir un proyecto
          en las redes sociales.
          <br><br>
          Necesitas conocer a tu público,
          aportar valor, organizar el tiempo
          y desarrollar relaciones auténticas.
          <br><br>
          <strong>
            Tu marca personal se construye
            con identidad, conocimientos,
            constancia y reputación.
          </strong>
        </p>
      </div>

      <p class="fm-paragraph">
        <strong>Fuente de la guía:</strong>
        informe de estudio elaborado con NotebookLM
        a partir del audio de la formación
        «Estrategias de Personal Branding
        y Social Media Marketing».
        El contenido se ha reorganizado
        gráficamente para ATLANTE.
      </p>

      <div class="fm-top">
        <a href="#formazione-personal-branding">
          ↑ Volver al inicio de la formación
        </a>
      </div>

    </div>
  </div>

</article>

<!-- PRÓXIMAS FORMACIONES:
     Añadir aquí los siguientes cursos.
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
          ? "📕 Ocultar guía de estudio ▴"
          : "📖 Abrir guía de estudio ▾";

      });

    });

  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFormazioni);
  } else {
    initFormazioni();
  }

})();
