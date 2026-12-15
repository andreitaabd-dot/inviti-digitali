
window.registraSezione("backoffice", `
<section class="section" id="backoffice" data-group="formazione">

<style>
#backoffice{--bo-ink:#133850;--bo-muted:#536e7e;--bo-line:#dce8ef;--bo-teal:#0c8595}
#backoffice .bo-title{color:var(--bo-ink);font-size:23px;margin:35px 0 16px}
#backoffice .bo-lead{color:var(--bo-muted);font-size:14px;line-height:1.85;margin:12px 0 22px}
#backoffice .bo-kicker{display:inline-block;padding:7px 12px;border-radius:25px;background:#e6f7f3;color:#07828b;font-weight:800;font-size:11px;letter-spacing:.04em}
#backoffice .bo-hero{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:24px;align-items:center;margin:18px 0 30px}
#backoffice .bo-art{color:white;background:linear-gradient(145deg,#0d304c,#0e8b9c);padding:27px 20px;border-radius:22px}
#backoffice .bo-art h4{color:white;font-size:21px;text-align:center;margin:12px 0}
#backoffice .bo-art p{color:#def4f7;text-align:center;font-size:12px;line-height:1.75}
#backoffice .bo-screen{background:#ffffff19;border:1px solid #ffffff55;border-radius:16px;padding:14px;margin:10px 0}
#backoffice .bo-screen-top{display:flex;align-items:center;gap:6px;border-bottom:1px solid #ffffff3c;padding-bottom:12px;font-size:12px;font-weight:750}
#backoffice .bo-dot{width:8px;height:8px;background:#dff5fa;border-radius:50%;display:inline-block}
#backoffice .bo-mini-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:12px}
#backoffice .bo-mini-grid div{background:#ffffff23;border-radius:11px;padding:14px 9px;text-align:center;font-size:11px}
#backoffice .bo-mini-grid b{display:block;font-size:23px;margin-bottom:6px}
#backoffice .bo-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:19px 0}
#backoffice .bo-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:19px 0}
#backoffice .bo-card{min-width:0;background:#f5f9fc;border:1px solid var(--bo-line);border-radius:17px;padding:20px}
#backoffice .bo-card.blue{background:#edf7ff;border-color:#d0e5f7}
#backoffice .bo-card.green{background:#eefaf4;border-color:#d0eadc}
#backoffice .bo-card.gold{background:#fff8e9;border-color:#eee0b8}
#backoffice .bo-card.purple{background:#f6f0ff;border-color:#e4d8f6}
#backoffice .bo-card h4{color:var(--bo-ink);font-size:17px;margin:9px 0}
#backoffice .bo-card p{color:var(--bo-muted);font-size:13px;line-height:1.85;margin:8px 0}
#backoffice .bo-icon{display:block;font-size:29px;margin:0 0 7px}
#backoffice .bo-number{display:block;font-size:28px;font-weight:850;color:#087e93;margin:13px 0}
#backoffice .bo-number small{font-size:12px;color:#637c89;font-weight:600}
#backoffice .bo-note{background:#eaf8f4;border-left:4px solid #18a794;border-radius:11px;padding:18px;margin:20px 0;color:#315d55;font-size:13px;line-height:1.85}
#backoffice .bo-warn{background:#fff8e9;border-left:4px solid #d5a545;border-radius:11px;padding:18px;margin:20px 0;color:#765e32;font-size:13px;line-height:1.85}
#backoffice .bo-flow{display:flex;align-items:stretch;gap:9px;margin:22px 0}
#backoffice .bo-flow-item{flex:1;min-width:0;background:#edf8fa;border:1px solid #d8e9ef;border-radius:14px;text-align:center;padding:16px 10px}
#backoffice .bo-flow-item strong{display:block;font-size:14px;color:#174b65;margin-bottom:8px}
#backoffice .bo-flow-item span{display:block;color:#567484;font-size:12px;line-height:1.7}
#backoffice .bo-arrow{align-self:center;flex:none;color:#0998a5;font-size:23px;font-weight:800}
#backoffice .bo-steps{border:1px solid var(--bo-line);border-radius:18px;background:#f8fbfd;padding:5px 20px;margin:20px 0}
#backoffice .bo-step{display:flex;gap:14px;align-items:flex-start;padding:18px 0;border-bottom:1px solid #dfeaf0}
#backoffice .bo-step:last-child{border-bottom:0}
#backoffice .bo-step-n{width:37px;height:37px;min-width:37px;background:#0d8798;color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800}
#backoffice .bo-step-body{flex:1;min-width:0}
#backoffice .bo-step-body strong{color:#153a54;font-size:15px}
#backoffice .bo-step-body p{color:var(--bo-muted);font-size:13px;line-height:1.85;margin:7px 0}
#backoffice .bo-case{border:1px solid var(--bo-line);border-radius:17px;padding:21px;background:#f8fbfd;margin:18px 0}
#backoffice .bo-case h4{font-size:17px;color:var(--bo-ink);margin:12px 0}
#backoffice .bo-case p{font-size:13px;line-height:1.85;color:var(--bo-muted)}
#backoffice .bo-table-wrap{overflow-x:auto;border:1px solid var(--bo-line);border-radius:15px;margin:21px 0}
#backoffice .bo-table{width:100%;min-width:520px;border-collapse:collapse}
#backoffice .bo-table th{background:#123650;color:white;text-align:left;padding:14px 12px;font-size:12px}
#backoffice .bo-table td{padding:13px 12px;border-bottom:1px solid #e1ebf0;color:#3d5f70;font-size:12px;line-height:1.75}
#backoffice .bo-table tr:nth-child(even) td{background:#f4f8fb}
#backoffice .bo-table td:first-child{color:#153a53;font-weight:800}
#backoffice .bo-table tr:last-child td{border-bottom:0}
#backoffice details{margin:13px 0;padding:13px 15px;border:1px solid var(--bo-line);border-radius:11px;background:white}
#backoffice details summary{color:#23495e;font-size:13px;font-weight:750;cursor:pointer}
#backoffice details>div{color:var(--bo-muted);font-size:13px;line-height:1.85;margin-top:11px}
#backoffice .bo-quiz{background:#f6f1ff;border:1px solid #e7daf9;padding:21px;border-radius:17px;margin:16px 0}
#backoffice .bo-quiz h4{color:#263a55;font-size:17px;margin:10px 0}
#backoffice .bo-quiz p{color:#58667d;font-size:13px;line-height:1.8}
#backoffice .bo-quiz details{background:white}
#backoffice .bo-final{border-radius:18px;background:linear-gradient(135deg,#0c3656,#118293);padding:25px;color:white;margin:25px 0}
#backoffice .bo-final h4{color:white;font-size:21px;margin:0 0 12px}
#backoffice .bo-final p{color:#e3f5f7;font-size:14px;line-height:1.85}
@media(max-width:820px){#backoffice .bo-three{grid-template-columns:1fr}}
@media(max-width:700px){#backoffice .bo-hero,#backoffice .bo-two{grid-template-columns:1fr}#backoffice .bo-flow{flex-direction:column}#backoffice .bo-arrow{transform:rotate(90deg)}}
</style>

<!-- ENCABEZADO -->

<div class="section-head">
  <span class="kicker">Capítulo 13 · Herramientas para Ambassadors</span>
  <h2>Back Office y herramientas digitales</h2>
  <p>
    Aprende a utilizar Biz Center, el panel de control,
    la estructura de tu red, los enlaces de referencia,
    Holding Tank, E-Wallet, Travel Advantage
    y los recursos de formación de la comunidad.
  </p>
</div>

<div class="section-body">

<!-- INTRODUCCIÓN -->

<div class="bo-hero">
  <div>
    <span class="bo-kicker">TU CENTRO DE CONTROL</span>
    <h3 class="bo-title">💻 ¿Qué es el Back Office?</h3>
    <p class="bo-lead">
      El <strong>Back Office</strong> es el conjunto de herramientas
      digitales que permiten a un Lifestyle Ambassador
      gestionar su actividad.
      <br><br>
      A través de ellas puedes consultar
      la producción de tu red,
      los enlaces de inscripción,
      los rangos, las comisiones
      y los recursos disponibles.
      <br><br>
      El ecosistema incluye las herramientas oficiales
      de <strong>MWR Life</strong> y los recursos adicionales
      de la comunidad <strong>The Travel Legends</strong>.
    </p>
  </div>

  <div class="bo-art">
    <div class="bo-screen">
      <div class="bo-screen-top">
        <span class="bo-dot"></span>
        <span class="bo-dot"></span>
        <span class="bo-dot"></span>
        &nbsp; MWR LIFE · BIZ CENTER
      </div>
      <div class="bo-mini-grid">
        <div><b>🏅</b>Rangos</div>
        <div><b>👥</b>Equipo</div>
        <div><b>🔗</b>Referral Links</div>
        <div><b>💰</b>E-Wallet</div>
      </div>
    </div>
    <h4>Todo en un mismo ecosistema</h4>
    <p>
      Esta ilustración representa las principales funciones,
      no una captura real de la plataforma.
    </p>
  </div>
</div>

<!-- CUATRO ENTORNOS -->

<h3 class="bo-title">🧩 1. Conoce los cuatro entornos</h3>

<div class="bo-two">
  <div class="bo-card blue">
    <span class="bo-icon">💼</span>
    <h4>MWR Life Biz Center</h4>
    <p>
      Gestión de tu actividad como Ambassador:
      producción, red, rangos, enlaces,
      herramientas comerciales
      y opciones de posicionamiento.
    </p>
  </div>
  <div class="bo-card green">
    <span class="bo-icon">💳</span>
    <h4>E-Wallet</h4>
    <p>
      Espacio dedicado a consultar y gestionar
      las comisiones, los pagos
      y las opciones de retiro de fondos.
    </p>
  </div>
  <div class="bo-card gold">
    <span class="bo-icon">✈️</span>
    <h4>Travel Advantage</h4>
    <p>
      Portal y aplicación para buscar servicios de viaje,
      utilizar los beneficios de tu membresía
      y gestionar Guest Pass y cuentas.
    </p>
  </div>
  <div class="bo-card purple">
    <span class="bo-icon">🎓</span>
    <h4>The Travel Legends</h4>
    <p>
      Recursos formativos de la comunidad:
      academias, materiales promocionales,
      asistentes de inteligencia artificial,
      grupos y sesiones de capacitación.
    </p>
  </div>
</div>

<div class="bo-note">
  <strong>💡 La diferencia fundamental</strong>
  <br>
  <strong>Biz Center</strong> sirve para gestionar
  la actividad comercial.
  <br><br>
  <strong>Travel Advantage</strong> sirve para utilizar
  los servicios de viaje.
  <br><br>
  <strong>The Travel Legends</strong> ofrece formación
  y apoyo adicional, pero no sustituye
  los sistemas oficiales de MWR Life.
</div>

<!-- BIZ CENTER -->

<h3 class="bo-title">💼 2. MWR Life Biz Center</h3>

<p class="bo-lead">
  Biz Center es el panel de gestión del Ambassador.
  <br><br>
  Se accede a los servicios corporativos a través
  de los canales oficiales de MWR Life.
  Las funciones disponibles pueden variar
  según el tipo de cuenta, el país
  y las actualizaciones del sistema.
</p>

<div class="bo-card blue">
  <span class="bo-icon">🌐</span>
  <h4>Acceso corporativo</h4>
  <p>
    Sitio web oficial:
    <a href="https://www.mwrlife.com"
       target="_blank" rel="noopener noreferrer">
      www.mwrlife.com
    </a>
    <br><br>
    Inicia sesión con las credenciales
    de tu cuenta MWR Life.
    <br><br>
    Para localizar la sección correcta del Biz Center,
    sigue las indicaciones que aparecen en tu cuenta
    o las instrucciones oficiales que hayas recibido.
  </p>
</div>

<!-- DASHBOARD -->

<h3 class="bo-title">📊 3. Dashboard: ¿qué puedes consultar?</h3>

<div class="bo-three">
  <div class="bo-card blue">
    <span class="bo-icon">🏅</span>
    <h4>Rango actual</h4>
    <p>
      Comprueba el rango que muestra el sistema
      y los indicadores de progreso disponibles.
    </p>
  </div>
  <div class="bo-card green">
    <span class="bo-icon">⚖️</span>
    <h4>Puntos Dual Team</h4>
    <p>
      Consulta los puntos asignados a tu estructura
      y los datos de las dos líneas de tu red.
    </p>
  </div>
  <div class="bo-card gold">
    <span class="bo-icon">🤝</span>
    <h4>Equipo de patrocinio</h4>
    <p>
      Revisa la producción de las personas
      que has patrocinado
      y de los niveles posteriores.
    </p>
  </div>
  <div class="bo-card purple">
    <span class="bo-icon">📈</span>
    <h4>Progreso profesional</h4>
    <p>
      Consulta los objetivos y requisitos
      indicados para alcanzar otros rangos.
    </p>
  </div>
  <div class="bo-card blue">
    <span class="bo-icon">👥</span>
    <h4>Organización</h4>
    <p>
      Examina la estructura disponible
      y la posición de los miembros en el Dual Team.
    </p>
  </div>
  <div class="bo-card green">
    <span class="bo-icon">📋</span>
    <h4>Actividad y herramientas</h4>
    <p>
      Accede a las funciones de gestión
      y a los materiales de la empresa
      habilitados para tu cuenta.
    </p>
  </div>
</div>

<div class="bo-warn">
  <strong>⚠️ Los puntos, los rangos y las comisiones no son lo mismo.</strong>
  <br>
  La presencia de puntos o de un rango
  no demuestra por sí sola que una comisión
  ya se haya generado, aprobado o pagado.
  <br><br>
  Para consultar los importes efectivamente reconocidos,
  revisa el apartado financiero correspondiente.
</div>

<!-- REDES -->

<h3 class="bo-title">🕸️ 4. Consulta tu red</h3>

<div class="bo-two">
  <div class="bo-card blue">
    <span class="bo-icon">🤝</span>
    <h4>Equipo de patrocinio</h4>
    <p>
      Muestra la relación entre el Sponsor
      y las personas inscritas.
      <br><br>
      Incluye a los miembros directos
      y los niveles posteriores de patrocinio.
    </p>
  </div>
  <div class="bo-card green">
    <span class="bo-icon">⚖️</span>
    <h4>Dual Team</h4>
    <p>
      Muestra la estructura binaria,
      dividida entre línea izquierda y derecha.
      <br><br>
      Puede incluir miembros colocados
      por niveles superiores,
      de acuerdo con las reglas del sistema.
    </p>
  </div>
</div>

<div class="bo-flow">
  <div class="bo-flow-item">
    <strong>👤 Nuevo miembro</strong>
    <span>Completa una inscripción elegible.</span>
  </div>
  <div class="bo-arrow">→</div>
  <div class="bo-flow-item">
    <strong>🤝 Patrocinio</strong>
    <span>Se vincula a la persona que lo inscribió.</span>
  </div>
  <div class="bo-arrow">→</div>
  <div class="bo-flow-item">
    <strong>⚖️ Posicionamiento</strong>
    <span>Se asigna a la estructura Dual Team.</span>
  </div>
</div>

<div class="bo-note">
  <strong>📚 ¿Quieres entender mejor estas dos estructuras?</strong>
  <br>
  En el capítulo <strong>Rangos y carrera</strong>
  encontrarás ejemplos sobre la línea derecha,
  la izquierda, el patrocinio y el spillover.
</div>

<!-- HOLDING TANK -->

<h3 class="bo-title">📦 5. Holding Tank: el área de espera</h3>

<p class="bo-lead">
  Los materiales formativos describen
  la <strong>Holding Tank</strong> como un espacio temporal
  para gestionar el posicionamiento
  de nuevos Ambassadors en la estructura binaria.
</p>

<div class="bo-three">
  <div class="bo-card blue">
    <span class="bo-icon">📥</span>
    <h4>Nuevo Ambassador</h4>
    <p>
      Cuando el sistema lo contempla,
      el nuevo miembro puede quedar inicialmente
      en un área de espera.
    </p>
  </div>
  <div class="bo-card green">
    <span class="bo-icon">📍</span>
    <h4>Elección de la línea</h4>
    <p>
      El sistema puede permitir
      elegir manualmente la posición
      en la línea izquierda o derecha.
    </p>
  </div>
  <div class="bo-card gold">
    <span class="bo-icon">⏳</span>
    <h4>Plazo operativo</h4>
    <p>
      El material formativo menciona
      un plazo de <strong>30 días</strong>
      para realizar el posicionamiento.
    </p>
  </div>
</div>

<div class="bo-steps">
  <div class="bo-step">
    <div class="bo-step-n">1</div>
    <div class="bo-step-body">
      <strong>Entra en la gestión de la red</strong>
      <p>
        Busca en tu cuenta la función
        Dual Team o Holding Tank.
      </p>
    </div>
  </div>
  <div class="bo-step">
    <div class="bo-step-n">2</div>
    <div class="bo-step-body">
      <strong>Consulta el nuevo Ambassador</strong>
      <p>
        Revisa sus datos y la posible
        fecha límite de colocación.
      </p>
    </div>
  </div>
  <div class="bo-step">
    <div class="bo-step-n">3</div>
    <div class="bo-step-body">
      <strong>Comprueba el posicionamiento</strong>
      <p>
        Analiza la estructura y, si es necesario,
        consulta con tu Sponsor antes de confirmar.
      </p>
    </div>
  </div>
  <div class="bo-step">
    <div class="bo-step-n">4</div>
    <div class="bo-step-body">
      <strong>Confirma y vuelve a comprobar</strong>
      <p>
        Completa la operación
        solo después de comprender
        las consecuencias del posicionamiento.
      </p>
    </div>
  </div>
</div>

<div class="bo-warn">
  <strong>⚠️ Verifica los plazos directamente en Biz Center.</strong>
  <br>
  El material del equipo menciona un plazo de 30 días.
  <br><br>
  También describe reglas de colocación automática
  y posibles correcciones dentro de las 72 horas.
  <br><br>
  Estas condiciones pueden tener restricciones.
  Consulta siempre las instrucciones actualizadas
  antes de intervenir.
</div>

<!-- REFERRAL LINKS -->

<h3 class="bo-title">🔗 6. Referral Links: tus enlaces personales</h3>

<p class="bo-lead">
  Los <strong>Referral Links</strong> permiten vincular
  una nueva inscripción al Ambassador
  que ha compartido el enlace.
</p>

<div class="bo-two">
  <div class="bo-card green">
    <span class="bo-icon">✈️</span>
    <h4>Enlace para clientes Travel Advantage</h4>
    <p>
      Puede utilizarse para dirigir
      a una persona interesada
      al proceso de inscripción
      como cliente de la plataforma.
    </p>
  </div>
  <div class="bo-card blue">
    <span class="bo-icon">💼</span>
    <h4>Enlace de oportunidad Ambassador</h4>
    <p>
      Permite iniciar el proceso de inscripción
      de una persona interesada
      en la actividad comercial.
    </p>
  </div>
</div>

<div class="bo-steps">
  <div class="bo-step">
    <div class="bo-step-n">1</div>
    <div class="bo-step-body">
      <strong>Abre la sección de enlaces personales</strong>
      <p>
        Busca en Biz Center la función
        de invitaciones o Referral Links.
      </p>
    </div>
  </div>
  <div class="bo-step">
    <div class="bo-step-n">2</div>
    <div class="bo-step-body">
      <strong>Selecciona el enlace correcto</strong>
      <p>
        Comprueba si la persona desea
        una membresía de viajes
        o información sobre la actividad Ambassador.
      </p>
    </div>
  </div>
  <div class="bo-step">
    <div class="bo-step-n">3</div>
    <div class="bo-step-body">
      <strong>Comprueba el enlace antes de enviarlo</strong>
      <p>
        Ábrelo y verifica que conduce
        a la página correspondiente.
      </p>
    </div>
  </div>
  <div class="bo-step">
    <div class="bo-step-n">4</div>
    <div class="bo-step-body">
      <strong>Compártelo con consentimiento</strong>
      <p>
        Envíalo únicamente a quien
        haya mostrado interés en recibirlo.
      </p>
    </div>
  </div>
</div>

<div class="bo-note">
  <strong>💡 Un error que debes evitar</strong>
  <br>
  No confundas el enlace personal de inscripción
  con el enlace de un <strong>Guest Pass</strong>.
  Tienen funciones diferentes
  y deben utilizarse según el objetivo.
</div>

<!-- TOKEN -->

<h3 class="bo-title">🪙 7. El sistema de Tokens</h3>

<div class="bo-card gold">
  <span class="bo-icon">🪙</span>
  <h4>¿Para qué sirven los Tokens?</h4>
  <p>
    El material formativo describe los Tokens
    como instrumentos internos que pueden utilizarse,
    cuando esté permitido, para operaciones
    como nuevas inscripciones, renovaciones o upgrades.
    <br><br>
    También menciona la posibilidad
    de comprarlos o transferirlos
    a otras cuentas, según las reglas de la plataforma.
  </p>
</div>

<div class="bo-flow">
  <div class="bo-flow-item">
    <strong>🪙 Token</strong>
    <span>Disponible según las condiciones de la cuenta.</span>
  </div>
  <div class="bo-arrow">→</div>
  <div class="bo-flow-item">
    <strong>👤 Destinatario</strong>
    <span>Cliente o Ambassador admitido para la operación.</span>
  </div>
  <div class="bo-arrow">→</div>
  <div class="bo-flow-item">
    <strong>💳 Uso</strong>
    <span>Pago u operación permitida por el sistema.</span>
  </div>
</div>

<div class="bo-warn">
  <strong>⚠️ No confundas los Tokens con el dinero.</strong>
  <br>
  Comprueba su valor, condiciones de uso,
  transferibilidad, posibles límites
  y derecho a reembolso antes de comprarlos
  o transferirlos.
  <br><br>
  No supongas que se pueden convertir automáticamente
  en dinero o que equivalen a un saldo bancario.
</div>

<!-- BUSINESS HUB -->

<h3 class="bo-title">🤖 8. MWR Life Business HUB</h3>

<p class="bo-lead">
  El Business HUB se describe como una herramienta
  opcional para gestionar contactos
  y actividades de marketing digital.
</p>

<div class="bo-card purple">
  <span class="bo-kicker">HERRAMIENTA OPCIONAL</span>
  <span class="bo-number">
    $14.90 <small>/mes según el material</small>
  </span>
  <h4>CRM y marketing integrado</h4>
  <p>
    Se presenta como una solución que puede reunir
    páginas de presentación, gestión de clientes potenciales
    y herramientas de automatización.
  </p>
</div>

<div class="bo-three">
  <div class="bo-card blue">
    <span class="bo-icon">🌐</span>
    <h4>Landing Pages</h4>
    <p>
      Páginas destinadas a presentar servicios
      y recoger solicitudes de información.
    </p>
  </div>
  <div class="bo-card green">
    <span class="bo-icon">🎥</span>
    <h4>Videos informativos</h4>
    <p>
      Herramientas para alojar o compartir
      videos de presentación.
    </p>
  </div>
  <div class="bo-card gold">
    <span class="bo-icon">📊</span>
    <h4>Seguimiento de interacciones</h4>
    <p>
      Funciones descritas para analizar
      la actividad de los contactos
      y recibir notificaciones.
    </p>
  </div>
</div>

<div class="bo-note">
  <strong>💡 ¿Qué es un CRM?</strong>
  <br>
  CRM significa <em>Customer Relationship Management</em>.
  Es una herramienta para organizar las relaciones
  con los contactos, registrar actividades
  y planificar el seguimiento.
</div>

<div class="bo-warn">
  <strong>📌 El Business HUB no es obligatorio para todos.</strong>
  <br>
  El precio de $14.90 al mes y las funciones descritas
  proceden del resumen formativo.
  <br><br>
  Antes de activarlo comprueba su disponibilidad,
  precio actualizado, condiciones, posible prueba
  y procedimiento de cancelación.
</div>

<!-- E-WALLET -->

<h3 class="bo-title">💰 9. E-Wallet: gestiona tus comisiones</h3>

<p class="bo-lead">
  E-Wallet es el entorno financiero utilizado
  para gestionar las comisiones
  obtenidas mediante la actividad Ambassador.
</p>

<div class="bo-flow">
  <div class="bo-flow-item">
    <strong>🤝 Producción</strong>
    <span>Operaciones elegibles según el plan.</span>
  </div>
  <div class="bo-arrow">→</div>
  <div class="bo-flow-item">
    <strong>🧮 Cálculo</strong>
    <span>Aplicación de requisitos y comisiones.</span>
  </div>
  <div class="bo-arrow">→</div>
  <div class="bo-flow-item">
    <strong>💰 E-Wallet</strong>
    <span>Comisiones aprobadas y disponibles.</span>
  </div>
  <div class="bo-arrow">→</div>
  <div class="bo-flow-item">
    <strong>🏦 Retiro</strong>
    <span>Opciones habilitadas para tu cuenta.</span>
  </div>
</div>

<div class="bo-card green">
  <span class="bo-icon">📅</span>
  <h4>¿Cuándo se acreditan las comisiones?</h4>
  <p>
    Los materiales indican una frecuencia semanal
    de liquidación, con el <strong>viernes</strong>
    como día de referencia.
    <br><br>
    Algunos tipos de compensación
    pueden seguir ciclos de cálculo diferentes.
    <br><br>
    Es importante distinguir entre una comisión calculada,
    una comisión aprobada y el saldo
    efectivamente disponible para retirar.
  </p>
</div>

<!-- FORMAS DE UTILIZAR EL SALDO -->

<h3 class="bo-title">💳 10. Cómo utilizar el saldo de E-Wallet</h3>

<p class="bo-lead">
  Las opciones de pago y retiro disponibles
  dependen del país, del proveedor
  y de la configuración de tu cuenta.
</p>

<div class="bo-three">
  <div class="bo-card blue">
    <span class="bo-icon">🏦</span>
    <h4>Transferencia bancaria</h4>
    <p>
      Retirar fondos hacia una cuenta bancaria,
      cuando esté disponible.
      Comprueba los posibles cargos.
    </p>
  </div>
  <div class="bo-card green">
    <span class="bo-icon">💳</span>
    <h4>Tarjeta de pago</h4>
    <p>
      Utilizar una tarjeta vinculada
      al servicio financiero,
      si la cuenta permite esta opción.
    </p>
  </div>
  <div class="bo-card gold">
    <span class="bo-icon">🎁</span>
    <h4>Tarjetas regalo</h4>
    <p>
      El material menciona posibles opciones
      para convertir el saldo en tarjetas regalo,
      según disponibilidad.
    </p>
  </div>
  <div class="bo-card purple">
    <span class="bo-icon">₿</span>
    <h4>Bitcoin</h4>
    <p>
      Posibilidad descrita en los materiales,
      sujeta a restricciones del país
      y del proveedor.
    </p>
  </div>
  <div class="bo-card blue">
    <span class="bo-icon">✈️</span>
    <h4>Créditos de Viaje</h4>
    <p>
      Posibilidad de convertir cantidades elegibles
      en Créditos de Viaje, si está permitido.
    </p>
  </div>
  <div class="bo-card green">
    <span class="bo-icon">🪙</span>
    <h4>Tokens</h4>
    <p>
      El material describe operaciones internas
      mediante Tokens. Comprueba los requisitos
      antes de transferir o utilizar el saldo.
    </p>
  </div>
</div>

<div class="bo-steps">
  <div class="bo-step">
    <div class="bo-step-n">1</div>
    <div class="bo-step-body">
      <strong>Accede a tu E-Wallet</strong>
      <p>Utiliza el enlace financiero oficial.</p>
    </div>
  </div>
  <div class="bo-step">
    <div class="bo-step-n">2</div>
    <div class="bo-step-body">
      <strong>Comprueba el saldo disponible</strong>
      <p>
        Distingue las comisiones pendientes
        de las que puedes retirar.
      </p>
    </div>
  </div>
  <div class="bo-step">
    <div class="bo-step-n">3</div>
    <div class="bo-step-body">
      <strong>Selecciona la forma de pago</strong>
      <p>
        Revisa las opciones realmente habilitadas
        y sus posibles cargos.
      </p>
    </div>
  </div>
  <div class="bo-step">
    <div class="bo-step-n">4</div>
    <div class="bo-step-body">
      <strong>Confirma la operación</strong>
      <p>
        Comprueba importe, destinatario
        y datos antes de enviar.
      </p>
    </div>
  </div>
</div>

<div class="bo-warn">
  <strong>⚠️ Las opciones pueden cambiar.</strong>
  <br>
  No todas las modalidades están necesariamente
  disponibles en todos los países.
  Revisa siempre los requisitos,
  los cargos y los tiempos de procesamiento
  antes de realizar una operación.
</div>

<!-- RENOVACIONES -->

<h3 class="bo-title">🔄 11. Renovaciones y protección de rangos</h3>

<div class="bo-card gold">
  <span class="bo-icon">📅</span>
  <h4>Controla tus vencimientos</h4>
  <p>
    Para mantener tu actividad,
    es importante comprobar
    la vigencia de la licencia Ambassador,
    de la membresía personal
    y de los requisitos de calificación.
  </p>
</div>

<div class="bo-note">
  <strong>💡 Renovación mediante Tokens</strong>
  <br>
  El material formativo menciona
  un posible mecanismo de renovación
  mediante Tokens y un plazo de referencia de 60 días.
  <br><br>
  Sin embargo, no aclara todas las condiciones,
  ni confirma que el mecanismo
  esté activo automáticamente en todas las cuentas.
</div>

<div class="bo-warn">
  <strong>⚠️ No des por hecho que la renovación es automática.</strong>
  <br>
  Comprueba en tu cuenta si la función existe,
  está habilitada y dispone del saldo necesario.
  <br><br>
  Controla personalmente los vencimientos
  para evitar interrupciones en la actividad
  o en el mantenimiento de tus rangos.
</div>

<!-- TRAVEL ADVANTAGE -->

<h3 class="bo-title">✈️ 12. La plataforma Travel Advantage</h3>

<p class="bo-lead">
  Travel Advantage es el entorno dedicado
  a los viajes y a los beneficios
  de la membresía.
  <br><br>
  Es independiente de Biz Center,
  que se utiliza para gestionar
  la actividad comercial.
</p>

<div class="bo-card blue">
  <span class="bo-icon">🌐</span>
  <h4>Plataforma de viajes</h4>
  <p>
    <a href="https://www.traveladvantage.com/home"
       target="_blank" rel="noopener noreferrer">
      www.traveladvantage.com
    </a>
    <br><br>
    Accede con las credenciales correspondientes
    a tu cuenta de viajes.
  </p>
</div>

<div class="bo-three">
  <div class="bo-card blue">
    <span class="bo-icon">🏨</span>
    <h4>Buscar y reservar</h4>
    <p>
      Consulta hoteles, resorts
      y otros servicios incluidos en tu plan.
    </p>
  </div>
  <div class="bo-card green">
    <span class="bo-icon">🎟️</span>
    <h4>Guest Pass</h4>
    <p>
      Consulta los pases disponibles
      y compártelos con personas interesadas.
    </p>
  </div>
  <div class="bo-card gold">
    <span class="bo-icon">⭐</span>
    <h4>Puntos de Fidelidad</h4>
    <p>
      Comprueba el saldo de puntos
      y las condiciones para utilizarlos.
    </p>
  </div>
  <div class="bo-card purple">
    <span class="bo-icon">✈️</span>
    <h4>Créditos de Viaje</h4>
    <p>
      Consulta los créditos disponibles
      y los servicios elegibles.
    </p>
  </div>
  <div class="bo-card blue">
    <span class="bo-icon">👥</span>
    <h4>Viajeros Adicionales</h4>
    <p>
      Gestiona los accesos adicionales
      que incluya tu membresía.
    </p>
  </div>
  <div class="bo-card green">
    <span class="bo-icon">📋</span>
    <h4>Reservas</h4>
    <p>
      Consulta tus reservas, sus condiciones
      y la información disponible para el viajero.
    </p>
  </div>
</div>

<!-- GUEST PASS -->

<h3 class="bo-title">🎟️ 13. Cómo compartir los Guest Pass</h3>

<p class="bo-lead">
  Los Guest Pass son herramientas de invitación
  que permiten dar a conocer determinadas funciones
  de Travel Advantage a otras personas.
</p>

<div class="bo-three">
  <div class="bo-card blue">
    <span class="bo-icon">🔗</span>
    <h4>Enlace digital</h4>
    <p>
      Comparte el enlace del pase
      con una persona interesada.
    </p>
  </div>
  <div class="bo-card green">
    <span class="bo-icon">📱</span>
    <h4>Código QR</h4>
    <p>
      Cuando esté disponible,
      utiliza el código QR
      para facilitar el acceso.
    </p>
  </div>
  <div class="bo-card gold">
    <span class="bo-icon">🖨️</span>
    <h4>Formato impreso</h4>
    <p>
      Puedes presentar el pase
      en formato físico si la plataforma
      permite esta modalidad.
    </p>
  </div>
</div>

<div class="bo-steps">
  <div class="bo-step">
    <div class="bo-step-n">1</div>
    <div class="bo-step-body">
      <strong>Abre tu cuenta Travel Advantage</strong>
      <p>Entra en la sección Guest Pass.</p>
    </div>
  </div>
  <div class="bo-step">
    <div class="bo-step-n">2</div>
    <div class="bo-step-body">
      <strong>Comprueba los pases disponibles</strong>
      <p>
        Revisa el saldo y las condiciones
        asociadas a tu membresía.
      </p>
    </div>
  </div>
  <div class="bo-step">
    <div class="bo-step-n">3</div>
    <div class="bo-step-body">
      <strong>Elige cómo compartirlo</strong>
      <p>
        Selecciona enlace, código QR
        u otra opción disponible.
      </p>
    </div>
  </div>
  <div class="bo-step">
    <div class="bo-step-n">4</div>
    <div class="bo-step-body">
      <strong>Explica su funcionamiento</strong>
      <p>
        Aclara las condiciones,
        los límites y los servicios incluidos.
      </p>
    </div>
  </div>
</div>

<div class="bo-note">
  <strong>💡 Guest Pass y Referral Link no son lo mismo.</strong>
  <br>
  El Guest Pass es una invitación
  para conocer determinadas oportunidades de viaje.
  <br><br>
  El Referral Link está relacionado
  con un proceso de inscripción.
  <br><br>
  Utiliza cada herramienta para la finalidad prevista.
</div>

<div class="bo-warn">
  <strong>⚠️ Comprueba las condiciones actuales del Guest Pass.</strong>
  <br>
  No supongas que proporciona
  un acceso completo o ilimitado,
  ni que todas las reservas tienen descuento.
  Revisa la duración, los límites
  y los términos aplicables.
</div>

<!-- PUNTOS Y CUENTAS -->

<h3 class="bo-title">⭐ 14. Puntos de Fidelidad, Créditos de Viaje y cuentas</h3>

<div class="bo-three">
  <div class="bo-card gold">
    <span class="bo-icon">⭐</span>
    <h4>Puntos de Fidelidad</h4>
    <p>
      Consulta los puntos acumulados
      con la membresía
      y las reservas en las que pueden utilizarse.
    </p>
  </div>
  <div class="bo-card green">
    <span class="bo-icon">💳</span>
    <h4>Créditos de Viaje</h4>
    <p>
      Consulta el saldo aplicable
      a gastos elegibles
      según las condiciones de la plataforma.
    </p>
  </div>
  <div class="bo-card blue">
    <span class="bo-icon">👥</span>
    <h4>Viajeros Adicionales</h4>
    <p>
      Gestiona las personas adicionales
      permitidas por tu plan
      cuando la membresía incluye esta función.
    </p>
  </div>
</div>

<div class="bo-warn">
  <strong>📌 Tres conceptos diferentes</strong>
  <br>
  <strong>Puntos Dual Team:</strong>
  se utilizan para rangos
  y bonificaciones de la red.
  <br><br>
  <strong>Puntos de Fidelidad:</strong>
  son un beneficio vinculado
  a la membresía de viajes.
  <br><br>
  <strong>Créditos de Viaje:</strong>
  representan un valor aplicable
  a operaciones de viaje elegibles.
</div>

<!-- COMUNIDAD -->

<h3 class="bo-title">🎓 15. Las herramientas de The Travel Legends</h3>

<p class="bo-lead">
  Además de las herramientas de MWR Life,
  la comunidad The Travel Legends
  ofrece recursos de formación y materiales
  de apoyo para los Ambassadors.
</p>

<div class="bo-three">
  <div class="bo-card blue">
    <span class="bo-icon">📚</span>
    <h4>Networker School</h4>
    <p>
      Videocursos sobre comunicación,
      marketing, formación
      y desarrollo de la actividad.
    </p>
  </div>
  <div class="bo-card green">
    <span class="bo-icon">📱</span>
    <h4>Social Academy</h4>
    <p>
      Formación sobre Instagram, TikTok,
      Reels, carruseles
      y contenidos digitales.
    </p>
  </div>
  <div class="bo-card purple">
    <span class="bo-icon">🤖</span>
    <h4>Asistente Legendario IA</h4>
    <p>
      Apoyo para preparar contenidos,
      comunicaciones y planes de trabajo.
    </p>
  </div>
  <div class="bo-card gold">
    <span class="bo-icon">🌐</span>
    <h4>Embudos digitales</h4>
    <p>
      Recorridos informativos
      y páginas de presentación
      para personas interesadas.
    </p>
  </div>
  <div class="bo-card blue">
    <span class="bo-icon">🎨</span>
    <h4>Materiales Canva</h4>
    <p>
      Plantillas gráficas
      para anuncios, presentaciones,
      eventos y publicaciones.
    </p>
  </div>
  <div class="bo-card green">
    <span class="bo-icon">💬</span>
    <h4>Grupos de apoyo</h4>
    <p>
      Canales de Telegram,
      grupos de Facebook y chats
      para compartir formación y experiencias.
    </p>
  </div>
</div>

<!-- INTELIGENCIA ARTIFICIAL -->

<h3 class="bo-title">🤖 16. Cómo utilizar la IA en tu actividad</h3>

<div class="bo-card purple">
  <span class="bo-icon">🧠</span>
  <h4>La IA como asistente de trabajo</h4>
  <p>
    Las herramientas de inteligencia artificial
    pueden ayudarte a preparar borradores,
    organizar ideas y planificar tu trabajo.
    <br><br>
    La formación también presenta
    el método <strong>CRISPE</strong>
    como una forma de estructurar instrucciones
    para los asistentes de IA.
  </p>
</div>

<div class="bo-two">
  <div class="bo-card blue">
    <h4>📅 Calendario editorial</h4>
    <p>
      Organizar los contenidos
      que publicarás durante la semana.
    </p>
  </div>
  <div class="bo-card green">
    <h4>✍️ Textos para publicaciones</h4>
    <p>
      Preparar borradores para posts,
      Reels e historias.
    </p>
  </div>
  <div class="bo-card gold">
    <h4>👤 Biografía para redes sociales</h4>
    <p>
      Mejorar la descripción de tu perfil
      para comunicar de forma más clara.
    </p>
  </div>
  <div class="bo-card purple">
    <h4>💬 Mensajes</h4>
    <p>
      Elaborar ejemplos de mensajes
      naturales y adecuados
      para distintas conversaciones.
    </p>
  </div>
</div>

<div class="bo-warn">
  <strong>⚠️ Siempre es necesaria una revisión humana.</strong>
  <br>
  Las respuestas de IA pueden contener errores.
  <br><br>
  Comprueba los precios, las condiciones,
  los beneficios de viaje
  y cualquier afirmación sobre ingresos.
  <br><br>
  No compartas información personal o sensible
  de tus contactos sin una justificación adecuada.
</div>

<!-- FUNNEL -->

<h3 class="bo-title">🌐 17. ¿Qué es un embudo de marketing?</h3>

<p class="bo-lead">
  Un <strong>funnel</strong> o embudo de marketing
  es un recorrido organizado
  que ayuda a una persona interesada
  a conocer progresivamente
  un servicio o una oportunidad.
</p>

<div class="bo-flow">
  <div class="bo-flow-item">
    <strong>📱 Contenido</strong>
    <span>Una persona descubre una publicación sobre viajes.</span>
  </div>
  <div class="bo-arrow">→</div>
  <div class="bo-flow-item">
    <strong>🌐 Página</strong>
    <span>Visita una página informativa.</span>
  </div>
  <div class="bo-arrow">→</div>
  <div class="bo-flow-item">
    <strong>🎥 Información</strong>
    <span>Ve una presentación o consulta el material.</span>
  </div>
  <div class="bo-arrow">→</div>
  <div class="bo-flow-item">
    <strong>🤝 Contacto</strong>
    <span>Solicita más información si tiene interés.</span>
  </div>
</div>

<div class="bo-note">
  <strong>💡 Automatizar no significa vender automáticamente.</strong>
  <br>
  Un embudo puede facilitar
  la distribución de información,
  pero no garantiza inscripciones ni comisiones.
  <br><br>
  Respeta las preferencias de las personas
  y las normas aplicables a la recopilación
  de datos y a las comunicaciones.
</div>

<!-- CRM -->

<h3 class="bo-title">🗂️ 18. Organizar tus contactos</h3>

<div class="bo-card blue">
  <span class="bo-icon">📋</span>
  <h4>Una lista de contactos bien organizada</h4>
  <p>
    Un Ambassador puede utilizar un CRM,
    una hoja de cálculo u otra herramienta apropiada
    para organizar las conversaciones
    con las personas interesadas.
  </p>
</div>

<div class="bo-table-wrap">
  <table class="bo-table">
    <thead>
      <tr>
        <th>Información</th>
        <th>¿Para qué sirve?</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Nombre del contacto</td>
        <td>Identificar a la persona con la que has hablado.</td>
      </tr>
      <tr>
        <td>Interés</td>
        <td>Distinguir entre viajes y oportunidad Ambassador.</td>
      </tr>
      <tr>
        <td>Estado de la conversación</td>
        <td>Saber si ha solicitado información o una presentación.</td>
      </tr>
      <tr>
        <td>Próxima cita</td>
        <td>Recordar los compromisos acordados.</td>
      </tr>
      <tr>
        <td>Notas relevantes</td>
        <td>Conservar lo necesario para la conversación, respetando la privacidad.</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="bo-note">
  <strong>💡 El principio más importante</strong>
  <br>
  Un CRM no sirve para enviar la mayor cantidad
  posible de mensajes.
  <br><br>
  Sirve para organizar correctamente
  las conversaciones con personas
  que han mostrado interés.
</div>

<!-- EJEMPLOS -->

<h3 class="bo-title">🧪 19. Ejemplos prácticos</h3>

<div class="bo-case">
  <span class="bo-kicker">EJEMPLO 01 · NUEVO CLIENTE</span>
  <h4>✈️ Una persona quiere contratar Travel Advantage</h4>

  <div class="bo-flow">
    <div class="bo-flow-item">
      <strong>👤 Interés</strong>
      <span>La persona desea una membresía.</span>
    </div>
    <div class="bo-arrow">→</div>
    <div class="bo-flow-item">
      <strong>🔗 Enlace personal</strong>
      <span>Compartes el enlace correcto.</span>
    </div>
    <div class="bo-arrow">→</div>
    <div class="bo-flow-item">
      <strong>✈️ Cuenta</strong>
      <span>El cliente completa su inscripción.</span>
    </div>
  </div>

  <p>
    El Ambassador puede explicar las características
    de la membresía, pero el cliente realiza
    personalmente las operaciones
    correspondientes en la plataforma.
  </p>
</div>

<div class="bo-case">
  <span class="bo-kicker">EJEMPLO 02 · NUEVO AMBASSADOR</span>
  <h4>💼 Una persona entra en tu equipo</h4>

  <div class="bo-flow">
    <div class="bo-flow-item">
      <strong>🔗 Inscripción</strong>
      <span>Utiliza el procedimiento correcto.</span>
    </div>
    <div class="bo-arrow">→</div>
    <div class="bo-flow-item">
      <strong>📦 Holding Tank</strong>
      <span>Comprueba la posición si corresponde.</span>
    </div>
    <div class="bo-arrow">→</div>
    <div class="bo-flow-item">
      <strong>🎓 Onboarding</strong>
      <span>Comienza la formación y el acompañamiento.</span>
    </div>
  </div>

  <p>
    Después de la inscripción, el Sponsor
    acompaña al nuevo miembro
    en el acceso a las herramientas
    y en el recorrido formativo.
  </p>
</div>

<div class="bo-case">
  <span class="bo-kicker">EJEMPLO 03 · COMISIONES</span>
  <h4>💰 Quieres comprobar una bonificación</h4>

  <div class="bo-flow">
    <div class="bo-flow-item">
      <strong>📊 Producción</strong>
      <span>Consulta los datos de Biz Center.</span>
    </div>
    <div class="bo-arrow">→</div>
    <div class="bo-flow-item">
      <strong>📋 Comisión</strong>
      <span>Comprueba el importe reconocido.</span>
    </div>
    <div class="bo-arrow">→</div>
    <div class="bo-flow-item">
      <strong>💳 E-Wallet</strong>
      <span>Consulta el saldo que puedes retirar.</span>
    </div>
  </div>

  <p>
    Una bonificación contemplada
    por el plan de compensación
    no equivale automáticamente
    a un importe disponible para retirar.
  </p>
</div>

<!-- SEGURIDAD -->

<h3 class="bo-title">🔐 20. Seguridad y buenas prácticas</h3>

<div class="bo-two">
  <div class="bo-card green">
    <span class="bo-icon">✅</span>
    <h4>Qué debes hacer</h4>
    <p>
      ✅ Utilizar los portales oficiales.
      <br>✅ Proteger tus contraseñas.
      <br>✅ Comprobar los enlaces antes de enviarlos.
      <br>✅ Controlar vencimientos y pagos.
      <br>✅ Guardar solo los datos necesarios.
      <br>✅ Verificar las condiciones antes de transferir.
    </p>
  </div>
  <div class="bo-card gold">
    <span class="bo-icon">🚫</span>
    <h4>Qué debes evitar</h4>
    <p>
      ❌ Compartir tus credenciales.
      <br>❌ Pagar a través de enlaces sospechosos.
      <br>❌ Transferir Tokens sin comprobar el destinatario.
      <br>❌ Publicar capturas con datos personales.
      <br>❌ Dar por garantizadas renovaciones
      o comisiones que no hayas verificado.
    </p>
  </div>
</div>

<div class="bo-warn">
  <strong>⚠️ Mucho cuidado con los datos financieros.</strong>
  <br>
  Antes de cambiar los datos de retiro,
  transferir dinero o Tokens
  o autorizar pagos,
  verifica todos los detalles.
  <br><br>
  Si tienes dudas, utiliza
  los canales oficiales de asistencia.
</div>

<!-- RESUMEN -->

<h3 class="bo-title">📋 21. ¿Qué herramienta necesitas?</h3>

<div class="bo-table-wrap">
  <table class="bo-table">
    <thead>
      <tr>
        <th>Necesitas...</th>
        <th>Herramienta</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Comprobar tu rango</td>
        <td>Biz Center</td>
      </tr>
      <tr>
        <td>Consultar tu red</td>
        <td>Biz Center · Dual Team</td>
      </tr>
      <tr>
        <td>Consultar nuevos Ambassadors pendientes</td>
        <td>Holding Tank, cuando esté disponible</td>
      </tr>
      <tr>
        <td>Obtener un enlace de inscripción</td>
        <td>Biz Center · Referral Link</td>
      </tr>
      <tr>
        <td>Consultar las comisiones aprobadas</td>
        <td>E-Wallet</td>
      </tr>
      <tr>
        <td>Buscar un hotel</td>
        <td>Travel Advantage</td>
      </tr>
      <tr>
        <td>Compartir un Guest Pass</td>
        <td>Travel Advantage · Guest Pass</td>
      </tr>
      <tr>
        <td>Consultar los Puntos de Fidelidad</td>
        <td>Cuenta Travel Advantage</td>
      </tr>
      <tr>
        <td>Continuar tu formación</td>
        <td>Networker School y comunidad</td>
      </tr>
      <tr>
        <td>Crear contenido para redes sociales</td>
        <td>Social Academy, Canva y herramientas de IA</td>
      </tr>
      <tr>
        <td>Organizar tus contactos</td>
        <td>CRM o lista de contactos apropiada</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- FAQ -->

<h3 class="bo-title">❓ 22. Preguntas frecuentes</h3>

<details>
  <summary>💼 ¿Biz Center y Travel Advantage son lo mismo?</summary>
  <div>
    No. Biz Center sirve para gestionar
    la actividad comercial del Ambassador.
    <br><br>
    Travel Advantage es la plataforma
    de servicios de viaje.
  </div>
</details>

<details>
  <summary>📦 ¿Siempre tengo que posicionar manualmente a los nuevos Ambassadors?</summary>
  <div>
    Depende de las reglas del sistema.
    <br><br>
    El material describe una Holding Tank
    y opciones de posicionamiento manual o automático.
    Comprueba la situación directamente en tu cuenta.
  </div>
</details>

<details>
  <summary>🔗 ¿Puedo usar el mismo enlace para clientes y Ambassadors?</summary>
  <div>
    No lo des por hecho.
    <br><br>
    Comprueba los enlaces personales disponibles
    y utiliza el apropiado para cada inscripción.
  </div>
</details>

<details>
  <summary>🪙 ¿Los Tokens son dinero que puedo retirar?</summary>
  <div>
    No necesariamente.
    <br><br>
    Se describen como instrumentos internos
    para determinadas operaciones.
    Comprueba su valor, transferibilidad,
    condiciones y posibilidad de reembolso.
  </div>
</details>

<details>
  <summary>🤖 ¿El Business HUB es obligatorio?</summary>
  <div>
    El material lo presenta como opcional.
    Comprueba el precio y las condiciones
    antes de activarlo.
  </div>
</details>

<details>
  <summary>💰 ¿Si alcanzo un rango, la bonificación aparece inmediatamente en E-Wallet?</summary>
  <div>
    No automáticamente.
    <br><br>
    La comisión debe generarse y aprobarse
    según los requisitos y ciclos de pago
    del plan de compensación.
  </div>
</details>

<details>
  <summary>🔄 ¿E-Wallet renueva automáticamente mi membresía?</summary>
  <div>
    El material formativo menciona
    renovaciones mediante Tokens,
    pero no explica todas las condiciones.
    <br><br>
    Comprueba si esa función existe
    y está habilitada en tu cuenta.
    Controla siempre tus vencimientos.
  </div>
</details>

<details>
  <summary>🎓 ¿Dónde encuentro la formación de la comunidad?</summary>
  <div>
    En las plataformas y canales compartidos
    por tu equipo, como Networker School,
    Social Academy y los grupos de apoyo
    a los que tengas acceso.
  </div>
</details>

<!-- QUIZ -->

<h3 class="bo-title">🧠 23. Pon a prueba tus conocimientos</h3>

<div class="bo-quiz">
  <span class="bo-kicker">PREGUNTA 01</span>
  <h4>¿Qué herramienta utilizas para consultar tu red?</h4>
  <p>A. Travel Advantage</p>
  <p>B. Biz Center</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. Biz Center.</strong>
      Es el entorno dedicado a la gestión
      de la actividad Ambassador.
    </div>
  </details>
</div>

<div class="bo-quiz">
  <span class="bo-kicker">PREGUNTA 02</span>
  <h4>¿Para qué sirve la Holding Tank?</h4>
  <p>A. Para reservar un hotel</p>
  <p>B. Para gestionar el posicionamiento de nuevos Ambassadors</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Sirve para gestionar la colocación
      cuando el sistema contempla esta función.
    </div>
  </details>
</div>

<div class="bo-quiz">
  <span class="bo-kicker">PREGUNTA 03</span>
  <h4>¿Qué es un Referral Link?</h4>
  <p>A. Un enlace personal para una inscripción</p>
  <p>B. Un saldo de Créditos de Viaje</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>A.</strong>
      Es un enlace relacionado
      con el Ambassador para el proceso
      de inscripción correspondiente.
    </div>
  </details>
</div>

<div class="bo-quiz">
  <span class="bo-kicker">PREGUNTA 04</span>
  <h4>¿Dónde consultas las comisiones disponibles?</h4>
  <p>A. E-Wallet</p>
  <p>B. Sección Guest Pass</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>✅ <strong>A. E-Wallet.</strong></div>
  </details>
</div>

<div class="bo-quiz">
  <span class="bo-kicker">PREGUNTA 05</span>
  <h4>¿El Business HUB es obligatorio?</h4>
  <p>A. Sí</p>
  <p>B. No, es opcional</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Se presenta como una herramienta adicional.
    </div>
  </details>
</div>

<div class="bo-quiz">
  <span class="bo-kicker">PREGUNTA 06</span>
  <h4>¿Los puntos Dual Team son lo mismo que los Puntos de Fidelidad?</h4>
  <p>A. Sí</p>
  <p>B. No</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. No.</strong>
      Tienen funciones diferentes.
    </div>
  </details>
</div>

<div class="bo-quiz">
  <span class="bo-kicker">PREGUNTA 07</span>
  <h4>¿Puedes confiar en una renovación automática sin comprobar los vencimientos?</h4>
  <p>A. Sí</p>
  <p>B. No, debes comprobar si está habilitada</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      No debes depender de automatismos
      que no hayas comprobado.
    </div>
  </details>
</div>

<div class="bo-quiz">
  <span class="bo-kicker">PREGUNTA 08</span>
  <h4>¿Qué herramienta ofrece videocursos de la comunidad?</h4>
  <p>A. Networker School</p>
  <p>B. Holding Tank</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>A. Networker School.</strong>
    </div>
  </details>
</div>

<!-- CONCLUSIÓN -->

<h3 class="bo-title">🎯 La idea que debes recordar</h3>

<div class="bo-final">
  <h4>💻 Cada herramienta tiene una función específica</h4>
  <p>
    <strong>Biz Center</strong> te ayuda a gestionar
    la red y la actividad Ambassador.
    <br><br>
    <strong>E-Wallet</strong> está dedicado
    a las comisiones y operaciones financieras.
    <br><br>
    <strong>Travel Advantage</strong> es la plataforma
    de viajes y beneficios de la membresía.
    <br><br>
    <strong>The Travel Legends</strong> ofrece
    formación y recursos de apoyo de la comunidad.
    <br><br>
    Conocer estas herramientas te permitirá
    trabajar de manera más organizada
    y acompañar correctamente
    a los nuevos miembros de tu equipo.
  </p>
</div>

<div class="bo-note">
  <strong>📚 Información y actualizaciones</strong>
  <br>
  Este capítulo utiliza el material formativo
  compartido para ATLANTE.
  <br><br>
  Las descripciones de las funciones
  no constituyen una guía verificada
  pantalla por pantalla.
  <br><br>
  Los precios, interfaces, métodos de pago,
  Tokens y normas operativas pueden cambiar.
  <br><br>
  Para realizar cualquier operación,
  consulta el portal oficial
  y las condiciones aplicables.
</div>

</div>
</section>
`);
