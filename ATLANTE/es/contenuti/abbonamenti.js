
window.registraSezione("abbonamenti", `
<section class="section" id="abbonamenti" data-group="viaggi">

<style>
#abbonamenti .ab-title{font-size:24px;color:#09243d;margin:35px 0 16px}
#abbonamenti .ab-intro{color:#536d7d;font-size:16px;line-height:1.8;margin-bottom:25px}
#abbonamenti .ab-kicker{display:inline-block;background:#e8f8f6;color:#087f8b;padding:7px 13px;border-radius:30px;font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}
#abbonamenti .ab-hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:22px;align-items:center;margin-bottom:28px}
#abbonamenti .ab-hero>div{min-width:0}
#abbonamenti .ab-hero .ab-title{margin:14px 0 16px}
#abbonamenti .ab-hero .ab-intro{margin-bottom:0}
#abbonamenti .ab-hero img{display:block;width:100%;max-width:100%;height:auto;object-fit:contain;border-radius:18px}
#abbonamenti .ab-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:22px 0}
#abbonamenti .ab-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:18px 0}
#abbonamenti .ab-card{border:1px solid #e0ebf0;background:#f5f9fc;border-radius:20px;padding:22px;min-width:0}
#abbonamenti .ab-card.vip{background:#eef7ff;border-color:#c9e5fa}
#abbonamenti .ab-card.elite{background:#fff9eb;border-color:#f0dfb5}
#abbonamenti .ab-card.turbo{background:#f5efff;border-color:#e2d1ff}
#abbonamenti .ab-card h3{color:#122e49;font-size:25px;margin:8px 0}
#abbonamenti .ab-card p,#abbonamenti .ab-box p{color:#526c7c;font-size:13px;line-height:1.75}
#abbonamenti .ab-price{font-size:29px;font-weight:800;color:#102d47;margin:16px 0 3px}
#abbonamenti .ab-price small{font-size:13px;font-weight:500}
#abbonamenti .ab-pill{display:inline-block;font-size:11px;font-weight:800;border-radius:25px;padding:6px 11px;background:white;color:#31556b}
#abbonamenti .ab-metric{background:#ffffffb5;border-radius:13px;padding:13px;margin-top:10px}
#abbonamenti .ab-metric strong{display:block;font-size:21px;color:#103753}
#abbonamenti .ab-metric span{display:block;font-size:12px;color:#607c8d;line-height:1.5}
#abbonamenti .ab-box{background:#f3f8fb;border:1px solid #e0ebf0;border-radius:17px;padding:20px}
#abbonamenti .ab-box.green{background:#effaf5;border-color:#d7efe3}
#abbonamenti .ab-box.gold{background:#fff9ea;border-color:#f3e5c1}
#abbonamenti .ab-box.purple{background:#f6f0ff;border-color:#e5d8fa}
#abbonamenti .ab-box h4{margin:9px 0;font-size:18px;color:#173c57}
#abbonamenti .ab-emoji{font-size:29px}
#abbonamenti .ab-flow{display:flex;align-items:stretch;gap:10px;margin:22px 0}
#abbonamenti .ab-flow-item{flex:1;min-width:0;border-radius:15px;background:#ecf7fa;border:1px solid #d5ebf2;padding:17px 12px;text-align:center}
#abbonamenti .ab-flow-item b{display:block;font-size:15px;color:#164b67;margin-bottom:8px}
#abbonamenti .ab-flow-item span{color:#536d7d;font-size:12px;line-height:1.6}
#abbonamenti .ab-flow-arrow{flex:0 0 auto;align-self:center;color:#1299a6;font-size:23px;font-weight:800}
#abbonamenti .ab-services{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:20px 0}
#abbonamenti .ab-service{background:#f3f8fb;border:1px solid #e2edf1;border-radius:12px;padding:16px 11px;text-align:center;color:#23475d;font-weight:650;font-size:13px;line-height:1.5}
#abbonamenti .ab-service span{display:block;font-size:27px;margin-bottom:7px}
#abbonamenti .ab-service.extra{background:#fff8e8;border-color:#f1e4c6}
#abbonamenti .ab-highlight{font-size:28px;font-weight:800;color:#087f8b}
#abbonamenti .ab-note{background:#eaf8f5;border-left:4px solid #1aa99a;border-radius:10px;padding:18px;margin:20px 0;color:#315b57;font-size:13px;line-height:1.75}
#abbonamenti .ab-warning{background:#fff9ea;border-left:4px solid #d5a545;border-radius:10px;padding:17px;margin:18px 0;color:#735c2f;font-size:13px;line-height:1.7}
#abbonamenti .ab-comparison{width:100%;overflow-x:auto;margin:24px 0;border-radius:16px;border:1px solid #dce8ef}
#abbonamenti .ab-comparison table{width:100%;min-width:610px;border-collapse:collapse}
#abbonamenti .ab-comparison th{padding:15px 13px;background:#123650;color:white;font-size:13px;text-align:center}
#abbonamenti .ab-comparison td{padding:14px 12px;border-bottom:1px solid #e2eaf0;color:#36586e;font-size:12px;text-align:center;vertical-align:middle}
#abbonamenti .ab-comparison th:first-child,#abbonamenti .ab-comparison td:first-child{text-align:left}
#abbonamenti .ab-comparison td:first-child{font-weight:750;color:#153a54;width:28%}
#abbonamenti .ab-comparison tr:nth-child(even) td{background:#f4f8fb}
#abbonamenti .ab-quiz{background:#f6f0ff;border:1px solid #e7dafb;border-radius:17px;padding:22px;margin:18px 0}
#abbonamenti .ab-quiz h4{font-size:17px;margin:9px 0 13px;color:#253453}
#abbonamenti .ab-quiz p{color:#5c637e;line-height:1.7}
#abbonamenti .ab-quiz details{background:white;border-radius:12px;margin-top:13px;padding:12px}
#abbonamenti .ab-breakdown{display:flex;gap:5px;margin:20px 0 8px}
#abbonamenti .ab-breakdown div{flex:1;text-align:center;padding:18px 8px;background:#e7f5f8;border-radius:12px}
#abbonamenti .ab-breakdown div:nth-child(2){background:#fff2d3}
#abbonamenti .ab-breakdown div:nth-child(3){background:#ecdcff}
#abbonamenti .ab-breakdown b{display:block;font-size:25px;color:#143a57}
#abbonamenti .ab-breakdown span{display:block;font-size:11px;color:#607587}
#abbonamenti .ab-mini{font-size:12px;color:#718795;line-height:1.65}
@media(max-width:850px){
#abbonamenti .ab-grid{grid-template-columns:1fr}
#abbonamenti .ab-services{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:700px){
#abbonamenti .ab-hero{grid-template-columns:1fr}
}
@media(max-width:600px){
#abbonamenti .ab-two{grid-template-columns:1fr}
#abbonamenti .ab-flow{flex-direction:column}
#abbonamenti .ab-flow-arrow{transform:rotate(90deg)}
#abbonamenti .ab-title{font-size:21px}
}
</style>

<div class="section-head">
  <span class="kicker">Capítulo 02 · Elige tu membresía</span>
  <h2>Membresías VIP, Elite y Turbo</h2>
  <p>
    Tres niveles y muchas formas de viajar.
    Descubre qué incluye cada membresía,
    cuántos usuarios puedes añadir
    y cómo funcionan los puntos y beneficios.
  </p>
</div>

<div class="section-body">

<!-- INTRODUCCIÓN CON IMAGEN -->

<div class="ab-hero">
  <div>
    <span class="ab-kicker">Empecemos por lo básico</span>
    <h3 class="ab-title">🎟️ ¿Qué membresía elegir?</h3>
    <p class="ab-intro">
      Travel Advantage ofrece diferentes niveles
      de acceso a la plataforma.
      Cada membresía permite reservar viajes,
      pero los servicios disponibles,
      la cantidad de Usuarios Adicionales,
      los Puntos de Fidelidad y los beneficios
      extra varían según el plan.
    </p>
  </div>

  <img
    src="../assets/infografica-abbonamenti-es.webp"
    alt="Comparación entre VIP, Elite y Turbo"
    loading="lazy"
  >
</div>

<!-- RESUMEN DE LOS PLANES -->

<div class="ab-grid">

  <div class="ab-card vip">
    <span class="ab-pill">🌊 PARA EMPEZAR</span>
    <h3>VIP</h3>
    <p>
      Ideal para comenzar a utilizar
      la plataforma y para quienes
      viajan ocasionalmente.
    </p>

    <div class="ab-price">
      $19.97 <small>/mes</small>
    </div>

    <p>
      O bien <strong>$99 cada 6 meses</strong>,
      con activación gratuita.
    </p>

    <div class="ab-metric">
      <strong>9 servicios</strong>
      <span>Servicios básicos de viaje</span>
    </div>

    <div class="ab-metric">
      <strong>2 cuentas</strong>
      <span>1 titular + 1 Usuario Adicional</span>
    </div>

    <div class="ab-metric">
      <strong>20 puntos/mes</strong>
      <span>Bloqueados hasta realizar un upgrade</span>
    </div>
  </div>

  <div class="ab-card elite">
    <span class="ab-pill">⭐ MÁS POSIBILIDADES</span>
    <h3>ELITE</h3>
    <p>
      Para quienes viajan con frecuencia
      y desean aprovechar todos
      los principales servicios disponibles.
    </p>

    <div class="ab-price">
      $119.97 <small>/mes</small>
    </div>

    <p>
      Más <strong>$120 de activación</strong>,
      en un único pago.
    </p>

    <div class="ab-metric">
      <strong>20 servicios</strong>
      <span>Gama completa de servicios de viaje</span>
    </div>

    <div class="ab-metric">
      <strong>5 cuentas</strong>
      <span>1 titular + 4 Usuarios Adicionales</span>
    </div>

    <div class="ab-metric">
      <strong>120 puntos/mes</strong>
      <span>Utilizables según las reglas del programa</span>
    </div>
  </div>

  <div class="ab-card turbo">
    <span class="ab-pill">🚀 MÁXIMOS BENEFICIOS</span>
    <h3>TURBO</h3>
    <p>
      Una mejora de Elite
      para recibir más puntos,
      mayor flexibilidad y beneficios extra.
    </p>

    <div class="ab-price"> $119.97
       <small>/mes</small>
    </div>

    <p>
       $120 <strong>+ $250 de activación</strong>  pago único.
    </p>

    <div class="ab-metric">
      <strong>20 servicios</strong>
      <span>Todos los servicios Elite</span>
    </div>

    <div class="ab-metric">
      <strong>5 cuentas</strong>
      <span>4 Usuarios Adicionales que pueden cambiarse cada 6 meses</span>
    </div>

    <div class="ab-metric">
      <strong>240 puntos/mes</strong>
      <span>+250 puntos por única vez al realizar el upgrade</span>
    </div>
  </div>

</div>

<div class="ab-note">
  <strong>💡 Lo primero que debes saber:</strong>
  <br>
  Para utilizar Travel Advantage
  basta con elegir una membresía.
  No es necesario convertirse en Ambassador.
  La licencia Ambassador de $99 al año
  es independiente y está destinada
  a quienes desean desarrollar
  una actividad de promoción.
</div>

<!-- USUARIOS ADICIONALES -->

<h3 class="ab-title">
  👥 1. Usuarios Adicionales: ¿cómo funcionan?
</h3>

<p class="ab-intro">
  Las membresías permiten compartir
  el acceso a la plataforma con otras personas.
  No se crean nuevas membresías VIP o Elite:
  se incorporan <strong>Usuarios Adicionales</strong>,
  también llamados Viajeros Adicionales.
</p>

<div class="ab-flow">

  <div class="ab-flow-item">
    <b>👤 Titular</b>
    <span>Activa la membresía Travel Advantage</span>
  </div>

  <div class="ab-flow-arrow">→</div>

  <div class="ab-flow-item">
    <b>➕ Añade usuarios</b>
    <span>Asigna los accesos incluidos en su plan</span>
  </div>

  <div class="ab-flow-arrow">→</div>

  <div class="ab-flow-item">
    <b>📱 Cuentas independientes</b>
    <span>Cada persona accede y reserva por su cuenta</span>
  </div>

</div>

<div class="ab-two">

  <div class="ab-box green">
    <span class="ab-emoji">📲</span>
    <h4>Cuenta personal</h4>
    <p>
      Cada Usuario Adicional recibe
      una cuenta independiente
      con <strong>correo electrónico
      y contraseña propios</strong>.
      Puede descargar la aplicación
      y acceder desde su dispositivo.
    </p>
  </div>

  <div class="ab-box green">
    <span class="ab-emoji">🌍</span>
    <h4>Viaja de forma independiente</h4>
    <p>
      Puede buscar y reservar viajes
      aunque el titular se encuentre
      al otro lado del mundo.
      No necesitan viajar juntos.
    </p>
  </div>

  <div class="ab-box gold">
    <span class="ab-emoji">🏷️</span>
    <h4>Los mismos beneficios de reserva</h4>
    <p>
      Los Usuarios Adicionales
      pueden acceder a las tarifas
      y descuentos disponibles
      en la membresía del titular.
    </p>
  </div>

  <div class="ab-box gold">
    <span class="ab-emoji">💵</span>
    <h4>Créditos para el titular</h4>
    <p>
      Todos los Créditos de Viaje
      generados por las reservas
      de los Usuarios Adicionales
      se acumulan en la cuenta
      del <strong>titular principal</strong>.
    </p>
  </div>

</div>

<div class="ab-warning">
  <strong>⚠️ No confundas estas dos figuras</strong>
  <br><br>
  <strong>Usuario Adicional:</strong>
  tiene su propia cuenta,
  puede acceder de forma independiente
  y realizar reservas por su cuenta.
  <br><br>
  <strong>Huésped:</strong>
  es una persona incluida
  en la lista de contactos
  o en una reserva,
  sin cuenta independiente
  en la plataforma.
</div>

<h3 class="ab-title">
  👨‍👩‍👧‍👦 ¿Cuántas personas pueden viajar?
</h3>

<div class="ab-grid">

  <div class="ab-card vip">
    <h3>VIP</h3>
    <div class="ab-highlight">2 cuentas</div>
    <p>1 titular + 1 Usuario Adicional fijo</p>

    <div class="ab-metric">
      <strong>20 adultos</strong>
      <span>Capacidad teórica total</span>
    </div>

    <div class="ab-metric">
      <strong>12 niños</strong>
      <span>Capacidad teórica total</span>
    </div>
  </div>

  <div class="ab-card elite">
    <h3>ELITE</h3>
    <div class="ab-highlight">5 cuentas</div>
    <p>1 titular + 4 Usuarios Adicionales fijos</p>

    <div class="ab-metric">
      <strong>50 adultos</strong>
      <span>Capacidad teórica total</span>
    </div>

    <div class="ab-metric">
      <strong>30 niños</strong>
      <span>Capacidad teórica total</span>
    </div>
  </div>

  <div class="ab-card turbo">
    <h3>TURBO</h3>
    <div class="ab-highlight">5 cuentas</div>
    <p>1 titular + 4 Usuarios Adicionales modificables</p>

    <div class="ab-metric">
      <strong>50 adultos</strong>
      <span>Capacidad teórica total</span>
    </div>

    <div class="ab-metric">
      <strong>30 niños</strong>
      <span>Capacidad teórica total</span>
    </div>
  </div>

</div>

<div class="ab-note">
  <strong>🧮 ¿De dónde salen estos números?</strong>
  <br>
  Cada cuenta puede realizar reservas
  para un máximo de
  <strong>10 adultos y 6 niños</strong>.
  <br><br>
  VIP: 2 cuentas × 10 adultos = 20 adultos.
  <br>
  Elite/Turbo: 5 cuentas × 10 adultos = 50 adultos.
  <br><br>
  Es la suma de la capacidad
  de las cuentas individuales,
  no una sola reserva para todos.
</div>

<details>
  <summary>🔍 ¿Puedo cambiar los Usuarios Adicionales?</summary>
  <div>
    <strong>VIP:</strong>
    1 Usuario Adicional fijo,
    no modificable.
    <br><br>
    <strong>Elite:</strong>
    4 Usuarios Adicionales fijos,
    no modificables.
    <br><br>
    <strong>Turbo:</strong>
    4 Usuarios Adicionales
    que pueden modificarse
    o sustituirse cada 6 meses
    mediante Flex Traveler.
  </div>
</details>

<!-- SERVICIOS VIP -->

<h3 class="ab-title">🌊 2. Todos los servicios VIP</h3>

<p class="ab-intro">
  Con VIP puedes acceder a
  <strong>9 servicios</strong>
  para organizar tus viajes.
</p>

<div class="ab-services">
  <div class="ab-service"><span>🏨</span>Hoteles</div>
  <div class="ab-service"><span>🏝️</span>Resorts</div>
  <div class="ab-service"><span>✈️</span>Vuelos</div>
  <div class="ab-service"><span>🚗</span>Alquiler de autos</div>
  <div class="ab-service"><span>🚐</span>Traslados privados</div>
  <div class="ab-service"><span>🎟️</span>Actividades y excursiones</div>
  <div class="ab-service"><span>🛂</span>Visas turísticas</div>
  <div class="ab-service"><span>📶</span>eSIM</div>
  <div class="ab-service"><span>🛡️</span>Seguros</div>
</div>

<details>
  <summary>🔍 ¿Qué seguros están disponibles?</summary>
  <div>
    Hay soluciones de seguros
    para necesidades médicas
    y protección de reservas.
    Las coberturas, límites
    y exclusiones dependen
    de la póliza seleccionada.
  </div>
</details>

<h3 class="ab-title">🎁 Los beneficios VIP</h3>

<div class="ab-two">

  <div class="ab-box">
    <span class="ab-emoji">⭐</span>
    <h4>20 Puntos de Fidelidad al mes</h4>
    <p>
      Acumulas 20 puntos cada mes.
      Permanecen bloqueados
      hasta realizar un upgrade
      a Elite o Turbo.
    </p>
  </div>

  <div class="ab-box">
    <span class="ab-emoji">🎫</span>
    <h4>Guest Pass VIP</h4>
    <p>
      <strong>Plan mensual:</strong>
      <br>
      15 Guest Pass al inicio
      + 3 cada mes.
      <br><br>
      <strong>Plan semestral:</strong>
      <br>
      25 Guest Pass al inicio
      + 25 cada 6 meses.
    </p>
  </div>

</div>

<!-- SERVICIOS ELITE -->

<h3 class="ab-title">⭐ 3. Todos los servicios Elite</h3>

<p class="ab-intro">
  Elite incluye los 9 servicios VIP
  y añade otros 11,
  alcanzando un total
  de <strong>20 servicios</strong>.
</p>

<span class="ab-kicker">Servicios adicionales Elite</span>

<div class="ab-services">
  <div class="ab-service extra"><span>🚢</span>Cruceros</div>
  <div class="ab-service extra"><span>🏡</span>Estancias y villas</div>
  <div class="ab-service extra"><span>⚡</span>Ofertas relámpago</div>
  <div class="ab-service extra"><span>🏖️</span>The Club</div>
  <div class="ab-service extra"><span>🌴</span>Life Experience</div>
  <div class="ab-service extra"><span>🚆</span>Trenes</div>
  <div class="ab-service extra"><span>🚌</span>Autobuses</div>
  <div class="ab-service extra"><span>🛍️</span>Lifestyle Mall</div>
  <div class="ab-service extra"><span>🤖</span>Planificador con IA</div>
  <div class="ab-service extra"><span>🔎</span>Smart Finder</div>
  <div class="ab-service extra"><span>🎤</span>Entradas a eventos</div>
</div>

<div class="ab-two">

  <div class="ab-box gold">
    <span class="ab-emoji">🏖️</span>
    <h4>The Club</h4>
    <p>
      Resorts y estancias especiales
      que permiten utilizar
      los Puntos de Fidelidad
      según las condiciones
      de cada propuesta.
    </p>
  </div>

  <div class="ab-box gold">
    <span class="ab-emoji">🌴</span>
    <h4>Life Experience</h4>
    <p>
      Paquetes vacacionales
      y experiencias reservadas
      para miembros Elite y Turbo,
      con condiciones específicas
      para utilizar los puntos.
    </p>
  </div>

  <div class="ab-box">
    <span class="ab-emoji">🤖</span>
    <h4>Planificador de viajes con IA</h4>
    <p>
      Herramienta basada
      en inteligencia artificial
      para organizar
      y planificar tus viajes.
    </p>
  </div>

  <div class="ab-box">
    <span class="ab-emoji">🔎</span>
    <h4>Smart Finder</h4>
    <p>
      Comparador que ayuda
      a evaluar las ofertas
      de hoteles y elegir
      la opción más adecuada.
    </p>
  </div>

</div>

<h3 class="ab-title">🎁 Los beneficios Elite</h3>

<div class="ab-grid">

  <div class="ab-card elite">
    <span class="ab-emoji">⭐</span>
    <h3>120 puntos</h3>
    <p>
      Recibes 120 Puntos de Fidelidad
      al mes, que puedes utilizar
      en las reservas admitidas
      por el programa.
    </p>
  </div>

  <div class="ab-card elite">
    <span class="ab-emoji">🎫</span>
    <h3>50 + 20</h3>
    <p>
      Recibes 50 Guest Pass
      al inicio y otros
      20 Guest Pass cada mes.
    </p>
  </div>

  <div class="ab-card elite">
    <span class="ab-emoji">🏝️</span>
    <h3>12 meses</h3>
    <p>
      Después de 12 meses consecutivos,
      se habilita la posibilidad
      de canjear unas vacaciones
      The Club o Life Experience
      para 2 personas,
      según los requisitos
      del programa.
    </p>
  </div>

</div>

<div class="ab-note">
  <strong>💡 ¿Cómo funcionan los puntos Elite?</strong>
  <br>
  Recibes 120 Puntos de Fidelidad
  cada mes.
  La cantidad corresponde aproximadamente
  al valor de la cuota mensual
  de $119.97.
  <br><br>
  No son dinero que puedas retirar:
  pueden reducir el costo
  de las reservas elegibles.
</div>

<!-- TURBO -->

<h3 class="ab-title">🚀 4. Turbo: la mejora de Elite</h3>

<p class="ab-intro">
  Turbo no es una membresía independiente:
  es un <strong>upgrade de Elite</strong>
  que incorpora beneficios adicionales.
</p>

<div class="ab-flow">

  <div class="ab-flow-item">
    <b>⭐ ELITE</b>
    <span>$119.97 al mes</span>
  </div>

  <div class="ab-flow-arrow">+</div>

  <div class="ab-flow-item">
    <b>🚀 UPGRADE</b>
    <span>$250 en un único pago</span>
  </div>

  <div class="ab-flow-arrow">=</div>

  <div class="ab-flow-item">
    <b>💎 TURBO</b>
    <span>Más puntos y más beneficios</span>
  </div>

</div>

<div class="ab-grid">

  <div class="ab-card turbo">
    <span class="ab-emoji">⭐</span>
    <h3>250 puntos al inicio</h3>
    <p>
      Al activar el upgrade Turbo
      recibes <strong>250 Puntos de Fidelidad
      por única vez</strong>.
    </p>
  </div>

  <div class="ab-card turbo">
    <span class="ab-emoji">📈</span>
    <h3>240 puntos/mes</h3>
    <p>
      Cada mes recibes 240 Puntos
      de Fidelidad, el doble
      de los 120 puntos Elite.
    </p>
  </div>

  <div class="ab-card turbo">
    <span class="ab-emoji">🎟️</span>
    <h3>1.500 Guest Pass</h3>
    <p>
      Recibes 1.500 Guest Pass
      al activar Turbo,
      con un valor comercial
      indicado de $300.
    </p>
  </div>

</div>

<div class="ab-two">

  <div class="ab-box purple">
    <span class="ab-emoji">🔄</span>
    <h4>Flex Traveler</h4>
    <p>
      Puedes modificar
      o sustituir los 4 Usuarios
      Adicionales <strong>cada 6 meses</strong>.
    </p>
  </div>

  <div class="ab-box purple">
    <span class="ab-emoji">🏨</span>
    <h4>Descuento adicional en hoteles</h4>
    <p>
      Hasta un 11 % de descuento
      adicional en hoteles elegibles,
      con un posible ahorro extra
      de aproximadamente 200 €
      por reserva.
    </p>
  </div>

  <div class="ab-box purple">
    <span class="ab-emoji">🏖️</span>
    <h4>Life Experience</h4>
    <p>
      Puedes aplicar 100 Puntos
      de Fidelidad adicionales
      a las Life Experience
      para un segundo huésped,
      según las condiciones previstas.
    </p>
  </div>

  <div class="ab-box purple">
    <span class="ab-emoji">💰</span>
    <h4>La cuota no cambia</h4>
    <p>
      Después del upgrade
      de $250 por única vez,
      la mensualidad sigue siendo
      la de Elite:
      <strong>$119.97</strong>.
    </p>
  </div>

</div>

<!-- PUNTOS -->

<h3 class="ab-title">
  ⭐ 5. Comparemos los Puntos de Fidelidad
</h3>

<div class="ab-breakdown">
  <div><b>20</b><span>VIP / mes</span></div>
  <div><b>120</b><span>Elite / mes</span></div>
  <div><b>240</b><span>Turbo / mes</span></div>
</div>

<div class="ab-two">

  <div class="ab-box">
    <h4>🌊 VIP</h4>
    <p>
      20 puntos mensuales,
      bloqueados hasta
      realizar un upgrade.
    </p>
  </div>

  <div class="ab-box">
    <h4>⭐ Elite</h4>
    <p>
      120 puntos mensuales
      utilizables en los servicios elegibles.
    </p>
  </div>

  <div class="ab-box purple">
    <h4>🚀 Turbo</h4>
    <p>
      240 puntos mensuales
      más 250 puntos por única vez
      al activar el upgrade.
    </p>
  </div>

  <div class="ab-box gold">
    <h4>🏝️ ¿Dónde se utilizan?</h4>
    <p>
      Hoteles, The Club
      y Life Experience,
      según las reglas
      del programa.
    </p>
  </div>

</div>

<details>
  <summary>🧮 ¿Cuántos puntos acumulo en 12 meses?</summary>
  <div>
    <strong>VIP:</strong>
    20 × 12 = 240 puntos,
    bloqueados hasta realizar un upgrade.
    <br><br>
    <strong>Elite:</strong>
    120 × 12 = 1.440 puntos.
    <br><br>
    <strong>Turbo:</strong>
    240 × 12 = 2.880 puntos,
    más 250 puntos iniciales.
    <br><br>
    <strong>Total teórico Turbo:
    3.130 puntos durante el primer año.</strong>
    <br><br>
    Este cálculo considera
    12 acreditaciones consecutivas
    sin utilizar ningún punto.
  </div>
</details>

<!-- GUEST PASS -->

<h3 class="ab-title">🎫 6. Comparemos los Guest Pass</h3>

<div class="ab-comparison">
  <table>
    <thead>
      <tr>
        <th>Membresía</th>
        <th>Al inicio</th>
        <th>Posteriormente</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>VIP mensual</td>
        <td>15</td>
        <td>+3 cada mes</td>
      </tr>
      <tr>
        <td>VIP semestral</td>
        <td>25</td>
        <td>+25 cada 6 meses</td>
      </tr>
      <tr>
        <td>Elite</td>
        <td>50</td>
        <td>+20 cada mes</td>
      </tr>
      <tr>
        <td>Turbo</td>
        <td>1.500</td>
        <td>Beneficio del upgrade</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="ab-note">
  <strong>🎫 ¿Para qué sirven los Guest Pass?</strong>
  <br>
  Permiten compartir con otras personas
  un acceso de invitado
  a las oportunidades previstas
  por el programa.
  <br><br>
  Un Guest Pass no equivale
  a un Usuario Adicional
  y no crea una cuenta permanente.
  <br><br>
  Las modalidades de envío,
  duración y utilización
  se explicarán en el capítulo
  dedicado a los Guest Pass.
</div>

<!-- TABLA COMPARATIVA COMPLETA -->

<h3 class="ab-title">
  📊 7. Todas las membresías comparadas
</h3>

<div class="ab-comparison">
  <table>
    <thead>
      <tr>
        <th>Característica</th>
        <th>VIP</th>
        <th>Elite</th>
        <th>Turbo</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Cuota mensual</td>
        <td>$19.97</td>
        <td>$119.97</td>
        <td>$119.97</td>
      </tr>
      <tr>
        <td>Plan semestral</td>
        <td>$99</td>
        <td>—</td>
        <td>—</td>
      </tr>
      <tr>
        <td>Cuota de activación</td>
        <td>Gratis con el plan semestral</td>
        <td>$120</td>
        <td>Activación Elite + upgrade</td>
      </tr>
      <tr>
        <td>Upgrade Turbo</td>
        <td>—</td>
        <td>Opcional</td>
        <td>$250 por única vez</td>
      </tr>
      <tr>
        <td>Servicios</td>
        <td>9</td>
        <td>20</td>
        <td>20</td>
      </tr>
      <tr>
        <td>Usuarios Adicionales</td>
        <td>1</td>
        <td>4</td>
        <td>4</td>
      </tr>
      <tr>
        <td>Usuarios modificables</td>
        <td>No</td>
        <td>No</td>
        <td>Cada 6 meses</td>
      </tr>
      <tr>
        <td>Puntos por mes</td>
        <td>20</td>
        <td>120</td>
        <td>240</td>
      </tr>
      <tr>
        <td>Puntos iniciales extra</td>
        <td>—</td>
        <td>—</td>
        <td>250</td>
      </tr>
      <tr>
        <td>Uso de los puntos</td>
        <td>Bloqueados hasta el upgrade</td>
        <td>Sí</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>The Club / Life Experience</td>
        <td>No incluidos</td>
        <td>Incluidos</td>
        <td>Incluidos + extras</td>
      </tr>
      <tr>
        <td>Guest Pass iniciales</td>
        <td>15 o 25</td>
        <td>50</td>
        <td>1.500</td>
      </tr>
      <tr>
        <td>Descuento hotelero extra</td>
        <td>—</td>
        <td>—</td>
        <td>Hasta el 11 %</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="ab-mini">
  Todos los precios están expresados
  en dólares estadounidenses.
  Turbo es un upgrade de Elite:
  no sustituye la cuota mensual.
  Los beneficios y descuentos
  se aplican a los servicios elegibles.
</p>

<!-- EJEMPLOS PRÁCTICOS -->

<h3 class="ab-title">🧩 8. Ejemplos prácticos</h3>

<div class="ab-two">

  <div class="ab-box">
    <span class="ab-emoji">👩‍❤️‍👨</span>
    <h4>Una pareja que viaja ocasionalmente</h4>
    <p>
      Desea reservar hoteles,
      vuelos y actividades
      sin utilizar los servicios avanzados.
      <br><br>
      <strong>Puede comenzar con VIP.</strong>
    </p>
  </div>

  <div class="ab-box gold">
    <span class="ab-emoji">👨‍👩‍👧‍👦</span>
    <h4>Una familia que viaja con frecuencia</h4>
    <p>
      Quiere compartir el acceso
      con varios familiares
      y aprovechar los puntos,
      The Club y Life Experience.
      <br><br>
      <strong>Puede considerar Elite.</strong>
    </p>
  </div>

  <div class="ab-box purple">
    <span class="ab-emoji">🌍</span>
    <h4>Quien desea compartir con diferentes personas</h4>
    <p>
      Quiere cambiar los Usuarios
      Adicionales con el tiempo
      y acumular más puntos.
      <br><br>
      <strong>Puede considerar Turbo.</strong>
    </p>
  </div>

  <div class="ab-box green">
    <span class="ab-emoji">💻</span>
    <h4>Quien desea desarrollar un negocio</h4>
    <p>
      Puede elegir la membresía
      más adecuada para sus viajes
      y activar por separado
      la licencia Ambassador.
    </p>
  </div>

</div>

<!-- CUESTIONARIO -->

<h3 class="ab-title">🧠 9. Pon a prueba tus conocimientos</h3>

<div class="ab-quiz">
  <span class="ab-kicker">PREGUNTA 01</span>
  <h4>
    ¿Un Usuario Adicional puede reservar
    sin el titular?
  </h4>
  <p>A. No, deben viajar juntos</p>
  <p>B. Sí, tiene una cuenta independiente</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Tiene su propio correo electrónico,
      contraseña y acceso independiente.
    </div>
  </details>
</div>

<div class="ab-quiz">
  <span class="ab-kicker">PREGUNTA 02</span>
  <h4>
    ¿Con VIP puedo utilizar inmediatamente
    los 20 puntos mensuales?
  </h4>
  <p>A. Sí</p>
  <p>B. No, se desbloquean con el upgrade</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Los puntos VIP permanecen
      bloqueados hasta realizar
      un upgrade a Elite o Turbo.
    </div>
  </details>
</div>

<div class="ab-quiz">
  <span class="ab-kicker">PREGUNTA 03</span>
  <h4>
    ¿Qué plan permite cambiar
    los Usuarios Adicionales cada 6 meses?
  </h4>
  <p>A. VIP</p>
  <p>B. Elite</p>
  <p>C. Turbo</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>C. Turbo.</strong>
      Gracias a la función Flex Traveler.
    </div>
  </details>
</div>

<div class="ab-quiz">
  <span class="ab-kicker">PREGUNTA 04</span>
  <h4>
    Si un Usuario Adicional genera
    Créditos de Viaje, ¿quién los recibe?
  </h4>
  <p>A. El Usuario Adicional</p>
  <p>B. El titular principal</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Los Créditos de Viaje
      se acumulan en la cuenta
      del titular principal.
    </div>
  </details>
</div>

<div class="ab-quiz">
  <span class="ab-kicker">PREGUNTA 05</span>
  <h4>
    ¿Para utilizar Travel Advantage
    es obligatorio pagar los $99
    de la licencia Ambassador?
  </h4>
  <p>A. Sí</p>
  <p>B. No, la licencia es independiente</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      La membresía permite viajar.
      La licencia Ambassador
      sirve para desarrollar
      la actividad de promoción.
    </div>
  </details>
</div>

<!-- RESUMEN -->

<h3 class="ab-title">🎯 La idea que debes recordar</h3>

<div class="ab-grid">

  <div class="ab-card vip">
    <h3>🌊 VIP</h3>
    <p>
      Servicios básicos de viaje,
      1 Usuario Adicional
      y 20 puntos mensuales bloqueados.
    </p>
  </div>

  <div class="ab-card elite">
    <h3>⭐ Elite</h3>
    <p>
      20 servicios,
      4 Usuarios Adicionales
      y 120 puntos mensuales utilizables.
    </p>
  </div>

  <div class="ab-card turbo">
    <h3>🚀 Turbo</h3>
    <p>
      Todos los beneficios Elite,
      240 puntos mensuales,
      250 puntos al realizar el upgrade
      y mayor flexibilidad.
    </p>
  </div>

</div>

</div>
</section>
`);
