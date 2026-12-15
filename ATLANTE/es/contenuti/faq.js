
window.registraSezione("faq", `
<section class="section" id="faq" data-group="formazione">
<style>
#faq{--a:#0a8194;--ink:#153b52;--muted:#587181;--line:#dce9ee}
#faq .av-intro{font-size:14px;line-height:1.85;color:var(--muted)}
#faq .av-nav{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0}
#faq .av-nav a{background:#e8f5f6;border-radius:20px;padding:8px 12px;color:#11677b;text-decoration:none;font-size:12px;font-weight:750}
#faq .av-panel{border:1px solid var(--line);border-radius:18px;padding:22px;margin:23px 0;background:#fbfdfe}
#faq .av-panel h3{color:var(--ink);font-size:21px;margin:0 0 10px}
#faq .av-panel h4{color:var(--ink);font-size:16px;margin:20px 0 10px}
#faq .av-panel p,#faq .av-panel li{font-size:13px;line-height:1.85;color:var(--muted)}
#faq .av-tag{display:inline-block;background:#e5f7f3;color:#087984;padding:7px 11px;border-radius:25px;font-size:11px;font-weight:850;margin-bottom:13px}
#faq .av-alert{background:#fff8e9;border-left:4px solid #d3a044;border-radius:9px;padding:14px 16px;font-size:13px;line-height:1.8;color:#775b29;margin:16px 0}
#faq .av-help{background:#eaf7f4;border-left:4px solid #16a393;border-radius:9px;padding:14px 16px;font-size:13px;line-height:1.8;color:#315b56;margin:16px 0}
#faq .av-check{display:flex;align-items:flex-start;gap:11px;padding:11px 12px;border:1px solid #e4edf0;background:white;border-radius:10px;margin:8px 0;cursor:pointer;font-size:13px;line-height:1.7;color:#345a6b}
#faq .av-check input{width:17px;height:17px;flex:none;margin-top:3px;accent-color:var(--a)}
#faq .av-check:has(input:checked){background:#eef9f5;border-color:#bfe2d6}
#faq .av-check:has(input:checked) span{text-decoration:line-through;opacity:.68}
#faq .av-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:17px 0}
#faq .av-field{display:flex;flex-direction:column;gap:6px;font-size:12px;color:#33566a;font-weight:700}
#faq .av-field input,#faq .av-field textarea,#faq .av-field select{width:100%;min-width:0;border:1px solid #cbdfe6;border-radius:9px;padding:11px;background:white;color:#153a52;font:inherit;font-weight:400;box-sizing:border-box}
#faq .av-field textarea{min-height:76px;resize:vertical}
#faq .av-field.full{grid-column:1/-1}
#faq .av-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:15px 0}
#faq .av-card{border:1px solid var(--line);border-radius:13px;padding:15px;background:#f2f8fb}
#faq .av-card strong{display:block;color:var(--ink);margin-bottom:8px;font-size:14px}
#faq .av-card p{margin:0}
#faq .av-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:16px 0}
#faq .av-links a{display:flex;align-items:center;gap:9px;border:1px solid #cee5e9;background:#eef8f9;border-radius:11px;padding:12px;text-decoration:none;color:#116477;font-weight:750;font-size:12px;line-height:1.5}
#faq .av-links a:hover{background:#ddf1f3}
#faq .av-script{background:white;border-left:4px solid #1596a5;border-radius:10px;padding:16px;margin:14px 0;color:#365f71;font-size:14px;line-height:1.85}
#faq .av-script strong{display:block;color:#164158;margin-bottom:8px}
#faq .av-table{width:100%;border-collapse:collapse;min-width:490px}
#faq .av-table th{background:#123950;color:white;padding:11px;text-align:left;font-size:12px}
#faq .av-table td{padding:11px;border-bottom:1px solid #e1eaf0;font-size:12px;line-height:1.65;color:#426476;vertical-align:top}
#faq .av-scroll{overflow-x:auto;border:1px solid #dce9ef;border-radius:12px;margin:15px 0}
#faq .av-days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;margin:15px 0}
#faq .av-days div{background:#eef6f9;border-radius:7px;padding:8px 3px;text-align:center;font-size:11px;color:#395f72}
#faq .av-days input{width:100%;max-width:95px;padding:6px 2px;text-align:center;border:1px solid #c7e0e7;border-radius:6px;box-sizing:border-box}
#faq .av-progress{height:13px;background:#e1edf1;border-radius:20px;overflow:hidden;margin:10px 0}
#faq .av-progress-bar{height:100%;background:linear-gradient(90deg,#159e92,#087d94);width:0;transition:width .2s}
#faq .av-progress-label{font-size:13px;color:#35566a;font-weight:800}
#faq .av-actions{display:flex;gap:9px;flex-wrap:wrap;margin:20px 0}
#faq .av-btn{background:#123d56;color:white;border:0;border-radius:10px;padding:11px 15px;font-size:12px;font-weight:800;cursor:pointer}
#faq .av-btn.secondary{background:#eaf1f5;color:#254c62}
#faq .av-sub{font-size:12px;color:#708795;line-height:1.7}
#faq .av-final{background:linear-gradient(135deg,#113a56,#0c8796);color:white;padding:24px;border-radius:18px;margin:24px 0}
#faq .av-final h3{color:white;margin:0 0 10px}
#faq .av-final p{color:#e1f4f7;line-height:1.85;font-size:13px}
@media(max-width:720px){
#faq .av-fields,#faq .av-links{grid-template-columns:1fr}
#faq .av-grid{grid-template-columns:1fr}
#faq .av-panel{padding:16px}
#faq .av-days{grid-template-columns:repeat(4,minmax(0,1fr))}
}
</style>

<div class="section-head">
  <span class="kicker">Capítulo 14 · Manual práctico del Sponsor</span>
  <h2>Cómo iniciar a un nuevo Ambassador</h2>
  <p>
    Una guía para seguir paso a paso:
    bienvenida, configuración, plan personal,
    primeros contactos y acompañamiento.
  </p>
</div>

<div class="section-body">

<p class="av-intro">
  ¿Acabas de inscribir a una nueva persona?
  <strong>Abre esta página junto a ella.</strong>
  Comiencen por el primer bloque, realicen las actividades,
  completen los campos y marquen las casillas.
  <br><br>
  El recorrido sigue las secciones operativas del
  Manual Operativo The Travel Legends de octubre de 2026.
</p>

<div class="av-help">
  <strong>📌 Cómo utilizar esta guía</strong>
  <br>
  1. El Sponsor abre el capítulo durante la llamada.
  <br>
  2. El nuevo Ambassador realiza los pasos desde su cuenta.
  <br>
  3. Completen juntos los objetivos y el calendario.
  <br>
  4. Marquen las actividades realizadas.
  <br>
  5. Retomen el recorrido donde lo dejaron en la próxima reunión.
</div>

<!-- PROGRESO -->

<div class="av-panel">
  <span class="av-tag">TU RECORRIDO</span>
  <h3>📊 Progreso de la guía</h3>

  <div class="av-progress">
    <div class="av-progress-bar" id="av-progress-bar"></div>
  </div>

  <div class="av-progress-label" id="av-progress-label">
    0 actividades completadas
  </div>

  <p class="av-sub">
    Las casillas y las notas se guardan en el navegador
    de este dispositivo.
    No se sincronizan con otros dispositivos.
  </p>

  <div class="av-actions">
    <button type="button" class="av-btn"
            onclick="window.print()">
      🖨️ Imprimir la guía
    </button>
    <button type="button" class="av-btn secondary"
            onclick="window.avviaTeamReset()">
      ↺ Restablecer la ficha
    </button>
  </div>
</div>

<!-- NAVEGACIÓN -->

<nav class="av-nav" aria-label="Pasos de incorporación">
  <a href="#av-01">01 · Bienvenida</a>
  <a href="#av-02">02 · Primera llamada</a>
  <a href="#av-03">03 · Objetivos</a>
  <a href="#av-04">04 · Configuración</a>
  <a href="#av-05">05 · Enlaces</a>
  <a href="#av-06">06 · Eventos</a>
  <a href="#av-07">07 · Contactos</a>
  <a href="#av-08">08 · Primeras invitaciones</a>
  <a href="#av-09">09 · Revisión de 7 días</a>
  <a href="#av-10">10 · Primeros 30 días</a>
</nav>

<!-- PASO 1 -->

<div class="av-panel" id="av-01">
  <span class="av-tag">PASO 01 · JUSTO DESPUÉS DE INSCRIBIRSE</span>
  <h3>👋 Da la bienvenida al nuevo miembro</h3>

  <p>
    Abre WhatsApp y envía este mensaje,
    personalizándolo con su nombre.
  </p>

  <div class="av-script">
    <strong>📱 Mensaje de bienvenida</strong>

    ¡Hola, [Nombre]! 😊 ¡Bienvenido/a al equipo!
    Me alegra mucho que empecemos este camino juntos.
    <br><br>
    Te acompañaré en los primeros pasos para que
    conozcas las herramientas y nuestra forma de trabajar.
    <br><br>
    Lo primero será organizar una breve llamada
    de inicio para dejar todo preparado.
    ¿Cuándo tienes disponibilidad?
  </div>

  <div class="av-fields">
    <label class="av-field">
      Nombre del nuevo Ambassador
      <input data-av-field="nome"
             placeholder="Nombre y apellidos">
    </label>

    <label class="av-field">
      Fecha de inscripción
      <input data-av-field="iscrizione" type="date">
    </label>

    <label class="av-field">
      Nombre del Sponsor
      <input data-av-field="sponsor"
             placeholder="Nombre del Sponsor">
    </label>

    <label class="av-field">
      Primera llamada
      <input data-av-field="prima-call" type="datetime-local">
    </label>
  </div>

  <h4>✅ Actividades por completar</h4>

  <label class="av-check">
    <input type="checkbox" data-av-check="p1a">
    <span>He enviado el mensaje de bienvenida.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p1b">
    <span>Hemos programado la primera llamada.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p1c">
    <span>Hemos comprobado que la inscripción se realizó correctamente.</span>
  </label>
</div>

<!-- PASO 2 -->

<div class="av-panel" id="av-02">
  <span class="av-tag">PASO 02 · DURANTE LA PRIMERA LLAMADA</span>
  <h3>🧭 Completen el perfil de trabajo</h3>

  <p>
    Esta es la Parte 1 del manual de Paolo.
    No empieces explicando todos los bonos:
    primero conoce a la persona y el tiempo
    del que dispone.
  </p>

  <h4>A. Elijan un perfil de dedicación</h4>

  <div class="av-fields">
    <label class="av-field full">
      Perfil de dedicación
      <select data-av-field="profilo">
        <option value="">Seleccionar...</option>
        <option>STARTER · 1 hora al día</option>
        <option>PRO · 3 horas al día</option>
        <option>LEGEND / FULL-TIME · 6 o más horas al día</option>
      </select>
    </label>
  </div>

  <h4>B. Anoten los horarios reales</h4>

  <p>
    Escriban las franjas horarias disponibles,
    por ejemplo, 20:00–21:00.
  </p>

  <div class="av-days">
    <div>Lun<input data-av-field="ora-lun" placeholder="Horario"></div>
    <div>Mar<input data-av-field="ora-mar" placeholder="Horario"></div>
    <div>Mié<input data-av-field="ora-mer" placeholder="Horario"></div>
    <div>Jue<input data-av-field="ora-gio" placeholder="Horario"></div>
    <div>Vie<input data-av-field="ora-ven" placeholder="Horario"></div>
    <div>Sáb<input data-av-field="ora-sab" placeholder="Horario"></div>
    <div>Dom<input data-av-field="ora-dom" placeholder="Horario"></div>
  </div>

  <h4>C. Elijan la modalidad de trabajo</h4>

  <div class="av-fields">
    <label class="av-field full">
      Modalidad preferida
      <select data-av-field="strada">
        <option value="">Seleccionar...</option>
        <option>OFFLINE · Contactos personales y eventos</option>
        <option>ONLINE · Redes sociales y herramientas digitales</option>
        <option>HÍBRIDA · Online + Offline</option>
      </select>
    </label>
  </div>

  <h4>D. Completen el mapa personal</h4>

  <div class="av-fields">
    <label class="av-field full">
      ¿Cuáles son tus 3 puntos fuertes?
      <textarea data-av-field="forze"
        placeholder="Ej.: organización, relaciones, creatividad..."></textarea>
    </label>

    <label class="av-field full">
      ¿Cuáles son tus miedos o dificultades?
      <textarea data-av-field="paure"
        placeholder="Ej.: hablar con desconocidos, utilizar redes sociales..."></textarea>
    </label>

    <label class="av-field full">
      ¿Qué aprendiste de tus experiencias anteriores?
      <textarea data-av-field="esperienze"
        placeholder="Una enseñanza que puedas aplicar a esta actividad..."></textarea>
    </label>
  </div>

  <label class="av-check">
    <input type="checkbox" data-av-check="p2a">
    <span>Perfil de dedicación elegido y calendario completado.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p2b">
    <span>Modalidad Offline, Online o Híbrida elegida.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p2c">
    <span>Mapa personal completado juntos.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p2d">
    <span>Hemos hablado de los miedos iniciales y del apoyo disponible.</span>
  </label>
</div>

<!-- PASO 3 -->

<div class="av-panel" id="av-03">
  <span class="av-tag">PASO 03 · PRIMERA LLAMADA</span>
  <h3>🎯 Escriban los objetivos</h3>

  <p>
    Sigan la Parte 2 del manual:
    visión a tres meses y a un año,
    seguida de la planificación de las acciones.
  </p>

  <div class="av-fields">
    <label class="av-field full">
      Objetivo a 90 días
      <textarea data-av-field="obiettivo-90"
        placeholder="¿Qué te gustaría haber aprendido o conseguido en 3 meses?"></textarea>
    </label>

    <label class="av-field full">
      Objetivo a un año
      <textarea data-av-field="obiettivo-anno"
        placeholder="¿Cuál es tu meta a largo plazo?"></textarea>
    </label>

    <label class="av-field">
      Invitaciones semanales deseadas
      <input data-av-field="inviti-settimana"
             type="number" min="0" placeholder="Ej.: 5">
    </label>

    <label class="av-field">
      Primera fecha de revisión
      <input data-av-field="verifica-obiettivi" type="date">
    </label>
  </div>

  <div class="av-help">
    <strong>📘 Del manual: la regla 10–5–2–1</strong>
    <br>
    Paolo la presenta como un ejemplo de planificación:
    10 invitaciones, 5 presentaciones vistas,
    2 conversaciones de profundización
    y 1 nueva inscripción.
    <br><br>
    No es una tasa de conversión garantizada.
    Los resultados reales pueden variar.
  </div>

  <label class="av-check">
    <input type="checkbox" data-av-check="p3a">
    <span>Objetivos a 90 días escritos.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p3b">
    <span>Objetivos a un año escritos.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p3c">
    <span>Hemos establecido un ritmo de actividad realista.</span>
  </label>
</div>

<!-- PASO 4 -->

<div class="av-panel" id="av-04">
  <span class="av-tag">PASO 04 · CONFIGURACIÓN OPERATIVA</span>
  <h3>📱 Configuren las herramientas</h3>

  <p>
    Sigan la Parte 3 del manual y comprueben
    cada configuración en el dispositivo
    del nuevo Ambassador.
  </p>

  <h4>WhatsApp Business</h4>

  <label class="av-check">
    <input type="checkbox" data-av-check="p4a">
    <span>WhatsApp Business instalado o configurado.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p4b">
    <span>Foto de perfil clara y reconocible.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p4c">
    <span>Descripción de la actividad añadida.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p4d">
    <span>Correo electrónico u otra forma de contacto comprobada.</span>
  </label>

  <h4>Instagram / Facebook / TikTok</h4>

  <label class="av-check">
    <input type="checkbox" data-av-check="p4e">
    <span>Elegida la red social que se utilizará inicialmente.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p4f">
    <span>Foto de perfil actualizada.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p4g">
    <span>Biografía en 3 líneas: quién soy, a quién ayudo y qué hago.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p4h">
    <span>Enlace adecuado añadido a la biografía, si es necesario.</span>
  </label>

  <h4>Accesos corporativos y reuniones</h4>

  <label class="av-check">
    <input type="checkbox" data-av-check="p4i">
    <span>Acceso a Travel Advantage comprobado.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p4j">
    <span>Acceso a MWR Life / Biz Center comprobado.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p4k">
    <span>Zoom u otra herramienta de videoconferencia disponible.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p4l">
    <span>Telegram instalado, si es necesario para el grupo.</span>
  </label>

  <div class="av-alert">
    No solicites las contraseñas del nuevo miembro.
    Las operaciones de su cuenta personal
    deben realizarlas su propio titular.
  </div>
</div>

<!-- PASO 5 -->

<div class="av-panel" id="av-05">
  <span class="av-tag">PASO 05 · CAJA DE HERRAMIENTAS</span>
  <h3>🔗 Abran juntos los enlaces del manual</h3>

  <p>
    Estos enlaces se han extraído directamente
    del PDF original de Paolo.
    Algunos requieren acceso o autorización.
  </p>

  <h4>🎓 The Travel Legends</h4>

  <div class="av-links">
    <a href="https://t.me/+dguZ8aXJyio1OGJk"
       target="_blank" rel="noopener noreferrer">
      💬 Grupo de Telegram ↗
    </a>

    <a href="https://docs.google.com/forms/d/e/1FAIpQLSf5pNWQC-08cG4rFCuPTjVAz1dNsvv78Pz6LgJ0svN5zlJ54g/viewform"
       target="_blank" rel="noopener noreferrer">
      🤖 Solicitud del Asistente Legendario IA ↗
    </a>

    <a href="https://www.thetravellegends.com/networker-school"
       target="_blank" rel="noopener noreferrer">
      📚 Networker School ↗
    </a>

    <a href="https://drive.google.com/file/d/1Aby5ZeVbrvw9nEwA_a_GDoewQgveH1hJ/view?usp=sharing"
       target="_blank" rel="noopener noreferrer">
      📄 Guía Completa MWR Life ↗
    </a>
  </div>

  <h4>✈️ Travel Advantage</h4>

  <div class="av-links">
    <a href="https://www.traveladvantage.com/home"
       target="_blank" rel="noopener noreferrer">
      🏨 Plataforma de reservas ↗
    </a>

    <a href="https://www.facebook.com/groups/275428722997111"
       target="_blank" rel="noopener noreferrer">
      👥 Grupo de Facebook de testimonios ↗
    </a>

    <a href="https://mwrlifecontent-pro.s3.amazonaws.com/PDF-and-other-files/travelstories-IT.pdf"
       target="_blank" rel="noopener noreferrer">
      🌍 Concurso Travel Stories ↗
    </a>

    <a href="https://mwrlifecontent-pro.s3.amazonaws.com/PDF-and-other-files/LoyaltyPoints-IT.pdf?v=26.01.02"
       target="_blank" rel="noopener noreferrer">
      ⭐ Programa de Puntos de Fidelidad ↗
    </a>
  </div>

  <h4>💼 MWR Life</h4>

  <div class="av-links">
    <a href="https://www.mwrlife.com/"
       target="_blank" rel="noopener noreferrer">
      💻 MWR Life / Back Office ↗
    </a>

    <a href="https://canva.link/oean74xzjyd01zi"
       target="_blank" rel="noopener noreferrer">
      🎨 Plantilla de presentación unificada ↗
    </a>

    <a href="https://mwrlife.online/"
       target="_blank" rel="noopener noreferrer">
      🎥 Presentación online ↗
    </a>

    <a href="https://mwrlife.globalewallet.com/MemberLogin.aspx?ReturnUrl=%2F"
       target="_blank" rel="noopener noreferrer">
      💰 Acceso a E-Wallet ↗
    </a>

    <a href="https://hub.mwrlife.com/"
       target="_blank" rel="noopener noreferrer">
      📊 MWR Life HUB ↗
    </a>
  </div>

  <div class="av-alert">
    Los enlaces son los incluidos en el manual
    de octubre de 2026.
    <br><br>
    No se ha comprobado que todas las páginas
    sigan activas o que todos los accesos
    estén incluidos en cada membresía.
    <br><br>
    Verifícalos antes de compartirlos
    con los nuevos miembros.
    Algunos documentos enlazados están en italiano.
  </div>

  <label class="av-check">
    <input type="checkbox" data-av-check="p5a">
    <span>Se ha unido al grupo de Telegram con su consentimiento.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p5b">
    <span>Acceso a Networker School comprobado.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p5c">
    <span>Manual o Guía Completa MWR Life compartido.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p5d">
    <span>El nuevo miembro sabe encontrar las plataformas de la empresa.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p5e">
    <span>Ha recibido los enlaces de los recursos que realmente necesita.</span>
  </label>
</div>

<!-- PASO 6 -->

<div class="av-panel" id="av-06">
  <span class="av-tag">PASO 06 · ORGANIZA EL CALENDARIO</span>
  <h3>📅 Programen las citas reales</h3>

  <p>
    El manual indica que deben anotarse
    el evento de lanzamiento,
    el primer gran evento
    y la reunión de seguimiento con el Sponsor.
  </p>

  <div class="av-fields">
    <label class="av-field">
      Evento de lanzamiento
      <input data-av-field="evento-inizio" type="datetime-local">
    </label>

    <label class="av-field">
      Modalidad / lugar
      <input data-av-field="evento-luogo"
             placeholder="Zoom, presencial, ciudad...">
    </label>

    <label class="av-field">
      Primer gran evento
      <input data-av-field="evento-grande"
             placeholder="Nombre del evento">
    </label>

    <label class="av-field">
      Fecha del evento
      <input data-av-field="evento-data" type="date">
    </label>

    <label class="av-field">
      Primera revisión con el Sponsor
      <input data-av-field="check-7" type="datetime-local">
    </label>

    <label class="av-field">
      Próxima sesión de formación
      <input data-av-field="call-team" type="datetime-local">
    </label>
  </div>

  <h4>Actividades semanales de tus apuntes</h4>

  <div class="av-scroll">
    <table class="av-table">
      <thead>
        <tr>
          <th>Día</th>
          <th>Hora</th>
          <th>Actividad</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Lunes</td>
          <td>21:00 / 21:15</td>
          <td>Formación Team Italia / Presentación Paolo-Simone</td>
        </tr>
        <tr>
          <td>Martes</td>
          <td>18:30 / 20:30</td>
          <td>CEO Call / Presentación Team Italia</td>
        </tr>
        <tr>
          <td>Miércoles</td>
          <td>21:00</td>
          <td>Formación The Travel Legends</td>
        </tr>
        <tr>
          <td>Jueves</td>
          <td>20:30</td>
          <td>Presentación Team Italia / Formación Team Tropicana</td>
        </tr>
        <tr>
          <td>Viernes</td>
          <td>21:15</td>
          <td>Presentación Paolo-Simone</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p class="av-sub">
    Los horarios proceden de los apuntes compartidos
    y están expresados en horario de Italia.
    <br><br>
    Las coincidencias del lunes y el jueves
    deben aclararse con los organizadores.
    Confirma siempre los horarios actuales
    y su equivalencia en tu zona horaria.
  </p>

  <label class="av-check">
    <input type="checkbox" data-av-check="p6a">
    <span>Evento de lanzamiento programado o fecha pendiente acordada.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p6b">
    <span>Primera formación seleccionada.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p6c">
    <span>Revisión con el Sponsor programada durante la primera semana, si es posible.</span>
  </label>
</div>

<!-- PASO 7 -->

<div class="av-panel" id="av-07">
  <span class="av-tag">PASO 07 · PARTE 5 DEL MANUAL</span>
  <h3>🗂️ Prepara tu historia y tu lista de contactos</h3>

  <h4>A. Escriban la historia personal en 4 partes</h4>

  <div class="av-fields">
    <label class="av-field full">
      1. ¿Quién soy y a qué me dedico?
      <textarea data-av-field="storia-1"></textarea>
    </label>

    <label class="av-field full">
      2. ¿Qué buscaba o qué me faltaba?
      <textarea data-av-field="storia-2"></textarea>
    </label>

    <label class="av-field full">
      3. ¿Cómo conocí Travel Advantage y por qué lo elegí?
      <textarea data-av-field="storia-3"></textarea>
    </label>

    <label class="av-field full">
      4. ¿Cuál es mi visión de futuro?
      <textarea data-av-field="storia-4"></textarea>
    </label>
  </div>

  <h4>B. Comiencen la lista de 60 personas</h4>

  <p>
    En el manual Paolo propone cuatro grupos
    de 15 personas:
    <strong>Familia, Trabajo, Aficiones y Profesionales</strong>.
    <br><br>
    El objetivo es organizar contactos pertinentes,
    no enviar mensajes indiscriminadamente.
  </p>

  <div class="av-grid">
    <div class="av-card">
      <strong>👨‍👩‍👧 Familia</strong>
      <p>Objetivo del manual: 15 contactos.</p>
    </div>

    <div class="av-card">
      <strong>💼 Trabajo</strong>
      <p>Objetivo del manual: 15 contactos.</p>
    </div>

    <div class="av-card">
      <strong>🎨 Aficiones</strong>
      <p>Objetivo del manual: 15 contactos.</p>
    </div>
  </div>

  <div class="av-card">
    <strong>🤝 Profesionales</strong>
    <p>Objetivo del manual: 15 contactos.</p>
  </div>

  <div class="av-fields">
    <label class="av-field">
      Contactos familiares
      <input data-av-field="contatti-famiglia"
             type="number" min="0" max="15" placeholder="0">
    </label>

    <label class="av-field">
      Contactos de trabajo
      <input data-av-field="contatti-lavoro"
             type="number" min="0" max="15" placeholder="0">
    </label>

    <label class="av-field">
      Contactos de aficiones
      <input data-av-field="contatti-hobby"
             type="number" min="0" max="15" placeholder="0">
    </label>

    <label class="av-field">
      Contactos profesionales
      <input data-av-field="contatti-professionisti"
             type="number" min="0" max="15" placeholder="0">
    </label>
  </div>

  <div class="av-help">
    <strong>📌 Clasificación de contactos del manual</strong>
    <br>
    + = contacto potencialmente muy interesado.
    <br>
    = = interés por conocer.
    <br>
    - = interés no evidente.
    <br><br>
    Estas clasificaciones son orientativas,
    no juicios sobre las personas.
    <br><br>
    Utilicen una hoja de contactos
    o un CRM adecuado
    y respeten las preferencias
    de los destinatarios.
  </div>

  <label class="av-check">
    <input type="checkbox" data-av-check="p7a">
    <span>Historia personal escrita en las cuatro partes.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p7b">
    <span>Preparada una versión breve de la historia (unos 30 segundos).</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p7c">
    <span>Lista de contactos iniciada y dividida en las cuatro categorías.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p7d">
    <span>Hemos hablado con el Sponsor sobre el uso correcto de la lista.</span>
  </label>
</div>

<!-- PASO 8 -->

<div class="av-panel" id="av-08">
  <span class="av-tag">PASO 08 · COMIENZA LA PRÁCTICA</span>
  <h3>💬 Primeras conversaciones con el Sponsor</h3>

  <p>
    Paolo propone comenzar con
    <strong>tres contactos</strong>
    utilizando el apoyo del Sponsor.
    <br><br>
    Deben ser personas que estén
    realmente dispuestas a hablar del tema.
  </p>

  <div class="av-script">
    <strong>Ejemplo de invitación</strong>

    ¡Hola! 😊 He conocido una plataforma
    dedicada a los viajes y me he acordado de ti.
    <br><br>
    Como sé que te gusta viajar,
    ¿te gustaría saber cómo funciona?
  </div>

  <div class="av-fields">
    <label class="av-field">
      Primeras conversaciones iniciadas
      <input data-av-field="primi-inviti"
             type="number" min="0" placeholder="Ej.: 3">
    </label>

    <label class="av-field">
      Presentaciones acordadas
      <input data-av-field="presentazioni"
             type="number" min="0" placeholder="Ej.: 1">
    </label>

    <label class="av-field full">
      Preguntas que han surgido
      <textarea data-av-field="domande-contatti"
        placeholder="Anota las preguntas que quieras resolver con tu Sponsor, sin incluir datos sensibles de los contactos."></textarea>
    </label>
  </div>

  <label class="av-check">
    <input type="checkbox" data-av-check="p8a">
    <span>Hemos practicado juntos un mensaje de invitación.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p8b">
    <span>El nuevo Ambassador ha iniciado sus primeras conversaciones.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p8c">
    <span>Hemos identificado una presentación pública adecuada.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p8d">
    <span>Hemos explicado cómo funciona una llamada a tres.</span>
  </label>
</div>

<!-- PASO 9 -->

<div class="av-panel" id="av-09">
  <span class="av-tag">PASO 09 · DENTRO DE LOS PRIMEROS 7 DÍAS</span>
  <h3>📞 Primera revisión con el Sponsor</h3>

  <p>
    El manual indica realizar una llamada
    de seguimiento y coordinación.
    <br><br>
    Abre esta ficha y revisen juntos
    los puntos completados.
  </p>

  <h4>Preguntas durante la revisión</h4>

  <div class="av-script">
    1. ¿Has encontrado todas las herramientas?
    <br>
    2. ¿Has tenido dificultades con Travel Advantage o Biz Center?
    <br>
    3. ¿Has conseguido organizar tus horarios?
    <br>
    4. ¿Has preparado tu historia personal y tu lista de contactos?
    <br>
    5. ¿Qué preguntas han surgido en las conversaciones?
    <br>
    6. ¿Cuál es el próximo paso concreto que podemos acordar?
  </div>

  <div class="av-fields">
    <label class="av-field full">
      Dificultades por resolver
      <textarea data-av-field="difficolta-check"></textarea>
    </label>

    <label class="av-field full">
      Próxima actividad acordada
      <textarea data-av-field="prossima-attivita"></textarea>
    </label>

    <label class="av-field">
      Fecha de la próxima revisión
      <input data-av-field="prossimo-check"
             type="datetime-local">
    </label>
  </div>

  <label class="av-check">
    <input type="checkbox" data-av-check="p9a">
    <span>Hemos realizado la llamada de seguimiento.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p9b">
    <span>Hemos revisado las dificultades iniciales.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p9c">
    <span>Hemos acordado las actividades de la próxima semana.</span>
  </label>
</div>

<!-- PASO 10 -->

<div class="av-panel" id="av-10">
  <span class="av-tag">PASO 10 · RECORRIDO DE 30 DÍAS</span>
  <h3>🚀 Sigue el progreso del primer mes</h3>

  <div class="av-card">
    <strong>🌱 Semana 1 — Incorporación y configuración</strong>
    <p>
      Accesos, perfil de trabajo,
      objetivos, herramientas y calendario.
    </p>
  </div>

  <label class="av-check">
    <input type="checkbox" data-av-check="p10a">
    <span>Semana 1: actividades iniciales comprobadas.</span>
  </label>

  <div class="av-card">
    <strong>💬 Semana 2 — Primeras invitaciones</strong>
    <p>
      Conversaciones, presentaciones
      y primeras citas con acompañamiento.
    </p>
  </div>

  <label class="av-check">
    <input type="checkbox" data-av-check="p10b">
    <span>Semana 2: primeras acciones prácticas realizadas.</span>
  </label>

  <div class="av-card">
    <strong>🔄 Semana 3 — Seguimiento</strong>
    <p>
      Conversaciones de profundización,
      resolución de dudas
      y posibles primeras inscripciones.
    </p>
  </div>

  <label class="av-check">
    <input type="checkbox" data-av-check="p10c">
    <span>Semana 3: seguimiento y actividades revisadas.</span>
  </label>

  <div class="av-card">
    <strong>🏅 Semana 4 — Rangos y duplicación</strong>
    <p>
      Comprobación de los requisitos de rango,
      acompañamiento de posibles nuevos inscritos
      y planificación del mes siguiente.
    </p>
  </div>

  <label class="av-check">
    <input type="checkbox" data-av-check="p10d">
    <span>Semana 4: resultados revisados y nuevo plan preparado.</span>
  </label>

  <h4>Resumen final</h4>

  <div class="av-fields">
    <label class="av-field">
      Presentaciones realizadas
      <input data-av-field="tot-presentazioni"
             type="number" min="0">
    </label>

    <label class="av-field">
      Nuevos clientes
      <input data-av-field="tot-clienti"
             type="number" min="0">
    </label>

    <label class="av-field">
      Nuevos Ambassadors
      <input data-av-field="tot-ambassador"
             type="number" min="0">
    </label>

    <label class="av-field">
      Rango comprobado en Biz Center
      <input data-av-field="rank"
             placeholder="Rango alcanzado realmente">
    </label>

    <label class="av-field full">
      Próximos objetivos
      <textarea data-av-field="mese-successivo"></textarea>
    </label>
  </div>

  <div class="av-alert">
    <strong>
      El objetivo Silver del manual es una meta operativa.
    </strong>
    <br>
    Tres inscripciones o completar los primeros 30 días
    no garantizan automáticamente
    alcanzar ese rango ni recibir
    una compensación mensual.
    <br><br>
    Comprueben siempre todos los requisitos
    del plan vigente.
  </div>

  <label class="av-check">
    <input type="checkbox" data-av-check="p10e">
    <span>Hemos comprobado los resultados reales en Biz Center.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p10f">
    <span>Hemos definido el plan de los próximos 30 días.</span>
  </label>

  <label class="av-check">
    <input type="checkbox" data-av-check="p10g">
    <span>El nuevo Ambassador sabe dónde encontrar esta guía para acompañar a otras personas.</span>
  </label>
</div>

<!-- CIERRE -->

<div class="av-final">
  <h3>🤝 Has completado el recorrido de incorporación</h3>

  <p>
    Ahora el nuevo Ambassador conoce las herramientas
    principales, ha definido su forma de trabajar,
    ha empezado a ponerla en práctica
    y sabe a quién acudir cuando necesita apoyo.
    <br><br>
    <strong>
      El siguiente objetivo es desarrollar su autonomía
      y continuar con la formación.
    </strong>
  </p>
</div>

<p class="av-sub">
  Fuente: Manual Operativo The Travel Legends,
  octubre de 2026.
  <br><br>
  La estructura de esta página se ha adaptado
  para su utilización práctica por parte del Sponsor.
  Los enlaces proceden de los documentos
  originales compartidos.
</p>

</div>
</section>
`);

/* ==========================================================
   PROGRESO Y GUARDADO LOCAL
   La versión española utiliza su propio almacenamiento.
   ========================================================== */

(function () {
  const storageKey = "atlante-avviamento-es-v1";
  let currentSection = null;

  function readSaved() {
    try {
      return JSON.parse(
        localStorage.getItem(storageKey) || "{}"
      );
    } catch (e) {
      return {};
    }
  }

  function saveData() {
    if (!currentSection || !currentSection.isConnected) return;

    const result = {};

    currentSection
      .querySelectorAll("[data-av-check]")
      .forEach(el => {
        result["check:" + el.dataset.avCheck] = el.checked;
      });

    currentSection
      .querySelectorAll("[data-av-field]")
      .forEach(el => {
        result["field:" + el.dataset.avField] = el.value;
      });

    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(result)
      );
    } catch (e) {
      // La página sigue funcionando aunque no se pueda guardar.
    }
  }

  function updateProgress() {
    if (!currentSection || !currentSection.isConnected) return;

    const checks = Array.from(
      currentSection.querySelectorAll("[data-av-check]")
    );

    const completed = checks.filter(
      el => el.checked
    ).length;

    const total = checks.length;
    const percent = total
      ? Math.round(completed / total * 100)
      : 0;

    const bar = currentSection.querySelector(
      "#av-progress-bar"
    );

    const label = currentSection.querySelector(
      "#av-progress-label"
    );

    if (bar) {
      bar.style.width = percent + "%";
    }

    if (label) {
      label.textContent =
        completed + " actividades completadas de " +
        total + " · " + percent + "%";
    }
  }

  function initialize() {
    const section = document.querySelector("#faq");

    if (!section || section === currentSection) return;

    currentSection = section;

    const saved = readSaved();

    section
      .querySelectorAll("[data-av-check]")
      .forEach(el => {
        el.checked =
          saved["check:" + el.dataset.avCheck] === true;
      });

    section
      .querySelectorAll("[data-av-field]")
      .forEach(el => {
        const value = saved[
          "field:" + el.dataset.avField
        ];

        if (typeof value === "string") {
          el.value = value;
        }
      });

    section.addEventListener("input", () => {
      saveData();
      updateProgress();
    });

    section.addEventListener("change", () => {
      saveData();
      updateProgress();
    });

    updateProgress();
  }

  window.avviaTeamReset = function () {
    if (!confirm(
      "¿Quieres borrar las casillas marcadas y las notas de esta ficha?"
    )) {
      return;
    }

    try {
      localStorage.removeItem(storageKey);
    } catch (e) {}

    if (currentSection) {
      currentSection
        .querySelectorAll("[data-av-check]")
        .forEach(el => {
          el.checked = false;
        });

      currentSection
        .querySelectorAll("[data-av-field]")
        .forEach(el => {
          el.value = "";
        });
    }

    updateProgress();
  };

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initialize
    );
  } else {
    initialize();
  }

  const observer = new MutationObserver(initialize);

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
