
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


<!-- ===================================================
     FORMACIÓN 02 — SOCIAL MEDIA ACADEMY
     UN CURSO CON TRES MÓDULOS
=================================================== -->

<style>
#formazioni .fm-academy-nav {
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:10px;
  margin:18px 0;
}
#formazioni .fm-academy-nav a {
  display:block;
  text-decoration:none;
  padding:14px;
  border:1px solid #dce9ef;
  border-radius:13px;
  background:#f4fafc;
  color:#123a55;
  font-size:12px;
  font-weight:800;
  line-height:1.55;
}
#formazioni .fm-module {
  border:1px solid #dce9ef;
  border-radius:17px;
  margin:23px 0;
  overflow:hidden;
  background:#fff;
}
#formazioni .fm-module > summary {
  cursor:pointer;
  list-style:none;
  padding:21px 23px;
  background:#f0f8fa;
  color:#123a55;
  font-size:17px;
  font-weight:800;
}
#formazioni .fm-module > summary::-webkit-details-marker {
  display:none;
}
#formazioni .fm-module > summary::after {
  content:" ▾";
  color:#0c8b96;
}
#formazioni .fm-module[open] > summary::after {
  content:" ▴";
}
#formazioni .fm-module-body {
  padding:20px 23px;
}
#formazioni .fm-video-box {
  aspect-ratio:16/9;
  width:100%;
  margin:16px 0 23px;
  background:#0e273b;
  border-radius:13px;
  overflow:hidden;
}
#formazioni .fm-video-box iframe {
  width:100%;
  height:100%;
  border:0;
  display:block;
}
#formazioni .fm-module-meta {
  font-size:12px;
  color:#547182;
  line-height:1.8;
  margin:0 0 12px;
}
#formazioni .fm-mini-title {
  color:#123a55;
  font-size:17px;
  margin:21px 0 10px;
}
#formazioni .fm-task {
  margin:14px 0;
  padding:16px 18px;
  background:#f5f2ff;
  border:1px solid #e5dcfa;
  border-radius:12px;
}
#formazioni .fm-glossary-container {
  border:1px solid #dce9ef;
  border-radius:15px;
  padding:0;
  overflow:hidden;
  margin:25px 0;
  background:#fff;
}
#formazioni .fm-glossary-container > summary {
  padding:18px 20px;
  cursor:pointer;
  list-style:none;
  font-size:17px;
  font-weight:800;
  color:#123a55;
}
#formazioni .fm-glossary-container > summary::after {
  content:" +";
  float:right;
  color:#0c8b96;
}
#formazioni .fm-glossary-container[open] > summary::after {
  content:" −";
}
#formazioni .fm-glossary-content {
  padding:5px 20px 18px;
  color:#547182;
  font-size:13px;
  line-height:1.85;
}
@media(max-width:700px) {
  #formazioni .fm-academy-nav {
    grid-template-columns:1fr;
  }
  #formazioni .fm-module-body {
    padding:15px;
  }
  #formazioni .fm-module > summary {
    padding:16px;
  }
}
</style>

<article class="fm-course" id="formazione-social-academy">

  <div class="fm-course-header">
    <span class="fm-category">
      FORMACIÓN 02 · CURSO DE 3 MÓDULOS
    </span>

    <h3>📱 Social Media Academy</h3>

    <p>
      Aprende a desarrollar tu presencia en redes sociales,
      crear contenido que aporte valor y organizar tus
      conversaciones de manera natural.
      Los tres módulos forman parte del mismo curso.
    </p>

    <div class="fm-course-actions">
      <a class="fm-button fm-button-video"
         href="#fm-social-modulo-1">
        ▶ Comenzar el módulo 1
      </a>
    </div>
  </div>

  <div class="fm-course-inner">

    <p class="fm-paragraph">
      <strong>¿Cómo seguir el curso?</strong>
      Mira cada video, estudia las explicaciones,
      realiza los ejercicios y comprueba lo aprendido.
      Puedes abrir cada módulo por separado.
    </p>

    <nav class="fm-academy-nav"
         aria-label="Módulos de Social Media Academy">
      <a href="#fm-social-modulo-1">
        01 · Perfil, público y contenido
      </a>
      <a href="#fm-social-modulo-2">
        02 · Análisis de perfiles y Reels
      </a>
      <a href="#fm-social-modulo-3">
        03 · Organización, transmisiones y seguimiento
      </a>
    </nav>

    <!-- MÓDULO 1 -->

    <details class="fm-module" id="fm-social-modulo-1" open>
      <summary>
        Módulo 1 · Construye tu perfil y aprende a comunicar
      </summary>

      <div class="fm-module-body">

        <p class="fm-module-meta">
          🎬 Video 1 · Aproximadamente 68 minutos ·
          <a href="https://youtu.be/Se0XV6DrPVo"
             target="_blank" rel="noopener noreferrer">
            Ver en YouTube
          </a>
        </p>

        <div class="fm-video-box">
          <iframe
            src="https://www.youtube-nocookie.com/embed/Se0XV6DrPVo"
            title="Social Media Academy - Módulo 1"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen>
          </iframe>
        </div>

        <h4 class="fm-mini-title">🎯 Objetivo del módulo</h4>
        <p class="fm-paragraph">
          Identificar a quién quieres llegar, qué mensaje deseas
          transmitir y cómo presentar tu perfil de manera clara
          antes de comenzar a publicar.
        </p>

        <h4 class="fm-mini-title">
          1. Define tu público y tu mensaje
        </h4>
        <p class="fm-paragraph">
          No necesitas empezar buscando miles de seguidores.
          Primero debes tener claro quién eres, a quién quieres
          ayudar y por qué las personas deberían seguirte.
          Una buena estrategia comienza con un mensaje definido.
        </p>

        <div class="fm-grid-two">
          <div class="fm-card">
            <h4>👥 Tu público</h4>
            <p>
              Personas interesadas en viajar, conocer destinos,
              recibir consejos prácticos o descubrir alternativas
              relacionadas con el turismo.
            </p>
          </div>
          <div class="fm-card green">
            <h4>🧭 Tu mensaje</h4>
            <p>
              Comparte experiencias, recomendaciones y
              conocimientos reales. Evita convertir tu perfil
              en una página llena de publicidad.
            </p>
          </div>
        </div>

        <h4 class="fm-mini-title">
          2. Tu perfil es tu carta de presentación
        </h4>
        <p class="fm-paragraph">
          La foto, el nombre, la biografía y las historias
          destacadas deben ayudar a que cualquier visitante
          entienda rápidamente quién eres y qué compartes.
          Si hablas de viajes y también de una oportunidad
          de negocio, organiza los temas con claridad.
        </p>

        <div class="fm-note">
          <strong>💡 Ejemplo práctico</strong>
          <p>
            Puedes organizar tus historias destacadas en:
            "Sobre mí", "Mis viajes" y "Travel Advantage".
            Así las personas conocen primero tu historia y
            después pueden explorar la plataforma.
          </p>
        </div>

        <h4 class="fm-mini-title">
          3. Estructura tus contenidos
        </h4>
        <p class="fm-paragraph">
          Un video efectivo necesita una idea clara,
          una introducción interesante y una explicación
          fácil de seguir.
        </p>

        <div class="fm-grid">
          <div class="fm-card">
            <h4>🎣 Gancho</h4>
            <p>
              Comienza con una pregunta, un problema
              o un dato que despierte curiosidad.
            </p>
          </div>
          <div class="fm-card">
            <h4>🎬 Desarrollo</h4>
            <p>
              Explica el tema utilizando ejemplos
              concretos y fáciles de entender.
            </p>
          </div>
          <div class="fm-card">
            <h4>💬 Invitación</h4>
            <p>
              Invita a comentar, guardar el video
              o pedir más información.
            </p>
          </div>
        </div>

        <h4 class="fm-mini-title">
          4. Haz que tus videos sean fáciles de entender
        </h4>
        <p class="fm-paragraph">
          Utiliza títulos claros, subtítulos,
          descripciones relacionadas con el tema y
          un estilo coherente con tu personalidad.
          Puedes observar otros perfiles para aprender,
          pero adapta las ideas a tu propia identidad.
        </p>

        <div class="fm-task">
          <strong>✍️ Ejercicio del módulo 1</strong>
          <ol class="fm-list">
            <li>Describe en una frase a tu público ideal.</li>
            <li>Escribe una biografía breve y clara.</li>
            <li>Organiza tres historias destacadas.</li>
            <li>
              Prepara un guion de 30 segundos con
              gancho, explicación e invitación final.
            </li>
          </ol>
        </div>

        <div class="fm-quiz">
          <h4>🧠 Comprueba lo aprendido</h4>
          <p class="fm-paragraph">
            ¿Qué debes definir antes de publicar contenido?
          </p>
          <details>
            <summary>Ver respuesta</summary>
            <p>
              Tu público y tu mensaje principal.
              Esto permite crear contenido más claro
              y coherente.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>🧠 Comprueba lo aprendido</h4>
          <p class="fm-paragraph">
            ¿Para qué sirven el gancho y los subtítulos?
          </p>
          <details>
            <summary>Ver respuesta</summary>
            <p>
              El gancho atrae la atención y los subtítulos
              ayudan a comprender el video.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- MÓDULO 2 -->

    <details class="fm-module" id="fm-social-modulo-2">
      <summary>
        Módulo 2 · Analiza tu perfil y crea Reels con objetivos
      </summary>

      <div class="fm-module-body">

        <p class="fm-module-meta">
          🎬 Video 2 · Aproximadamente 63 minutos ·
          <a href="https://youtu.be/RIKwEdXyExM"
             target="_blank" rel="noopener noreferrer">
            Ver en YouTube
          </a>
        </p>

        <div class="fm-video-box">
          <iframe
            src="https://www.youtube-nocookie.com/embed/RIKwEdXyExM"
            title="Social Media Academy - Módulo 2"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen>
          </iframe>
        </div>

        <h4 class="fm-mini-title">🎯 Objetivo del módulo</h4>
        <p class="fm-paragraph">
          Evaluar la presentación de tu perfil y aprender
          a crear diferentes tipos de Reels según el
          resultado que deseas conseguir.
        </p>

        <h4 class="fm-mini-title">
          1. Revisa tu perfil con ojos nuevos
        </h4>
        <p class="fm-paragraph">
          Observa tu perfil como si fueras una persona
          que llega por primera vez. ¿Entiende qué
          compartes? ¿Puede encontrar fácilmente
          la información que prometes en tus videos?
        </p>

        <div class="fm-grid-two">
          <div class="fm-card">
            <h4>🔎 Claridad</h4>
            <p>
              Revisa tu foto, nombre, biografía,
              publicaciones destacadas y coherencia
              de los temas.
            </p>
          </div>
          <div class="fm-card green">
            <h4>🔗 Recorrido del visitante</h4>
            <p>
              Después de ver un Reel, la persona
              debe poder llegar a tu perfil y
              encontrar lo que busca.
            </p>
          </div>
        </div>

        <h4 class="fm-mini-title">
          2. Cuatro objetivos para tus Reels
        </h4>
        <p class="fm-paragraph">
          No todos los Reels deben tener el mismo propósito.
          Alternar diferentes tipos de contenido te permite
          llegar a nuevas personas, aportar valor,
          generar confianza e iniciar conversaciones.
        </p>

        <div class="fm-grid-two">
          <div class="fm-card">
            <h4>🌍 Descubrimiento</h4>
            <p>
              Comparte una curiosidad o consejo de viaje
              que pueda interesar a personas nuevas.
            </p>
          </div>
          <div class="fm-card green">
            <h4>🎁 Valor</h4>
            <p>
              Enseña algo útil, explica un procedimiento
              o muestra un error frecuente.
            </p>
          </div>
          <div class="fm-card purple">
            <h4>❤️ Confianza</h4>
            <p>
              Cuenta una experiencia personal
              y muestra tu manera de pensar
              o tomar decisiones.
            </p>
          </div>
          <div class="fm-card gold">
            <h4>💬 Conversación</h4>
            <p>
              Responde una pregunta frecuente
              e invita a quienes tengan interés
              a solicitar más detalles.
            </p>
          </div>
        </div>

        <h4 class="fm-mini-title">
          3. Comunica con credibilidad
        </h4>
        <p class="fm-paragraph">
          Hablar de viajes, presupuestos y experiencias
          puede despertar interés. Sin embargo,
          evita prometer ganancias o descuentos
          que no puedas demostrar.
          Si compartes una comparación de precios,
          verifica las fechas, condiciones y disponibilidad.
        </p>

        <div class="fm-warning">
          <strong>⚠️ Importante</strong>
          <p>
            Una oportunidad no es un resultado garantizado.
            Comparte información real y verificable,
            sin exageraciones.
          </p>
        </div>

        <h4 class="fm-mini-title">
          4. Crea un calendario equilibrado
        </h4>
        <p class="fm-paragraph">
          Alterna contenido educativo, personal y
          conversacional. No te concentres únicamente
          en las visualizaciones: observa también
          los comentarios, las veces que guardan
          tus publicaciones y las conversaciones
          que se generan.
        </p>

        <div class="fm-task">
          <strong>✍️ Ejercicio del módulo 2</strong>
          <ol class="fm-list">
            <li>Revisa tu biografía y tus historias destacadas.</li>
            <li>
              Prepara cuatro ideas de Reels:
              descubrimiento, valor, confianza y conversación.
            </li>
            <li>
              Para cada Reel escribe el gancho,
              el mensaje principal y la invitación final.
            </li>
            <li>
              Comprueba que no haya afirmaciones
              exageradas o imposibles de verificar.
            </li>
          </ol>
        </div>

        <div class="fm-quiz">
          <h4>🧠 Comprueba lo aprendido</h4>
          <p class="fm-paragraph">
            ¿Por qué conviene alternar diferentes tipos de Reels?
          </p>
          <details>
            <summary>Ver respuesta</summary>
            <p>
              Porque permiten llegar a nuevas personas,
              demostrar conocimientos, generar confianza
              y abrir conversaciones sin publicar
              solamente publicidad.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>🧠 Comprueba lo aprendido</h4>
          <p class="fm-paragraph">
            ¿Es correcto prometer ganancias específicas
            para atraer seguidores?
          </p>
          <details>
            <summary>Ver respuesta</summary>
            <p>
              No. Los resultados económicos no están
              garantizados y las afirmaciones deben
              ser exactas y verificables.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- MÓDULO 3 -->

    <details class="fm-module" id="fm-social-modulo-3">
      <summary>
        Módulo 3 · Organiza tu contenido y tus conversaciones
      </summary>

      <div class="fm-module-body">

        <p class="fm-module-meta">
          🎬 Video 3 · Aproximadamente 76 minutos ·
          <a href="https://youtu.be/PZL6kHzkUQY"
             target="_blank" rel="noopener noreferrer">
            Ver en YouTube
          </a>
        </p>

        <div class="fm-video-box">
          <iframe
            src="https://www.youtube-nocookie.com/embed/PZL6kHzkUQY"
            title="Social Media Academy - Módulo 3"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen>
          </iframe>
        </div>

        <h4 class="fm-mini-title">🎯 Objetivo del módulo</h4>
        <p class="fm-paragraph">
          Desarrollar una rutina sostenible para
          preparar contenido, organizar transmisiones
          en vivo y dar seguimiento a las personas
          interesadas sin resultar insistente.
        </p>

        <h4 class="fm-mini-title">
          1. Organiza tu tiempo de creación
        </h4>
        <p class="fm-paragraph">
          No necesitas empezar desde cero cada vez
          que quieres publicar. Reúne ideas,
          prepara guiones cortos y graba varios
          videos durante una misma sesión.
          Después puedes editarlos y publicarlos
          en diferentes momentos.
        </p>

        <div class="fm-grid">
          <div class="fm-card">
            <h4>🗂️ Ideas</h4>
            <p>
              Guarda preguntas, experiencias
              y consejos de viaje.
            </p>
          </div>
          <div class="fm-card green">
            <h4>📝 Preparación</h4>
            <p>
              Organiza el gancho, la explicación
              y el cierre de cada video.
            </p>
          </div>
          <div class="fm-card purple">
            <h4>🎬 Grabación</h4>
            <p>
              Graba varios contenidos juntos
              y edítalos posteriormente.
            </p>
          </div>
        </div>

        <h4 class="fm-mini-title">
          2. Invitaciones a la acción y transmisiones en vivo
        </h4>
        <p class="fm-paragraph">
          Una llamada a la acción puede invitar
          a comentar, guardar una publicación
          o escribir para obtener información.
          Durante una transmisión en vivo,
          mantén un tema claro, utiliza ejemplos
          y responde preguntas con naturalidad.
        </p>

        <div class="fm-note">
          <strong>💡 Ejemplo</strong>
          <p>
            "Si quieres saber cómo comparo las opciones
            para mis viajes, escríbeme y te cuento
            cómo lo hago".
          </p>
        </div>

        <h4 class="fm-mini-title">
          3. Organiza tus contactos
        </h4>
        <p class="fm-paragraph">
          Utiliza etiquetas para identificar
          en qué etapa se encuentra una conversación.
          Esto te ayuda a recordar lo que cada
          persona necesita y evita enviar
          mensajes repetitivos.
        </p>

        <div class="fm-grid-two">
          <div class="fm-card">
            <h4>🏷️ Etiquetas útiles</h4>
            <p>
              Nuevo contacto, información enviada,
              cita programada, seguimiento
              y persona no interesada.
            </p>
          </div>
          <div class="fm-card gold">
            <h4>📅 Recordatorios</h4>
            <p>
              Anota qué información solicitó
              la persona y cuándo aceptó
              volver a conversar.
            </p>
          </div>
        </div>

        <h4 class="fm-mini-title">
          4. El seguimiento debe ser natural
        </h4>
        <p class="fm-paragraph">
          Dar seguimiento no significa perseguir
          a las personas. Significa retomar
          una conversación anterior, resolver
          dudas y compartir información relevante
          cuando exista interés.
          Respeta siempre la decisión
          y los tiempos de cada persona.
        </p>

        <div class="fm-quote">
          💬 Primero escucha y después responde.
          Una relación auténtica vale más
          que una secuencia de mensajes automáticos.
        </div>

        <div class="fm-task">
          <strong>✍️ Ejercicio del módulo 3</strong>
          <ol class="fm-list">
            <li>
              Anota diez ideas de contenido
              basadas en preguntas reales.
            </li>
            <li>
              Prepara tres guiones y organiza
              una sesión de grabación.
            </li>
            <li>
              Escribe dos llamadas a la acción:
              una para un Reel y otra para un en vivo.
            </li>
            <li>
              Define tres etiquetas para tus contactos
              y redacta un mensaje de seguimiento respetuoso.
            </li>
          </ol>
        </div>

        <div class="fm-quiz">
          <h4>🧠 Comprueba lo aprendido</h4>
          <p class="fm-paragraph">
            ¿Qué ventaja tiene grabar varios videos juntos?
          </p>
          <details>
            <summary>Ver respuesta</summary>
            <p>
              Permite aprovechar mejor el tiempo
              y mantener una publicación más constante
              sin tener que preparar todo desde cero.
            </p>
          </details>
        </div>

        <div class="fm-quiz">
          <h4>🧠 Comprueba lo aprendido</h4>
          <p class="fm-paragraph">
            ¿Qué diferencia un buen seguimiento
            de un mensaje insistente?
          </p>
          <details>
            <summary>Ver respuesta</summary>
            <p>
              El buen seguimiento toma en cuenta
              el interés expresado, aporta información útil
              y respeta las decisiones de la otra persona.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- GLOSARIO COMPACTO -->

    <details class="fm-section fm-glossary-container">
      <summary>📚 Glosario del curso</summary>

      <div class="fm-glossary-content">
        <p>
          <strong>Gancho (hook):</strong>
          Frase o imagen inicial diseñada para
          captar la atención y presentar el tema.
        </p>
        <p>
          <strong>Reel:</strong>
          Video corto y vertical publicado
          en redes sociales.
        </p>
        <p>
          <strong>Llamada a la acción (CTA):</strong>
          Invitación a comentar, guardar
          o solicitar información.
        </p>
        <p>
          <strong>Batching:</strong>
          Técnica para preparar o grabar
          varios contenidos en una sola sesión.
        </p>
        <p>
          <strong>Seguimiento (follow-up):</strong>
          Continuación de una conversación previa
          para responder dudas cuando la persona
          desea recibir más información.
        </p>
        <p>
          <strong>Algoritmo:</strong>
          Sistemas que ayudan a seleccionar
          y ordenar el contenido que se muestra
          en las redes sociales.
        </p>
      </div>
    </details>

    <!-- CONCLUSIÓN -->

    <div class="fm-final">
      <h3>🎓 ¿Terminaste Social Media Academy?</h3>
      <p>
        Revisa tu perfil, prepara cuatro Reels
        con objetivos diferentes y organiza
        una rutina sostenible para publicar
        y conversar con tu comunidad.
        <br><br>
        No necesitas prometer resultados extraordinarios:
        lo importante es aportar valor,
        comunicar con claridad y ser constante.
      </p>
    </div>

    <p class="fm-paragraph">
      <strong>Material de referencia:</strong>
      grabaciones Social 1, Social 2 y Social 3.
      Las guías reorganizan los conceptos
      didácticos de sus transcripciones de Zoom.
      Los ejemplos y ejercicios son propuestas
      prácticas para facilitar el aprendizaje.
    </p>

    <div class="fm-top">
      <a href="#formazione-social-academy">
        ↑ Volver al inicio del curso
      </a>
    </div>

  </div>
</article>


<!-- ===========================================
     FORMACIÓN 03 — DE LA INVITACIÓN AL CIERRE
     Curso de 4 módulos · Sin video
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
      FORMACIÓN 03 · CURSO PRÁCTICO
    </span>

    <h3>🤝 De la invitación al cierre</h3>

    <p>
      Aprende a contactar personas de forma natural,
      acompañarlas durante una presentación,
      generar confianza y ayudarlas a tomar
      decisiones informadas, sin presiones.
    </p>

    <p>
      📖 Guía de estudio · 4 módulos ·
      Ejemplos, ejercicios y evaluaciones
    </p>

  </div>

  <div class="fm-course-inner">

    <p class="fm-paragraph">
      Este curso reúne cuatro etapas fundamentales:
      invitación, presentación, edificación y cierre.
      Cada módulo se puede abrir por separado.
      El contenido está elaborado a partir
      de una capacitación del equipo,
      sin incluir grabaciones de video.
    </p>

    <!-- MÓDULO 1 -->

    <details class="fm-sales-module">
      <summary>01 · La invitación: despertar interés</summary>

      <div class="fm-sales-body">

        <h4>🎯 Objetivo</h4>

        <p class="fm-paragraph">
          Aprender a iniciar conversaciones de manera
          personalizada, sin convertir el primer mensaje
          en una presentación completa del proyecto.
        </p>

        <h4>1. Empieza por tu lista de contactos</h4>

        <p class="fm-paragraph">
          Antes de escribirle a alguien, revisa
          lo que conoces sobre esa persona.
          ¿Le gusta viajar? ¿Está buscando
          un proyecto independiente?
          ¿Ha mostrado interés en conocer
          alternativas relacionadas con el turismo?
        </p>

        <p class="fm-paragraph">
          La idea es comprender sus intereses
          y necesidades, no enviar mensajes
          iguales a todo el mundo.
        </p>

        <div class="fm-grid-two">

          <div class="fm-card">
            <h4>🌍 Interés por los viajes</h4>
            <p>
              Personas que disfrutan viajar,
              están planeando vacaciones
              o buscan comparar opciones
              para sus próximos destinos.
            </p>
          </div>

          <div class="fm-card green">
            <h4>💼 Interés por el negocio</h4>
            <p>
              Personas interesadas en conocer
              una actividad independiente
              en el sector turístico,
              compatible con sus objetivos
              y disponibilidad.
            </p>
          </div>

        </div>

        <h4>2. Personaliza tu invitación</h4>

        <p class="fm-paragraph">
          Una buena invitación debe ser breve,
          clara y tener un motivo real.
          En lugar de explicar toda la plataforma,
          empieza una conversación y descubre
          si la otra persona desea saber más.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Ejemplo: persona que ama viajar</strong>

          <p>
            «¡Hola! Me acordé de ti porque sé
            que te encanta viajar.
            Estoy utilizando una plataforma
            internacional de viajes
            y pensé que podría interesarte.
            ¿Te gustaría conocerla?»
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>💬 Ejemplo: interés en el negocio</strong>

          <p>
            «¡Hola! Recuerdo que hace un tiempo
            me comentaste que estabas explorando
            nuevas oportunidades.
            Estoy desarrollando un proyecto
            en el sector turístico y pensé en ti.
            ¿Te gustaría saber de qué se trata?»
          </p>
        </div>

        <h4>3. La invitación no es la presentación</h4>

        <p class="fm-paragraph">
          En este primer paso no necesitas explicar
          todos los servicios, las membresías
          ni el plan de compensación.
          El objetivo es saber si existe
          un interés real en conocer más.
        </p>

        <div class="fm-note">
          <strong>💡 Idea principal</strong>
          <p>
            Despertar curiosidad no significa
            ocultar información importante.
            Comunica con claridad qué tipo
            de proyecto estás compartiendo,
            sin saturar a la persona con detalles.
          </p>
        </div>

        <h4>4. Acuerda el siguiente paso</h4>

        <p class="fm-paragraph">
          Si la persona muestra interés,
          puedes proponer una videollamada
          o compartir un video informativo.
          Pregunta qué opción prefiere
          y cuándo podría dedicarle tiempo.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Ejemplo</strong>
          <p>
            «¡Genial! ¿Prefieres que hagamos
            una videollamada corta
            o que primero te comparta
            un video para que lo veas
            con tranquilidad?»
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>

          <ol class="fm-list">
            <li>
              Elige tres contactos que puedan tener
              interés en viajes o en el negocio.
            </li>
            <li>
              Escribe por qué pensaste
              en cada una de esas personas.
            </li>
            <li>
              Prepara tres invitaciones diferentes.
            </li>
            <li>
              Comprueba que cada invitación
              sea breve y termine con
              una pregunta sencilla.
            </li>
          </ol>
        </div>

        <div class="fm-sales-quiz">
          <strong>🧠 Comprueba lo aprendido</strong>

          <p>
            ¿Por qué no conviene enviar
            exactamente el mismo mensaje
            a todos tus contactos?
          </p>

          <details>
            <summary>Ver respuesta</summary>
            <p>
              Porque cada persona tiene
              intereses y necesidades diferentes.
              Una invitación personalizada
              demuestra atención y resulta
              más relevante.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- MÓDULO 2 -->

    <details class="fm-sales-module">
      <summary>02 · La presentación: acompañar a la persona</summary>

      <div class="fm-sales-body">

        <h4>🎯 Objetivo</h4>

        <p class="fm-paragraph">
          Aprender a organizar una presentación
          y utilizar las herramientas disponibles
          para explicar Travel Advantage
          de manera comprensible.
        </p>

        <h4>1. Elige la herramienta adecuada</h4>

        <p class="fm-paragraph">
          Puedes utilizar videos informativos
          o presentaciones por videollamada.
          La elección depende de la persona,
          de sus preferencias y del tipo
          de preguntas que desea resolver.
        </p>

        <div class="fm-grid-two">

          <div class="fm-card">
            <h4>🎥 Video informativo</h4>
            <p>
              La persona puede conocer
              las características generales
              de la plataforma
              en un momento acordado.
            </p>
          </div>

          <div class="fm-card green">
            <h4>🖥️ Videollamada</h4>
            <p>
              Permite escuchar sus necesidades,
              resolver dudas y explicar
              los aspectos que más le interesan.
            </p>
          </div>

        </div>

        <h4>2. Organiza el momento de la presentación</h4>

        <p class="fm-paragraph">
          En lugar de enviar muchos mensajes
          explicando cada detalle,
          propone un momento adecuado
          para ver el material.
          Así la persona puede prestar atención
          y comprender mejor la información.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Ejemplo</strong>

          <p>
            «Te puedo mostrar cómo funciona
            la plataforma y qué servicios ofrece.
            ¿Te viene mejor una videollamada
            o prefieres revisar primero
            un video informativo?»
          </p>
        </div>

        <h4>3. Descubre qué despertó su interés</h4>

        <p class="fm-paragraph">
          Después de la presentación,
          no vuelvas a repetir todo desde cero.
          Pregunta qué fue lo que más le gustó
          o qué parte desea comprender mejor.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Pregunta útil</strong>

          <p>
            «De todo lo que acabamos de ver,
            ¿qué te llamó más la atención:
            la parte de los viajes,
            la oportunidad de negocio
            o las dos cosas?»
          </p>
        </div>

        <h4>4. Escucha antes de responder</h4>

        <p class="fm-paragraph">
          Dale espacio para expresar
          sus preguntas y preocupaciones.
          Si tiene dudas sobre precios,
          servicios o membresías,
          utiliza información actualizada
          y condiciones verificables.
        </p>

        <div class="fm-warning">
          <strong>⚠️ Importante</strong>

          <p>
            No prometas ahorros ni ingresos
            garantizados. Los precios de viaje
            pueden variar según fechas
            y condiciones, y los resultados
            de una actividad independiente
            no están asegurados.
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>

          <ol class="fm-list">
            <li>
              Prepara una explicación
              de un minuto sobre Travel Advantage.
            </li>
            <li>
              Practica cómo proponer
              una videollamada.
            </li>
            <li>
              Escribe tres preguntas
              para descubrir qué le interesó
              más a la persona.
            </li>
            <li>
              Practica responder sin interrumpir
              ni saturar de información.
            </li>
          </ol>
        </div>

        <div class="fm-sales-quiz">
          <strong>🧠 Comprueba lo aprendido</strong>

          <p>
            ¿Qué debes hacer después
            de una presentación?
          </p>

          <details>
            <summary>Ver respuesta</summary>
            <p>
              Preguntar qué le llamó la atención
              a la persona, escuchar sus dudas
              y compartir la información
              que necesita para evaluar
              la propuesta.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- MÓDULO 3 -->

    <details class="fm-sales-module">
      <summary>03 · La edificación: generar confianza y credibilidad</summary>

      <div class="fm-sales-body">

        <h4>🎯 Objetivo</h4>

        <p class="fm-paragraph">
          Comprender cómo presentar
          de manera positiva y creíble
          a las personas que participan
          en una presentación,
          especialmente cuando se realiza
          una llamada con un integrante del equipo.
        </p>

        <h4>1. ¿Qué significa edificar?</h4>

        <p class="fm-paragraph">
          Edificar significa construir credibilidad
          y reconocer el valor real
          de una persona, un servicio o un proyecto.
          No consiste en exagerar
          ni en inventar resultados.
        </p>

        <h4>2. Presenta a la persona que te acompaña</h4>

        <p class="fm-paragraph">
          Si estás comenzando y cuentas
          con el apoyo de un patrocinador
          o una persona con más experiencia,
          explica por qué la invitaste
          a participar en la conversación.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Ejemplo de edificación</strong>

          <p>
            «Quiero presentarte a una persona
            de nuestro equipo que conoce
            muy bien la plataforma.
            Me está acompañando en este proceso
            y podrá ayudarnos a aclarar
            algunas preguntas sobre su funcionamiento».
          </p>
        </div>

        <h4>3. También debes presentar a tu contacto</h4>

        <p class="fm-paragraph">
          La edificación funciona en ambas direcciones.
          Cuando participen tres personas
          en una videollamada,
          presenta a tu contacto
          destacando sus intereses reales,
          sin compartir información privada
          que no haya autorizado.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Ejemplo</strong>

          <p>
            «Te presento a una persona
            a la que le encanta viajar
            y que quiere conocer
            las opciones que ofrece
            Travel Advantage.
            Tiene algunas preguntas
            y pensé que podríamos
            resolverlas juntos».
          </p>
        </div>

        <h4>4. Aprende observando</h4>

        <p class="fm-paragraph">
          Cuando eres nuevo en el equipo,
          acompañar una presentación
          o un cierre puede ayudarte
          a desarrollar tus habilidades.
          Observa cómo se hacen las preguntas,
          cómo se escucha a la persona
          y cómo se explican las condiciones.
        </p>

        <p class="fm-paragraph">
          La finalidad del acompañamiento
          es adquirir experiencia
          para que progresivamente
          puedas realizar estas conversaciones
          con mayor autonomía.
        </p>

        <h4>5. La llamada de tres: roles y responsabilidades</h4>
        <p class="fm-paragraph">
          En la llamada de tres participan el prospecto, el patrocinador directo (quien invitó al contacto) y el líder o upline que lo acompaña. El patrocinador organiza la llamada, envía el enlace y dirige la conversación. Es el puente entre el prospecto y el líder y sigue siendo su punto de referencia.
        </p>
        <div class="fm-card">
          <h4>👤 Prospecto</h4>
          <p>Es el protagonista de la conversación: expresa sus necesidades, objetivos, dudas y preguntas.</p>
        </div>
        <div class="fm-grid-two">
          <div class="fm-card">
            <h4>🤝 Patrocinador directo (sponsor)</h4>
            <p>Inicia la llamada, presenta a ambas personas, hace preguntas, comparte su experiencia y dirige el cierre.</p>
          </div>
          <div class="fm-card green">
            <h4>🎓 Líder / Upline</h4>
            <p>Interviene cuando se necesita mayor experiencia, aclara dudas y apoya al patrocinador sin sustituirlo.</p>
          </div>
        </div>
        <h4>6. La doble edificación en la práctica</h4>
        <p class="fm-paragraph">Al iniciar, presenta al líder explicando la relación que tienes con él y por qué lo invitaste. Después presenta al prospecto, destacando lo que conoces de él y el motivo de su interés. Ambos deben sentirse cómodos.</p>
        <div class="fm-sales-example">
          <strong>💬 Ejemplo de apertura</strong>
          <p>«Te presento a [nombre], la persona que me dio a conocer el proyecto y que me está acompañando en este proceso. Le pedí que estuviera aquí para ayudarnos a aclarar cualquier duda».</p>
          <p>«[Nombre del líder], te presento a [nombre del prospecto]. Nos conocimos hablando de viajes y le gustaría entender mejor cómo funciona la plataforma».</p>
        </div>
        <h4>7. Del acompañamiento a la autonomía</h4>
        <p class="fm-paragraph">Durante las primeras una, dos o tres llamadas, el líder puede mostrarle al nuevo integrante cómo dirigir el cierre. A partir de la cuarta, según el método propuesto en la capacitación, el patrocinador dirige la conversación y el líder participa como invitado de apoyo. Practica mediante simulaciones antes de las llamadas. Cuando formes tu equipo, deberás transmitir este mismo método a tus integrantes.</p>

        <div class="fm-note">
          <strong>💡 Recuerda</strong>

          <p>
            La confianza se construye
            con experiencias y competencias reales.
            Evita atribuir éxitos económicos,
            reconocimientos o conocimientos
            que no puedas confirmar.
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>

          <ol class="fm-list">
            <li>
              Elige a una persona del equipo
              que pueda acompañarte
              en una presentación.
            </li>
            <li>
              Escribe dos razones reales
              por las que valoras su experiencia.
            </li>
            <li>
              Prepara una presentación breve
              y respetuosa de tu contacto.
            </li>
            <li>
              Practica cómo iniciar
              una llamada entre tres personas.
            </li>
          </ol>
        </div>

        <div class="fm-sales-quiz">
          <strong>🧠 Comprueba lo aprendido</strong>

          <p>
            ¿Edificar significa exagerar
            los resultados de una persona
            para que parezca más importante?
          </p>

          <details>
            <summary>Ver respuesta</summary>
            <p>
              No. Significa reconocer
              competencias y experiencias reales
              para generar un ambiente
              de confianza y respeto.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- MÓDULO 4 -->

    <details class="fm-sales-module">
      <summary>04 · Cierre y seguimiento: ayudar a tomar una decisión</summary>

      <div class="fm-sales-body">

        <h4>🎯 Objetivo</h4>

        <p class="fm-paragraph">
          Aprender a finalizar una presentación,
          comprender las dudas pendientes
          y acordar los siguientes pasos
          sin presionar a la persona.
        </p>

        <h4>La estructura de la llamada de cierre</h4>
        <p class="fm-paragraph">La duración aproximada es de 20–25 minutos. No es un límite rígido: si el prospecto desea profundizar, la conversación puede durar más. Evita prolongarla con un monólogo.</p>
        <ol class="fm-list">
          <li><strong>Apertura y doble edificación (2–3 minutos):</strong> presenta a las personas y crea un ambiente tranquilo.</li>
          <li><strong>Descubrimiento (5–7 minutos):</strong> haz preguntas para comprender sus necesidades y objetivos.</li>
          <li><strong>Testimonio (aproximadamente 5 minutos):</strong> cuenta por qué empezaste, qué estás haciendo y tu experiencia en la comunidad.</li>
          <li><strong>Dudas y preguntas:</strong> involucra al líder cuando sea necesario.</li>
          <li><strong>Cierre:</strong> aclara la decisión y acuerda un posible siguiente paso.</li>
        </ol>
        <div class="fm-note">
          <strong>💡 La regla 70/30</strong>
          <p>Aproximadamente el 70% de la conversación corresponde al prospecto y el 30% restante a las intervenciones del patrocinador y del líder. Escuchar es más importante que repetir la presentación.</p>
        </div>
        <h4>Preguntas estratégicas y visión</h4>
        <p class="fm-paragraph">No te concentres en tu rango ni en la necesidad de conseguir una inscripción. Busca comprender por qué la persona aceptó la invitación y qué posibilidades desea evaluar.</p>
        <div class="fm-sales-example">
          <strong>💬 Preguntas que puedes utilizar</strong>
          <ul class="fm-list">
            <li>¿Qué despertó tu curiosidad durante la presentación?</li>
            <li>¿A qué te dedicas actualmente y qué te gustaría hacer realmente?</li>
            <li>¿Cuáles son tus objetivos? ¿Cómo te ves dentro de un año?</li>
            <li>¿Qué aspecto de la plataforma o del negocio te gustaría conocer mejor?</li>
          </ul>
        </div>
        <p class="fm-paragraph">Ayudar a desarrollar una visión significa relacionar las posibilidades concretas del proyecto con los objetivos expresados por el prospecto, sin presentar ahorros o ingresos futuros como resultados garantizados.</p>

        <h4>1. Retoma lo que más le interesó</h4>

        <p class="fm-paragraph">
          El cierre no consiste en repetir
          toda la información.
          Vuelve a los puntos que la persona
          encontró más interesantes
          y descubre si todavía necesita
          aclarar algo.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Ejemplo</strong>

          <p>
            «Me comentaste que te interesó
            especialmente la posibilidad
            de comparar opciones para tus viajes.
            ¿Hay algo que te gustaría
            conocer mejor antes de decidir?»
          </p>
        </div>

        <h4>2. Escucha las dudas</h4>

        <p class="fm-paragraph">
          Algunas personas tienen preguntas
          sobre el precio de las membresías,
          el tiempo necesario para desarrollar
          una actividad o el funcionamiento
          de la plataforma.
        </p>

        <p class="fm-paragraph">
          No respondas automáticamente.
          Primero asegúrate de comprender
          cuál es la preocupación real.
        </p>

        <div class="fm-grid-two">

          <div class="fm-card">
            <h4>💰 Dudas económicas</h4>
            <p>
              Explica los costos y las condiciones
              con transparencia.
              No minimices la importancia
              de una decisión económica.
            </p>
          </div>

          <div class="fm-card green">
            <h4>⏰ Dudas sobre el tiempo</h4>
            <p>
              Describe las tareas necesarias
              y permite que la persona
              evalúe si encajan
              con su disponibilidad.
            </p>
          </div>

        </div>

        <div class="fm-note">
          <strong>💡 Manejo de objeciones durante la llamada de tres</strong>
          <p>Escucha sin interrumpir ni contradecir. Pide aclaraciones antes de responder. Si no conoces la respuesta, involucra al líder o verifica la información antes de comunicarla.</p>
        </div>

        <h4>3. Evalúa su nivel de interés</h4>

        <p class="fm-paragraph">
          Una herramienta utilizada
          durante la formación consiste
          en preguntar por el nivel
          de interés del 1 al 10.
          La respuesta puede ayudar
          a identificar qué aspectos
          todavía necesitan aclaración.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Ejemplo</strong>

          <p>
            «Si el 1 significa que no te interesa
            y el 10 que te gustaría comenzar,
            ¿en qué número te encuentras ahora?
            ¿Qué información te ayudaría
            a tomar una decisión?»
          </p>
        </div>

        <h4>4. Llega a una conclusión clara</h4>

        <p class="fm-paragraph">
          Al terminar, intenta comprender
          si la persona desea comenzar,
          necesita más información,
          prefiere pensarlo
          o simplemente no está interesada.
          Todas son respuestas válidas.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Ejemplo de cierre</strong>

          <p>
            «Ya vimos cómo funciona
            Travel Advantage.
            ¿Te gustaría avanzar,
            tienes alguna otra pregunta
            o prefieres tomarte un tiempo
            para pensarlo?»
          </p>
        </div>

        <h4>5. Realiza un seguimiento respetuoso</h4>

        <p class="fm-paragraph">
          Si la persona quiere reflexionar,
          acuerden cuándo sería conveniente
          volver a conversar.
          El seguimiento debe aportar valor,
          no convertirse en una secuencia
          de mensajes insistentes.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Ejemplo de WhatsApp</strong>

          <p>
            «¡Hola! ¿Cómo estás?
            Como habíamos quedado,
            te escribo después de nuestra
            conversación sobre Travel Advantage.
            ¿Pudiste revisar la información?
            Si tienes alguna pregunta,
            con gusto te ayudo».
          </p>
        </div>

        <div class="fm-warning">
          <strong>⚠️ Importante</strong>

          <p>
            Respeta siempre las decisiones
            de las personas.
            No prometas resultados garantizados
            ni utilices falsas urgencias
            para forzar una inscripción.
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>

          <ol class="fm-list">
            <li>
              Escribe tres preguntas
              para comprender las dudas
              de un contacto.
            </li>
            <li>
              Practica cómo responder
              a una persona interesada
              solamente en los viajes.
            </li>
            <li>
              Prepara un mensaje
              de seguimiento natural.
            </li>
            <li>
              Redacta una respuesta respetuosa
              para alguien que decide
              no continuar.
            </li>
            <li>Simula una llamada de tres de 20–25 minutos, alternando los roles de prospecto, patrocinador y líder.</li>
            <li>Evalúa cuánto espacio le diste al prospecto según la regla 70/30.</li>
          </ol>
        </div>

        <div class="fm-sales-quiz">
          <strong>🧠 Comprueba lo aprendido</strong>

          <p>
            ¿Cuál es el objetivo
            de un buen cierre?
          </p>

          <details>
            <summary>Ver respuesta</summary>
            <p>
              Que la persona pueda tomar
              una decisión informada,
              después de comprender
              la propuesta y aclarar sus dudas,
              incluso si decide no continuar.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- GLOSARIO COMPACTO -->

    <details class="fm-sales-module">
      <summary>📚 Glosario del curso</summary>

      <div class="fm-sales-body">

        <p class="fm-paragraph">
          <strong>Prospecto:</strong>
          Persona potencialmente interesada
          en conocer un servicio
          o una oportunidad.
        </p>

        <p class="fm-paragraph">
          <strong>Invitación:</strong>
          Primer contacto para descubrir
          si alguien desea conocer
          una propuesta.
        </p>

        <p class="fm-paragraph">
          <strong>Edificación:</strong>
          Acción de construir credibilidad
          presentando las cualidades reales
          de una persona o proyecto.
        </p>

        <p class="fm-paragraph">
          <strong>Cierre (closing):</strong>
          Etapa final de una presentación
          en la que se aclaran las dudas
          y se comprende la decisión
          de la persona.
        </p>

        <p class="fm-paragraph">
          <strong>Seguimiento (follow-up):</strong>
          Contacto posterior a una conversación,
          normalmente en un momento acordado.
        </p>

        <p class="fm-paragraph">
          <strong>Patrocinador (sponsor):</strong>
          Persona que presenta
          la oportunidad a un nuevo integrante
          y puede acompañarlo
          durante su formación.
        </p>

      </div>
    </details>

    <!-- CONCLUSIÓN -->

    <div class="fm-final">
      <h3>🎓 ¡Completaste la formación!</h3>

      <p>
        Recuerda las cuatro etapas:
        invita, presenta, genera confianza
        y ayuda a tomar una decisión.
        <br><br>
        Lo más importante no es convencer
        a todo el mundo, sino construir
        relaciones auténticas basadas
        en la claridad y el respeto.
      </p>
    </div>

    <p class="fm-paragraph">
      <strong>Material de referencia:</strong>
      capacitación interna del 15 de octubre
      de 2025 sobre invitación, presentación,
      edificación y cierre, y capacitación sobre el cierre
      de Nicole Gerardi y Alessia Zagaria del 18 de diciembre de 2025.
      Guía didáctica elaborada
      a partir de la transcripción,
      con ejemplos y ejercicios
      adaptados para el estudio.
    </p>

    <div class="fm-top">
      <a href="#formazione-invito-closing">
        ↑ Volver al inicio del curso
      </a>
    </div>

  </div>
</article>

<!-- FIN FORMACIÓN 03 -->




<!-- ===========================================
     FORMACIÓN 04 — CÓMO MANEJAR LAS OBJECIONES
     Guía de estudio · Sin video
=========================================== -->

<article class="fm-course" id="formazione-obiezioni">

  <div class="fm-course-header">
    <span class="fm-category">
      FORMACIÓN 04 · COMUNICACIÓN
    </span>

    <h3>💬 Cómo manejar las objeciones</h3>

    <p>
      Aprende a escuchar las dudas, responder
      con empatía y afrontar las conversaciones
      con seguridad, sin presionar a nadie.
    </p>

    <p>
      📖 Guía práctica · 6 módulos ·
      Ejercicios y evaluaciones
    </p>
  </div>

  <div class="fm-course-inner">

    <p class="fm-paragraph">
      Recibir una objeción es completamente normal.
      Una persona puede tener dudas, no haber entendido
      algo o simplemente no estar interesada.
      Nuestro trabajo consiste en escuchar,
      comprender y ofrecer información útil,
      respetando siempre su decisión.
    </p>

    <!-- MÓDULO 1 -->

    <details class="fm-sales-module">
      <summary>01 · Cómo afrontar un NO</summary>

      <div class="fm-sales-body">

        <h4>🎯 No te lo tomes como algo personal</h4>

        <p class="fm-paragraph">
          La formación parte de un principio:
          recibir un rechazo no significa
          necesariamente que hayas hecho algo mal.
          Cada persona tiene sus propias
          prioridades, necesidades y circunstancias.
        </p>

        <p class="fm-paragraph">
          A veces un NO significa simplemente
          "ahora no". Otras veces es una decisión
          definitiva. No debemos suponer cuál
          de las dos situaciones es:
          podemos pedir una aclaración,
          dejando que la persona responda libremente.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Ejemplo</strong>

          <p>
            «Entiendo, no hay problema.
            ¿Te puedo preguntar si es algo
            que no te interesa o si prefieres
            no profundizar por ahora?»
          </p>
        </div>

        <h4>🔑 Tres principios fundamentales</h4>

        <ol class="fm-list">
          <li>Escucha sin interrumpir.</li>
          <li>No respondas poniéndote a la defensiva.</li>
          <li>
            Respeta la decisión y los tiempos
            de la otra persona.
          </li>
        </ol>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>

          <p>
            Escribe una respuesta breve y respetuosa
            para alguien que te dice:
            «Gracias, pero no me interesa».
          </p>
        </div>

        <div class="fm-sales-quiz">
          <strong>🧠 Comprueba lo aprendido</strong>

          <p>
            ¿Un NO siempre tiene que convertirse
            en un SÍ?
          </p>

          <details>
            <summary>Ver respuesta</summary>
            <p>
              No. Podemos aclarar una duda,
              pero cada persona debe ser libre
              de decidir si quiere continuar o no.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- MÓDULO 2 -->

    <details class="fm-sales-module">
      <summary>02 · Objeción: "No tengo tiempo"</summary>

      <div class="fm-sales-body">

        <h4>🎯 Comprende su situación real</h4>

        <p class="fm-paragraph">
          Una de las objeciones que se trabajan
          en la formación es la falta de tiempo.
          Puede estar relacionada con el trabajo,
          los hijos, la familia u otras obligaciones.
        </p>

        <p class="fm-paragraph">
          Antes de proponer soluciones, es importante
          comprender si la persona realmente desea
          evaluar una nueva actividad y cuánto tiempo
          podría dedicarle.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Respuesta sugerida</strong>

          <p>
            «Te entiendo. Para mí tampoco
            siempre es fácil organizar el día.
            Si te interesa conocer más,
            podemos revisar qué actividades
            requiere este proyecto y ver
            si son compatibles con tus horarios».
          </p>
        </div>

        <h4>💡 Cómo profundizar</h4>

        <p class="fm-paragraph">
          La capacitación propone compartir
          experiencias reales de personas
          que tienen responsabilidades similares.
        </p>

        <p class="fm-paragraph">
          Un testimonio puede ayudar a entender
          cómo alguien organiza su tiempo,
          pero eso no significa que todas
          las personas puedan obtener
          los mismos resultados.
        </p>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>

          <p>
            Prepara dos preguntas para conocer
            la disponibilidad real de una persona
            antes de proponerle una actividad
            o una nueva conversación.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 3 -->

    <details class="fm-sales-module">
      <summary>03 · Objeción: "No tengo dinero"</summary>

      <div class="fm-sales-body">

        <h4>🎯 El costo es una preocupación válida</h4>

        <p class="fm-paragraph">
          La formación también aborda las dudas
          económicas relacionadas con las membresías
          y con el inicio de una actividad
          independiente.
        </p>

        <p class="fm-paragraph">
          Es importante distinguir entre alguien
          que quiere comprender mejor el valor
          de los servicios y alguien que realmente
          no dispone del dinero necesario.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Respuesta sugerida</strong>

          <p>
            «Te entiendo perfectamente.
            Antes de tomar cualquier decisión
            económica, es importante conocer
            todos los costos.
            Si quieres, podemos revisar
            las opciones disponibles y
            los servicios incluidos.
            Después decides con tranquilidad».
          </p>
        </div>

        <h4>⚠️ Cuidado con las promesas económicas</h4>

        <div class="fm-warning">
          <p>
            Nunca presentes posibles ganancias
            como si estuvieran garantizadas.
            Tampoco animes a una persona
            a utilizar dinero que necesita
            para cubrir sus gastos esenciales.
          </p>

          <p>
            Las cuotas, los puntos de fidelidad,
            las condiciones de reembolso
            y los requisitos de las calificaciones
            deben explicarse utilizando siempre
            la documentación oficial actualizada.
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>

          <p>
            Prepara una explicación transparente
            de los costos de Travel Advantage.
            Distingue los pagos iniciales,
            las cuotas recurrentes y
            los beneficios incluidos.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 4 -->

    <details class="fm-sales-module">
      <summary>
        04 · "No sé vender" y "No conozco a nadie"
      </summary>

      <div class="fm-sales-body">

        <h4>🎯 No necesitas ser un vendedor agresivo</h4>

        <p class="fm-paragraph">
          La transcripción aborda el miedo
          a no saber presentar un servicio
          o comunicarse con otras personas.
        </p>

        <p class="fm-paragraph">
          Un buen punto de partida es aprender
          a explicar una plataforma que conoces,
          entender sus características y limitaciones,
          y responder las preguntas con sinceridad.
        </p>

        <div class="fm-sales-example">
          <strong>💬 "No sé vender"</strong>

          <p>
            «No necesitas convertirte
            en otra persona.
            Puedes comenzar conociendo
            bien la plataforma y aprendiendo
            a compartir tu experiencia.
            Después podrás evaluar
            si también te gusta
            la actividad de promoción».
          </p>
        </div>

        <h4>👥 "No conozco a nadie"</h4>

        <p class="fm-paragraph">
          La formación invita a no limitarse
          únicamente a los contactos
          que ya conocemos.
        </p>

        <p class="fm-paragraph">
          Sin embargo, construir relaciones
          no significa escribirle
          indiscriminadamente a todo el mundo.
        </p>

        <p class="fm-paragraph">
          Las redes sociales pueden ayudarte
          a conocer personas con intereses
          similares a los tuyos.
          El primer objetivo debe ser
          crear conversaciones auténticas,
          no conseguir inscripciones inmediatas.
        </p>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>

          <p>
            Escribe tres maneras naturales
            de hablar sobre viajes en redes sociales,
            sin enviar mensajes promocionales
            que nadie haya solicitado.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 5 -->

    <details class="fm-sales-module">
      <summary>05 · "¿Es un esquema piramidal?"</summary>

      <div class="fm-sales-body">

        <h4>🎯 Responde a las dudas sobre credibilidad</h4>

        <p class="fm-paragraph">
          La formación también aborda
          una de las preguntas más delicadas:
          cuál es la diferencia entre
          una actividad de marketing multinivel
          y un esquema piramidal ilegal.
        </p>

        <p class="fm-paragraph">
          La existencia de una plataforma
          o de servicios reales, por sí sola,
          no demuestra que un modelo comercial
          sea legítimo.
        </p>

        <p class="fm-paragraph">
          Para responder correctamente,
          es necesario contar con información
          verificable sobre la actividad,
          el sistema de compensaciones
          y las condiciones contractuales.
        </p>

        <div class="fm-sales-example">
          <strong>💬 Respuesta sugerida</strong>

          <p>
            «Es una pregunta importante
            y haces bien en plantearla.
            Podemos revisar juntos
            cómo funcionan los servicios,
            cuáles son los costos
            y cómo se calculan las compensaciones,
            utilizando la documentación oficial.
            Así podrás evaluar la propuesta
            con toda la información necesaria».
          </p>
        </div>

        <div class="fm-warning">
          <strong>⚠️ Qué debes evitar</strong>

          <p>
            No afirmes que una actividad
            es necesariamente legal
            solo porque opera en varios países,
            tiene una página web
            u organiza eventos.
          </p>

          <p>
            Evita también las promesas generales
            de reembolsos completos.
            Primero debes comprobar
            las condiciones contractuales
            correspondientes.
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>

          <p>
            Busca en la documentación oficial
            los costos, las reglas de cancelación
            y las condiciones para recibir compensaciones.
          </p>

          <p>
            Prepara una explicación que distinga
            claramente los hechos verificados
            de las opiniones personales.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 6 -->

    <details class="fm-sales-module">
      <summary>06 · La técnica Feel–Felt–Found</summary>

      <div class="fm-sales-body">

        <h4>🎯 Una estructura para responder con empatía</h4>

        <p class="fm-paragraph">
          En la última parte de la capacitación
          se presenta la técnica Feel–Felt–Found.
          Se utiliza para reconocer
          una preocupación y compartir
          una experiencia que pueda resultar útil.
        </p>

        <div class="fm-grid">

          <div class="fm-card">
            <h4>1. FEEL · Entiendo</h4>
            <p>
              Reconoce la preocupación
              de la persona sin minimizarla.
            </p>
          </div>

          <div class="fm-card green">
            <h4>2. FELT · Me sentí igual</h4>
            <p>
              Comparte una experiencia auténtica,
              tuya o de alguien que te haya autorizado
              a contarla.
            </p>
          </div>

          <div class="fm-card purple">
            <h4>3. FOUND · Descubrí</h4>
            <p>
              Explica qué aprendiste
              y permite que la otra persona
              evalúe si también podría
              serle útil.
            </p>
          </div>

        </div>

        <div class="fm-sales-example">
          <strong>💬 Ejemplo práctico</strong>

          <p>
            <strong>FEEL:</strong>
            «Entiendo que tengas dudas
            sobre el tiempo que requiere».
          </p>

          <p>
            <strong>FELT:</strong>
            «Yo también, antes de comenzar,
            me preguntaba cómo iba
            a organizarme».
          </p>

          <p>
            <strong>FOUND:</strong>
            «Descubrí que planificar
            algunas actividades me ayuda
            a administrar mejor mi tiempo.
            Si quieres, puedo mostrarte
            cómo me organizo».
          </p>
        </div>

        <h4>🔑 El principio más importante</h4>

        <p class="fm-paragraph">
          Utiliza experiencias auténticas
          y no conviertas esta técnica
          en un guion para convencer.
        </p>

        <p class="fm-paragraph">
          Si no has vivido una situación,
          no inventes una experiencia personal
          para responder a una objeción.
        </p>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio final</strong>

          <ol class="fm-list">
            <li>Elige una objeción real.</li>
            <li>
              Escribe una frase que demuestre comprensión.
            </li>
            <li>
              Comparte una experiencia auténtica.
            </li>
            <li>
              Ofrece una aclaración sin presionar.
            </li>
          </ol>
        </div>

        <div class="fm-sales-quiz">
          <strong>🧠 Comprueba lo aprendido</strong>

          <p>
            ¿Cuál es el principal error
            que debes evitar al utilizar
            Feel–Felt–Found?
          </p>

          <details>
            <summary>Ver respuesta</summary>

            <p>
              Inventar experiencias,
              ignorar las preocupaciones
              o utilizar la empatía
              para presionar a alguien
              a tomar una decisión.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- GLOSARIO COMPACTO -->

    <details class="fm-sales-module">
      <summary>📚 Glosario del curso</summary>

      <div class="fm-sales-body">

        <p class="fm-paragraph">
          <strong>Objeción:</strong>
          Duda, preocupación o motivo
          que una persona expresa
          para no continuar.
        </p>

        <p class="fm-paragraph">
          <strong>Resiliencia:</strong>
          Capacidad de afrontar dificultades
          sin perder el equilibrio.
        </p>

        <p class="fm-paragraph">
          <strong>Prospecto:</strong>
          Persona potencialmente interesada
          en conocer una propuesta.
        </p>

        <p class="fm-paragraph">
          <strong>Feel–Felt–Found:</strong>
          Técnica de comunicación basada
          en la comprensión,
          la experiencia y el aprendizaje.
        </p>

        <p class="fm-paragraph">
          <strong>Seguimiento (follow-up):</strong>
          Contacto posterior acordado
          con una persona.
        </p>

      </div>
    </details>

    <!-- CONCLUSIÓN -->

    <div class="fm-final">

      <h3>🎓 ¡Completaste la formación!</h3>

      <p>
        Recuerda: escucha antes de responder,
        verifica la información
        y respeta las decisiones
        de cada persona.
        <br><br>
        El objetivo no es eliminar
        todas las objeciones,
        sino aprender a comunicar
        con mayor claridad,
        empatía y confianza.
      </p>

    </div>

    <p class="fm-paragraph">
      <strong>Fuente:</strong>
      capacitación interna sobre objeciones
      del 5 de noviembre de 2025.
      Guía elaborada a partir
      de la transcripción,
      con ejemplos didácticos adaptados.
    </p>

    <div class="fm-top">
      <a href="#formazione-obiezioni">
        ↑ Volver al inicio del curso
      </a>
    </div>

  </div>
</article>

<!-- FIN FORMACIÓN 04 -->



<!-- ===========================================
     FORMACIÓN 05 — COMUNICACIÓN CORRECTA
     Video hasta 35:17 + guía de estudio
=========================================== -->

<article class="fm-course" id="formazione-comunicazione-corretta">

  <div class="fm-course-header">

    <span class="fm-category">
      FORMACIÓN 05 · COMUNICACIÓN
    </span>

    <h3>🗣️ Comunicación correcta: qué decir y qué evitar</h3>

    <p>
      Aprende a presentar Travel Advantage
      utilizando las palabras adecuadas,
      evitando promesas engañosas y comunicándote
      de manera clara y profesional.
    </p>

    <p>
      🎬 Video de capacitación · 35 minutos y 17 segundos ·
      Guía práctica
    </p>

  </div>

  <div class="fm-course-inner">

    <p class="fm-paragraph">
      Una comunicación imprecisa puede generar
      expectativas equivocadas sobre las características
      de la plataforma, los ahorros y la actividad
      de los Lifestyle Ambassadors.
    </p>

    <p class="fm-paragraph">
      Esta formación presenta las expresiones
      que debemos evitar y las alternativas
      más adecuadas al comunicarnos en redes sociales
      o conversar directamente con otras personas.
    </p>

    <!-- VIDEO -->

    <div style="width:100%;aspect-ratio:16/9;
                border-radius:14px;overflow:hidden;
                background:#102a40;margin:20px 0;">

      <iframe
        src="https://www.youtube-nocookie.com/embed/CWSHMgP82FU?end=2117&amp;rel=0"
        title="Comunicación correcta - Capacitación"
        loading="lazy"
        style="width:100%;height:100%;border:0;"
        allow="accelerometer; autoplay; clipboard-write;
               encrypted-media; gyroscope;
               picture-in-picture; web-share"
        allowfullscreen>
      </iframe>

    </div>

    <div class="fm-note">
      <strong>🎬 Nota sobre el video</strong>
      <p>
        Para este curso utilizamos solamente
        la primera parte de la grabación,
        hasta el minuto 35:17.
        La Challenge que aparece después
        no forma parte de esta capacitación.
      </p>
    </div>

    <!-- MÓDULO 1 -->

    <details class="fm-sales-module">
      <summary>01 · Quiénes somos y qué podemos hacer</summary>

      <div class="fm-sales-body">

        <h4>🎯 El papel del Lifestyle Ambassador</h4>

        <p class="fm-paragraph">
          La capacitación aclara que ser
          Lifestyle Ambassador no significa
          automáticamente ser agente de viajes,
          asesor turístico o agencia de viajes.
        </p>

        <div class="fm-warning">
          <strong>❌ Comunicación que debemos evitar</strong>
          <p>
            «Soy asesor de viajes
            y puedo reservarte hoteles
            y vacaciones».
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Comunicación correcta</strong>
          <p>
            «Soy Lifestyle Ambassador
            y comparto una plataforma
            internacional que permite
            a los usuarios buscar y reservar
            servicios de viaje por su cuenta».
          </p>
        </div>

        <h4>Nuestro papel</h4>

        <p class="fm-paragraph">
          Podemos dar a conocer Travel Advantage,
          mostrar cómo funciona la plataforma
          y ayudar a las personas a comprender
          sus diferentes funcionalidades.
        </p>

        <p class="fm-paragraph">
          Cada usuario realiza sus propias
          reservaciones a través de la plataforma,
          de acuerdo con las condiciones establecidas.
        </p>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>
          <p>
            Prepara una presentación de 30 segundos
            explicando lo que haces,
            sin presentarte como agente
            o asesor de viajes.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 2 -->

    <details class="fm-sales-module">
      <summary>02 · Cómo hablar de precios y ahorros</summary>

      <div class="fm-sales-body">

        <h4>🎯 Evita las promesas generalizadas</h4>

        <p class="fm-paragraph">
          En la grabación se explica
          que uno de los errores más comunes
          es presentar un porcentaje de descuento
          como si estuviera disponible
          en todos los hoteles y en cualquier fecha.
        </p>

        <div class="fm-warning">
          <strong>❌ Comunicación que debemos evitar</strong>
          <p>
            «Con nuestra plataforma
            siempre ahorras el 50%, 60%
            o 70% en todos los hoteles».
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Comunicación correcta</strong>
          <p>
            «La plataforma ofrece tarifas
            y beneficios exclusivos.
            En algunos alojamientos es posible
            encontrar ahorros importantes,
            pero dependen del destino,
            las fechas y la disponibilidad».
          </p>
        </div>

        <h4>Precios mayoristas: cuidado con las palabras</h4>

        <p class="fm-paragraph">
          La capacitación recomienda evitar
          decir que los Ambassadors venden
          directamente viajes a precios mayoristas.
        </p>

        <div class="fm-warning">
          <strong>❌ Comunicación que debemos evitar</strong>
          <p>
            «Vendemos viajes a precios mayoristas».
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Comunicación correcta</strong>
          <p>
            «Compartimos una plataforma
            que permite acceder a tarifas especiales
            y comparar diferentes opciones de viaje».
          </p>
        </div>

        <h4>Comparaciones de precios</h4>

        <p class="fm-paragraph">
          Cuando comparamos las ofertas
          de Travel Advantage con las de otras
          plataformas, debemos asegurarnos
          de que las condiciones sean equivalentes.
        </p>

        <ol class="fm-list">
          <li>
            Mismo alojamiento y tipo de habitación.
          </li>
          <li>
            Mismas fechas y cantidad de huéspedes.
          </li>
          <li>
            Mismo régimen de alimentación
            y condiciones de cancelación.
          </li>
          <li>
            Precios consultados en el mismo momento.
          </li>
          <li>
            Impuestos y posibles cargos adicionales incluidos
            en la comparación.
          </li>
        </ol>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>
          <p>
            Prepara una comparación entre
            dos ofertas de hotel y comprueba
            que todas las condiciones
            sean realmente equivalentes.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 3 -->

    <details class="fm-sales-module">
      <summary>03 · Puntos de Fidelidad, créditos y membresías</summary>

      <div class="fm-sales-body">

        <h4>🎯 No confundas los puntos con reembolsos</h4>

        <p class="fm-paragraph">
          Durante la capacitación se explica
          por qué es importante describir
          correctamente el sistema
          de Puntos de Fidelidad asociado
          con las membresías.
        </p>

        <div class="fm-warning">
          <strong>❌ Comunicación que debemos evitar</strong>
          <p>
            «El dinero de tu membresía
            te lo devuelven completamente
            en efectivo».
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Comunicación correcta</strong>
          <p>
            «La membresía permite acumular
            Puntos de Fidelidad que se pueden
            utilizar según las condiciones
            de la plataforma.
            Estos puntos no equivalen
            a un reembolso en efectivo».
          </p>
        </div>

        <h4>Puntos de Fidelidad y Créditos de Viaje</h4>

        <div class="fm-grid-two">

          <div class="fm-card">
            <h4>⭐ Puntos de Fidelidad</h4>
            <p>
              Están relacionados con las condiciones
              de la membresía y pueden utilizarse
              para viajes según las reglas del programa.
            </p>
          </div>

          <div class="fm-card green">
            <h4>🎁 Créditos de Viaje</h4>
            <p>
              Son beneficios diferentes
              de los Puntos de Fidelidad,
              con sus propias condiciones
              de obtención y utilización.
            </p>
          </div>

        </div>

        <div class="fm-note">
          <strong>💡 Recuerda</strong>
          <p>
            Cuando expliques las membresías,
            aclara siempre qué beneficios incluyen,
            cómo se utilizan y qué limitaciones
            establece el programa.
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>
          <p>
            Escribe un mensaje corto de WhatsApp
            para explicar los Puntos de Fidelidad
            sin presentarlos como dinero
            que se devuelve en efectivo.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 4 -->

    <details class="fm-sales-module">
      <summary>04 · Compensaciones, bonos e ingresos</summary>

      <div class="fm-sales-body">

        <h4>🎯 No confundas los bonos con un sueldo</h4>

        <p class="fm-paragraph">
          Otro tema importante de la capacitación
          es la manera de presentar
          las compensaciones relacionadas
          con la actividad independiente.
        </p>

        <p class="fm-paragraph">
          Algunos bonos dependen
          de las calificaciones y requisitos
          establecidos en el plan de compensación.
          Estas condiciones también pueden cambiar
          según la evolución de la red.
        </p>

        <div class="fm-warning">
          <strong>❌ Comunicación que debemos evitar</strong>
          <p>
            «Vas a recibir un sueldo
            mensual fijo y garantizado».
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Comunicación correcta</strong>
          <p>
            «El plan de compensación contempla
            bonos vinculados a determinados
            requisitos y calificaciones.
            Las posibles compensaciones
            no están garantizadas
            y pueden variar con el tiempo».
          </p>
        </div>

        <h4>Viajar no significa que te paguen por viajar</h4>

        <div class="fm-warning">
          <strong>❌ Comunicación que debemos evitar</strong>
          <p>
            «Travel Advantage me paga
            por irme de vacaciones».
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Comunicación correcta</strong>
          <p>
            «Utilizo una plataforma
            que me permite buscar oportunidades
            y beneficios para mis viajes.
            Por separado, existe una actividad
            independiente con su propio
            plan de compensación».
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>
          <p>
            Prepara una explicación sencilla
            sobre la diferencia entre
            los beneficios para viajar
            y las compensaciones económicas.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 5 -->

    <details class="fm-sales-module">
      <summary>05 · Redes sociales, marca y colaboraciones</summary>

      <div class="fm-sales-body">

        <h4>🎯 Comunica respetando las reglas</h4>

        <p class="fm-paragraph">
          La capacitación también aborda
          el uso del nombre de la empresa,
          la comunicación en redes sociales,
          las colaboraciones con otras marcas
          y el respeto de las normas internas.
        </p>

        <h4>Preséntate correctamente</h4>

        <p class="fm-paragraph">
          Es importante diferenciar
          tu actividad independiente
          de la comunicación oficial
          de la empresa.
        </p>

        <div class="fm-warning">
          <strong>❌ Comunicación que debemos evitar</strong>
          <p>
            Utilizar nombres, logotipos
            o afirmaciones que puedan hacer pensar
            que representas oficialmente
            a la empresa sin contar
            con la autorización correspondiente.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Comunicación correcta</strong>
          <p>
            Preséntate como Lifestyle Ambassador
            independiente y utiliza los materiales
            según las normas oficiales aplicables.
          </p>
        </div>

        <h4>Colaboraciones con otras marcas</h4>

        <p class="fm-paragraph">
          En la transcripción se analiza
          el caso de las personas
          que crean contenido patrocinado
          para hoteles u otras empresas
          relacionadas con el turismo.
        </p>

        <p class="fm-paragraph">
          Antes de aceptar colaboraciones
          que puedan generar conflictos
          con la actividad de Travel Advantage,
          conviene revisar las condiciones
          contractuales y consultar
          con los canales oficiales.
        </p>

        <div class="fm-note">
          <strong>💡 Consejo práctico</strong>
          <p>
            No supongas que tener perfiles
            diferentes en redes sociales
            hace que una colaboración
            esté automáticamente permitida.
            Comprueba las reglas correspondientes.
          </p>
        </div>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>
          <p>
            Revisa la biografía de tu perfil
            en redes sociales y comprueba
            que describa correctamente tu papel.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 6 -->

    <details class="fm-sales-module">
      <summary>06 · Ética profesional y buenas prácticas</summary>

      <div class="fm-sales-body">

        <h4>🎯 Construir relaciones profesionales correctas</h4>

        <p class="fm-paragraph">
          La última parte de la formación
          también aborda el comportamiento
          con personas que ya forman parte
          de otros equipos o redes.
        </p>

        <p class="fm-paragraph">
          Es importante respetar
          las relaciones profesionales existentes,
          evitando presiones o intentos
          de saltarse los procedimientos
          de cambio de patrocinador
          cuando existan.
        </p>

        <div class="fm-sales-example">
          <strong>✅ Buena práctica</strong>
          <p>
            «Si ya formas parte
            de Travel Advantage,
            lo mejor es que consultes
            cualquier duda relacionada
            con tu equipo o patrocinador
            a través de los canales correspondientes».
          </p>
        </div>

        <h4>Membresías y servicios</h4>

        <p class="fm-paragraph">
          La capacitación también recuerda
          la importancia de explicar
          claramente las condiciones
          de acceso y utilización
          de los servicios incluidos
          en las membresías.
        </p>

        <p class="fm-paragraph">
          Antes de realizar una reservación,
          el usuario debe conocer
          las condiciones de vigencia,
          los posibles requisitos
          y las consecuencias
          de cancelar o desactivar
          su membresía.
        </p>

        <div class="fm-sales-task">
          <strong>✍️ Ejercicio práctico</strong>
          <p>
            Prepara una lista de información
            que debes verificar antes
            de presentar una membresía
            a un nuevo usuario.
          </p>
        </div>

      </div>
    </details>

    <!-- GLOSARIO COMPACTO -->

    <details class="fm-sales-module">
      <summary>📚 Glosario del curso</summary>

      <div class="fm-sales-body">

        <p class="fm-paragraph">
          <strong>Lifestyle Ambassador:</strong>
          Colaborador independiente
          que da a conocer la plataforma.
        </p>

        <p class="fm-paragraph">
          <strong>Puntos de Fidelidad:</strong>
          Puntos previstos en el programa
          de membresías, sujetos a sus
          condiciones de utilización.
        </p>

        <p class="fm-paragraph">
          <strong>Créditos de Viaje:</strong>
          Beneficios diferentes de los
          Puntos de Fidelidad, utilizables
          según las reglas de la plataforma.
        </p>

        <p class="fm-paragraph">
          <strong>Compensación residual:</strong>
          Compensación que puede generarse
          mientras se cumplan determinados
          requisitos del plan de compensación.
        </p>

        <p class="fm-paragraph">
          <strong>Comparación equivalente:</strong>
          Comparación entre ofertas
          con las mismas condiciones
          de reservación.
        </p>

      </div>
    </details>

    <!-- EVALUACIÓN FINAL -->

    <details class="fm-sales-module">
      <summary>🧠 Evaluación final</summary>

      <div class="fm-sales-body">

        <div class="fm-sales-quiz">
          <strong>Pregunta 1</strong>
          <p>
            ¿Podemos presentarnos
            como asesores de viajes?
          </p>

          <details>
            <summary>Ver respuesta</summary>
            <p>
              No, únicamente por ser
              Lifestyle Ambassador.
              Nuestro papel consiste
              en dar a conocer la plataforma.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Pregunta 2</strong>
          <p>
            ¿Podemos garantizar un descuento
            del 60% en todos los hoteles?
          </p>

          <details>
            <summary>Ver respuesta</summary>
            <p>
              No. Los ahorros dependen
              del alojamiento, las fechas,
              la disponibilidad y las condiciones.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Pregunta 3</strong>
          <p>
            ¿Los Puntos de Fidelidad
            son un reembolso en efectivo?
          </p>

          <details>
            <summary>Ver respuesta</summary>
            <p>
              No. Son puntos que tienen
              condiciones específicas
              de utilización dentro
              del programa.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Pregunta 4</strong>
          <p>
            ¿Podemos prometer un sueldo
            fijo y garantizado?
          </p>

          <details>
            <summary>Ver respuesta</summary>
            <p>
              No. Las compensaciones
              dependen de las reglas
              y los requisitos establecidos
              en el plan de compensación.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- CONCLUSIÓN -->

    <div class="fm-final">

      <h3>🎓 ¡Completaste la formación!</h3>

      <p>
        Comunicar correctamente significa
        describir los servicios tal como son,
        mostrar beneficios verificables
        y no generar expectativas
        que no podemos garantizar.
        <br><br>
        Una comunicación clara protege
        la confianza de las personas
        y hace que nuestra actividad
        sea más profesional.
      </p>

    </div>

    <p class="fm-paragraph">
      <strong>Fuente:</strong>
      capacitación interna del 4 de diciembre de 2025.
      Contenido basado en la transcripción
      hasta el minuto 35:17,
      sin incluir la Challenge.
      Ejemplos y ejercicios adaptados
      con fines educativos.
    </p>

    <div class="fm-top">
      <a href="#formazione-comunicazione-corretta">
        ↑ Volver al inicio del curso
      </a>
    </div>

  </div>
</article>

<!-- FIN FORMACIÓN 05 -->


<!-- ===========================================
     FORMACIÓN 06 — VISION BOARD Y OBJETIVOS
=========================================== -->

<article class="fm-course" id="formazione-vision-board">

  <div class="fm-course-header">

    <span class="fm-category">
      FORMACIÓN 06 · MENTALIDAD Y ESTRATEGIA
    </span>

    <h3>🎯 Vision Board y Objetivos</h3>

    <p>
      Define quién quieres llegar a ser,
      visualiza tus objetivos y transfórmalos
      en un plan de acción concreto,
      medible y sostenible en el tiempo.
    </p>

    <p>
      🎬 Video formativo · Guía práctica ·
      Ejercicios y planificación
    </p>

  </div>

  <div class="fm-course-inner">

    <p class="fm-paragraph">
      Tener un sueño no significa tener un plan.
      Para alcanzar un objetivo necesitamos
      saber adónde queremos llegar,
      qué pasos debemos seguir y qué acciones
      debemos realizar cada día.
    </p>

    <p class="fm-paragraph">
      En esta formación, Martina nos guía
      en la creación de nuestro Vision Board,
      mientras que Nicole nos enseña a transformar
      nuestros objetivos en números,
      estrategias y actividades diarias.
    </p>

    <div style="width:100%;aspect-ratio:16/9;
                border-radius:14px;overflow:hidden;
                background:#102a40;margin:20px 0;">

      <iframe
        src="https://www.youtube-nocookie.com/embed/K_-LJ0JAEug?rel=0"
        title="Vision Board y Objetivos"
        loading="lazy"
        style="width:100%;height:100%;border:0;"
        allow="accelerometer; autoplay; clipboard-write;
               encrypted-media; gyroscope;
               picture-in-picture; web-share"
        allowfullscreen>
      </iframe>

    </div>

    <div class="fm-note">
      <strong>🎯 Objetivo de la formación</strong>
      <p>
        Al finalizar este recorrido deberás
        tener un Vision Board personal,
        un objetivo a corto plazo,
        un objetivo anual y un sistema
        para hacer seguimiento a tus acciones.
      </p>
    </div>

    <!-- MÓDULO 1 -->

    <details class="fm-sales-module">
      <summary>01 · Vision Board: ¿quién quieres llegar a ser?</summary>

      <div class="fm-sales-body">

        <h4>¿Qué es un Vision Board?</h4>

        <p class="fm-paragraph">
          El Vision Board, también conocido como
          tablero de visión, es una representación
          visual de nuestros objetivos.
          Puede realizarse en una cartulina,
          una pizarra o en formato digital.
        </p>

        <p class="fm-paragraph">
          No es simplemente una colección de
          imágenes bonitas, sino una herramienta
          que nos recuerda por qué estamos trabajando
          y qué dirección queremos darle
          a nuestra vida.
        </p>

        <h4>Las tres preguntas fundamentales</h4>

        <ul>
          <li>¿Quién quiero llegar a ser?</li>
          <li>¿Qué camino debo recorrer?</li>
          <li>¿Qué acciones debo empezar a realizar?</li>
        </ul>

        <div class="fm-note">
          <strong>💡 Recuerda</strong>
          <p>
            El Vision Board nace de una reflexión
            personal. Si no tenemos claridad
            en nuestro interior, nuestra visión
            también será confusa.
          </p>
        </div>

        <h4>Las ocho áreas de la vida</h4>

        <div class="fm-sales-example">
          <strong>01 · Salud física y espiritual</strong>
          <p>
            Energía, alimentación, actividad física,
            tranquilidad y bienestar interior.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>02 · Carrera profesional y negocio</strong>
          <p>
            Crecimiento profesional, rangos,
            liderazgo, habilidades y desarrollo
            de tu propia actividad.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>03 · Riqueza y finanzas</strong>
          <p>
            Ahorro, independencia económica,
            administración de los ingresos
            y objetivos financieros personales.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>04 · Viajes, experiencias y pasatiempos</strong>
          <p>
            Destinos que deseas conocer,
            nuevas experiencias, pasiones
            y tiempo libre.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>05 · Amor y relaciones</strong>
          <p>
            Familia, hijos, amistades,
            relación de pareja y tiempo
            de calidad con tus seres queridos.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>06 · Bienes materiales</strong>
          <p>
            Casa, automóvil y otros bienes
            que deseas adquirir.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>07 · Crecimiento personal</strong>
          <p>
            Libros, cursos, nuevos idiomas,
            habilidades y desarrollo personal.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>08 · Give Back: contribuir a los demás</strong>
          <p>
            Voluntariado, solidaridad,
            donaciones y contribución positiva
            a la vida de otras personas.
          </p>
        </div>

        <div class="fm-note">
          <strong>✍️ Ejercicio práctico</strong>
          <p>
            Selecciona las tres o cuatro áreas
            que representan tus prioridades
            en este momento de tu vida.
            Escribe al menos un objetivo
            para cada área.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 2 -->

    <details class="fm-sales-module">
      <summary>02 · Cómo definir tus objetivos</summary>

      <div class="fm-sales-body">

        <h4>Las características de un objetivo</h4>

        <p class="fm-paragraph">
          Un objetivo debe definirse con precisión
          para que podamos identificar cuándo
          lo hemos alcanzado y qué acciones
          necesitamos realizar.
        </p>

        <ul>
          <li>
            <strong>Medible:</strong>
            establece un resultado verificable
            y una fecha límite.
          </li>
          <li>
            <strong>Específico:</strong>
            describe exactamente lo que deseas.
          </li>
          <li>
            <strong>Personal:</strong>
            elige algo que realmente deseas,
            no algo impuesto por otras personas.
          </li>
          <li>
            <strong>Alcanzable:</strong>
            considera tu situación actual
            y el tiempo del que dispones.
          </li>
        </ul>

        <div class="fm-warning">
          <strong>❌ Objetivo genérico</strong>
          <p>
            Quiero ganar más dinero,
            viajar y tener éxito.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>✅ Objetivo concreto</strong>
          <p>
            Quiero alcanzar un determinado
            rango antes de una fecha específica,
            revisando cada semana
            los avances de mi actividad.
          </p>
        </div>

        <h4>El método de planificación inversa</h4>

        <p class="fm-paragraph">
          Comienza por el resultado final
          y reconstruye hacia atrás todos
          los pasos necesarios para alcanzarlo.
        </p>

        <div class="fm-sales-example">
          <strong>🏡 Ejemplo: comprar una casa</strong>

          <ol>
            <li>Definir la casa que deseas.</li>
            <li>Calcular los recursos económicos necesarios.</li>
            <li>Identificar el camino profesional.</li>
            <li>Adquirir las habilidades necesarias.</li>
            <li>Comenzar con las acciones que puedes realizar hoy.</li>
          </ol>
        </div>

        <p class="fm-paragraph">
          Cada pequeño paso se convierte
          en un microobjetivo que nos acerca
          progresivamente al resultado final.
        </p>

        <div class="fm-note">
          <strong>✍️ Ejercicio práctico</strong>
          <p>
            Elige tu objetivo principal.
            Identifica al menos cinco pasos
            intermedios y escribe qué acción
            puedes comenzar a realizar hoy.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 3 -->

    <details class="fm-sales-module">
      <summary>03 · Visualización y creación del Vision Board</summary>

      <div class="fm-sales-body">

        <h4>Visualiza tu objetivo</h4>

        <p class="fm-paragraph">
          Antes de elegir las imágenes,
          dedica unos minutos a imaginar
          que ya has alcanzado tu objetivo.
        </p>

        <ul>
          <li>¿Dónde estás?</li>
          <li>¿Con quién estás?</li>
          <li>¿Qué emociones experimentas?</li>
          <li>¿Cómo estás vestido?</li>
          <li>¿Qué sonidos, aromas y sensaciones percibes?</li>
        </ul>

        <p class="fm-paragraph">
          Este ejercicio te ayuda a comprender
          mejor lo que deseas y a elegir
          imágenes que realmente representen
          tu objetivo.
        </p>

        <h4>Cómo elegir las imágenes</h4>

        <ul>
          <li>
            Utiliza imágenes que generen
            una conexión emocional contigo.
          </li>
          <li>
            Elige imágenes en las que
            puedas imaginarte a ti mismo.
          </li>
          <li>
            Utiliza también fotografías personales
            cuando representen algo
            que deseas conservar.
          </li>
          <li>
            Dale mayor espacio a los objetivos
            más importantes.
          </li>
          <li>
            Agrega palabras, fechas y frases
            significativas.
          </li>
        </ul>

        <h4>Materiales necesarios</h4>

        <div class="fm-sales-example">
          <strong>✂️ Versión física</strong>
          <p>
            Cartulina, fotografías, recortes,
            tijeras, pegamento, marcadores
            y resaltadores.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>💻 Versión digital</strong>
          <p>
            Un documento digital o una
            composición gráfica que puedas utilizar
            como fondo de pantalla de tu computadora,
            tablet o celular.
          </p>
        </div>

        <h4>Crea tu Vision Board</h4>

        <ol>
          <li>Prepara un espacio tranquilo.</li>
          <li>Selecciona tus objetivos prioritarios.</li>
          <li>Organiza las imágenes según su importancia.</li>
          <li>Agrega imágenes y frases significativas.</li>
          <li>Colócalo en un lugar visible todos los días.</li>
        </ol>

        <div class="fm-warning">
          <strong>⚠️ No busques la perfección</strong>
          <p>
            Tu primer Vision Board no tiene
            que ser definitivo. Puedes modificarlo
            cuando cambien tus prioridades.
            Lo importante es comenzar.
          </p>
        </div>

        <div class="fm-note">
          <strong>🎯 Ejercicio práctico</strong>
          <p>
            Dedica unos minutos a crear
            tu Vision Board.
            Comienza por tus objetivos principales
            y complétalo posteriormente.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 4 -->

    <details class="fm-sales-module">
      <summary>04 · Del sueño al rango: planificación estratégica</summary>

      <div class="fm-sales-body">

        <h4>Microobjetivos y macroobjetivos</h4>

        <p class="fm-paragraph">
          Nicole propone trabajar simultáneamente
          en dos horizontes de tiempo:
          un objetivo a corto plazo
          y un objetivo que deseamos alcanzar
          en el transcurso de un año.
        </p>

        <div class="fm-sales-example">
          <strong>🎯 Microobjetivo</strong>
          <p>
            Alcanzar un rango antes del próximo
            evento del equipo o antes
            de una fecha específica.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>🏆 Macroobjetivo</strong>
          <p>
            Alcanzar un rango más avanzado
            en un plazo de doce meses.
          </p>
        </div>

        <h4>Analiza tu punto de partida</h4>

        <ol>
          <li>Elige el rango que deseas alcanzar.</li>
          <li>Verifica los requisitos del plan de compensación.</li>
          <li>Ingresa a tu Back Office.</li>
          <li>Revisa los puntos de ambas piernas.</li>
          <li>Calcula los puntos que todavía necesitas.</li>
          <li>Divídelos entre las semanas disponibles.</li>
        </ol>

        <div class="fm-sales-example">
          <strong>📊 Ejemplo de planificación</strong>

          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;">
              <tbody>
                <tr>
                  <td style="padding:10px;border-bottom:1px solid #dce9ef;">
                    Puntos objetivo
                  </td>
                  <td><strong>72</strong></td>
                </tr>
                <tr>
                  <td style="padding:10px;border-bottom:1px solid #dce9ef;">
                    Puntos actuales
                  </td>
                  <td><strong>24</strong></td>
                </tr>
                <tr>
                  <td style="padding:10px;border-bottom:1px solid #dce9ef;">
                    Puntos faltantes
                  </td>
                  <td><strong>48</strong></td>
                </tr>
                <tr>
                  <td style="padding:10px;border-bottom:1px solid #dce9ef;">
                    Semanas disponibles
                  </td>
                  <td><strong>8</strong></td>
                </tr>
                <tr>
                  <td style="padding:10px;">
                    Objetivo semanal
                  </td>
                  <td><strong>6 puntos</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="fm-warning">
          <strong>⚠️ Atención a los requisitos</strong>
          <p>
            El cálculo de los puntos totales
            es una herramienta de planificación.
            Para alcanzar un rango también
            debes cumplir con la distribución
            de puntos entre las piernas
            y todos los demás requisitos
            del plan de compensación.
          </p>
        </div>

        <h4>Calcula el número de presentaciones</h4>

        <p class="fm-paragraph">
          En la formación se utiliza
          una estimación conservadora de una
          inscripción por cada diez presentaciones.
        </p>

        <div class="fm-sales-example">
          <strong>📈 Ejemplo</strong>
          <ul>
            <li>Objetivo: 1 inscripción por semana.</li>
            <li>Presentaciones estimadas: 10.</li>
            <li>Objetivo: 2 inscripciones por semana.</li>
            <li>Presentaciones estimadas: 20.</li>
          </ul>
        </div>

        <p class="fm-paragraph">
          Esta proporción es únicamente
          una referencia para la planificación.
          Los resultados reales pueden variar.
        </p>

        <p class="fm-paragraph">
          No es necesario que realices personalmente
          todas las presentaciones.
          También puedes aprovechar las presentaciones
          organizadas por los líderes y el equipo,
          asegurándote de que tus invitados participen.
        </p>

        <h4>Planificación anual</h4>

        <ul>
          <li>Calcula los puntos faltantes.</li>
          <li>Divídelos entre los doce meses disponibles.</li>
          <li>Define un objetivo semanal.</li>
          <li>Divide el recorrido en etapas intermedias.</li>
          <li>Recalcula tus objetivos después de cada etapa.</li>
        </ul>

      </div>
    </details>

    <!-- MÓDULO 5 -->

    <details class="fm-sales-module">
      <summary>05 · Seguimiento semanal y autocorrección</summary>

      <div class="fm-sales-body">

        <h4>Mide tus avances</h4>

        <p class="fm-paragraph">
          Para comprender si nuestra estrategia
          está funcionando, debemos hacer
          seguimiento a los resultados cada semana,
          considerando también el trabajo del equipo.
        </p>

        <p class="fm-paragraph">
          En la formación se utilizan
          los siguientes valores para contabilizar
          las nuevas inscripciones:
        </p>

        <ul>
          <li>VIP: 1 punto.</li>
          <li>Elite: 6 puntos.</li>
          <li>Turbo: 6 puntos.</li>
        </ul>

        <div class="fm-sales-example">
          <strong>📋 Ejemplo de tabla semanal</strong>

          <div style="overflow-x:auto;margin-top:12px;">
            <table style="width:100%;border-collapse:collapse;
                          text-align:center;font-size:13px;">
              <thead style="background:#edf7f9;">
                <tr>
                  <th style="padding:10px;">Actividad</th>
                  <th>Sem. 1</th>
                  <th>Sem. 2</th>
                  <th>Sem. 3</th>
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
                  <td style="padding:10px;">Objetivo</td>
                  <td>5</td>
                  <td>5</td>
                  <td>5</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Puntos obtenidos</td>
                  <td>6</td>
                  <td>4</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Saldo acumulado</td>
                  <td style="background:#dcfce7;">+1</td>
                  <td style="background:#dcfce7;">0</td>
                  <td style="background:#fee2e2;">-5</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Resultado acumulado</td>
                  <td>✅</td>
                  <td>✅</td>
                  <td>❌</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <h4>Cómo utilizar el sistema de colores</h4>

        <ul>
          <li>
            🟢 Verde: objetivo alcanzado.
          </li>
          <li>
            🔴 Rojo: objetivo no alcanzado.
          </li>
          <li>
            ➕ Saldo positivo: puntos obtenidos
            por encima del objetivo establecido.
          </li>
          <li>
            ➖ Saldo negativo: puntos que debemos
            recuperar durante las siguientes semanas.
          </li>
        </ul>

        <div class="fm-sales-example">
          <strong>Ejemplo de recuperación</strong>
          <p>
            Si tu objetivo es de 12 puntos
            semanales y solamente obtienes 6,
            tendrás un déficit de 6 puntos.
            Para recuperar el retraso,
            tu nuevo objetivo para la siguiente
            semana será de 18 puntos.
          </p>
        </div>

        <div class="fm-note">
          <strong>💡 Autocorrección</strong>
          <p>
            Si durante varias semanas no alcanzas
            tus objetivos, analiza las acciones realizadas.
            No continúes automáticamente
            con una estrategia que no funciona:
            identifica qué necesitas mejorar
            y conversa con tu patrocinador.
          </p>
        </div>

        <p class="fm-paragraph">
          El saldo de la tabla sirve para hacer
          seguimiento a tu progreso personal
          y no reemplaza los cálculos oficiales
          del Back Office.
        </p>

      </div>
    </details>

    <!-- MÓDULO 6 -->

    <details class="fm-sales-module">
      <summary>06 · Dos objetivos: clientes y Lifestyle Ambassadors</summary>

      <div class="fm-sales-body">

        <h4>No te enfoques únicamente en el negocio</h4>

        <p class="fm-paragraph">
          Nuestra actividad se desarrolla
          en dos direcciones complementarias:
          dar a conocer la plataforma
          a quienes desean viajar y presentar
          la oportunidad a quienes desean
          desarrollar una actividad independiente.
        </p>

        <div class="fm-sales-example">
          <strong>✈️ Objetivo 1 · Clientes</strong>

          <ul>
            <li>Identifica personas interesadas en viajar.</li>
            <li>Pregúntales qué destinos desean conocer.</li>
            <li>Muestra ejemplos concretos de comparaciones.</li>
            <li>Comparte experiencias personales auténticas.</li>
            <li>Aprende a utilizar correctamente la plataforma.</li>
            <li>Explica los beneficios de las diferentes membresías.</li>
          </ul>
        </div>

        <div class="fm-sales-example">
          <strong>🤝 Objetivo 2 · Lifestyle Ambassadors</strong>

          <ul>
            <li>
              Identifica personas interesadas
              en desarrollar una actividad independiente.
            </li>
            <li>Escucha sus necesidades.</li>
            <li>Comparte el proyecto profesional.</li>
            <li>Muestra testimonios auténticos del equipo.</li>
            <li>Invítalas a las presentaciones.</li>
            <li>Acompáñalas en su proceso de decisión.</li>
          </ul>
        </div>

        <div class="fm-warning">
          <strong>⚠️ Comunica correctamente</strong>
          <p>
            Los testimonios y los resultados
            de otras personas no representan
            una garantía de ingresos.
            Los beneficios de la plataforma
            también deben presentarse respetando
            las condiciones aplicables.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 7 -->

    <details class="fm-sales-module">
      <summary>07 · Redes sociales y calendario de contenidos</summary>

      <div class="fm-sales-body">

        <h4>Formación, planificación y acción</h4>

        <p class="fm-paragraph">
          Las redes sociales son una herramienta
          para llegar a nuevas personas
          y desarrollar relaciones.
          Sin embargo, no basta con conocer
          la teoría: debemos transformarla
          en contenidos publicados.
        </p>

        <ol>
          <li>Estudia las formaciones sobre redes sociales.</li>
          <li>Define los contenidos que vas a crear.</li>
          <li>Prepara un calendario semanal.</li>
          <li>Organiza el material con anticipación.</li>
          <li>Publica con constancia.</li>
          <li>Analiza las interacciones recibidas.</li>
        </ol>

        <h4>Tipos de contenido que puedes alternar</h4>

        <ul>
          <li>Experiencias personales.</li>
          <li>Viajes y destinos.</li>
          <li>Comparaciones verificables.</li>
          <li>Historias y encuestas.</li>
          <li>Cajas de preguntas.</li>
          <li>Contenidos sobre tu actividad.</li>
          <li>Transmisiones en vivo sobre viajes y negocios.</li>
        </ul>

        <div class="fm-sales-example">
          <strong>📅 Ejemplo de calendario de contenidos</strong>

          <div style="overflow-x:auto;margin-top:12px;">
            <table style="width:100%;border-collapse:collapse;
                          font-size:13px;">
              <thead style="background:#edf7f9;">
                <tr>
                  <th style="padding:10px;">Día</th>
                  <th>Contenido</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="padding:10px;">Lunes</td>
                  <td>Historia personal</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Martes</td>
                  <td>Encuesta sobre viajes</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Miércoles</td>
                  <td>Reel con una comparación</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Jueves</td>
                  <td>Caja de preguntas</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Viernes</td>
                  <td>Contenido sobre la actividad</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Sábado</td>
                  <td>Transmisión en vivo sobre viajes</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Domingo</td>
                  <td>Planificación y análisis</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="fm-note">
          <strong>💡 Comienza poco a poco</strong>
          <p>
            Si no puedes publicar todos los días,
            comienza con dos contenidos por semana.
            Es mejor construir una rutina sostenible
            que programar muchos contenidos
            y terminar sin publicar ninguno.
          </p>
        </div>

        <p class="fm-paragraph">
          <a href="#formazione-social-academy">
            📱 Aprende más con la Social Academy
          </a>
        </p>

      </div>
    </details>

    <!-- MÓDULO 8 -->

    <details class="fm-sales-module">
      <summary>08 · Sal de tu zona de confort</summary>

      <div class="fm-sales-body">

        <h4>¿Qué acción todavía no has realizado?</h4>

        <p class="fm-paragraph">
          Nicole invita a cada integrante del equipo
          a identificar al menos una acción concreta
          que nunca haya realizado desde que
          comenzó esta actividad.
        </p>

        <div class="fm-sales-example">
          <strong>💡 Algunas posibilidades</strong>

          <ul>
            <li>Organizar un Travel Party.</li>
            <li>Realizar una transmisión en vivo en redes sociales.</li>
            <li>Comenzar a publicar videos personales.</li>
            <li>Trabajar desde un lugar público.</li>
            <li>Iniciar nuevas conversaciones.</li>
            <li>Probar un nuevo método de promoción.</li>
          </ul>
        </div>

        <p class="fm-paragraph">
          Elige una actividad que represente
          un paso adelante con respecto
          a tus hábitos actuales.
        </p>

        <div class="fm-note">
          <strong>✍️ Ejercicio práctico</strong>

          <p>
            Completa estas cuatro frases:
          </p>

          <ul>
            <li>La acción que nunca he realizado es...</li>
            <li>Hasta ahora no la he realizado porque...</li>
            <li>Para comenzar necesito...</li>
            <li>La realizaré antes de...</li>
          </ul>

          <p>
            Escribe esta acción en letras grandes
            e inclúyela en tu Vision Board.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 9 -->

    <details class="fm-sales-module">
      <summary>09 · El plan de acción diario</summary>

      <div class="fm-sales-body">

        <h4>La propuesta de los 30 minutos al día</h4>

        <p class="fm-paragraph">
          La formación propone una rutina diaria
          con un número reducido de actividades
          para favorecer la constancia,
          incluso cuando disponemos de poco tiempo.
        </p>

        <div class="fm-sales-example">
          <strong>📋 Actividades diarias</strong>

          <div style="overflow-x:auto;margin-top:12px;">
            <table style="width:100%;border-collapse:collapse;">
              <thead style="background:#edf7f9;">
                <tr>
                  <th style="padding:10px;text-align:left;">
                    Acción
                  </th>
                  <th>Objetivo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="padding:10px;">Nuevas invitaciones</td>
                  <td style="text-align:center;">3</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Presentaciones</td>
                  <td style="text-align:center;">1</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Cierres</td>
                  <td style="text-align:center;">1</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Seguimientos</td>
                  <td style="text-align:center;">2</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Invitaciones a Travel Party</td>
                  <td style="text-align:center;">2</td>
                </tr>
                <tr>
                  <td style="padding:10px;">Nueva acción personal</td>
                  <td style="text-align:center;">Por definir</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p class="fm-paragraph">
          Las presentaciones también pueden ser
          aquellas organizadas por el equipo.
          El cierre debería organizarse
          preferiblemente dentro de las 24 a 48 horas
          posteriores a la presentación.
        </p>

        <h4>Organiza tu tiempo</h4>

        <ul>
          <li>10 minutos por la mañana.</li>
          <li>10 minutos por la tarde.</li>
          <li>10 minutos por la noche.</li>
        </ul>

        <p class="fm-paragraph">
          También puedes concentrar las actividades
          en un solo momento del día.
          Los treinta minutos representan
          una propuesta de organización:
          algunas presentaciones y conversaciones
          pueden requerir más tiempo.
        </p>

        <h4>Tabla de seguimiento diario</h4>

        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;
                        text-align:center;font-size:12px;">
            <thead style="background:#edf7f9;">
              <tr>
                <th style="padding:10px;">Acción</th>
                <th>L</th>
                <th>M</th>
                <th>Mi</th>
                <th>J</th>
                <th>V</th>
                <th>S</th>
                <th>D</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding:10px;">Invitaciones</td>
                <td>□</td><td>□</td><td>□</td>
                <td>□</td><td>□</td><td>□</td><td>□</td>
              </tr>
              <tr>
                <td style="padding:10px;">Presentaciones</td>
                <td>□</td><td>□</td><td>□</td>
                <td>□</td><td>□</td><td>□</td><td>□</td>
              </tr>
              <tr>
                <td style="padding:10px;">Cierres</td>
                <td>□</td><td>□</td><td>□</td>
                <td>□</td><td>□</td><td>□</td><td>□</td>
              </tr>
              <tr>
                <td style="padding:10px;">Seguimientos</td>
                <td>□</td><td>□</td><td>□</td>
                <td>□</td><td>□</td><td>□</td><td>□</td>
              </tr>
              <tr>
                <td style="padding:10px;">Travel Party</td>
                <td>□</td><td>□</td><td>□</td>
                <td>□</td><td>□</td><td>□</td><td>□</td>
              </tr>
              <tr>
                <td style="padding:10px;">Nueva acción</td>
                <td>□</td><td>□</td><td>□</td>
                <td>□</td><td>□</td><td>□</td><td>□</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="fm-note">
          <strong>🎯 La constancia antes que la cantidad</strong>
          <p>
            Es preferible elegir pocas acciones
            y realizarlas de manera constante,
            en lugar de programar demasiadas
            actividades y no completar ninguna.
          </p>
        </div>

        <p class="fm-paragraph">
          <a href="#formazione-invito-closing">
            🤝 Profundiza con la formación
            De la invitación al cierre
          </a>
        </p>

      </div>
    </details>

    <!-- MÓDULO 10 -->

    <details class="fm-sales-module">
      <summary>10 · Tareas prácticas y evaluación final</summary>

      <div class="fm-sales-body">

        <h4>📝 Las siete tareas de la formación</h4>

        <div class="fm-sales-example">
          <strong>01 · Vision Board</strong>
          <p>
            Crea o perfecciona tu Vision Board
            siguiendo las indicaciones de Martina.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>02 · Objetivo a corto plazo</strong>
          <p>
            Define el rango que deseas alcanzar,
            la fecha límite y los puntos necesarios.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>03 · Objetivo anual</strong>
          <p>
            Define el resultado que deseas
            alcanzar en un plazo de doce meses.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>04 · Tabla semanal</strong>
          <p>
            Prepara una tabla para hacer seguimiento
            a los puntos, las inscripciones
            y los avances del equipo.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>05 · Calendario de redes sociales</strong>
          <p>
            Organiza los contenidos que vas
            a publicar durante la semana.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>06 · Nueva acción</strong>
          <p>
            Identifica una actividad que nunca
            hayas realizado e inclúyela
            en tu Vision Board.
          </p>
        </div>

        <div class="fm-sales-example">
          <strong>07 · Tabla de acciones diarias</strong>
          <p>
            Organiza y haz seguimiento a tus
            invitaciones, presentaciones, cierres,
            seguimientos y demás actividades.
          </p>
        </div>

        <div class="fm-note">
          <strong>📸 Comparte tu trabajo</strong>
          <p>
            Organiza tu espacio de trabajo
            con tu Vision Board y tus tablas.
            Comparte tu trabajo con tu patrocinador
            o con el grupo del equipo,
            respetando la privacidad
            de tus objetivos personales.
          </p>
        </div>

        <h4>🧠 Evalúa tus conocimientos</h4>

        <div class="fm-sales-quiz">
          <strong>Pregunta 1</strong>
          <p>¿Cuál es el propósito del Vision Board?</p>

          <details>
            <summary>Mostrar respuesta</summary>
            <p>
              Mantener visibles nuestros objetivos,
              recordar nuestras motivaciones personales
              y darle una dirección a nuestras acciones.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Pregunta 2</strong>
          <p>¿Es obligatorio utilizar las ocho áreas?</p>

          <details>
            <summary>Mostrar respuesta</summary>
            <p>
              No. Podemos enfocarnos en las áreas
              que representan nuestras prioridades
              actuales.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Pregunta 3</strong>
          <p>¿En qué consiste la planificación inversa?</p>

          <details>
            <summary>Mostrar respuesta</summary>
            <p>
              Consiste en comenzar por el objetivo
              final e identificar hacia atrás
              todos los pasos necesarios
              para alcanzarlo.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Pregunta 4</strong>
          <p>
            Si nos faltan 48 puntos y tenemos
            8 semanas, ¿cuál será nuestro
            objetivo semanal?
          </p>

          <details>
            <summary>Mostrar respuesta</summary>
            <p>
              48 dividido entre 8 = 6 puntos
              por semana, considerando también
              los demás requisitos del rango.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Pregunta 5</strong>
          <p>
            ¿Una inscripción por cada diez
            presentaciones es un resultado garantizado?
          </p>

          <details>
            <summary>Mostrar respuesta</summary>
            <p>
              No. Es una estimación utilizada
              para planificar las actividades.
              Los resultados reales pueden variar.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Pregunta 6</strong>
          <p>
            ¿Qué debemos hacer si durante varias
            semanas no alcanzamos nuestro objetivo?
          </p>

          <details>
            <summary>Mostrar respuesta</summary>
            <p>
              Analizar las acciones realizadas,
              identificar las dificultades
              y modificar la estrategia.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Pregunta 7</strong>
          <p>
            ¿Cuáles son las dos direcciones
            principales de nuestra actividad?
          </p>

          <details>
            <summary>Mostrar respuesta</summary>
            <p>
              Dar a conocer la plataforma
              a los potenciales clientes
              y presentar la oportunidad
              a los potenciales Lifestyle Ambassadors.
            </p>
          </details>
        </div>

        <div class="fm-sales-quiz">
          <strong>Pregunta 8</strong>
          <p>
            ¿Es suficiente crear un Vision Board
            para alcanzar nuestros objetivos?
          </p>

          <details>
            <summary>Mostrar respuesta</summary>
            <p>
              No. El Vision Board nos indica
              la dirección, pero son las acciones,
              la constancia y el seguimiento
              los que construyen el camino.
            </p>
          </details>
        </div>

      </div>
    </details>

    <!-- CONCLUSIÓN -->

    <div class="fm-final">

      <h3>🎓 ¡Has completado la formación!</h3>

      <p>
        El Vision Board representa
        la dirección que deseas darle a tu vida.
        Los objetivos definen las etapas
        de tu camino.
        Las acciones diarias te permiten
        avanzar de manera concreta.
        <br><br>
        No te limites a visualizar
        el futuro que deseas.
        Comienza a construirlo, un día a la vez.
      </p>

    </div>

    <p class="fm-paragraph">
      <strong>Fuente:</strong>
      formación interna Vision Board y Objetivos
      del 27 de agosto de 2026,
      a cargo de Martina y Nicole.
      Contenidos extraídos de la transcripción original.
      Tablas, ejemplos y ejercicios adaptados
      con fines educativos.
    </p>

    <div class="fm-top">
      <a href="#formazione-vision-board">
        ↑ Volver al inicio del curso
      </a>
    </div>

  </div>

</article>

<!-- FIN FORMACIÓN 06 -->

<!-- =====================================================
     FORMACIÓN 07 – LA PLATAFORMA TRAVEL ADVANTAGE
====================================================== -->

<article class="fm-course" id="formazione-piattaforma">

  <div class="fm-course-header">
    <span class="fm-category">
      FORMACIÓN 07 · CONOCIMIENTO DEL PRODUCTO
    </span>

    <h3>🌍 La plataforma Travel Advantage</h3>

    <p>
      Aprende a conocer y utilizar todas las funcionalidades
      de la plataforma para organizar tus viajes
      y presentar correctamente los servicios
      a tus potenciales clientes.
    </p>
  </div>

  <div class="fm-course-inner">

    <p class="fm-paragraph">
      <strong>En esta formación</strong> Angelo Durante
      nos acompaña a descubrir la plataforma Travel Advantage,
      explicando las diferencias entre sus distintas secciones,
      mostrando ejemplos prácticos de búsqueda
      y compartiendo consejos útiles para aprovechar
      al máximo los servicios disponibles.
    </p>

    <div class="fm-video">
      <iframe
        src="https://www.youtube-nocookie.com/embed/z3WaHDYX77c?rel=0"
        title="Formación sobre la plataforma Travel Advantage"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write;
               encrypted-media; gyroscope; picture-in-picture;
               web-share"
        allowfullscreen>
      </iframe>
    </div>

    <div class="fm-note">
      <strong>🎓 Objetivo de la formación</strong>
      <p>
        Conocer el producto es fundamental.
        Antes de presentar la plataforma a otra persona,
        debes aprender a utilizarla, conocer sus funcionalidades
        y comprender qué servicios pueden responder
        a las diferentes necesidades de viaje.
      </p>
      <p>
        Te recomendamos seguir el video con la plataforma
        abierta, realizando directamente las búsquedas
        y los ejercicios que se muestran durante la formación.
      </p>
    </div>

    <!-- MÓDULO 1 -->

    <details class="fm-sales-module">
      <summary>
        1️⃣ Conocer las secciones de la plataforma
      </summary>

      <div class="fm-sales-body">

        <p>
          Travel Advantage ofrece diferentes servicios.
          Es importante comprender las características
          de cada sección para saber dónde realizar
          una determinada búsqueda.
        </p>

        <ul>
          <li>
            <strong>Hoteles:</strong> hoteles, resorts,
            bed and breakfast y otros tipos de alojamiento.
          </li>
          <li>
            <strong>Life Experiences:</strong> experiencias
            de viaje reservadas para los miembros
            que tienen acceso a ellas.
          </li>
          <li>
            <strong>Villas:</strong> villas, departamentos
            y alojamientos independientes.
          </li>
          <li>
            <strong>Vuelos:</strong> conexiones aéreas
            nacionales e internacionales.
          </li>
          <li>
            <strong>Cruceros:</strong> itinerarios ofrecidos
            por diferentes compañías de cruceros.
          </li>
          <li>
            <strong>Autos:</strong> alquiler de vehículos.
          </li>
          <li>
            <strong>Lifestyle Mall:</strong> centro comercial
            en línea con productos de diferentes categorías.
          </li>
          <li>
            <strong>Traslados:</strong> servicios de transporte
            con conductor de un lugar a otro.
          </li>
          <li>
            <strong>Escapadas:</strong> ofertas y estadías
            con modalidades y servicios especiales.
          </li>
          <li>
            <strong>Transporte terrestre:</strong> principalmente
            autobuses y trenes.
          </li>
          <li>
            <strong>Actividades:</strong> excursiones, atracciones,
            tours, servicios aeroportuarios y otras experiencias.
          </li>
          <li>
            <strong>Estadías:</strong> departamentos
            y otras opciones de alojamiento.
          </li>
          <li>
            <strong>Eventos:</strong> búsqueda de entradas
            para los eventos disponibles.
          </li>
          <li>
            <strong>Travel Club:</strong> ofertas exclusivas
            para los miembros habilitados, con posibilidades
            especiales de utilizar los puntos de lealtad.
          </li>
        </ul>

        <div class="fm-warning">
          <strong>⚠️ Atención a la clasificación</strong>
          <p>
            La categoría de un alojamiento también depende
            de cómo haya sido registrado por su propietario
            o proveedor.
          </p>
          <p>
            Por este motivo, un mismo tipo de alojamiento
            podría aparecer en diferentes secciones.
            Por ejemplo, no todos los alojamientos disponibles
            en la sección Villas son necesariamente
            villas de lujo.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 2 -->

    <details class="fm-sales-module">
      <summary>
        2️⃣ Hoteles, estadías, villas y escapadas
      </summary>

      <div class="fm-sales-body">

        <p>
          Cuando busques alojamiento, no te limites
          necesariamente a una sola sección.
          Un mismo establecimiento podría estar disponible
          con diferentes condiciones.
        </p>

        <h4>🏨 Hoteles</h4>

        <p>
          Es la sección principal para buscar hoteles
          y otros establecimientos de alojamiento.
          Revisa siempre las características de la habitación,
          el régimen de alimentación incluido
          y las condiciones de la reserva.
        </p>

        <h4>🏡 Estadías y villas</h4>

        <p>
          Son especialmente útiles cuando buscas
          departamentos, viviendas independientes
          o alojamientos para familias y grupos.
        </p>

        <h4>🌴 Escapadas</h4>

        <p>
          Esta sección incluye ofertas pensadas
          principalmente para estadías de descanso,
          fines de semana y vacaciones
          con modalidades especiales.
        </p>

        <p>
          Algunas ofertas pueden incluir servicios
          todo incluido, acceso al spa, masajes
          u otros servicios adicionales.
        </p>

        <p>
          Las anteriores ofertas relámpago
          se han integrado en la sección Escapadas,
          tal como se explica durante la formación.
        </p>

        <div class="fm-sales-example">
          <strong>💡 Ejemplo práctico</strong>
          <p>
            Un resort podría estar disponible
            en la sección Hoteles con alojamiento y desayuno,
            mientras que en la sección Escapadas
            podría ofrecer un fin de semana
            con todo incluido y acceso al spa.
          </p>
          <p>
            No compares únicamente el precio:
            verifica también todos los servicios incluidos.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 3 -->

    <details class="fm-sales-module">
      <summary>
        3️⃣ Cómo buscar y reservar vuelos
      </summary>

      <div class="fm-sales-body">

        <p>
          Durante la formación, Angelo muestra
          cómo realizar diferentes búsquedas de vuelos
          e identificar las combinaciones más convenientes.
        </p>

        <h4>✈️ ¿Ida y vuelta o vuelos por separado?</h4>

        <p>
          No des por hecho que comprar los vuelos
          de ida y vuelta juntos sea siempre
          la opción más económica.
        </p>

        <ul>
          <li>Busca el vuelo de ida y vuelta.</li>
          <li>Realiza una búsqueda únicamente de ida.</li>
          <li>Realiza una búsqueda únicamente de regreso.</li>
          <li>Compara el costo total.</li>
          <li>Verifica el equipaje y las condiciones de las tarifas.</li>
          <li>
            Revisa los posibles créditos de viaje que puedes obtener
            y los puntos de lealtad que puedes utilizar.
          </li>
        </ul>

        <div class="fm-sales-example">
          <strong>💡 Ejemplo práctico</strong>
          <p>
            Una reserva de ida y vuelta
            podría costar 400 €.
          </p>
          <p>
            Al buscar los vuelos por separado,
            podrías encontrar la ida por 180 €
            y el regreso por 170 €.
          </p>
          <p>
            En este ejemplo, el costo total sería de 350 €,
            con un ahorro de 50 €, bajo las mismas condiciones.
          </p>
        </div>

        <h4>🧳 Equipaje y servicios adicionales</h4>

        <p>
          Cada aerolínea aplica diferentes condiciones.
          Verifica siempre qué equipaje está incluido
          en la tarifa seleccionada.
        </p>

        <p>
          Para agregar equipaje u otros servicios
          que no estén disponibles durante la reserva
          en la plataforma, podría ser necesario
          contactar directamente a la aerolínea.
        </p>

        <div class="fm-warning">
          <strong>⚠️ Antes de comprar</strong>
          <ul>
            <li>Revisa los aeropuertos de salida y llegada.</li>
            <li>Verifica los horarios y las posibles escalas.</li>
            <li>Revisa el equipaje incluido.</li>
            <li>Lee las condiciones de cambios y cancelaciones.</li>
            <li>
              Considera los riesgos de realizar reservas
              por separado, especialmente cuando existen conexiones.
            </li>
          </ul>
        </div>

      </div>
    </details>

    <!-- MÓDULO 4 -->

    <details class="fm-sales-module">
      <summary>
        4️⃣ Viajeros, invitados y proceso de reserva
      </summary>

      <div class="fm-sales-body">

        <p>
          Una de las diferencias importantes que debemos
          comprender es la que existe entre los viajeros
          asociados a la membresía y los invitados ocasionales.
        </p>

        <h4>👤 Viajeros</h4>

        <p>
          Son las personas asociadas a la cuenta,
          según las condiciones establecidas
          para cada tipo de membresía.
        </p>

        <p>
          Durante la formación se indican las siguientes cantidades:
        </p>

        <ul>
          <li><strong>VIP:</strong> 2 viajeros en total.</li>
          <li><strong>Elite:</strong> 5 viajeros en total.</li>
          <li><strong>Turbo:</strong> 5 viajeros en total.</li>
        </ul>

        <h4>👥 Invitados ocasionales</h4>

        <p>
          Son las personas que acompañan a un viajero
          en una determinada reserva, sin estar
          necesariamente asociadas de manera permanente
          a la cuenta.
        </p>

        <p>
          Las posibilidades de reserva y la cantidad
          de invitados permitidos dependen del servicio
          y de las condiciones de la membresía.
        </p>

        <h4>📝 Completar los datos</h4>

        <ul>
          <li>Nombres y apellidos correctos.</li>
          <li>Datos que coincidan con los documentos de viaje.</li>
          <li>Nacionalidad e información solicitada.</li>
          <li>Datos de contacto.</li>
          <li>Información adicional, cuando sea necesaria.</li>
        </ul>

        <h4>🛡️ Seguros</h4>

        <p>
          Durante el proceso de pago pueden estar disponibles
          diferentes opciones de seguros y protecciones
          relacionadas con la cancelación.
        </p>

        <p>
          Antes de seleccionarlas, consulta los documentos
          con los términos y condiciones para comprender
          qué está cubierto, cuáles son las exclusiones
          y cuándo es posible obtener un reembolso.
        </p>

        <div class="fm-warning">
          <strong>⚠️ No confundas las coberturas</strong>
          <p>
            Un seguro médico de viaje y una protección
            por cancelación no son necesariamente lo mismo.
            Verifica siempre las condiciones específicas.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 5 -->

    <details class="fm-sales-module">
      <summary>
        5️⃣ Actividades, excursiones y tours organizados
      </summary>

      <div class="fm-sales-body">

        <p>
          La sección Actividades es una de las más versátiles
          de la plataforma.
          No contiene únicamente excursiones de pocas horas,
          sino también experiencias e itinerarios de varios días.
        </p>

        <h4>🎟️ ¿Qué podemos encontrar?</h4>

        <ul>
          <li>Entradas para atracciones turísticas.</li>
          <li>Visitas guiadas.</li>
          <li>Excursiones de un día.</li>
          <li>Tours gastronómicos.</li>
          <li>Actividades acuáticas.</li>
          <li>Tours organizados de varios días.</li>
          <li>Salas VIP en aeropuertos.</li>
          <li>Tarjetas SIM y otros servicios para viajeros.</li>
        </ul>

        <h4>🔎 Utilizar los filtros</h4>

        <p>
          Puedes ajustar la búsqueda según la duración,
          la categoría, los lugares de interés
          y las demás características disponibles.
        </p>

        <h4>📞 Contactar directamente al organizador</h4>

        <p>
          Una funcionalidad especialmente útil
          es la posibilidad de consultar la información
          del operador responsable de la actividad.
        </p>

        <p>
          Cuando los datos de contacto estén disponibles,
          puedes comunicarte con el organizador
          antes de realizar la reserva
          para resolver posibles dudas.
        </p>

        <div class="fm-sales-example">
          <strong>💡 Ejemplo práctico: tour en Vietnam</strong>
          <p>
            Durante la formación se muestra un tour
            organizado de siete días en Vietnam,
            que incluye también vuelos internos.
          </p>
          <p>
            Esto demuestra que en la sección Actividades
            es posible encontrar itinerarios completos,
            no solamente excursiones individuales.
          </p>
          <p>
            Verifica siempre qué transportes, alojamientos,
            comidas y servicios están realmente incluidos
            y cuáles deben contratarse por separado.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 6 -->

    <details class="fm-sales-module">
      <summary>
        6️⃣ Traslados, alquiler de autos y cruceros
      </summary>

      <div class="fm-sales-body">

        <h4>🚐 Traslados</h4>

        <p>
          La sección Traslados permite buscar servicios
          de transporte con conductor,
          por ejemplo, desde un aeropuerto hasta un hotel.
        </p>

        <ul>
          <li>Selecciona el punto de partida.</li>
          <li>Selecciona el destino.</li>
          <li>Indica la fecha y el número de pasajeros.</li>
          <li>Selecciona el tipo de vehículo.</li>
          <li>Compara las opciones disponibles.</li>
        </ul>

        <p>
          Durante la formación también se muestra
          la posibilidad de iniciar varias búsquedas
          de traslados y consultar posteriormente
          sus resultados.
        </p>

        <h4>🚗 Alquiler de autos</h4>

        <p>
          Antes de reservar un vehículo,
          revisa cuidadosamente las condiciones del proveedor,
          especialmente los requisitos relacionados
          con la tarjeta de crédito, el depósito y los seguros.
        </p>

        <h4>🚢 Cruceros</h4>

        <p>
          La plataforma ofrece cruceros
          de diferentes compañías de navegación.
        </p>

        <p>
          Angelo explica que las nuevas alianzas comerciales
          pueden mejorar las condiciones económicas ofrecidas,
          incluso para compañías que ya estaban presentes
          en la plataforma.
        </p>

        <div class="fm-note">
          <strong>📌 Recuerda</strong>
          <p>
            La sección Cruceros requiere conocimientos
            específicos sobre tarifas, camarotes
            y condiciones de las compañías.
            En esta formación se presenta esta sección,
            pero no se profundiza en todos sus detalles.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 7 -->

    <details class="fm-sales-module">
      <summary>
        7️⃣ Inteligencia artificial y Smart Finder
      </summary>

      <div class="fm-sales-body">

        <p>
          Travel Advantage pone a disposición herramientas
          que pueden facilitar la búsqueda
          y la organización de los viajes.
        </p>

        <h4>🤖 Organización del viaje con inteligencia artificial</h4>

        <p>
          A través de la herramienta de inteligencia artificial
          puedes indicar tus preferencias de viaje
          y obtener una propuesta personalizada.
        </p>

        <ul>
          <li>Destino.</li>
          <li>Presupuesto disponible.</li>
          <li>Número de viajeros.</li>
          <li>Preferencias de viaje.</li>
          <li>Características deseadas.</li>
        </ul>

        <p>
          La plataforma genera una propuesta
          que puedes modificar posteriormente,
          seleccionando otros hoteles
          o alternativas disponibles.
        </p>

        <h4>🔍 Smart Finder</h4>

        <p>
          Smart Finder es especialmente útil
          cuando conoces el destino,
          pero tienes flexibilidad con las fechas.
        </p>

        <p>
          Te permite identificar alojamientos
          y períodos potencialmente más convenientes
          según tus necesidades.
        </p>

        <div class="fm-sales-example">
          <strong>💡 Ejemplo práctico</strong>
          <p>
            Una persona desea pasar unos días en París,
            pero todavía no ha elegido las fechas.
          </p>
          <p>
            En lugar de realizar numerosas búsquedas
            manualmente, puede utilizar Smart Finder
            para identificar un período más conveniente.
          </p>
        </div>

        <div class="fm-warning">
          <strong>⚠️ Importante</strong>
          <p>
            Una propuesta generada por inteligencia artificial
            no equivale necesariamente
            a un único paquete turístico.
          </p>
          <p>
            Revisa siempre las condiciones
            de cada servicio antes de realizar la compra.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 8 -->

    <details class="fm-sales-module">
      <summary>
        8️⃣ Life Experiences y vacaciones anuales
      </summary>

      <div class="fm-sales-body">

        <p>
          Las Life Experiences son experiencias de viaje
          destinadas a los miembros que cumplen
          con los requisitos de acceso.
        </p>

        <p>
          Durante la formación se explica cómo identificar
          las experiencias en las que es posible utilizar
          íntegramente los puntos de lealtad,
          según las condiciones establecidas.
        </p>

        <h4>🔓 Loyalty Unlock</h4>

        <p>
          Mediante los filtros correspondientes
          y el símbolo del candado, puedes identificar
          las experiencias asociadas a esta funcionalidad.
        </p>

        <p>
          Las experiencias elegibles pueden incluir
          diferentes tipos de viajes, entre ellos
          experiencias clásicas, temáticas,
          deluxe y cruceros.
        </p>

        <h4>📅 El ciclo de 12 meses</h4>

        <p>
          Tal como explica Angelo, este beneficio
          está vinculado a un ciclo de 12 meses
          y no solamente a la cantidad
          de puntos de lealtad acumulados.
        </p>

        <div class="fm-sales-example">
          <strong>💡 Ejemplo práctico</strong>
          <p>
            Tener 2.000 puntos de lealtad disponibles
            no significa que puedas reservar automáticamente
            cuatro experiencias de 500 puntos cada una.
          </p>
          <p>
            También es necesario respetar las condiciones
            y los ciclos de utilización del beneficio.
          </p>
        </div>

        <h4>⏳ Continuidad de la membresía</h4>

        <p>
          Durante la formación se explica
          que el conteo de los meses puede reiniciarse
          en caso de suspensión de la cuenta:
        </p>

        <ul>
          <li>30 días consecutivos de suspensión.</li>
          <li>90 días acumulados de suspensión en un año.</li>
        </ul>

        <div class="fm-warning">
          <strong>⚠️ Verifica siempre el reglamento</strong>
          <p>
            Las condiciones explicadas corresponden
            a la fecha de la formación.
            Antes de reservar o presentar el beneficio,
            verifica los requisitos actualizados,
            la disponibilidad y los posibles costos no incluidos.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 9 -->

    <details class="fm-sales-module">
      <summary>
        9️⃣ La garantía del mejor precio del 150%
      </summary>

      <div class="fm-sales-body">

        <p>
          Una de las funcionalidades que se explica
          en profundidad durante la formación
          es la garantía del mejor precio.
        </p>

        <p>
          Según las condiciones presentadas,
          si encuentras un hotel a un precio inferior
          en otra plataforma elegible,
          puedes presentar una solicitud de verificación.
        </p>

        <p>
          Si la solicitud es aprobada,
          puedes recibir el 150% de la diferencia
          en forma de créditos de viaje.
        </p>

        <h4>📋 Cómo presentar la solicitud</h4>

        <ol>
          <li>
            Identifica el mismo alojamiento
            en Travel Advantage y en otra plataforma.
          </li>
          <li>
            Verifica que todas las condiciones
            sean equivalentes.
          </li>
          <li>
            Comprueba que la oferta de la otra plataforma
            esté realmente disponible.
          </li>
          <li>
            Realiza la reserva en Travel Advantage.
          </li>
          <li>
            Guarda el enlace y las capturas de pantalla
            de la oferta de la otra plataforma.
          </li>
          <li>
            Envía la solicitud dentro de las 24 horas,
            según las condiciones explicadas en el video.
          </li>
          <li>
            Espera la verificación del equipo de soporte.
          </li>
        </ol>

        <div class="fm-sales-example">
          <strong>💡 Ejemplo de cálculo</strong>
          <ul>
            <li>Travel Advantage: 500 €.</li>
            <li>Otra plataforma: 400 €.</li>
            <li>Diferencia: 100 €.</li>
            <li>150% de la diferencia: 150 €.</li>
          </ul>
          <p>
            En caso de aprobación, el beneficio
            correspondería a un valor de 150 €
            en créditos de viaje, no a un reembolso
            en dinero a la tarjeta utilizada para el pago.
          </p>
        </div>

        <h4>🔎 ¿Qué condiciones deben coincidir?</h4>

        <ul>
          <li>El establecimiento.</li>
          <li>Las fechas de la estadía.</li>
          <li>El número de huéspedes.</li>
          <li>El tipo de habitación.</li>
          <li>La configuración de las camas.</li>
          <li>El régimen de alimentación incluido.</li>
          <li>Las condiciones de cancelación.</li>
          <li>Los impuestos y posibles costos adicionales.</li>
        </ul>

        <div class="fm-warning">
          <strong>⚠️ Errores que debes evitar</strong>
          <ul>
            <li>
              Comparar ofertas con condiciones diferentes.
            </li>
            <li>
              Utilizar precios exclusivos de programas
              de fidelización o promociones no elegibles.
            </li>
            <li>
              Utilizar la página web oficial del hotel
              como referencia para la solicitud.
            </li>
            <li>
              Presentar ofertas que ya no están disponibles.
            </li>
            <li>
              Superar el plazo establecido
              para enviar la solicitud.
            </li>
          </ul>
          <p>
            Consulta siempre las condiciones oficiales
            de la garantía antes de realizar una reserva
            con el objetivo de solicitar este beneficio.
          </p>
        </div>

        <h4>🚨 Atención a la última habitación disponible</h4>

        <p>
          Durante la formación se comparte un caso
          en el que la solicitud no fue aceptada
          porque la oferta de la otra plataforma
          ya no estaba disponible al momento de la verificación.
        </p>

        <p>
          Una captura de pantalla no garantiza
          automáticamente la aprobación de la solicitud.
          El equipo de soporte debe poder verificar
          la disponibilidad real de la oferta.
        </p>

      </div>
    </details>

    <!-- MÓDULO 10 -->

    <details class="fm-sales-module">
      <summary>
        🔟 Cómo realizar comparaciones correctas
      </summary>

      <div class="fm-sales-body">

        <p>
          Saber realizar una comparación correcta
          es fundamental tanto para tus propios viajes
          como para presentar la plataforma
          a un potencial cliente.
        </p>

        <h4>💻 Computadoras y dispositivos móviles</h4>

        <p>
          Algunas plataformas pueden mostrar
          precios diferentes según el dispositivo utilizado.
        </p>

        <p>
          Por eso, puede ser útil verificar las ofertas
          tanto desde una computadora
          como desde un teléfono celular.
        </p>

        <h4>💰 Precio final</h4>

        <p>
          No compares únicamente el primer precio
          que aparece en los resultados de búsqueda.
        </p>

        <p>
          Revisa el costo total de la reserva,
          incluyendo impuestos, suplementos
          y posibles cargos obligatorios.
        </p>

        <h4>🛏️ Características de la habitación</h4>

        <p>
          Dos habitaciones con nombres similares
          no son necesariamente idénticas.
        </p>

        <ul>
          <li>Cama matrimonial o camas individuales.</li>
          <li>Habitación estándar o superior.</li>
          <li>Vista y ubicación de la habitación.</li>
          <li>Número de personas permitido.</li>
          <li>Régimen de alimentación incluido.</li>
          <li>Condiciones de cancelación.</li>
        </ul>

        <div class="fm-sales-example">
          <strong>💡 Ejemplo práctico</strong>
          <p>
            Una habitación de 300 € no es necesariamente
            más conveniente que una de 350 €
            si la primera no incluye desayuno
            o no es reembolsable.
          </p>
          <p>
            Una comparación debe tener en cuenta
            el valor total del servicio.
          </p>
        </div>

        <div class="fm-note">
          <strong>🎯 Regla fundamental</strong>
          <p>
            Mismo establecimiento, mismas fechas,
            mismos huéspedes, misma habitación,
            mismas condiciones y precio final.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 11 -->

    <details class="fm-sales-module">
      <summary>
        1️⃣1️⃣ Proveedores, comprobantes y soporte
      </summary>

      <div class="fm-sales-body">

        <p>
          Travel Advantage funciona como una plataforma
          de distribución de servicios turísticos,
          mediante acuerdos con diferentes proveedores.
        </p>

        <p>
          No es directamente el propietario de los hoteles,
          la aerolínea ni el organizador
          de todas las actividades disponibles en la plataforma.
        </p>

        <h4>📄 El comprobante de reserva o voucher</h4>

        <p>
          Después de realizar una reserva,
          consulta el voucher que has recibido.
        </p>

        <p>
          En este documento puedes encontrar información
          relacionada con la reserva
          y con el proveedor que gestiona el servicio.
        </p>

        <div class="fm-sales-example">
          <strong>💡 Ejemplo práctico</strong>
          <p>
            Si contactas a un hotel para verificar tu reserva,
            es posible que el nombre Travel Advantage
            no aparezca en su sistema.
          </p>
          <p>
            La reserva podría estar registrada
            a través del proveedor indicado en el voucher.
          </p>
          <p>
            Por este motivo, es importante tener a mano
            las referencias correctas de la reserva.
          </p>
        </div>

        <h4>🤝 Soporte y atención al cliente</h4>

        <p>
          En caso de dudas o problemas,
          utiliza los canales de soporte disponibles
          y conserva toda la documentación
          relacionada con la reserva.
        </p>

        <div class="fm-warning">
          <strong>⚠️ No prometas soluciones garantizadas</strong>
          <p>
            En caso de cancelación, sobreventa de habitaciones
            u otros problemas, las soluciones disponibles
            dependen de las circunstancias,
            del proveedor y de las condiciones aplicables.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 12 -->

    <details class="fm-sales-module">
      <summary>
        1️⃣2️⃣ Cómo responder a las preguntas de los clientes
      </summary>

      <div class="fm-sales-body">

        <h4>❓ ¿Por qué los precios pueden ser más bajos?</h4>

        <p>
          Durante la formación, Angelo explica
          cómo funcionan los acuerdos comerciales
          con los proveedores y el modelo de distribución
          mediante el marketing relacional.
        </p>

        <p>
          Este modelo puede permitir condiciones económicas
          diferentes a las de las plataformas tradicionales
          de reservas.
        </p>

        <div class="fm-sales-example">
          <strong>💡 Ejemplo ilustrativo</strong>
          <p>
            Un proveedor ofrece una habitación por 70 €.
            Una plataforma podría venderla por 100 €,
            mientras que otra podría ofrecerla por 75 €.
          </p>
          <p>
            El precio final puede variar según
            los acuerdos comerciales y los márgenes
            aplicados por los diferentes intermediarios.
          </p>
        </div>

        <h4>❓ ¿Cómo genera ingresos la empresa?</h4>

        <p>
          Durante la formación se explican
          diferentes componentes del modelo comercial:
        </p>

        <ul>
          <li>Las membresías de los usuarios.</li>
          <li>Las cuotas de activación establecidas.</li>
          <li>Los acuerdos con los proveedores.</li>
          <li>Los márgenes comerciales sobre los servicios.</li>
        </ul>

        <p>
          Los puntos de lealtad y los créditos de viaje
          representan beneficios que pueden utilizarse
          según las condiciones de la plataforma,
          no dinero que pueda retirarse directamente.
        </p>

        <h4>❓ ¿Y si el hotel me ofrece el mismo precio?</h4>

        <p>
          Puede suceder que un establecimiento
          decida ofrecer directamente un precio similar
          al que encontramos en Travel Advantage.
        </p>

        <p>
          En este caso, no debemos insistir
          ni intentar convencer a la persona a toda costa.
        </p>

        <p>
          Podemos explicar que, además del precio,
          la plataforma ofrece otros servicios y beneficios,
          como los créditos de viaje que eventualmente
          se pueden obtener y el acceso al soporte
          para las reservas.
        </p>

        <h4>🎟️ Utilizar el Guest Pass</h4>

        <p>
          Cuando una persona desea probar la plataforma
          sin adquirir inmediatamente una membresía,
          podemos evaluar la posibilidad
          de ofrecerle un Guest Pass.
        </p>

        <p>
          El Guest Pass permite experimentar el servicio
          según los límites y las condiciones
          de uso establecidos.
        </p>

        <div class="fm-note">
          <strong>🤝 Nuestro enfoque</strong>
          <p>
            Nuestro objetivo es dar a conocer
            el valor de la plataforma,
            ofrecer información correcta
            y permitir que cada persona elija libremente
            la opción que mejor se adapte a sus necesidades.
          </p>
        </div>

      </div>
    </details>

    <!-- MÓDULO 13 -->

    <details class="fm-sales-module">
      <summary>
        1️⃣3️⃣ Ejercicios prácticos
      </summary>

      <div class="fm-sales-body">

        <p>
          Ver la formación no es suficiente.
          Para adquirir seguridad, debes utilizar
          personalmente la plataforma.
        </p>

        <p>
          Completa estos ejercicios antes de presentar
          los servicios a un potencial cliente.
        </p>

        <div class="fm-sales-quiz">

          <p>
            <label>
              <input type="checkbox">
              Busca un hotel y compáralo con otra plataforma
              bajo las mismas condiciones.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Busca un departamento en las secciones
              Hoteles, Villas y Estadías.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Explora la sección Escapadas
              e identifica una oferta con servicios adicionales.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Compara un vuelo de ida y vuelta
              con dos vuelos comprados por separado.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Busca un tour organizado de varios días
              en la sección Actividades.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Identifica los datos de contacto
              de un operador de actividades.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Realiza una búsqueda de traslado
              desde un aeropuerto hasta un hotel.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Genera una propuesta de viaje
              utilizando la inteligencia artificial.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Utiliza Smart Finder
              para buscar un período conveniente.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Explora las Life Experiences
              e identifica las ofertas Loyalty Unlock.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Lee las condiciones oficiales
              de la garantía del mejor precio del 150%.
            </label>
          </p>

          <p>
            <label>
              <input type="checkbox">
              Aprende a identificar al proveedor
              y las referencias que aparecen en un voucher.
            </label>
          </p>

        </div>

      </div>
    </details>

    <!-- MÓDULO 14 -->

    <details class="fm-sales-module">
      <summary>
        1️⃣4️⃣ Cuestionario de evaluación
      </summary>

      <div class="fm-sales-body">

        <p>
          Responde las preguntas antes de consultar
          las soluciones correspondientes.
        </p>

        <div class="fm-sales-quiz">

          <details>
            <summary>
              1. ¿Por qué un mismo alojamiento puede aparecer
              en diferentes secciones?
            </summary>
            <p>
              Porque la clasificación también depende
              de cómo haya sido registrado el alojamiento
              por su propietario o proveedor.
            </p>
          </details>

          <details>
            <summary>
              2. ¿Cuál es la diferencia entre Hoteles y Escapadas?
            </summary>
            <p>
              La sección Escapadas puede ofrecer estadías
              con modalidades especiales, ofertas exclusivas
              y servicios adicionales en comparación
              con las reservas hoteleras habituales.
            </p>
          </details>

          <details>
            <summary>
              3. ¿Siempre conviene comprar juntos
              los vuelos de ida y vuelta?
            </summary>
            <p>
              No. Es útil comparar ambas posibilidades,
              verificando el precio, el equipaje
              y las condiciones.
            </p>
          </details>

          <details>
            <summary>
              4. ¿Cuál es la diferencia entre viajeros
              e invitados ocasionales?
            </summary>
            <p>
              Los viajeros están asociados a la cuenta,
              mientras que los invitados ocasionales
              participan en una determinada reserva
              según las condiciones permitidas.
            </p>
          </details>

          <details>
            <summary>
              5. ¿Dónde podemos encontrar tours organizados
              de varios días?
            </summary>
            <p>
              En la sección Actividades,
              utilizando los filtros de búsqueda adecuados.
            </p>
          </details>

          <details>
            <summary>
              6. ¿Para qué sirve Smart Finder?
            </summary>
            <p>
              Para identificar alojamientos y períodos
              potencialmente más convenientes
              según las necesidades del viajero.
            </p>
          </details>

          <details>
            <summary>
              7. ¿Tener muchos puntos de lealtad permite
              reservar una cantidad ilimitada
              de experiencias Loyalty Unlock?
            </summary>
            <p>
              No. También es necesario respetar
              los requisitos y los ciclos de utilización
              establecidos.
            </p>
          </details>

          <details>
            <summary>
              8. ¿La garantía del 150% devuelve dinero?
            </summary>
            <p>
              Según las condiciones explicadas,
              el beneficio se reconoce en forma
              de créditos de viaje,
              previa aprobación de la solicitud.
            </p>
          </details>

          <details>
            <summary>
              9. ¿Es suficiente una captura de pantalla
              para obtener la garantía del 150%?
            </summary>
            <p>
              No. El equipo de soporte debe verificar
              que la oferta esté disponible,
              sea equivalente y cumpla con las condiciones.
            </p>
          </details>

          <details>
            <summary>
              10. ¿Podemos comparar una habitación reembolsable
              con una no reembolsable?
            </summary>
            <p>
              Podemos evaluarlas como alternativas,
              pero no presentarlas como ofertas
              con condiciones idénticas.
            </p>
          </details>

          <details>
            <summary>
              11. ¿Por qué es importante conservar el voucher?
            </summary>
            <p>
              Porque contiene las referencias de la reserva
              y la información necesaria para identificar
              al proveedor y solicitar asistencia.
            </p>
          </details>

          <details>
            <summary>
              12. ¿Qué podemos ofrecer a una persona
              que desea probar la plataforma
              sin adquirir inmediatamente una membresía?
            </summary>
            <p>
              Un Guest Pass, si está disponible
              y se adapta a sus necesidades,
              respetando las condiciones correspondientes.
            </p>
          </details>

        </div>

      </div>
    </details>

    <!-- CONCLUSIÓN -->

    <div class="fm-final">

      <h4>🌍 Conoce el producto antes de compartirlo</h4>

      <p>
        Cuanto más utilices la plataforma,
        mejor podrás comprender sus funcionalidades
        y responder a las necesidades de las personas.
      </p>

      <p>
        No te limites a conocer los precios de los hoteles.
        Explora todas las secciones, prueba las herramientas,
        realiza comparaciones correctas
        y aprende a leer las condiciones de reserva.
      </p>

      <p>
        No necesitas conocer de memoria cada funcionalidad,
        pero sí debes saber dónde buscar la información
        y cómo utilizar las herramientas disponibles.
      </p>

      <p>
        <strong>
          El conocimiento del producto genera seguridad.
          La experiencia personal genera credibilidad.
        </strong>
      </p>

    </div>

    <div class="fm-note">
      <strong>📚 Fuente de la formación</strong>
      <p>
        Formación interna sobre la plataforma Travel Advantage
        del 22 de octubre de 2026, a cargo de Angelo Durante,
        con la participación de Nicole Gerardi y del equipo.
      </p>
      <p>
        Los contenidos han sido reorganizados
        a partir de la formación original.
        Los ejemplos didácticos han sido adaptados
        para facilitar su comprensión.
      </p>
      <p>
        Las funcionalidades y las condiciones comerciales
        pueden actualizarse con el tiempo.
        Consulta siempre la información oficial
        disponible en la plataforma.
      </p>
    </div>

    <a class="fm-top" href="#formazioni">
      ↑ Volver a las formaciones
    </a>

  </div>

</article>

<!-- FIN FORMACIÓN 07 -->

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
      button.textContent = "📖 Abrir guía de estudio ▾";
      button.setAttribute("aria-expanded", "false");

      content.hidden = true;
      content.style.display = "none";

      button.addEventListener("click", () => {
        const opening = content.hidden;

        content.hidden = !opening;
        content.style.display = opening ? "" : "none";

        button.setAttribute("aria-expanded", String(opening));
        button.textContent = opening
          ? "📕 Ocultar guía de estudio ▴"
          : "📖 Abrir guía de estudio ▾";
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
