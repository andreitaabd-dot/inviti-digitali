
window.registraSezione("onboarding", `
<section class="section" id="onboarding" data-group="formazione">

<style>
#onboarding{--ob-ink:#143950;--ob-muted:#536d7c;--ob-line:#dce9ef;--ob-teal:#0b8997}
#onboarding .ob-title{font-size:23px;color:var(--ob-ink);margin:36px 0 16px}
#onboarding .ob-lead{font-size:14px;line-height:1.85;color:var(--ob-muted);margin:12px 0 22px}
#onboarding .ob-label{display:inline-block;padding:7px 12px;border-radius:24px;font-size:11px;letter-spacing:.04em;font-weight:800;background:#e5f7f3;color:#087d88}
#onboarding .ob-hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:24px;align-items:center;margin:15px 0 30px}
#onboarding .ob-hero-art{padding:27px 20px;border-radius:22px;text-align:center;color:white;background:linear-gradient(145deg,#103651,#128b9b)}
#onboarding .ob-hero-art h4{color:white;font-size:22px;margin:10px 0}
#onboarding .ob-hero-art p{font-size:13px;color:#e0f5f8;line-height:1.75}
#onboarding .ob-hero-emoji{font-size:57px;margin:9px 0}
#onboarding .ob-hero-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-top:20px}
#onboarding .ob-hero-steps div{border:1px solid #ffffff45;background:#ffffff1e;border-radius:12px;padding:12px 6px;font-size:11px;color:white}
#onboarding .ob-hero-steps b{display:block;color:#ffefb1;font-size:21px}
#onboarding .ob-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:20px 0}
#onboarding .ob-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:20px 0}
#onboarding .ob-card{background:#f4f9fc;border:1px solid var(--ob-line);border-radius:17px;padding:21px;min-width:0}
#onboarding .ob-card.blue{background:#eef7ff;border-color:#cfe5f8}
#onboarding .ob-card.green{background:#eefaf5;border-color:#d1eadc}
#onboarding .ob-card.gold{background:#fff8e9;border-color:#f0e2bc}
#onboarding .ob-card.purple{background:#f6f0ff;border-color:#e4d8fa}
#onboarding .ob-card h4{color:#173a55;font-size:18px;margin:10px 0}
#onboarding .ob-card p{color:var(--ob-muted);font-size:13px;line-height:1.8}
#onboarding .ob-icon{display:block;font-size:30px;margin:9px 0}
#onboarding .ob-big{display:block;font-size:30px;font-weight:850;color:#0b8195;margin:10px 0}
#onboarding .ob-big small{font-size:12px;font-weight:600;color:#6b8491}
#onboarding .ob-note{background:#eaf8f5;border-left:4px solid #19a998;border-radius:11px;padding:18px;margin:20px 0;color:#315b57;font-size:13px;line-height:1.85}
#onboarding .ob-warn{background:#fff8e9;border-left:4px solid #d5a545;border-radius:11px;padding:18px;margin:20px 0;color:#745d32;font-size:13px;line-height:1.85}
#onboarding .ob-steps{border:1px solid var(--ob-line);border-radius:17px;background:#f8fbfd;padding:5px 20px;margin:20px 0}
#onboarding .ob-step{display:flex;align-items:flex-start;gap:14px;padding:16px 0;border-bottom:1px solid #e1eaf0}
#onboarding .ob-step:last-child{border-bottom:0}
#onboarding .ob-step-num{width:36px;height:36px;min-width:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#0d7e95;color:white;font-weight:800}
#onboarding .ob-step-body{flex:1;min-width:0}
#onboarding .ob-step-body strong{color:#153a54;font-size:15px}
#onboarding .ob-step-body p{color:var(--ob-muted);font-size:13px;line-height:1.8;margin:7px 0}
#onboarding .ob-academy{border:1px solid var(--ob-line);background:#f8fbfd;border-radius:16px;padding:20px;margin:14px 0}
#onboarding .ob-academy h4{color:#173a55;font-size:18px;margin:10px 0}
#onboarding .ob-academy p{color:var(--ob-muted);font-size:13px;line-height:1.85}
#onboarding .ob-table-wrap{overflow-x:auto;border:1px solid var(--ob-line);border-radius:14px;margin:20px 0}
#onboarding .ob-table{width:100%;min-width:490px;border-collapse:collapse}
#onboarding .ob-table th{background:#123650;color:white;padding:14px;text-align:left;font-size:12px}
#onboarding .ob-table td{padding:13px;border-bottom:1px solid #e2eaf0;color:#426477;font-size:12px;line-height:1.75}
#onboarding .ob-table td:first-child{font-weight:750;color:#153a54}
#onboarding .ob-table tr:nth-child(even) td{background:#f4f8fb}
#onboarding .ob-schedule{border:1px solid var(--ob-line);border-radius:17px;overflow:hidden;margin:20px 0}
#onboarding .ob-schedule-head{background:#123650;color:white;padding:20px}
#onboarding .ob-schedule-head strong{color:white;font-size:17px}
#onboarding .ob-schedule-head p{color:#e0f3f7;font-size:12px;line-height:1.7}
#onboarding .ob-day{display:grid;grid-template-columns:110px 1fr;gap:12px;padding:14px;border-bottom:1px solid #e2ebf0}
#onboarding .ob-day:nth-child(odd){background:#f5f9fb}
#onboarding .ob-day-name{font-weight:800;color:#16465f;font-size:13px}
#onboarding .ob-event{display:flex;align-items:center;gap:12px;padding:8px 0}
#onboarding .ob-time{font-size:15px;font-weight:800;color:#0b8195;min-width:48px}
#onboarding .ob-event-info{flex:1}
#onboarding .ob-event-info strong{display:block;color:#163e56;font-size:13px;margin-bottom:5px}
#onboarding .ob-event-info span{font-size:11px;color:#67818c;line-height:1.6}
#onboarding .ob-tag{display:inline-block;background:#e5f5fb;border-radius:15px;color:#216b87!important;padding:4px 8px;font-size:10px!important;font-weight:800}
#onboarding .ob-tag.training{background:#e9f8ef;color:#28794f!important}
#onboarding .ob-tag.company{background:#f5edff;color:#72509b!important}
#onboarding .ob-flow{display:flex;gap:9px;align-items:stretch;margin:22px 0}
#onboarding .ob-flow-item{flex:1;min-width:0;background:#edf8fa;border:1px solid #d7e9ef;border-radius:13px;padding:16px 10px;text-align:center}
#onboarding .ob-flow-item strong{display:block;color:#164b67;font-size:14px;margin-bottom:8px}
#onboarding .ob-flow-item span{display:block;font-size:12px;color:#567485;line-height:1.7}
#onboarding .ob-arrow{align-self:center;color:#0e96a4;font-weight:800;font-size:22px}
#onboarding .ob-week{border:1px solid var(--ob-line);background:#f9fcfd;border-radius:17px;padding:21px;margin:19px 0}
#onboarding .ob-week h4{color:#153b55;font-size:18px;margin:12px 0}
#onboarding .ob-week p,#onboarding .ob-week li{font-size:13px;color:var(--ob-muted);line-height:1.8}
#onboarding .ob-week ul{padding-left:22px}
#onboarding details{background:white;border:1px solid var(--ob-line);border-radius:12px;padding:14px 16px;margin:12px 0}
#onboarding details summary{color:#205168;font-size:13px;font-weight:800;cursor:pointer}
#onboarding details>div{color:var(--ob-muted);font-size:13px;line-height:1.85;margin-top:12px}
#onboarding .ob-week details label{display:block;margin:10px 0;font-size:13px}
#onboarding .ob-week input[type=checkbox]{accent-color:#0b8795;margin-right:8px}
#onboarding .ob-quiz{background:#f6f0ff;border:1px solid #e5dcfa;border-radius:17px;padding:20px;margin:16px 0}
#onboarding .ob-quiz h4{color:#253953;font-size:17px;line-height:1.6;margin:11px 0}
#onboarding .ob-quiz p{color:#5d657e;font-size:13px;line-height:1.75}
#onboarding .ob-final{background:linear-gradient(135deg,#0c3557,#117d91);border-radius:18px;color:white;padding:25px;margin:24px 0}
#onboarding .ob-final h4{color:white;font-size:21px;margin:0 0 12px}
#onboarding .ob-final p{color:#e0f5f6;font-size:14px;line-height:1.85}
@media(max-width:850px){#onboarding .ob-three{grid-template-columns:1fr}}
@media(max-width:700px){#onboarding .ob-hero,#onboarding .ob-two{grid-template-columns:1fr}#onboarding .ob-flow{flex-direction:column}#onboarding .ob-arrow{transform:rotate(90deg)}}
@media(max-width:560px){#onboarding .ob-day{grid-template-columns:1fr;gap:5px}#onboarding .ob-title{font-size:21px}}
</style>

<div class="section-head">
  <span class="kicker">Capítulo 12 · Formación Ambassador</span>
  <h2>Formación e incorporación</h2>
  <p>
    El recorrido para recibir y acompañar a cada nuevo Ambassador:
    primeros pasos, herramientas, academias, calendario de reuniones
    y plan de incorporación de los primeros 30 días.
  </p>
</div>

<div class="section-body">

<!-- INTRODUCCIÓN -->

<div class="ob-hero">
  <div>
    <span class="ob-label">EL RECORRIDO DEL NUEVO AMBASSADOR</span>
    <h3 class="ob-title">🎓 Desde la inscripción hasta la autonomía</h3>
    <p class="ob-lead">
      Entrar en MWR Life no significa tener que saberlo todo
      sobre viajes, redes sociales o network marketing desde el principio.
      <br><br>
      La formación de <strong>The Travel Legends</strong>
      está diseñada para acompañar a cada nuevo Lifestyle Ambassador
      en el conocimiento de la plataforma, las herramientas
      y las actividades cotidianas.
      <br><br>
      El recorrido combina <strong>estudio, práctica
      y acompañamiento</strong>, con el apoyo del Sponsor
      y de la comunidad.
    </p>
  </div>

  <div class="ob-hero-art">
    <div class="ob-hero-emoji">🎓</div>
    <h4>Aprende. Aplica. Comparte.</h4>
    <p>
      Un método pensado para acompañar
      a cada persona nueva paso a paso.
    </p>
    <div class="ob-hero-steps">
      <div><b>48h</b>Incorporación</div>
      <div><b>30</b>Días iniciales</div>
      <div><b>90</b>Días de visión</div>
    </div>
  </div>
</div>

<!-- OBJETIVOS -->

<h3 class="ob-title">🎯 1. ¿Para qué sirve la incorporación?</h3>

<div class="ob-three">
  <div class="ob-card blue">
    <span class="ob-icon">🧭</span>
    <h4>Dar una dirección</h4>
    <p>
      Ayudar al nuevo Ambassador a comprender qué ha decidido hacer,
      cómo funciona el proyecto y cuáles son sus primeros pasos.
    </p>
  </div>

  <div class="ob-card green">
    <span class="ob-icon">📚</span>
    <h4>Proporcionar herramientas</h4>
    <p>
      Mostrar dónde encontrar manuales, formación,
      calendarios, presentaciones y apoyo operativo.
    </p>
  </div>

  <div class="ob-card gold">
    <span class="ob-icon">🤝</span>
    <h4>Desarrollar autonomía</h4>
    <p>
      Enseñar a utilizar Travel Advantage,
      comunicarse correctamente
      y gestionar los propios contactos.
    </p>
  </div>
</div>

<div class="ob-note">
  <strong>💡 La formación no termina después de la inscripción.</strong>
  <br>
  La incorporación sirve para empezar.
  Las reuniones semanales, las herramientas y el acompañamiento
  permiten seguir desarrollando competencias con el tiempo.
</div>

<!-- PRIMERAS 48 HORAS -->

<h3 class="ob-title">⏱️ 2. Los primeros pasos dentro de las 48 horas</h3>

<p class="ob-lead">
  El método formativo del equipo propone completar
  la incorporación inicial durante las primeras 48 horas
  desde la inscripción, según la disponibilidad de cada persona.
</p>

<div class="ob-steps">

  <div class="ob-step">
    <div class="ob-step-num">1</div>
    <div class="ob-step-body">
      <strong>Bienvenida y accesos</strong>
      <p>
        Comprueba que el nuevo miembro puede entrar
        en Travel Advantage y en las herramientas previstas
        para su cuenta. Asegúrate de que sabe
        dónde encontrar la información de asistencia.
      </p>
    </div>
  </div>

  <div class="ob-step">
    <div class="ob-step-num">2</div>
    <div class="ob-step-body">
      <strong>Entrada en la comunidad</strong>
      <p>
        Comparte, cuando corresponda, las invitaciones
        a grupos de Telegram y WhatsApp,
        al grupo de Facebook y a las plataformas de formación.
        <br><br>
        Antes de añadir a alguien a un grupo, pide su consentimiento.
      </p>
    </div>
  </div>

  <div class="ob-step">
    <div class="ob-step-num">3</div>
    <div class="ob-step-body">
      <strong>Primera llamada con el Sponsor</strong>
      <p>
        Organiza una llamada individual para conocer sus objetivos,
        aclarar las primeras preguntas y mostrar el recorrido formativo.
      </p>
    </div>
  </div>

  <div class="ob-step">
    <div class="ob-step-num">4</div>
    <div class="ob-step-body">
      <strong>Elegir el tiempo disponible</strong>
      <p>
        Ayuda al nuevo Ambassador a encontrar
        un ritmo realista que pueda mantener con el tiempo.
      </p>
    </div>
  </div>

  <div class="ob-step">
    <div class="ob-step-num">5</div>
    <div class="ob-step-body">
      <strong>Primeros objetivos y formación</strong>
      <p>
        Acuerden qué estudiar, qué herramientas configurar
        y qué actividades iniciar durante la primera semana.
      </p>
    </div>
  </div>

</div>

<!-- PRIMERA LLAMADA -->

<h3 class="ob-title">📞 3. La primera llamada de incorporación</h3>

<div class="ob-card green">
  <span class="ob-label">LLAMADA INDIVIDUAL · 1 A 1</span>
  <h4>Una conversación para conocerse</h4>
  <p>
    Esta llamada no debe ser un examen
    ni una explicación interminable.
    <br><br>
    Sirve para comprender las necesidades
    del nuevo miembro y ayudarlo
    a organizar el comienzo de su actividad.
  </p>

  <div class="ob-steps">

    <div class="ob-step">
      <div class="ob-step-num">1</div>
      <div class="ob-step-body">
        <strong>Conocer a la persona</strong>
        <p>
          Pregunta por qué decidió empezar
          y qué parte del proyecto le interesa más.
        </p>
      </div>
    </div>

    <div class="ob-step">
      <div class="ob-step-num">2</div>
      <div class="ob-step-body">
        <strong>Comprender sus objetivos</strong>
        <p>
          Puede querer aprovechar los beneficios de viaje,
          desarrollar una segunda actividad
          o conocer el proyecto gradualmente.
        </p>
      </div>
    </div>

    <div class="cm-note">
  <strong>🎯 Vision Board y Objetivos</strong>
  <p>
    Aprende a definir tus objetivos personales y profesionales,
    crear tu Vision Board y transformar tus sueños
    en un plan de acción concreto, mediante la planificación
    y el seguimiento de tus actividades diarias.
  </p>
  <a href="#formazione-vision-board"
     style="display:inline-block;margin-top:10px;
            padding:11px 17px;border-radius:10px;
            background:#0c8b96;color:white;
            text-decoration:none;font-weight:700;">
    📚 Ir a la formación Vision Board y Objetivos →
  </a>
</div>

    <div class="ob-step">
      <div class="ob-step-num">3</div>
      <div class="ob-step-body">
        <strong>Definir el tiempo disponible</strong>
        <p>
          Identifiquen juntos los horarios disponibles
          para la formación y las actividades prácticas.
        </p>
      </div>
    </div>

    <div class="ob-step">
      <div class="ob-step-num">4</div>
      <div class="ob-step-body">
        <strong>Mostrar dónde estudiar</strong>
        <p>
          Presenta los manuales, las academias,
          el calendario de encuentros
          y los contactos de apoyo.
        </p>
      </div>
    </div>

    <div class="ob-step">
      <div class="ob-step-num">5</div>
      <div class="ob-step-body">
        <strong>Acordar el primer paso</strong>
        <p>
          Elijan una actividad concreta que completar
          y una fecha para revisar los avances.
        </p>
      </div>
    </div>

  </div>
</div>

<div class="ob-note">
  <strong>💬 Ejemplos de preguntas para el Sponsor</strong>
  <br><br>
  «¿Qué fue lo que más te llamó la atención de esta oportunidad?»
  <br><br>
  «¿Cuánto tiempo crees que puedes dedicar cada semana?»
  <br><br>
  «¿Te sientes más cómodo hablando con personas
  o creando contenido para las redes sociales?»
  <br><br>
  «¿Qué es lo primero que te gustaría aprender?»
</div>

<!-- PERFILES DE DEDICACIÓN -->

<h3 class="ob-title">⏰ 4. Elige tu propio ritmo</h3>

<p class="ob-lead">
  The Travel Legends propone tres perfiles orientativos
  para organizar el tiempo.
  <br><br>
  No son rangos oficiales de MWR Life
  ni determinan ingresos automáticos.
</p>

<div class="ob-three">

  <div class="ob-card blue">
    <span class="ob-label">STARTER</span>
    <span class="ob-icon">🌱</span>
    <span class="ob-big">1h <small>/día</small></span>
    <h4>Empezar gradualmente</h4>
    <p>
      Para quienes desean compaginar la actividad
      con sus compromisos familiares o laborales.
      <br><br>
      Enfoque en formación, organización
      y unas pocas acciones concretas.
    </p>
  </div>

  <div class="ob-card green">
    <span class="ob-label">PRO</span>
    <span class="ob-icon">🚀</span>
    <span class="ob-big">3h <small>/día</small></span>
    <h4>Actividad estructurada</h4>
    <p>
      Para quienes pueden dedicar más tiempo
      a la formación, los contactos, los contenidos
      y el acompañamiento.
      <br><br>
      Requiere una planificación constante.
    </p>
  </div>

  <div class="ob-card gold">
    <span class="ob-label">LEGEND / FULL-TIME</span>
    <span class="ob-icon">🏆</span>
    <span class="ob-big">6h+ <small>/día</small></span>
    <h4>Dedicación intensiva</h4>
    <p>
      Para quienes deciden dedicar una parte importante
      del día al desarrollo de la actividad.
      <br><br>
      Más horas no garantizan un rango
      ni un ingreso determinado.
    </p>
  </div>

</div>

<div class="ob-warn">
  <strong>⚠️ El perfil es una elección personal.</strong>
  <br>
  No es necesario dedicar seis horas al día
  para ser un buen Ambassador.
  <br><br>
  El ritmo debe ser compatible con la vida personal,
  sin promesas de ingresos asociadas
  al número de horas trabajadas.
</div>

<!-- MODALIDAD DE TRABAJO -->

<h3 class="ob-title">🌍 5. Elegir cómo desarrollar la actividad</h3>

<div class="ob-three">

  <div class="ob-card blue">
    <span class="ob-icon">☕</span>
    <h4>Offline</h4>
    <p>
      Conversaciones personales, encuentros individuales,
      recomendaciones, Travel Party y presentaciones presenciales.
    </p>
  </div>

  <div class="ob-card purple">
    <span class="ob-icon">📱</span>
    <h4>Online</h4>
    <p>
      Contenidos en redes sociales, mensajes personales,
      webinars, videos y herramientas digitales de comunicación.
    </p>
  </div>

  <div class="ob-card green">
    <span class="ob-icon">🔄</span>
    <h4>Híbrido</h4>
    <p>
      Combina las relaciones personales
      con las herramientas online,
      eligiendo los canales más adecuados.
    </p>
  </div>

</div>

<div class="ob-note">
  <strong>💡 No existe un único camino.</strong>
  <br>
  Quien disfruta conversando puede preferir
  los encuentros presenciales.
  <br><br>
  Quien se siente cómodo creando contenidos digitales
  puede desarrollar más la comunicación online.
  <br><br>
  También es posible cambiar de método con el tiempo.
</div>

<!-- HERRAMIENTAS -->

<h3 class="ob-title">🧰 6. Las herramientas que debes conocer</h3>

<div class="ob-three">

  <div class="ob-card blue">
    <span class="ob-icon">✈️</span>
    <h4>Travel Advantage</h4>
    <p>
      Plataforma de viajes: membresías, búsqueda de hoteles,
      servicios y reservas.
    </p>
  </div>

  <div class="ob-card green">
    <span class="ob-icon">💼</span>
    <h4>Biz Center MWR Life</h4>
    <p>
      Área de gestión de la actividad Ambassador
      y de las herramientas corporativas disponibles.
    </p>
  </div>

  <div class="ob-card gold">
    <span class="ob-icon">💬</span>
    <h4>WhatsApp Business</h4>
    <p>
      Para organizar conversaciones, citas
      y contactos que han mostrado interés.
    </p>
  </div>

  <div class="ob-card purple">
    <span class="ob-icon">✈️</span>
    <h4>Telegram</h4>
    <p>
      Canales y grupos de la comunidad,
      comunicaciones formativas y novedades.
    </p>
  </div>

  <div class="ob-card blue">
    <span class="ob-icon">👥</span>
    <h4>Grupo de Facebook</h4>
    <p>
      Espacio de la comunidad para contenidos,
      experiencias y materiales compartidos.
    </p>
  </div>

  <div class="ob-card green">
    <span class="ob-icon">📚</span>
    <h4>Networker School</h4>
    <p>
      Formación para aprender métodos de trabajo,
      comunicación, marketing y organización.
    </p>
  </div>

</div>

<div class="ob-note">
  <strong>📌 Accesos y enlaces</strong>
  <br>
  Los accesos a grupos y academias
  deben facilitarlos el Sponsor
  o los administradores de la comunidad.
  <br><br>
  Algunas herramientas o cursos
  pueden requerir autorizaciones específicas.
</div>

<!-- ACADEMIAS -->

<h3 class="ob-title">🎓 7. Las academias y la formación disponible</h3>

<div class="ob-academy">
  <span class="ob-label">FORMACIÓN GENERAL</span>
  <h4>📚 Centro Privado de Formación y Networker School</h4>
  <p>
    Recorridos para acompañar al nuevo Ambassador
    en el aprendizaje de las bases de la actividad:
    comunicación, mentalidad emprendedora,
    marketing, organización
    y presentación de la oportunidad.
  </p>
</div>

<div class="ob-academy">
  <span class="ob-label">FORMACIÓN EN REDES SOCIALES</span>
  <h4>📱 Social Academy</h4>
  <p>
    Formación dedicada a Instagram, TikTok
    y Personal Branding.
    <br><br>
    Puede incluir optimización de perfiles,
    ideas de contenido, storytelling,
    comunicación de la comunidad
    y planificación editorial.
  </p>
</div>

<div class="ob-academy">
  <span class="ob-label">FORMACIÓN DIGITAL AVANZADA</span>
  <h4>💻 Digital Wealth Academy (DWA)</h4>
  <p>
    Formación avanzada de marketing digital
    mencionada en los materiales de la comunidad.
    <br><br>
    El acceso, las condiciones
    y los contenidos deben comprobarse con el equipo.
  </p>
</div>

<div class="ob-academy">
  <span class="ob-label">INTELIGENCIA ARTIFICIAL</span>
  <h4>🤖 Asistente Legendario y guía de IA</h4>
  <p>
    Herramientas y modelos de instrucciones
    para preparar biografías de redes sociales,
    planes editoriales, textos y borradores de mensajes.
    <br><br>
    Entre los métodos mencionados figura CRISPE,
    que ayuda a estructurar mejor
    las solicitudes a los asistentes de IA.
  </p>
</div>

<div class="ob-warn">
  <strong>⚠️ La inteligencia artificial es una herramienta de apoyo.</strong>
  <br>
  Antes de compartir precios, condiciones,
  requisitos o posibles ingresos, verifica los datos.
  <br><br>
  No introduzcas datos personales de contactos
  en herramientas de IA sin una base adecuada
  y las garantías necesarias.
</div>

<!-- MANUALES -->

<h3 class="ob-title">📖 8. Manuales y guías operativas</h3>

<div class="ob-table-wrap">
  <table class="ob-table">
    <thead>
      <tr>
        <th>Material</th>
        <th>Para qué sirve</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Manual Operativo de Incorporación</td>
        <td>Organizar los primeros pasos del nuevo Ambassador.</td>
      </tr>
      <tr>
        <td>Guía Completa MWR Life</td>
        <td>Conocer en profundidad el funcionamiento general del proyecto.</td>
      </tr>
      <tr>
        <td>Plan de Contenidos</td>
        <td>Planificar las publicaciones en redes sociales.</td>
      </tr>
      <tr>
        <td>Guía Guest Pass</td>
        <td>Comprender el acceso gratuito de prueba y cómo compartirlo.</td>
      </tr>
      <tr>
        <td>Gestión de Objeciones</td>
        <td>Aprender a responder preguntas y dudas.</td>
      </tr>
      <tr>
        <td>Guía de Seguimiento</td>
        <td>Acompañar a las personas que solicitaron información.</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="ob-note">
  <strong>📚 Cómo utilizar ATLANTE</strong>
  <br>
  Este sitio puede convertirse en el punto de partida
  para cada nuevo miembro, porque reúne
  los conceptos principales en capítulos
  que se pueden consultar en cualquier momento.
  <br><br>
  Los manuales originales siguen siendo
  la referencia para verificar
  las normas operativas actualizadas.
</div>

<!-- PRESENTACIONES PÚBLICAS -->

<h3 class="ob-title">📣 9. Presentaciones públicas</h3>

<p class="ob-lead">
  Las presentaciones públicas permiten dar a conocer
  Travel Advantage y la oportunidad Ambassador
  a las personas interesadas.
  <br><br>
  Se pueden utilizar para invitar a posibles clientes
  o Ambassadors sin tener que realizar
  personalmente toda la presentación.
</p>

<div class="ob-schedule">
  <div class="ob-schedule-head">
    <strong>📅 Presentaciones para personas interesadas</strong>
    <p>Calendario indicado en los apuntes. Horario de Italia.</p>
  </div>

  <div class="ob-day">
    <div class="ob-day-name">Lunes</div>
    <div class="ob-event">
      <div class="ob-time">21:15</div>
      <div class="ob-event-info">
        <strong>Presentación Paolo / Simone</strong>
        <span class="ob-tag">PÚBLICA</span>
      </div>
    </div>
  </div>

  <div class="ob-day">
    <div class="ob-day-name">Martes</div>
    <div class="ob-event">
      <div class="ob-time">20:30</div>
      <div class="ob-event-info">
        <strong>Presentación Team Italia</strong>
        <span class="ob-tag">PÚBLICA</span>
      </div>
    </div>
  </div>

  <div class="ob-day">
    <div class="ob-day-name">Miércoles</div>
    <div class="ob-event">
      <div class="ob-event-info">
        <strong>No hay una presentación pública indicada</strong>
        <span>
          Los apuntes no incluyen un encuentro público fijo.
        </span>
      </div>
    </div>
  </div>

  <div class="ob-day">
    <div class="ob-day-name">Jueves</div>
    <div class="ob-event">
      <div class="ob-time">20:30</div>
      <div class="ob-event-info">
        <strong>Presentación Team Italia</strong>
        <span class="ob-tag">PÚBLICA</span>
      </div>
    </div>
  </div>

  <div class="ob-day">
    <div class="ob-day-name">Viernes</div>
    <div class="ob-event">
      <div class="ob-time">21:15</div>
      <div class="ob-event-info">
        <strong>Presentación Paolo / Simone</strong>
        <span class="ob-tag">PÚBLICA</span>
      </div>
    </div>
  </div>
</div>

<div class="ob-note">
  <strong>🎯 Cómo aprovechar estas presentaciones</strong>
  <br>
  Cuando una persona muestra interés,
  puedes proponerle una de las presentaciones
  disponibles y compartir el enlace adecuado.
  <br><br>
  Es preferible confirmar el día y la hora
  antes de enviar la invitación.
</div>

<!-- CALENDARIO COMPLETO -->

<h3 class="ob-title">🗓️ 10. Calendario completo de las reuniones semanales</h3>

<p class="ob-lead">
  Además de las presentaciones públicas,
  existen formaciones dirigidas a Ambassadors
  y reuniones corporativas.
  <br><br>
  A continuación aparecen todos los encuentros
  de los apuntes, diferenciados por tipo.
</p>

<div class="ob-schedule">
  <div class="ob-schedule-head">
    <strong>📅 Reuniones semanales del equipo</strong>
    <p>
      Horario de Italia. El calendario debe confirmarse
      periódicamente con los organizadores.
    </p>
  </div>

  <div class="ob-day">
    <div class="ob-day-name">Lunes</div>
    <div>
      <div class="ob-event">
        <div class="ob-time">21:00</div>
        <div class="ob-event-info">
          <strong>Formación Team Italia</strong>
          <span class="ob-tag training">FORMACIÓN</span>
        </div>
      </div>

      <div class="ob-event">
        <div class="ob-time">21:15</div>
        <div class="ob-event-info">
          <strong>Presentación Paolo / Simone</strong>
          <span class="ob-tag">PÚBLICA</span>
        </div>
      </div>
    </div>
  </div>

  <div class="ob-day">
    <div class="ob-day-name">Martes</div>
    <div>
      <div class="ob-event">
        <div class="ob-time">18:30</div>
        <div class="ob-event-info">
          <strong>CEO Call</strong>
          <span class="ob-tag company">CORPORATIVA</span>
        </div>
      </div>

      <div class="ob-event">
        <div class="ob-time">20:30</div>
        <div class="ob-event-info">
          <strong>Presentación Team Italia</strong>
          <span class="ob-tag">PÚBLICA</span>
        </div>
      </div>
    </div>
  </div>

  <div class="ob-day">
    <div class="ob-day-name">Miércoles</div>
    <div class="ob-event">
      <div class="ob-time">21:00</div>
      <div class="ob-event-info">
        <strong>Formación The Travel Legends</strong>
        <span class="ob-tag training">FORMACIÓN</span>
      </div>
    </div>
  </div>

  <div class="ob-day">
    <div class="ob-day-name">Jueves</div>
    <div>
      <div class="ob-event">
        <div class="ob-time">20:30</div>
        <div class="ob-event-info">
          <strong>Presentación Team Italia</strong>
          <span class="ob-tag">PÚBLICA</span>
        </div>
      </div>

      <div class="ob-event">
        <div class="ob-time">20:30</div>
        <div class="ob-event-info">
          <strong>Formación Team Tropicana</strong>
          <span class="ob-tag training">FORMACIÓN</span>
        </div>
      </div>
    </div>
  </div>

  <div class="ob-day">
    <div class="ob-day-name">Viernes</div>
    <div class="ob-event">
      <div class="ob-time">21:15</div>
      <div class="ob-event-info">
        <strong>Presentación Paolo / Simone</strong>
        <span class="ob-tag">PÚBLICA</span>
      </div>
    </div>
  </div>
</div>

<div class="ob-warn">
  <strong>⚠️ Atención a los eventos que coinciden.</strong>
  <br>
  <strong>Lunes:</strong> la formación Team Italia
  comienza a las 21:00 y la presentación
  Paolo / Simone está prevista a las 21:15.
  <br><br>
  <strong>Jueves:</strong> la presentación Team Italia
  y la formación Team Tropicana
  aparecen a la misma hora, las 20:30.
  <br><br>
  Comprueba con el equipo qué reunión seguir,
  si se trata de encuentros alternativos
  o si algún horario necesita corregirse.
</div>

<!-- PARTICIPACIÓN EN REUNIONES -->

<h3 class="ob-title">🎥 11. Cómo participar correctamente en las reuniones</h3>

<div class="ob-two">

  <div class="ob-card blue">
    <span class="ob-icon">📣</span>
    <h4>Presentación pública</h4>
    <p>
      Está dirigida a personas que desean conocer
      la plataforma o el negocio.
      <br><br>
      El Ambassador puede participar con su contacto
      y después conversar sobre la información recibida.
    </p>
  </div>

  <div class="ob-card green">
    <span class="ob-icon">📚</span>
    <h4>Formación interna</h4>
    <p>
      Está dirigida al desarrollo de competencias:
      producto, comunicación, marketing,
      organización y apoyo del equipo.
      <br><br>
      El nuevo miembro puede tomar apuntes
      y resolver dudas con el Sponsor.
    </p>
  </div>
</div>

<div class="ob-steps">

  <div class="ob-step">
    <div class="ob-step-num">1</div>
    <div class="ob-step-body">
      <strong>Antes de la reunión</strong>
      <p>
        Comprueba la hora, el enlace,
        el tema y el tipo de encuentro.
        <br><br>
        Si invitas a un posible cliente,
        explícale claramente en qué participará.
      </p>
    </div>
  </div>

  <div class="ob-step">
    <div class="ob-step-num">2</div>
    <div class="ob-step-body">
      <strong>Durante la reunión</strong>
      <p>
        Escucha, toma apuntes y anota
        los aspectos que deseas profundizar.
      </p>
    </div>
  </div>

  <div class="ob-step">
    <div class="ob-step-num">3</div>
    <div class="ob-step-body">
      <strong>Después de la reunión</strong>
      <p>
        Si era una formación, elige una acción
        práctica para poner en marcha.
        <br><br>
        Si era una presentación, puedes preguntar
        a la persona qué desea conocer mejor,
        sin ejercer presión.
      </p>
    </div>
  </div>
</div>

<!-- ACOMPAÑAMIENTO -->

<h3 class="ob-title">🤝 12. El apoyo del Sponsor y las llamadas a tres</h3>

<div class="ob-flow">
  <div class="ob-flow-item">
    <strong>👩 Nuevo Ambassador</strong>
    <span>
      Inicia una conversación y conoce al contacto.
    </span>
  </div>

  <div class="ob-arrow">→</div>

  <div class="ob-flow-item">
    <strong>🎓 Sponsor</strong>
    <span>
      Aporta experiencia y conocimientos del proyecto.
    </span>
  </div>

  <div class="ob-arrow">→</div>

  <div class="ob-flow-item">
    <strong>💬 Llamada a tres</strong>
    <span>
      La persona interesada profundiza
      y plantea sus preguntas.
    </span>
  </div>
</div>

<div class="ob-card purple">
  <span class="ob-icon">📞</span>
  <h4>Aprender con la práctica</h4>
  <p>
    Durante las primeras semanas,
    el nuevo Ambassador puede participar
    en llamadas a tres con su Sponsor.
    <br><br>
    Es un método de aprendizaje práctico:
    observa, toma apuntes y adquiere confianza gradualmente.
    <br><br>
    No es obligatorio realizar todas las llamadas
    con el Sponsor, pero conviene pedir apoyo
    cuando no se conoce bien un tema.
  </p>
</div>

<!-- EVENTOS -->

<h3 class="ob-title">🌍 13. Eventos presenciales y convenciones</h3>

<div class="ob-three">

  <div class="ob-card blue">
    <span class="ob-icon">☕</span>
    <h4>Travel Party</h4>
    <p>
      Encuentros informales para conocer Travel Advantage
      y conversar con otras personas interesadas en los viajes.
    </p>
  </div>

  <div class="ob-card green">
    <span class="ob-icon">🎤</span>
    <h4>Travel Opportunity Meeting</h4>
    <p>
      Presentaciones organizadas en distintas ciudades
      para conocer la plataforma
      y la oportunidad Ambassador.
    </p>
  </div>

  <div class="ob-card gold">
    <span class="ob-icon">🏟️</span>
    <h4>Convenciones y Builders Bootcamp</h4>
    <p>
      Eventos nacionales o internacionales
      dedicados a la formación,
      el intercambio de experiencias
      y el desarrollo de la comunidad.
    </p>
  </div>
</div>

<div class="ob-note">
  <strong>📅 Los eventos presenciales no tienen un horario fijo.</strong>
  <br>
  Las fechas, los lugares, las condiciones de participación
  y los posibles costes deben comprobarse
  en los anuncios oficiales de los organizadores.
</div>

<!-- PLAN DE 30 DÍAS -->

<h3 class="ob-title">🚀 14. Hoja de ruta de los primeros 30 días</h3>

<p class="ob-lead">
  El primer mes se divide en cuatro semanas,
  cada una con un objetivo formativo y operativo.
  <br><br>
  Es un recorrido orientativo que puede adaptarse
  a la disponibilidad de cada nuevo miembro.
</p>

<div class="ob-week">
  <span class="ob-label">SEMANA 1 · DÍAS 1–7</span>
  <h4>🌱 Configuración e inmersión</h4>
  <p>
    La primera semana sirve para conocer el proyecto
    y preparar las herramientas.
  </p>

  <ul>
    <li>Realizar la primera llamada con el Sponsor.</li>
    <li>Comprobar el acceso a Travel Advantage y Biz Center.</li>
    <li>Conocer los grupos de formación de la comunidad.</li>
    <li>Elegir el perfil de dedicación y los horarios.</li>
    <li>Definir los primeros objetivos personales.</li>
    <li>Comenzar la lista de contactos.</li>
  </ul>

  <details>
    <summary>✅ Lista de verificación de la semana 1</summary>
    <div>
      <label><input type="checkbox"> Primera llamada con el Sponsor</label>
      <label><input type="checkbox"> Accesos comprobados</label>
      <label><input type="checkbox"> Grupos de formación conocidos</label>
      <label><input type="checkbox"> Perfil de dedicación elegido</label>
      <label><input type="checkbox"> Lista de contactos iniciada</label>
    </div>
  </details>
</div>

<div class="ob-week">
  <span class="ob-label">SEMANA 2 · DÍAS 8–14</span>
  <h4>💬 Primeras invitaciones y práctica</h4>
  <p>
    El objetivo es empezar a poner en práctica
    lo que se ha estudiado.
  </p>

  <ul>
    <li>Aprender el método de comunicación y presentación.</li>
    <li>Iniciar conversaciones con personas potencialmente interesadas.</li>
    <li>Proponer presentaciones públicas, videos o Guest Pass cuando corresponda.</li>
    <li>Participar en una formación del equipo.</li>
    <li>Observar una llamada a tres con el Sponsor.</li>
    <li>Actualizar la lista de contactos.</li>
  </ul>

  <details>
    <summary>✅ Lista de verificación de la semana 2</summary>
    <div>
      <label><input type="checkbox"> Método de invitación estudiado</label>
      <label><input type="checkbox"> Primeras conversaciones iniciadas</label>
      <label><input type="checkbox"> Presentación seguida</label>
      <label><input type="checkbox"> Llamada a tres observada</label>
      <label><input type="checkbox"> Lista de contactos actualizada</label>
    </div>
  </details>
</div>

<div class="ob-week">
  <span class="ob-label">SEMANA 3 · DÍAS 15–21</span>
  <h4>🔄 Seguimiento y profundización</h4>
  <p>
    Esta semana está dedicada a continuar
    las conversaciones iniciadas
    y mejorar la comunicación.
  </p>

  <ul>
    <li>Volver a contactar con quienes desean profundizar.</li>
    <li>Escuchar las dudas y preguntas sobre los servicios.</li>
    <li>Estudiar la gestión de objeciones.</li>
    <li>Solicitar apoyo al Sponsor cuando sea necesario.</li>
    <li>Acompañar correctamente las posibles primeras inscripciones.</li>
    <li>Comprobar las condiciones de los bonos iniciales, si corresponde.</li>
  </ul>

  <details>
    <summary>✅ Lista de verificación de la semana 3</summary>
    <div>
      <label><input type="checkbox"> Seguimientos realizados con consentimiento</label>
      <label><input type="checkbox"> Principales dudas estudiadas</label>
      <label><input type="checkbox"> Formación sobre objeciones seguida</label>
      <label><input type="checkbox"> Posibles inscripciones acompañadas</label>
      <label><input type="checkbox"> Revisión con el Sponsor completada</label>
    </div>
  </details>
</div>

<div class="ob-week">
  <span class="ob-label">SEMANA 4 · DÍAS 22–30</span>
  <h4>🏅 Revisión de objetivos y duplicación</h4>
  <p>
    Durante la última semana se evalúan
    las actividades realizadas, las competencias
    desarrolladas y los próximos objetivos.
  </p>

  <ul>
    <li>Revisar el progreso con el Sponsor.</li>
    <li>Comprobar los posibles rangos alcanzados.</li>
    <li>Continuar atendiendo a clientes y contactos interesados.</li>
    <li>Acompañar a los posibles nuevos Ambassadors.</li>
    <li>Mostrar a los nuevos miembros el recorrido formativo.</li>
    <li>Preparar el plan de los siguientes 30 días.</li>
  </ul>

  <details>
    <summary>✅ Lista de verificación de la semana 4</summary>
    <div>
      <label><input type="checkbox"> Progreso revisado</label>
      <label><input type="checkbox"> Rangos comprobados</label>
      <label><input type="checkbox"> Nuevos miembros acompañados, si los hay</label>
      <label><input type="checkbox"> Próximos objetivos acordados</label>
      <label><input type="checkbox"> Nuevo calendario personal preparado</label>
    </div>
  </details>
</div>

<div class="ob-warn">
  <strong>🥈 El objetivo Silver no es un resultado automático.</strong>
  <br>
  El plan operativo puede incluir el objetivo
  de conseguir las primeras tres inscripciones elegibles,
  pero no garantiza alcanzar Silver
  ni obtener $120 mensuales.
  <br><br>
  La calificación depende de todos los requisitos
  oficiales del plan de compensación.
</div>

<!-- RESUMEN -->

<h3 class="ob-title">📋 15. El primer mes en una tabla</h3>

<div class="ob-table-wrap">
  <table class="ob-table">
    <thead>
      <tr>
        <th>Período</th>
        <th>Enfoque</th>
        <th>Resultado operativo esperado</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Semana 1</td>
        <td>Incorporación</td>
        <td>Accesos, herramientas, formación inicial y organización.</td>
      </tr>
      <tr>
        <td>Semana 2</td>
        <td>Comunicación</td>
        <td>Primeras conversaciones, presentaciones y llamadas a tres.</td>
      </tr>
      <tr>
        <td>Semana 3</td>
        <td>Seguimiento</td>
        <td>Profundización, resolución de dudas y posibles inscripciones.</td>
      </tr>
      <tr>
        <td>Semana 4</td>
        <td>Crecimiento</td>
        <td>Revisión de resultados, acompañamiento y siguiente plan.</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- DUPLICACIÓN -->

<h3 class="ob-title">🌱 16. ¿Qué significa duplicar la formación?</h3>

<div class="ob-flow">
  <div class="ob-flow-item">
    <strong>🎓 Tú aprendes</strong>
    <span>Sigues la formación, observas y practicas.</span>
  </div>

  <div class="ob-arrow">→</div>

  <div class="ob-flow-item">
    <strong>🤝 Tú aplicas</strong>
    <span>Utilizas las herramientas en tus actividades cotidianas.</span>
  </div>

  <div class="ob-arrow">→</div>

  <div class="ob-flow-item">
    <strong>👥 Tú enseñas</strong>
    <span>Acompañas a un nuevo miembro en el mismo recorrido.</span>
  </div>
</div>

<div class="ob-note">
  <strong>💡 El objetivo de la duplicación</strong>
  <br>
  No consiste en enseñar a las personas
  a repetir frases de memoria.
  <br><br>
  Consiste en ofrecer un método claro,
  reproducible y comprensible
  que las ayude a desarrollar autonomía y competencias.
</div>

<!-- PREGUNTAS FRECUENTES -->

<h3 class="ob-title">❓ 17. Preguntas frecuentes</h3>

<details>
  <summary>⏱️ ¿Debo realizar la primera llamada dentro de las 48 horas?</summary>
  <div>
    Es el objetivo organizativo propuesto por el equipo.
    <br><br>
    Si no es posible, puede acordarse
    el primer momento disponible.
  </div>
</details>

<details>
  <summary>📚 ¿Debo seguir todas las academias a la vez?</summary>
  <div>
    No. Es preferible empezar por las bases
    y elegir los recorridos más adecuados.
  </div>
</details>

<details>
  <summary>📱 ¿Es obligatorio utilizar las redes sociales?</summary>
  <div>
    No. La actividad puede desarrollarse
    de forma presencial, online o híbrida,
    según los canales elegidos.
  </div>
</details>

<details>
  <summary>🎥 ¿Puedo invitar a una persona interesada a una formación interna?</summary>
  <div>
    En general, conviene distinguir entre las presentaciones
    públicas y los encuentros reservados a Ambassadors.
    <br><br>
    Comprueba con el organizador
    si la reunión admite participantes externos.
  </div>
</details>

<details>
  <summary>🤝 ¿Tengo que realizar siempre una llamada a tres?</summary>
  <div>
    No. Es una herramienta útil para aprender
    y aclarar dudas junto con un Sponsor,
    no una obligación en cada conversación.
  </div>
</details>

<details>
  <summary>🏅 ¿Tengo que alcanzar Silver durante los primeros 30 días?</summary>
  <div>
    No. Es un posible objetivo operativo,
    no una condición necesaria
    para completar la formación inicial.
  </div>
</details>

<!-- CUESTIONARIO -->

<h3 class="ob-title">🧠 18. Pon a prueba tus conocimientos</h3>

<div class="ob-quiz">
  <span class="ob-label">PREGUNTA 01</span>
  <h4>¿Cuál es el objetivo de la primera llamada de incorporación?</h4>
  <p>A. Presionar para conseguir clientes inmediatamente.</p>
  <p>B. Conocerse y organizar los primeros pasos.</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Sirve para conocer los objetivos,
      aclarar preguntas e iniciar la formación.
    </div>
  </details>
</div>

<div class="ob-quiz">
  <span class="ob-label">PREGUNTA 02</span>
  <h4>¿Cuántas horas al día contempla el perfil Starter?</h4>
  <p>A. 1 hora</p>
  <p>B. 3 horas</p>
  <p>C. 6 horas</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>A. Una hora.</strong>
      Es un perfil orientativo propuesto por el equipo.
    </div>
  </details>
</div>

<div class="ob-quiz">
  <span class="ob-label">PREGUNTA 03</span>
  <h4>¿Cuándo está prevista la formación de The Travel Legends?</h4>
  <p>A. Lunes a las 18:30</p>
  <p>B. Miércoles a las 21:00</p>
  <p>C. Viernes a las 20:00</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Los miércoles a las 21:00,
      según el calendario de los apuntes.
    </div>
  </details>
</div>

<div class="ob-quiz">
  <span class="ob-label">PREGUNTA 04</span>
  <h4>¿Qué encuentros están pensados para invitar a posibles clientes?</h4>
  <p>A. Las presentaciones públicas.</p>
  <p>B. Todas las reuniones internas indistintamente.</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>A.</strong>
      Las presentaciones públicas están dirigidas
      a personas interesadas en conocer la plataforma
      y la actividad.
    </div>
  </details>
</div>

<div class="ob-quiz">
  <span class="ob-label">PREGUNTA 05</span>
  <h4>¿Para qué sirve Social Academy?</h4>
  <p>A. Para desarrollar comunicación y contenidos para redes sociales.</p>
  <p>B. Para calcular los puntos Dual Team.</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>A.</strong>
      Se centra en redes sociales,
      Personal Branding y contenidos digitales.
    </div>
  </details>
</div>

<div class="ob-quiz">
  <span class="ob-label">PREGUNTA 06</span>
  <h4>¿El plan de 30 días garantiza alcanzar Silver?</h4>
  <p>A. Sí</p>
  <p>B. No</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Es una guía operativa;
      los resultados dependen de la actividad
      y del cumplimiento de los requisitos.
    </div>
  </details>
</div>

<!-- CONCLUSIÓN -->

<h3 class="ob-title">🎯 El concepto que debes recordar</h3>

<div class="ob-final">
  <h4>🎓 Formación, práctica y acompañamiento</h4>
  <p>
    La incorporación proporciona al nuevo Ambassador
    las herramientas y la confianza necesarias
    para dar sus primeros pasos.
    <br><br>
    El recorrido comienza con la primera llamada
    con el Sponsor, continúa mediante academias,
    manuales y reuniones semanales
    y se consolida con la práctica.
    <br><br>
    <strong>
      El objetivo no es aprenderlo todo inmediatamente,
      sino desarrollar autonomía
      y poder acompañar posteriormente
      a otras personas.
    </strong>
  </p>
</div>

</div>
</section>
`);
