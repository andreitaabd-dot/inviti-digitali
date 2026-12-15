
window.registraSezione("ambassador", `
<section class="section" id="ambassador" data-group="business">

<style>
#ambassador .am-title{color:#09243d;font-size:24px;margin:34px 0 16px}
#ambassador .am-intro{color:#536d7d;font-size:15px;line-height:1.8;margin:12px 0 22px}
#ambassador .am-kicker{display:inline-block;padding:7px 13px;border-radius:25px;background:#e8f8f6;color:#087f8b;font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}
#ambassador .am-hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:24px;align-items:center;margin-bottom:30px}
#ambassador .am-hero .am-title{margin:15px 0}
#ambassador .am-art{background:linear-gradient(145deg,#092c4e,#117f9a);color:white;border-radius:22px;padding:28px 19px;text-align:center;overflow:hidden}
#ambassador .am-art-main{width:110px;height:110px;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;border-radius:50%;background:#ffffff1c;border:2px solid #ffffff45;font-size:60px}
#ambassador .am-art h4{color:white;font-size:22px;margin:10px 0}
#ambassador .am-art p{color:#dff5fa;font-size:13px;line-height:1.7}
#ambassador .am-art-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-top:20px}
#ambassador .am-art-grid div{background:#ffffff20;border:1px solid #ffffff35;border-radius:11px;padding:13px 5px;color:white;font-size:11px;line-height:1.6}
#ambassador .am-art-grid span{display:block;font-size:23px}
#ambassador .am-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin:20px 0}
#ambassador .am-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:20px 0}
#ambassador .am-card{min-width:0;border:1px solid #dfebf0;background:#f4f9fc;border-radius:18px;padding:22px}
#ambassador .am-card.blue{background:#eef7ff;border-color:#cce5fa}
#ambassador .am-card.green{background:#eefaf5;border-color:#d2ecdf}
#ambassador .am-card.gold{background:#fff8e8;border-color:#f1e2bd}
#ambassador .am-card.purple{background:#f6f0ff;border-color:#e4d8fa}
#ambassador .am-card h4{color:#153953;font-size:18px;margin:10px 0}
#ambassador .am-card p{color:#536d7d;font-size:13px;line-height:1.8;margin:8px 0}
#ambassador .am-icon{display:block;font-size:30px;margin-bottom:8px}
#ambassador .am-number{display:block;color:#087f95;font-size:31px;font-weight:850;margin:10px 0;line-height:1.2}
#ambassador .am-number small{font-size:12px;color:#718795;font-weight:600}
#ambassador .am-pill{display:inline-block;background:#ffffffc5;color:#31566b;border-radius:25px;padding:6px 11px;font-size:11px;font-weight:800}
#ambassador .am-note{background:#eaf8f5;border-left:4px solid #19a998;border-radius:11px;padding:18px;margin:20px 0;color:#315b57;font-size:13px;line-height:1.8}
#ambassador .am-warning{background:#fff8e9;border-left:4px solid #d5a545;border-radius:11px;padding:18px;margin:20px 0;color:#745d32;font-size:13px;line-height:1.8}
#ambassador .am-flow{display:flex;align-items:stretch;gap:9px;margin:23px 0}
#ambassador .am-flow-item{flex:1;min-width:0;text-align:center;padding:17px 11px;background:#edf8fa;border:1px solid #d4e9ef;border-radius:14px}
#ambassador .am-flow-item b{display:block;color:#164b67;font-size:14px;margin-bottom:8px}
#ambassador .am-flow-item span{display:block;color:#536d7d;font-size:12px;line-height:1.65}
#ambassador .am-arrow{color:#1299a6;font-size:23px;font-weight:800;align-self:center}
#ambassador .am-bonus{border:1px solid #dfeaf0;background:#f8fbfd;border-radius:16px;padding:20px;margin:14px 0}
#ambassador .am-bonus-head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:9px}
#ambassador .am-bonus h4{color:#153953;font-size:18px;margin:9px 0}
#ambassador .am-bonus p{color:#536d7d;font-size:13px;line-height:1.8;margin:8px 0}
#ambassador .am-bonus-value{display:inline-block;font-size:22px;font-weight:850;color:#0c8294;margin:9px 0}
#ambassador .am-tag{border-radius:25px;padding:6px 11px;font-size:11px;font-weight:800;background:#ddf3eb;color:#266e52}
#ambassador .am-tag.residual{background:#eee5fc;color:#6e4997}
#ambassador .am-table-wrap{overflow-x:auto;border:1px solid #dce8ef;border-radius:15px;margin:23px 0}
#ambassador .am-table{min-width:540px;width:100%;border-collapse:collapse}
#ambassador .am-table th{background:#123650;color:white;padding:15px 12px;font-size:13px;text-align:left}
#ambassador .am-table td{padding:14px 12px;font-size:12px;line-height:1.7;border-bottom:1px solid #e2eaf0;color:#36586e}
#ambassador .am-table td:first-child{color:#153a54;font-weight:750}
#ambassador .am-table tr:nth-child(even) td{background:#f4f8fb}
#ambassador .am-table tr:last-child td{border-bottom:0}
#ambassador .am-step{display:flex;align-items:flex-start;gap:15px;border-bottom:1px solid #e1eaf0;padding:17px 0}
#ambassador .am-step:last-child{border-bottom:0}
#ambassador .am-step-num{background:#0d7e95;color:white;width:36px;height:36px;min-width:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800}
#ambassador .am-step-body{flex:1;min-width:0}
#ambassador .am-step-body b{color:#153a54;font-size:15px}
#ambassador .am-step-body p{color:#536d7d;font-size:13px;line-height:1.8;margin:7px 0}
#ambassador .am-quiz{background:#f6f0ff;border:1px solid #e7dafb;border-radius:17px;padding:22px;margin:18px 0}
#ambassador .am-quiz h4{color:#253453;font-size:17px;margin:10px 0}
#ambassador .am-quiz p{color:#5c637e;font-size:13px;line-height:1.8;margin:6px 0}
#ambassador .am-quiz details{background:white;padding:12px;border-radius:12px;margin-top:13px}
#ambassador .am-summary{background:linear-gradient(135deg,#0c3557,#117d91);color:white;border-radius:18px;padding:25px;margin:24px 0}
#ambassador .am-summary h4{color:white;font-size:21px;margin:0 0 12px}
#ambassador .am-summary p{color:#e0f5f6;font-size:14px;line-height:1.85}
@media(max-width:850px){#ambassador .am-grid{grid-template-columns:1fr}}
@media(max-width:700px){#ambassador .am-hero,#ambassador .am-two{grid-template-columns:1fr}#ambassador .am-flow{flex-direction:column}#ambassador .am-arrow{transform:rotate(90deg)}}
@media(max-width:600px){#ambassador .am-title{font-size:21px}}
</style>

<!-- ENCABEZADO -->

<div class="section-head">
  <span class="kicker">Capítulo 08 · Oportunidad de negocio</span>
  <h2>Lifestyle Ambassador</h2>
  <p>
    Descubre el papel del Ambassador de MWR Life,
    cómo funciona la actividad,
    cuáles son las 9 áreas del plan de compensación
    y cómo empezar a crear una red de clientes.
  </p>
</div>

<div class="section-body">

<!-- INTRODUCCIÓN -->

<div class="am-hero">
  <div>
    <span class="am-kicker">Empecemos por lo básico</span>
    <h3 class="am-title">💼 ¿Qué es un Lifestyle Ambassador?</h3>
    <p class="am-intro">
      Un <strong>Lifestyle Ambassador</strong> es un representante
      independiente que promociona las ventajas de Travel Advantage
      y presenta la oportunidad de negocio de <strong>MWR Life</strong>.
      <br><br>
      MWR Life, fundada en 2013, es la empresa que gestiona
      el ecosistema de viajes Travel Advantage.
      <br><br>
      La actividad se basa en las recomendaciones personales,
      la presentación de la plataforma
      y el desarrollo de una red de clientes.
    </p>
  </div>
  <div class="am-art">
    <div class="am-art-main">🌍</div>
    <h4>Comparte el mundo de los viajes</h4>
    <p>
      Da a conocer un servicio, ayuda a las personas
      a comprenderlo y desarrolla tu actividad.
    </p>
    <div class="am-art-grid">
      <div><span>✈️</span>Viajes</div>
      <div><span>🤝</span>Relaciones</div>
      <div><span>💼</span>Negocio</div>
    </div>
  </div>
</div>

<!-- FUNCIÓN DEL AMBASSADOR -->

<h3 class="am-title">🌍 1. ¿Qué hace exactamente?</h3>

<div class="am-grid">
  <div class="am-card green">
    <span class="am-icon">📱</span>
    <h4>Presenta la plataforma</h4>
    <p>
      Da a conocer Travel Advantage a amigos,
      conocidos y personas interesadas en viajar.
    </p>
  </div>
  <div class="am-card blue">
    <span class="am-icon">🎟️</span>
    <h4>Comparte Guest Pass</h4>
    <p>
      Puede regalar accesos gratuitos de prueba
      para que otras personas comparen tarifas hoteleras.
    </p>
  </div>
  <div class="am-card gold">
    <span class="am-icon">🤝</span>
    <h4>Construye relaciones</h4>
    <p>
      Mantiene el contacto con las personas interesadas,
      responde preguntas y presenta la oportunidad
      a quienes desean conocerla mejor.
    </p>
  </div>
</div>

<div class="am-two">
  <div class="am-card green">
    <span class="am-icon">✅</span>
    <h4>De qué se ocupa</h4>
    <p>
      ✅ Promociona las membresías.
      <br>✅ Da a conocer las ventajas para viajar.
      <br>✅ Presenta la oportunidad Ambassador.
      <br>✅ Ofrece información a sus contactos.
      <br>✅ Puede formar y acompañar a su propio equipo.
    </p>
  </div>
  <div class="am-card gold">
    <span class="am-icon">🚫</span>
    <h4>De qué no se ocupa</h4>
    <p>
      ❌ No vende directamente paquetes turísticos.
      <br>❌ No trabaja como agencia de viajes.
      <br>❌ No emite billetes ni bonos de reserva.
      <br>❌ No gestiona los pagos de las reservas.
      <br>❌ No sustituye al servicio oficial de atención al cliente.
    </p>
  </div>
</div>

<div class="am-note">
  <strong>💡 La diferencia fundamental</strong>
  <br>
  El Ambassador promociona el acceso a la plataforma.
  <br><br>
  El cliente elige su propia membresía y reserva
  de forma independiente en Travel Advantage.
  <br><br>
  Para cualquier cuestión relacionada con una reserva,
  puede contactar con el servicio oficial
  de atención al cliente de la plataforma.
</div>

<!-- MODELO DE NEGOCIO -->

<h3 class="am-title">🧩 2. ¿Cómo funciona el modelo de negocio?</h3>

<div class="am-flow">
  <div class="am-flow-item">
    <b>📣 Presentación</b>
    <span>Das a conocer Travel Advantage y sus ventajas.</span>
  </div>
  <div class="am-arrow">→</div>
  <div class="am-flow-item">
    <b>👤 Nuevo cliente</b>
    <span>Una persona decide activar una membresía.</span>
  </div>
  <div class="am-arrow">→</div>
  <div class="am-flow-item">
    <b>💳 Suscripción</b>
    <span>El cliente utiliza la plataforma y puede renovar su membresía.</span>
  </div>
  <div class="am-arrow">→</div>
  <div class="am-flow-item">
    <b>💰 Comisiones</b>
    <span>El Ambassador puede generar las comisiones previstas en el plan.</span>
  </div>
</div>

<div class="am-card blue">
  <span class="am-icon">🤝</span>
  <h4>Network marketing y clientes reales</h4>
  <p>
    El modelo incluye comisiones relacionadas con las membresías
    y bonificaciones vinculadas a la actividad de la red.
    <br><br>
    Las compensaciones dependen de las ventas que cumplan los requisitos,
    de las renovaciones, de los rangos y de los volúmenes
    previstos por el plan de compensación.
    <br><br>
    <strong>
      Incorporar a una persona al equipo
      no significa obtener automáticamente ingresos.
    </strong>
  </p>
</div>

<div class="am-warning">
  <strong>⚠️ Una actividad independiente implica responsabilidades</strong>
  <br>
  El Ambassador puede organizar su tiempo con autonomía,
  pero no tiene un salario garantizado.
  <br><br>
  Debe considerar los costes de inscripción,
  los posibles gastos operativos,
  sus obligaciones fiscales
  y el riesgo de no recuperar el dinero invertido.
  <br><br>
  Los resultados dependen del trabajo realizado
  y no son iguales para todas las personas.
</div>

<!-- COSTES -->

<h3 class="am-title">💳 3. ¿Cuánto cuesta convertirse en Ambassador?</h3>

<div class="am-two">
  <div class="am-card green">
    <span class="am-pill">LICENCIA DE NEGOCIO</span>
    <span class="am-number">$99 <small>/año</small></span>
    <h4>Licencia Lifestyle Ambassador</h4>
    <p>
      Cuota anual para activar la actividad comercial
      y acceder a las herramientas de gestión
      y al back office.
    </p>
  </div>
  <div class="am-card gold">
    <span class="am-pill">MEMBRESÍA DE VIAJES</span>
    <span class="am-number">Desde $19.97 <small>/mes</small></span>
    <h4>Membresía Travel Advantage</h4>
    <p>
      La membresía personal permite conocer
      y utilizar los servicios de la plataforma.
      <br><br>
      Elite y Turbo son las opciones habitualmente
      asociadas al desarrollo de la actividad.
      La posibilidad de utilizar el plan VIP
      depende de las normas aplicables en cada país.
    </p>
  </div>
</div>

<div class="am-note">
  <strong>📌 Son dos cosas diferentes</strong>
  <br>
  La licencia Ambassador y la membresía de viajes
  son dos productos distintos.
  <br><br>
  La licencia corresponde a la actividad comercial.
  <br>
  La membresía permite utilizar
  la plataforma de reservas.
</div>

<div class="am-card blue">
  <span class="am-icon">🛡️</span>
  <h4>Garantía inicial de 14 días</h4>
  <p>
    Se contempla una garantía inicial de reembolso
    dentro de los 14 días naturales,
    según las condiciones de inscripción.
    <br><br>
    Para solicitar la cancelación:
    <strong>support@mwrlife.com</strong>.
  </p>
</div>

<!-- PLAN DE COMPENSACIÓN -->

<h3 class="am-title">💰 4. Las 9 áreas del plan de compensación</h3>

<p class="am-intro">
  El plan de compensación de MWR Life contempla
  <strong>9 tipos de bonificaciones</strong>.
  <br><br>
  Algunas están relacionadas con nuevas inscripciones
  y el cumplimiento de determinados objetivos.
  Otras se calculan sobre la producción recurrente
  de la organización.
</p>

<div class="am-two">
  <div class="am-card green">
    <span class="am-icon">🚀</span>
    <h4>Bonificaciones de producción</h4>
    <p>
      Se reconocen cuando se cumplen las condiciones
      de inscripción, volumen o rango previstas en el plan.
      <br><br>
      No son necesariamente pagos recurrentes.
    </p>
  </div>
  <div class="am-card purple">
    <span class="am-icon">🔄</span>
    <h4>Bonificaciones recurrentes</h4>
    <p>
      Están relacionadas con las renovaciones
      de los clientes y la producción del equipo,
      siempre que se mantengan los requisitos.
      <br><br>
      Pueden variar o interrumpirse.
    </p>
  </div>
</div>

<!-- BONIFICACIONES DE PRODUCCIÓN -->

<h3 class="am-title">🚀 5. Las 5 bonificaciones de producción</h3>

<div class="am-bonus">
  <div class="am-bonus-head">
    <span class="am-pill">01 · MEMBER BONUS</span>
    <span class="am-tag">PRODUCCIÓN</span>
  </div>
  <h4>💵 Member Bonus</h4>
  <span class="am-bonus-value">$20 / $40 / $80</span>
  <p>
    Comisión directa prevista por la activación
    de un nuevo cliente personal
    con una membresía elegible.
    <br><br>
    <strong>VIP:</strong> $20.
    <br><strong>Elite:</strong> $40.
    <br><strong>Turbo:</strong> $80.
    <br><br>
    Los importes están sujetos a las condiciones
    del plan de compensación.
  </p>
</div>

<div class="am-bonus">
  <div class="am-bonus-head">
    <span class="am-pill">02 · FAST START BONUS</span>
    <span class="am-tag">PRODUCCIÓN</span>
  </div>
  <h4>⚡ Fast Start Bonus</h4>
  <span class="am-bonus-value">Hasta $450</span>
  <p>
    Bonificación de aceleración prevista durante
    los <strong>primeros 21 días</strong> de actividad.
    <br><br>
    Está vinculada a la inscripción de parejas
    de miembros Elite o Turbo
    y al cumplimiento de los requisitos establecidos.
  </p>
</div>

<div class="am-bonus">
  <div class="am-bonus-head">
    <span class="am-pill">03 · BUILDER BONUS</span>
    <span class="am-tag">PRODUCCIÓN</span>
  </div>
  <h4>🧱 Builder Bonus</h4>
  <span class="am-bonus-value">De $10 a $250</span>
  <p>
    Comisión adicional por nuevas inscripciones
    dentro de la organización.
    <br><br>
    Depende de las diferencias entre rangos
    contempladas en el plan de compensación
    y de las condiciones de cada inscripción.
  </p>
</div>

<div class="am-bonus">
  <div class="am-bonus-head">
    <span class="am-pill">04 · BOOST BONUS</span>
    <span class="am-tag">PRODUCCIÓN</span>
  </div>
  <h4>📈 Boost Bonus</h4>
  <span class="am-bonus-value">$600 / $1,200</span>
  <p>
    Bonificación semanal vinculada
    al cumplimiento de determinados volúmenes
    de producción en al menos dos líneas.
    <br><br>
    Está prevista para determinados rangos,
    entre ellos Gold y Platinum,
    siempre que se cumplan todos los requisitos.
  </p>
</div>

<div class="am-bonus">
  <div class="am-bonus-head">
    <span class="am-pill">05 · RANK BONUS</span>
    <span class="am-tag">PRODUCCIÓN</span>
  </div>
  <h4>🏆 One Time Rank Bonus</h4>
  <span class="am-bonus-value">Premios por una sola vez</span>
  <p>
    Premios económicos o experiencias
    que pueden reconocerse al alcanzar
    determinados rangos.
  </p>
  <div class="am-table-wrap">
    <table class="am-table">
      <thead>
        <tr><th>Rango</th><th>Ejemplo de premio previsto</th></tr>
      </thead>
      <tbody>
        <tr>
          <td>Platinum</td>
          <td>$300 de bonificación Life Experience</td>
        </tr>
        <tr>
          <td>Ruby</td>
          <td>Premio de $5,000</td>
        </tr>
        <tr>
          <td>Diamond</td>
          <td>CEO Experience en Miami</td>
        </tr>
        <tr>
          <td>Black Royal</td>
          <td>
            Premio de hasta $1,000,000
            destinado a la compra de una villa,
            según las condiciones del plan.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <p>
    Los rangos superiores exigen
    requisitos importantes de producción.
    Los premios no son automáticos
    ni representan resultados habituales.
  </p>
</div>

<!-- BONIFICACIONES RECURRENTES -->

<h3 class="am-title">🔄 6. Las 4 bonificaciones recurrentes</h3>

<div class="am-bonus">
  <div class="am-bonus-head">
    <span class="am-pill">06 · MEMBERSHIP RESIDUAL</span>
    <span class="am-tag residual">RECURRENTE</span>
  </div>
  <h4>🔁 Membership Residual</h4>
  <span class="am-bonus-value">Del 10 % al 25 %</span>
  <p>
    Porcentaje reconocido por las renovaciones
    de las membresías de los clientes personales,
    según el rango y las reglas del plan.
    <br><br>
    La compensación depende de las renovaciones elegibles
    y de que el Ambassador mantenga los requisitos necesarios.
  </p>
</div>

<div class="am-bonus">
  <div class="am-bonus-head">
    <span class="am-pill">07 · DUAL TEAM RESIDUAL</span>
    <span class="am-tag residual">RECURRENTE</span>
  </div>
  <h4>⚖️ Dual Team Residual</h4>
  <span class="am-bonus-value">De $120 a $450,000 / mes</span>
  <p>
    Bonificación vinculada a la producción
    de dos estructuras de la organización:
    <strong>línea izquierda y línea derecha</strong>.
    <br><br>
    Las inscripciones aportan puntos a la red.
    Los rangos y los volúmenes determinan
    la posible bonificación.
    <br><br>
    Los importes de la tabla de compensación
    son niveles contemplados por el plan,
    no ingresos garantizados.
  </p>
</div>

<div class="am-bonus">
  <div class="am-bonus-head">
    <span class="am-pill">08 · CAR BONUS</span>
    <span class="am-tag residual">RECURRENTE</span>
  </div>
  <h4>🚘 Car Bonus</h4>
  <span class="am-bonus-value">De $250 a $500 / mes</span>
  <p>
    Bonificación mensual para determinados rangos,
    destinada a contribuir a los gastos
    de un automóvil como Audi, BMW o Mercedes.
    <br><br>
    Requiere mantener las condiciones establecidas.
    No significa recibir un automóvil gratis.
  </p>
</div>

<div class="am-bonus">
  <div class="am-bonus-head">
    <span class="am-pill">09 · PRESIDENTIAL BONUS</span>
    <span class="am-tag residual">RECURRENTE</span>
  </div>
  <h4>👑 Presidential Bonus</h4>
  <span class="am-bonus-value">20 %</span>
  <p>
    Bonificación adicional relacionada
    con el volumen de la línea más débil,
    para los miembros elegibles del Presidential Club,
    a partir del rango Jade.
    <br><br>
    El cálculo depende del volumen comisionable
    y de las reglas de asignación de la bonificación.
  </p>
</div>

<div class="am-warning">
  <strong>⚠️ Cómo interpretar los importes del plan de compensación</strong>
  <br>
  Las cifras indican bonificaciones potenciales
  que requieren el cumplimiento de condiciones específicas.
  <br><br>
  No representan el salario medio de un Ambassador
  ni un resultado garantizado.
  <br><br>
  Antes de utilizarlas en presentaciones públicas,
  hay que comprobar la versión oficial del plan
  y las normas sobre declaraciones de ingresos.
</div>

<!-- PUNTOS DE LA RED -->

<h3 class="am-title">🧮 7. ¿Cómo funcionan los puntos de la red?</h3>

<p class="am-intro">
  Las inscripciones de los clientes contribuyen
  a la producción de la organización
  mediante un sistema de puntos.
  <br><br>
  Estos puntos son diferentes
  de los <strong>Puntos de Fidelidad</strong>
  que se utilizan para reservar viajes.
</p>

<div class="am-two">
  <div class="am-card blue">
    <span class="am-pill">CLIENTE VIP</span>
    <span class="am-number">1 punto</span>
    <p>
      Una membresía VIP aporta 1 punto
      al sistema Dual Team,
      según las reglas del plan.
    </p>
  </div>
  <div class="am-card gold">
    <span class="am-pill">CLIENTE ELITE / TURBO</span>
    <span class="am-number">6 puntos</span>
    <p>
      Una membresía Elite o Turbo
      aporta 6 puntos al sistema Dual Team.
    </p>
  </div>
</div>

<div class="am-flow">
  <div class="am-flow-item">
    <b>👥 Clientes</b>
    <span>Activan y mantienen membresías elegibles.</span>
  </div>
  <div class="am-arrow">→</div>
  <div class="am-flow-item">
    <b>🧮 Puntos de red</b>
    <span>La producción genera los puntos correspondientes.</span>
  </div>
  <div class="am-arrow">→</div>
  <div class="am-flow-item">
    <b>⚖️ Dos líneas</b>
    <span>Los volúmenes se organizan dentro del Dual Team.</span>
  </div>
  <div class="am-arrow">→</div>
  <div class="am-flow-item">
    <b>🏆 Rango</b>
    <span>Los requisitos determinan la bonificación obtenida, si corresponde.</span>
  </div>
</div>

<div class="am-note">
  <strong>💡 Atención a los diferentes tipos de puntos</strong>
  <br>
  <strong>Puntos de Fidelidad:</strong>
  sirven para reducir el coste de los viajes.
  <br><br>
  <strong>Puntos de red:</strong>
  se utilizan para calcular rangos
  y bonificaciones comerciales.
  <br><br>
  No son lo mismo ni cumplen la misma función.
</div>

<!-- RANGOS -->

<h3 class="am-title">🏅 8. Activo, Calificado y Silver</h3>

<div class="am-grid">
  <div class="am-card blue">
    <span class="am-icon">✅</span>
    <h4>Ambassador Activo</h4>
    <p>
      Mantiene vigente su licencia
      anual de Ambassador.
      <br><br>
      La cuota indicada es de
      <strong>$99 al año</strong>.
    </p>
  </div>
  <div class="am-card green">
    <span class="am-icon">🎯</span>
    <h4>Ambassador Calificado</h4>
    <p>
      Cumple los requisitos del plan,
      entre ellos alcanzar
      <strong>3 puntos de clientes personales</strong>
      o las condiciones alternativas
      admitidas para la calificación.
    </p>
  </div>
  <div class="am-card gold">
    <span class="am-icon">🥈</span>
    <h4>Rango Silver</h4>
    <p>
      Es uno de los primeros objetivos de la carrera.
      <br><br>
      En el plan está asociado
      a un nivel de Dual Team Residual
      de <strong>$120 mensuales</strong>,
      siempre que se cumplan los requisitos.
    </p>
  </div>
</div>

<!-- EJEMPLO SILVER -->

<h3 class="am-title">🥈 9. El primer objetivo: Silver</h3>

<p class="am-intro">
  El rango Silver es un primer objetivo
  que ayuda a comprender
  cómo funciona el plan de compensación.
</p>

<div class="am-card gold">
  <span class="am-pill">EJEMPLO DE PRODUCCIÓN</span>
  <h4>Tres clientes Elite o Turbo</h4>

  <div class="am-flow">
    <div class="am-flow-item">
      <b>👤 Cliente 1</b>
      <span>6 puntos</span>
    </div>
    <div class="am-arrow">+</div>
    <div class="am-flow-item">
      <b>👤 Cliente 2</b>
      <span>6 puntos</span>
    </div>
    <div class="am-arrow">+</div>
    <div class="am-flow-item">
      <b>👤 Cliente 3</b>
      <span>6 puntos</span>
    </div>
    <div class="am-arrow">=</div>
    <div class="am-flow-item">
      <b>🧮 Total</b>
      <span>18 puntos</span>
    </div>
  </div>

  <p>
    Tres inscripciones Elite o Turbo
    representan <strong>18 puntos de producción</strong>.
    <br><br>
    Este ejemplo explica el cálculo de puntos,
    pero para obtener realmente Silver
    también se deben cumplir
    la distribución requerida en la estructura,
    el estado de calificación
    y todas las condiciones del plan de compensación.
  </p>
</div>

<div class="am-two">
  <div class="am-card green">
    <span class="am-icon">💰</span>
    <span class="am-number">$120 <small>/mes</small></span>
    <h4>Nivel residual Silver</h4>
    <p>
      El plan contempla este nivel de compensación
      cuando se cumplen los requisitos.
      <br><br>
      No es un pago automático
      por el simple hecho de inscribir a tres personas.
    </p>
  </div>
  <div class="am-card blue">
    <span class="am-icon">⭐</span>
    <span class="am-number">$119.97 <small>/mes</small></span>
    <h4>Cuota Elite</h4>
    <p>
      La cuota mensual Elite es de $119.97.
      <br><br>
      Una bonificación Silver efectivamente obtenida
      de $120 cubriría casi exactamente
      ese coste nominal, antes de impuestos,
      retenciones y otros gastos.
    </p>
  </div>
</div>

<div class="am-warning">
  <strong>⚠️ Silver no significa membresía gratuita</strong>
  <br>
  La bonificación de $120
  debe generarse efectivamente
  y puede depender del mantenimiento
  del rango, la producción y los requisitos.
  <br><br>
  No es correcto afirmar que la membresía Elite
  se vuelve automáticamente gratuita
  después de tres inscripciones.
</div>

<!-- ESTRUCTURA DUAL TEAM -->

<h3 class="am-title">⚖️ 10. ¿Qué son las dos líneas?</h3>

<div class="am-card">
  <p>
    El sistema Dual Team divide
    la organización en dos estructuras:
    <strong>izquierda y derecha</strong>.
  </p>

  <div style="text-align:center;padding:15px 0">
    <div style="display:inline-block;background:#123650;color:white;border-radius:13px;padding:15px 28px;font-weight:800">
      👤 TÚ — AMBASSADOR
    </div>

    <div style="display:flex;justify-content:center;font-size:27px;color:#0b91a1;margin:10px 0">
      ↙ &nbsp;&nbsp;&nbsp;&nbsp; ↘
    </div>

    <div class="am-two" style="margin:0">
      <div class="am-card blue">
        <span class="am-icon">👥</span>
        <h4>Línea izquierda</h4>
        <p>
          Producción y puntos generados
          por la estructura izquierda.
        </p>
      </div>
      <div class="am-card green">
        <span class="am-icon">👥</span>
        <h4>Línea derecha</h4>
        <p>
          Producción y puntos generados
          por la estructura derecha.
        </p>
      </div>
    </div>
  </div>
</div>

<div class="am-note">
  <strong>💡 Línea fuerte y línea débil</strong>
  <br>
  La línea fuerte es la que tiene
  el mayor volumen de producción.
  <br><br>
  La línea débil es la que tiene el menor volumen.
  <br><br>
  El plan Dual Team utiliza estas estructuras
  para determinados cálculos de calificación
  y remuneración.
  Las reglas completas deben consultarse
  en el plan de compensación oficial.
</div>

<!-- PAGOS -->

<h3 class="am-title">
  💳 11. ¿Cuándo y cómo se pagan las comisiones?
</h3>

<div class="am-card green">
  <span class="am-icon">📅</span>
  <span class="am-number">Viernes</span>
  <h4>Calendario previsto de pagos semanales</h4>
  <p>
    Las comisiones generadas y disponibles
    para su liquidación normalmente
    se acreditan en el E-Wallet de la empresa,
    conforme al calendario de pagos establecido.
  </p>
</div>

<div class="am-grid">
  <div class="am-card blue">
    <span class="am-icon">🏦</span>
    <h4>Transferencia bancaria</h4>
    <p>
      Envío de las comisiones mediante
      transferencia, cuando esta opción está disponible.
    </p>
  </div>
  <div class="am-card green">
    <span class="am-icon">💳</span>
    <h4>Tarjeta de la empresa</h4>
    <p>
      Posibilidad de utilizar una tarjeta de débito
      Visa o Mastercard, según las opciones de la cuenta.
    </p>
  </div>
  <div class="am-card gold">
    <span class="am-icon">💵</span>
    <h4>Créditos de Viaje</h4>
    <p>
      Posibilidad de destinar comisiones
      a Créditos de Viaje
      para utilizar su valor dentro de la plataforma.
    </p>
  </div>
  <div class="am-card purple">
    <span class="am-icon">₿</span>
    <h4>Bitcoin</h4>
    <p>
      Opción de pago en criptomonedas
      si está disponible para el país y la cuenta.
    </p>
  </div>
</div>

<div class="am-warning">
  <strong>📌 Atención al importe recibido</strong>
  <br>
  El total disponible puede ser diferente
  de la bonificación bruta
  debido a comisiones, retenciones,
  conversiones y obligaciones fiscales.
  <br><br>
  El tratamiento fiscal depende del país
  y de la situación personal del Ambassador.
</div>

<!-- FORMACIÓN -->

<h3 class="am-title">🎓 12. Formación y apoyo de la comunidad</h3>

<p class="am-intro">
  Para comenzar no es imprescindible
  tener experiencia previa en turismo o marketing.
  <br><br>
  La comunidad <strong>The Travel Legends</strong>
  ofrece herramientas de formación
  y sesiones de acompañamiento
  para aprender a presentar correctamente la actividad.
</p>

<div class="am-grid">
  <div class="am-card blue">
    <span class="am-icon">📱</span>
    <h4>Redes sociales y marketing digital</h4>
    <p>
      Estrategias para presentar Travel Advantage
      mediante Instagram, TikTok, WhatsApp
      y otros canales digitales.
    </p>
  </div>
  <div class="am-card green">
    <span class="am-icon">🤖</span>
    <h4>Inteligencia artificial</h4>
    <p>
      Herramientas para organizar ideas,
      contenidos, comunicaciones y actividades diarias.
    </p>
  </div>
  <div class="am-card gold">
    <span class="am-icon">💬</span>
    <h4>Guiones y comunicación</h4>
    <p>
      Ejemplos de mensajes y conversaciones
      para despertar curiosidad sin resultar insistente.
    </p>
  </div>
  <div class="am-card purple">
    <span class="am-icon">🎥</span>
    <h4>Webinars y presentaciones</h4>
    <p>
      Encuentros en línea para conocer la plataforma,
      las membresías y la oportunidad Ambassador.
    </p>
  </div>
  <div class="am-card blue">
    <span class="am-icon">📞</span>
    <h4>Llamadas a tres</h4>
    <p>
      Las 3-Way Calls permiten involucrar
      a un Sponsor o a un miembro con experiencia
      cuando un contacto desea profundizar.
    </p>
  </div>
  <div class="am-card green">
    <span class="am-icon">🤝</span>
    <h4>Acompañamiento</h4>
    <p>
      Apoyo para los primeros pasos:
      conocer el producto, usar la plataforma,
      hablar con contactos y seguir la formación.
    </p>
  </div>
</div>

<!-- PRIMEROS PASOS -->

<h3 class="am-title">🚀 13. Cómo empezar de forma sencilla</h3>

<div class="am-card">
  <div class="am-step">
    <div class="am-step-num">1</div>
    <div class="am-step-body">
      <b>Conoce Travel Advantage</b>
      <p>
        Aprende cómo funcionan las membresías,
        los Guest Pass, los Puntos de Fidelidad,
        los Créditos de Viaje y las reservas.
      </p>
    </div>
  </div>

  <div class="am-step">
    <div class="am-step-num">2</div>
    <div class="am-step-body">
      <b>Comprende el plan de compensación</b>
      <p>
        Distingue las bonificaciones directas
        de las recurrentes y aprende
        cuáles son los requisitos de calificación.
      </p>
    </div>
  </div>

  <div class="am-step">
    <div class="am-step-num">3</div>
    <div class="am-step-body">
      <b>Prepara tu lista de contactos</b>
      <p>
        Organiza a las personas que conoces,
        sus intereses de viaje
        y las conversaciones,
        respetando su privacidad.
      </p>
    </div>
  </div>

  <div class="am-step">
    <div class="am-step-num">4</div>
    <div class="am-step-body">
      <b>Empieza conversando</b>
      <p>
        Pregunta si les gusta viajar,
        escucha sus necesidades
        y comparte información
        solamente cuando estén interesados.
      </p>
    </div>
  </div>

  <div class="am-step">
    <div class="am-step-num">5</div>
    <div class="am-step-body">
      <b>Utiliza Guest Pass y presentaciones</b>
      <p>
        Da a conocer la plataforma mediante una prueba
        o propón una presentación
        a quienes deseen obtener más información.
      </p>
    </div>
  </div>

  <div class="am-step">
    <div class="am-step-num">6</div>
    <div class="am-step-body">
      <b>Participa en la formación y el acompañamiento</b>
      <p>
        Mantén una rutina sostenible,
        consulta con tu Sponsor
        y revisa los resultados sin generar presión.
      </p>
    </div>
  </div>
</div>

<!-- COMUNICACIÓN RESPONSABLE -->

<h3 class="am-title">
  🗣️ 14. Cómo presentar correctamente la oportunidad
</h3>

<div class="am-two">
  <div class="am-card green">
    <span class="am-icon">✅</span>
    <h4>Comunicación correcta</h4>
    <p>
      ✅ Actividad independiente.
      <br>✅ Flexibilidad para organizar el tiempo.
      <br>✅ Posibilidad de generar comisiones.
      <br>✅ Formación disponible.
      <br>✅ Bonificaciones sujetas a requisitos.
      <br>✅ Información clara sobre los costes.
    </p>
  </div>
  <div class="am-card gold">
    <span class="am-icon">🚫</span>
    <h4>Promesas que debemos evitar</h4>
    <p>
      ❌ Ingresos automáticos o garantizados.
      <br>❌ Riesgo económico cero.
      <br>❌ Membresía gratis después de tres clientes.
      <br>❌ Un automóvil regalado por la empresa.
      <br>❌ Ingresos pasivos sin trabajar.
      <br>❌ Ganancias sin condiciones.
    </p>
  </div>
</div>

<!-- PLAN DE 30 DÍAS -->

<h3 class="am-title">📅 Plan operativo de los primeros 30 días</h3>

<p class="am-intro">
  El material formativo propone
  un recorrido de cuatro semanas
  para aprender gradualmente
  a utilizar los instrumentos,
  realizar las primeras presentaciones
  y desarrollar la actividad.
  <br><br>
  Es una guía organizativa adaptable
  a la disponibilidad de cada persona,
  no una garantía de alcanzar un rango
  o recibir una bonificación.
</p>

<div class="am-flow">
  <div class="am-flow-item">
    <b>🌱 Semana 1</b>
    <span>Preparación y formación</span>
  </div>
  <div class="am-arrow">→</div>
  <div class="am-flow-item">
    <b>💬 Semana 2</b>
    <span>Primeras invitaciones</span>
  </div>
  <div class="am-arrow">→</div>
  <div class="am-flow-item">
    <b>🔄 Semana 3</b>
    <span>Seguimiento y clientes</span>
  </div>
  <div class="am-arrow">→</div>
  <div class="am-flow-item">
    <b>🏅 Semana 4</b>
    <span>Revisión y duplicación</span>
  </div>
</div>

<!-- SEMANA 1 -->

<h3 class="am-title">🌱 Semana 1 · Preparación y organización</h3>

<div class="am-grid">
  <div class="am-card">
    <span class="am-icon">🎓</span>
    <h4>Conoce la plataforma</h4>
    <p>
      Estudia las membresías VIP, Elite y Turbo,
      los Guest Pass, los puntos
      y los principales servicios de viaje.
    </p>
  </div>
  <div class="am-card">
    <span class="am-icon">🧰</span>
    <h4>Prepara tus herramientas</h4>
    <p>
      Accede al Biz Center,
      conoce los materiales de formación
      y configura los canales de comunicación
      que utilizarás.
    </p>
  </div>
  <div class="am-card">
    <span class="am-icon">📋</span>
    <h4>Empieza tu lista de contactos</h4>
    <p>
      Identifica personas que podrían estar interesadas
      en viajar o conocer el proyecto.
      Organiza la información respetando su privacidad.
    </p>
  </div>
</div>

<div class="am-note">
  <strong>💡 Objetivo de la primera semana</strong>
  <br>
  Conocer los instrumentos,
  organizar el tiempo disponible
  y adquirir una base de conocimientos
  antes de comenzar a presentar la oportunidad.
</div>

<details>
  <summary>✅ Lista de verificación de la semana 1</summary>
  <div>
    <label><input type="checkbox"> He conocido Travel Advantage.</label><br>
    <label><input type="checkbox"> He estudiado las membresías.</label><br>
    <label><input type="checkbox"> He accedido al Biz Center.</label><br>
    <label><input type="checkbox"> He comenzado la lista de contactos.</label><br>
    <label><input type="checkbox"> He organizado mi agenda.</label>
  </div>
</details>

<!-- SEMANA 2 -->

<h3 class="am-title">💬 Semana 2 · Primeras conversaciones</h3>

<div class="am-grid">
  <div class="am-card">
    <span class="am-icon">📨</span>
    <h4>Empieza con las invitaciones</h4>
    <p>
      Como ejemplo operativo, puedes proponerte
      realizar entre 2 y 3 invitaciones al día,
      siempre de forma personalizada y respetuosa.
    </p>
  </div>
  <div class="am-card">
    <span class="am-icon">🎥</span>
    <h4>Utiliza webinars y presentaciones</h4>
    <p>
      Invita a las personas interesadas
      a conocer la plataforma
      mediante una presentación.
    </p>
  </div>
  <div class="am-card">
    <span class="am-icon">📞</span>
    <h4>Prueba las llamadas a tres</h4>
    <p>
      Solicita el apoyo de tu Sponsor
      durante las primeras conversaciones
      que requieran una explicación más detallada.
    </p>
  </div>
</div>

<div class="am-note">
  <strong>💡 Objetivo de la segunda semana</strong>
  <br>
  Ganar confianza en las conversaciones,
  aprender a escuchar
  e identificar quién desea recibir más información.
  La cantidad de invitaciones es orientativa.
</div>

<details>
  <summary>✅ Lista de verificación de la semana 2</summary>
  <div>
    <label><input type="checkbox"> He practicado una invitación.</label><br>
    <label><input type="checkbox"> He iniciado las primeras conversaciones.</label><br>
    <label><input type="checkbox"> He compartido una presentación con personas interesadas.</label><br>
    <label><input type="checkbox"> He participado en una llamada a tres.</label><br>
    <label><input type="checkbox"> He anotado las preguntas recibidas.</label>
  </div>
</details>

<!-- SEMANA 3 -->

<h3 class="am-title">🔄 Semana 3 · Seguimiento y primeros clientes</h3>

<div class="am-grid">
  <div class="am-card">
    <span class="am-icon">💬</span>
    <h4>Haz seguimiento</h4>
    <p>
      Retoma las conversaciones con las personas
      que aceptaron recibir información,
      respetando sus tiempos y preferencias.
    </p>
  </div>
  <div class="am-card">
    <span class="am-icon">❓</span>
    <h4>Responde las dudas</h4>
    <p>
      Profundiza en las preguntas frecuentes
      y solicita apoyo cuando necesites
      verificar una información.
    </p>
  </div>
  <div class="am-card">
    <span class="am-icon">⚡</span>
    <h4>Revisa el Fast Start</h4>
    <p>
      Comprueba si existen condiciones
      y plazos aplicables a tu cuenta
      durante los primeros 21 días.
    </p>
  </div>
</div>

<div class="am-note">
  <strong>💡 Objetivo de la tercera semana</strong>
  <br>
  Aprender a acompañar las decisiones de los clientes,
  gestionar dudas y comprender
  cómo se realizan las inscripciones elegibles.
  Conseguir clientes no es un resultado garantizado.
</div>

<details>
  <summary>✅ Lista de verificación de la semana 3</summary>
  <div>
    <label><input type="checkbox"> He actualizado mis conversaciones.</label><br>
    <label><input type="checkbox"> He realizado los seguimientos acordados.</label><br>
    <label><input type="checkbox"> He revisado las preguntas frecuentes.</label><br>
    <label><input type="checkbox"> He comprobado las condiciones del Fast Start.</label><br>
    <label><input type="checkbox"> He revisado las posibles inscripciones.</label>
  </div>
</details>

<!-- SEMANA 4 -->

<h3 class="am-title">🏅 Semana 4 · Rangos y duplicación</h3>

<div class="am-grid">
  <div class="am-card">
    <span class="am-icon">🥈</span>
    <h4>Comprueba el rango Silver</h4>
    <p>
      Revisa la puntuación y los requisitos
      necesarios para avanzar de rango.
      No basta con contar las inscripciones.
    </p>
  </div>
  <div class="am-card">
    <span class="am-icon">🤝</span>
    <h4>Ayuda a los nuevos miembros</h4>
    <p>
      Si se han incorporado personas al equipo,
      acompáñalas en sus primeros pasos:
      formación, herramientas y lista de contactos.
    </p>
  </div>
  <div class="am-card">
    <span class="am-icon">📊</span>
    <h4>Analiza los resultados</h4>
    <p>
      Revisa cuántas invitaciones has realizado,
      cuántas personas han asistido a las presentaciones
      y qué dudas aparecen con más frecuencia.
    </p>
  </div>
  <div class="am-card">
    <span class="am-icon">📅</span>
    <h4>Planifica los próximos 30 días</h4>
    <p>
      Habla con tu Sponsor,
      define el siguiente objetivo
      y mantén un ritmo sostenible a largo plazo.
    </p>
  </div>
</div>

<details>
  <summary>✅ Lista de verificación de la semana 4</summary>
  <div>
    <label><input type="checkbox"> He comprobado los puntos alcanzados.</label><br>
    <label><input type="checkbox"> He revisado los requisitos de Silver.</label><br>
    <label><input type="checkbox"> He actualizado todos mis contactos.</label><br>
    <label><input type="checkbox"> He ayudado a los nuevos miembros del equipo.</label><br>
    <label><input type="checkbox"> He preparado el plan del mes siguiente.</label>
  </div>
</details>

<!-- DUPLICACIÓN -->

<h3 class="am-title">🌱 El siguiente paso: duplicación y Gold</h3>

<div class="am-flow">
  <div class="am-flow-item">
    <b>👤 Tú empiezas</b>
    <span>Aprendes el sistema y trabajas hacia Silver.</span>
  </div>
  <div class="am-arrow">→</div>
  <div class="am-flow-item">
    <b>🤝 Ayudas al equipo</b>
    <span>Acompañas a los nuevos Ambassador en su inicio.</span>
  </div>
  <div class="am-arrow">→</div>
  <div class="am-flow-item">
    <b>🥈 Nuevos Silver</b>
    <span>Los miembros desarrollan sus clientes y rangos.</span>
  </div>
  <div class="am-arrow">→</div>
  <div class="am-flow-item">
    <b>🥇 Objetivo Gold</b>
    <span>Compruebas los requisitos para alcanzar el siguiente rango.</span>
  </div>
</div>

<div class="am-card gold">
  <span class="am-icon">🥇</span>
  <h4>El objetivo Gold</h4>
  <p>
    Después de Silver, el siguiente paso
    es desarrollar una organización
    en la que otros miembros también
    puedan alcanzar sus propios rangos.
    <br><br>
    El plan asocia Gold a un nivel residual
    de <strong>$300 mensuales</strong>,
    siempre que se cumplan las condiciones correspondientes.
    <br><br>
    Tener tres miembros directos que alcancen Silver
    puede ser un objetivo de desarrollo,
    pero no significa alcanzar Gold automáticamente
    sin comprobar los requisitos oficiales.
  </p>
</div>

<!-- RESUMEN 30 DÍAS -->

<h3 class="am-title">📋 Resumen del plan de 30 días</h3>

<div class="am-table-wrap">
  <table class="am-table">
    <thead>
      <tr>
        <th>Período</th>
        <th>Objetivo</th>
        <th>Actividades principales</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Semana 1</td>
        <td>Preparación</td>
        <td>Formación, herramientas, agenda y lista de contactos.</td>
      </tr>
      <tr>
        <td>Semana 2</td>
        <td>Primeras conversaciones</td>
        <td>2–3 invitaciones al día, webinars y llamadas a tres.</td>
      </tr>
      <tr>
        <td>Semana 3</td>
        <td>Primeros clientes</td>
        <td>Seguimiento, dudas, posibles inscripciones y Fast Start.</td>
      </tr>
      <tr>
        <td>Semana 4</td>
        <td>Silver y duplicación</td>
        <td>Revisión de rangos, acompañamiento y planificación.</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="am-note">
  <strong>🎯 El principio fundamental</strong>
  <br>
  El plan de 30 días es una guía operativa,
  no una promesa de alcanzar Silver
  durante el primer mes.
  <br><br>
  El objetivo es aprender un método sencillo,
  repetible y sostenible,
  que cada nuevo Ambassador pueda adaptar
  a su tiempo y experiencia.
</div>

<!-- PREGUNTAS FRECUENTES -->

<h3 class="am-title">❓ 15. Preguntas frecuentes</h3>

<details>
  <summary>✈️ ¿Tengo que vender directamente los viajes?</summary>
  <div>
    No. El Ambassador promociona la plataforma
    y las membresías.
    <br><br>
    Los clientes buscan y reservan
    los servicios de viaje de forma independiente.
  </div>
</details>

<details>
  <summary>💳 ¿La licencia Ambassador está incluida en Elite?</summary>
  <div>
    No. La licencia Ambassador de $99 al año
    es independiente de la membresía Travel Advantage.
  </div>
</details>

<details>
  <summary>💵 ¿Recibo una comisión solamente por invitar a alguien?</summary>
  <div>
    No. Las comisiones están relacionadas
    con operaciones elegibles, como la activación
    de membresías según el plan de compensación.
  </div>
</details>

<details>
  <summary>🥈 ¿Basta con inscribir a tres clientes Elite para recibir $120 al mes?</summary>
  <div>
    No automáticamente.
    <br><br>
    Tres inscripciones Elite o Turbo
    representan 18 puntos de producción.
    <br><br>
    Para generar la bonificación Silver
    también hay que cumplir los requisitos
    de rango, estructura y producción.
  </div>
</details>

<details>
  <summary>📅 ¿Las comisiones se pagan todos los viernes?</summary>
  <div>
    Existe un calendario de liquidación semanal.
    <br><br>
    Los pagos corresponden a comisiones
    efectivamente generadas, aprobadas
    y disponibles para su liquidación.
  </div>
</details>

<details>
  <summary>🤝 ¿Puedo desarrollar la actividad sin experiencia en marketing?</summary>
  <div>
    Sí, no siempre es necesario tener experiencia previa.
    <br><br>
    Sin embargo, es importante formarse,
    conocer el producto y aprender
    a comunicarlo correctamente.
  </div>
</details>

<!-- CUESTIONARIO -->

<h3 class="am-title">🧠 16. Pon a prueba tus conocimientos</h3>

<div class="am-quiz">
  <span class="am-kicker">PREGUNTA 01</span>
  <h4>¿El Ambassador vende directamente paquetes de vacaciones?</h4>
  <p>A. Sí</p>
  <p>B. No, promociona la plataforma</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Los clientes reservan de forma independiente
      en Travel Advantage.
    </div>
  </details>
</div>

<div class="am-quiz">
  <span class="am-kicker">PREGUNTA 02</span>
  <h4>¿Cuánto cuesta la licencia anual Ambassador?</h4>
  <p>A. $19.97</p>
  <p>B. $99</p>
  <p>C. $250</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. $99 al año.</strong>
      La licencia es independiente de la membresía de viajes.
    </div>
  </details>
</div>

<div class="am-quiz">
  <span class="am-kicker">PREGUNTA 03</span>
  <h4>
    ¿Qué bonificación está relacionada
    con las renovaciones de los clientes personales?
  </h4>
  <p>A. Membership Residual</p>
  <p>B. Car Bonus</p>
  <p>C. Fast Start Bonus</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>A.</strong> Membership Residual.
    </div>
  </details>
</div>

<div class="am-quiz">
  <span class="am-kicker">PREGUNTA 04</span>
  <h4>¿Cuántos puntos Dual Team aporta una membresía Elite?</h4>
  <p>A. 1 punto</p>
  <p>B. 3 puntos</p>
  <p>C. 6 puntos</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>C. 6 puntos.</strong>
    </div>
  </details>
</div>

<div class="am-quiz">
  <span class="am-kicker">PREGUNTA 05</span>
  <h4>¿Silver garantiza automáticamente $120 al mes para siempre?</h4>
  <p>A. Sí</p>
  <p>B. No, depende de los requisitos</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Hay que mantener las condiciones
      previstas en el plan de compensación.
    </div>
  </details>
</div>

<div class="am-quiz">
  <span class="am-kicker">PREGUNTA 06</span>
  <h4>¿Para qué sirven las llamadas a tres?</h4>
  <p>A. Para reservar viajes por los clientes</p>
  <p>B. Para involucrar al Sponsor en una presentación</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Las 3-Way Calls permiten recibir
      apoyo durante una presentación
      o una explicación detallada.
    </div>
  </details>
</div>

<div class="am-quiz">
  <span class="am-kicker">PREGUNTA 07</span>
  <h4>¿Las comisiones del plan son ingresos garantizados?</h4>
  <p>A. Sí</p>
  <p>B. No, dependen de los resultados y las condiciones</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Son compensaciones potenciales
      sujetas a requisitos específicos.
    </div>
  </details>
</div>

<!-- CONCLUSIÓN -->

<h3 class="am-title">🎯 La idea que debes recordar</h3>

<div class="am-summary">
  <h4>💼 El Ambassador da a conocer Travel Advantage</h4>
  <p>
    Es una actividad independiente
    relacionada con la promoción de membresías
    y el desarrollo de una red de clientes.
    <br><br>
    El plan de compensación incluye
    9 tipos de bonificaciones:
    pagos directos, recurrentes
    y premios por alcanzar determinados rangos.
    <br><br>
    Las comisiones deben generarse efectivamente
    y los resultados no están garantizados.
    <br><br>
    <strong>
      El primer objetivo es conocer bien la plataforma,
      aprender a presentarla correctamente
      y construir relaciones basadas en la confianza.
    </strong>
  </p>
</div>

</div>
</section>
`);
