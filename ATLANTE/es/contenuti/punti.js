
window.registraSezione("punti", `
<section class="section" id="punti" data-group="viaggi">

<style>
#punti .lp-title{font-size:24px;color:#09243d;margin:34px 0 16px}
#punti .lp-intro{font-size:16px;line-height:1.8;color:#536d7d;margin:12px 0 22px}
#punti .lp-kicker{display:inline-block;background:#e8f8f6;color:#087f8b;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;border-radius:30px;padding:8px 13px}
#punti .lp-hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:24px;align-items:center;margin-bottom:30px}
#punti .lp-hero .lp-title{margin:15px 0}
#punti .lp-hero-art{min-width:0;background:linear-gradient(145deg,#082f55,#0d85a7);border-radius:22px;padding:26px 18px;text-align:center;position:relative;overflow:hidden;color:white}
#punti .lp-hero-art:before{content:"";position:absolute;width:180px;height:180px;background:#ffffff14;border-radius:50%;top:-90px;right:-60px}
#punti .lp-hero-art:after{content:"";position:absolute;width:130px;height:130px;background:#ffffff12;border-radius:50%;bottom:-65px;left:-30px}
#punti .lp-coin{width:104px;height:104px;margin:0 auto 20px;border-radius:50%;background:linear-gradient(135deg,#fff7aa,#f5b739);border:7px solid #e6a22b;box-shadow:0 12px 26px #031d3540;display:flex;align-items:center;justify-content:center;color:#98600a;font-size:49px;position:relative;z-index:1}
#punti .lp-hero-art h4{color:white;font-size:22px;margin:0 0 7px;position:relative;z-index:1}
#punti .lp-hero-art p{color:#d5f3fb;font-size:13px;line-height:1.7;margin:0 0 19px;position:relative;z-index:1}
#punti .lp-mini-steps{display:flex;justify-content:center;gap:8px;align-items:center;position:relative;z-index:1}
#punti .lp-mini-steps span{background:#ffffff1f;border:1px solid #ffffff50;border-radius:10px;padding:10px 8px;font-size:11px;font-weight:700;flex:1}
#punti .lp-mini-steps b{color:#ffe38e}
#punti .lp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin:20px 0}
#punti .lp-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:20px 0}
#punti .lp-card{border:1px solid #dcebf1;background:#f4f9fc;border-radius:18px;padding:22px;min-width:0}
#punti .lp-card.vip{background:#eef7ff;border-color:#cbe6fa}
#punti .lp-card.elite{background:#fff8e9;border-color:#f4e4bd}
#punti .lp-card.turbo{background:#f5efff;border-color:#e5d4ff}
#punti .lp-card.green{background:#eefaf6;border-color:#d1eee3}
#punti .lp-card h4{color:#153853;font-size:18px;margin:10px 0}
#punti .lp-card p{color:#536c7b;font-size:13px;line-height:1.75;margin:8px 0}
#punti .lp-icon{font-size:30px;display:block;margin-bottom:9px}
#punti .lp-number{font-size:34px;font-weight:850;color:#123853;line-height:1.1;margin:12px 0}
#punti .lp-number small{font-size:12px;font-weight:600;color:#6b8391}
#punti .lp-pill{display:inline-block;background:#ffffffcc;color:#31556b;border-radius:25px;padding:6px 11px;font-size:11px;font-weight:800}
#punti .lp-note{background:#eaf8f5;border-left:4px solid #18a89a;border-radius:11px;padding:18px;margin:20px 0;color:#315b57;font-size:13px;line-height:1.8}
#punti .lp-warning{background:#fff8e8;border-left:4px solid #d5a545;border-radius:11px;padding:18px;margin:20px 0;color:#73592d;font-size:13px;line-height:1.8}
#punti .lp-danger{background:#fff0f0;border:1px solid #f4cccc;border-left:4px solid #d85b5b;border-radius:12px;padding:19px;margin:20px 0;color:#873c3c;line-height:1.8;font-size:13px}
#punti .lp-flow{display:flex;align-items:stretch;gap:10px;margin:23px 0}
#punti .lp-flow-item{flex:1;min-width:0;border:1px solid #d5eaf0;border-radius:15px;background:#edf8fa;padding:17px 12px;text-align:center}
#punti .lp-flow-item b{display:block;font-size:15px;color:#164b67;margin-bottom:8px}
#punti .lp-flow-item span{font-size:12px;color:#567282;line-height:1.6}
#punti .lp-arrow{align-self:center;font-weight:900;font-size:23px;color:#1299a6}
#punti .lp-destinations{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:20px 0}
#punti .lp-destination{background:#f5f9fc;border:1px solid #e0ebf0;border-radius:16px;padding:18px}
#punti .lp-destination h4{color:#163b56;font-size:17px;margin:8px 0}
#punti .lp-destination p,#punti .lp-destination li{font-size:13px;color:#536d7d;line-height:1.75;margin:7px 0}
#punti .lp-status{display:inline-block;padding:5px 10px;border-radius:25px;font-weight:800;font-size:11px}
#punti .lp-status.yes{background:#ddf6e7;color:#206b43}
#punti .lp-status.no{background:#ffe6e6;color:#ab4141}
#punti .lp-bar{background:#eaf0f4;border-radius:30px;overflow:hidden;height:17px;margin:12px 0}
#punti .lp-bar span{height:100%;display:block;border-radius:30px;background:linear-gradient(90deg,#1b9eb6,#48c6a9)}
#punti .lp-timeline{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:22px 0}
#punti .lp-time{background:#f3f8fb;border:1px solid #e0ebf0;padding:17px;border-radius:14px;text-align:center}
#punti .lp-time strong{display:block;font-size:22px;color:#164b67;margin-bottom:9px}
#punti .lp-time p{font-size:12px;color:#536d7d;line-height:1.6;margin:0}
#punti .lp-time.red{background:#fff0f0;border-color:#f4cccc}
#punti .lp-time.red strong{color:#b44b4b}
#punti .lp-table-wrap{overflow-x:auto;border:1px solid #dce8ef;border-radius:15px;margin:23px 0}
#punti .lp-table{width:100%;min-width:570px;border-collapse:collapse}
#punti .lp-table th{background:#123650;color:white;padding:15px 12px;text-align:center;font-size:13px}
#punti .lp-table td{padding:14px 12px;text-align:center;font-size:12px;color:#36586e;border-bottom:1px solid #e2eaf0}
#punti .lp-table th:first-child,#punti .lp-table td:first-child{text-align:left}
#punti .lp-table td:first-child{font-weight:750;color:#153a54}
#punti .lp-table tr:nth-child(even) td{background:#f4f8fb}
#punti .lp-table tr:last-child td{border-bottom:0}
#punti .lp-quiz{background:#f6f0ff;border:1px solid #e7dafb;border-radius:17px;padding:22px;margin:18px 0}
#punti .lp-quiz h4{font-size:17px;color:#253453;margin:10px 0}
#punti .lp-quiz p{font-size:13px;color:#5c637e;line-height:1.8;margin:6px 0}
#punti .lp-quiz details{margin-top:14px;background:white;border-radius:12px;padding:12px}
#punti .lp-summary{background:linear-gradient(135deg,#0c3557,#117d91);color:white;border-radius:18px;padding:25px;margin:25px 0 5px}
#punti .lp-summary h4{color:white;font-size:21px;margin:0 0 12px}
#punti .lp-summary p{color:#e0f5f6;font-size:14px;line-height:1.85;margin:0}
@media(max-width:850px){#punti .lp-grid{grid-template-columns:1fr}}
@media(max-width:700px){#punti .lp-hero{grid-template-columns:1fr}#punti .lp-flow{flex-direction:column}#punti .lp-arrow{transform:rotate(90deg)}}
@media(max-width:600px){#punti .lp-two,#punti .lp-destinations,#punti .lp-timeline{grid-template-columns:1fr}#punti .lp-title{font-size:21px}}
</style>

<!-- ENCABEZADO -->

<div class="section-head">
  <span class="kicker">
    Capítulo 03 · El programa de fidelidad
  </span>
  <h2>Puntos de Fidelidad</h2>
  <p>
    Acumula puntos con tu membresía
    y utilízalos para reducir el coste
    de tus viajes.
    Descubre cómo conseguirlos,
    dónde utilizarlos y cómo conservarlos.
  </p>
</div>

<div class="section-body">

<!-- INTRODUCCIÓN -->

<div class="lp-hero">

  <div>
    <span class="lp-kicker">Empecemos por lo básico</span>

    <h3 class="lp-title">
      ⭐ ¿Qué son los Puntos de Fidelidad?
    </h3>

    <p class="lp-intro">
      Los <strong>Puntos de Fidelidad</strong>,
      también llamados Loyalty Points,
      forman parte del programa de fidelidad
      de Travel Advantage.
      <br><br>
      A través de tu membresía
      acumulas un valor digital
      que puedes utilizar para reducir
      el coste de viajes
      y servicios seleccionados.
    </p>

    <div class="lp-note">
      <strong>💡 Recuerda</strong>
      <br>
      Los puntos no son dinero en efectivo:
      no puedes retirarlos,
      convertirlos en dinero
      ni transferirlos a otras personas.
    </div>
  </div>

  <!-- INFOGRAFÍA REALIZADA CON CSS -->

  <div class="lp-hero-art">
    <div class="lp-coin">★</div>

    <h4>Tus viajes valen puntos</h4>

    <p>
      Tu membresía te recompensa mes tras mes.
    </p>

    <div class="lp-mini-steps">
      <span>💳<br>Membresía</span>
      <b>→</b>
      <span>⭐<br>Puntos</span>
      <b>→</b>
      <span>🏝️<br>Viajes</span>
    </div>
  </div>
</div>

<!-- ACUMULACIÓN -->

<h3 class="lp-title">
  💳 1. ¿Cuántos puntos recibo cada mes?
</h3>

<div class="lp-grid">

  <div class="lp-card vip">
    <span class="lp-pill">🌊 VIP</span>

    <div class="lp-number">
      20 <small>puntos/mes</small>
    </div>

    <p>
      Con la membresía
      <strong>VIP de $19.97 al mes</strong>
      acumulas 20 Puntos de Fidelidad
      cada mes.
    </p>

    <span class="lp-status no">
      🔒 PUNTOS BLOQUEADOS
    </span>

    <p>
      Puedes acumularlos,
      pero para utilizarlos
      debes cambiar a Elite o Turbo
      mediante un upgrade.
    </p>
  </div>

  <div class="lp-card elite">
    <span class="lp-pill">⭐ ELITE</span>

    <div class="lp-number">
      120 <small>puntos/mes</small>
    </div>

    <p>
      Con la membresía
      <strong>Elite de $119.97 al mes</strong>
      recibes:
      <br><br>
      <strong>120 puntos al inscribirte</strong>
      y otros 120 en cada
      renovación mensual.
    </p>

    <span class="lp-status yes">
      🔓 PUNTOS DESBLOQUEADOS
    </span>

    <p>
      Los puntos están disponibles
      para los usos previstos
      en la plataforma,
      siempre que la membresía esté activa.
    </p>
  </div>

  <div class="lp-card turbo">
    <span class="lp-pill">🚀 TURBO</span>

    <div class="lp-number">
      240 <small>puntos/mes</small>
    </div>

    <p>
      Con el upgrade Turbo
      de <strong>$250 en un único pago</strong>,
      sigues abonando la cuota
      Elite de $119.97 al mes.
    </p>

    <span class="lp-status yes">
      🔓 PUNTOS DESBLOQUEADOS
    </span>

    <p>
      Recibes <strong>250 puntos
      al activar el upgrade</strong>
      y <strong>240 puntos mensuales</strong>.
    </p>
  </div>

</div>

<div class="lp-note">
  <strong>⭐ La diferencia más importante</strong>
  <br>
  VIP permite acumular puntos
  que permanecen bloqueados.
  <br><br>
  Elite permite utilizar
  los puntos desbloqueados.
  <br><br>
  Turbo duplica la asignación
  mensual de Elite y añade
  250 puntos al activar el upgrade.
</div>

<!-- COMPARACIÓN VISUAL -->

<h3 class="lp-title">
  📊 Comparación de un vistazo
</h3>

<div class="lp-two">

  <div class="lp-card">

    <h4>🌊 VIP — 20 puntos</h4>
    <div class="lp-bar">
      <span style="width:8.33%"></span>
    </div>

    <h4>⭐ Elite — 120 puntos</h4>
    <div class="lp-bar">
      <span style="width:50%"></span>
    </div>

    <h4>🚀 Turbo — 240 puntos</h4>
    <div class="lp-bar">
      <span style="width:100%"></span>
    </div>

    <p>
      Comparación de las asignaciones mensuales,
      sin incluir las bonificaciones de un único pago.
    </p>
  </div>

  <div class="lp-card green">
    <span class="lp-icon">🎁</span>

    <h4>La bonificación Turbo</h4>

    <div class="lp-number">
      +250 <small>puntos por una sola vez</small>
    </div>

    <p>
      Además de los 240 puntos mensuales,
      la activación de Turbo reconoce
      250 puntos adicionales una sola vez.
    </p>
  </div>

</div>

<!-- EJEMPLOS -->

<h3 class="lp-title">
  🧮 2. Ejemplo: ¿cuántos puntos acumulo?
</h3>

<div class="lp-table-wrap">
  <table class="lp-table">
    <thead>
      <tr>
        <th>Período</th>
        <th>VIP</th>
        <th>Elite</th>
        <th>Turbo</th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td>Primera asignación</td>
        <td>20</td>
        <td>120</td>
        <td>250 de bonificación por upgrade + asignaciones mensuales</td>
      </tr>

      <tr>
        <td>3 asignaciones mensuales</td>
        <td>60</td>
        <td>360</td>
        <td>720 + 250</td>
      </tr>

      <tr>
        <td>6 asignaciones mensuales</td>
        <td>120</td>
        <td>720</td>
        <td>1.440 + 250</td>
      </tr>

      <tr>
        <td>12 asignaciones mensuales</td>
        <td>240</td>
        <td>1.440</td>
        <td>2.880 + 250</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="lp-note">
  <strong>💡 Cómo interpretar el ejemplo</strong>
  <br>
  Los cálculos suponen asignaciones
  regulares durante el período indicado,
  sin utilizar ningún punto.
  <br><br>
  Para Turbo se incluye por separado
  la bonificación única de 250 puntos.
  <br><br>
  Los cálculos no incluyen
  posibles puntos Elite acumulados
  antes de activar el upgrade.
</div>

<!-- DÓNDE UTILIZARLOS -->

<h3 class="lp-title">
  🏝️ 3. ¿Dónde puedo utilizar los puntos?
</h3>

<p class="lp-intro">
  Los miembros Elite y Turbo
  pueden utilizar los puntos desbloqueados
  en distintas secciones de Travel Advantage.
  <br><br>
  La cantidad de puntos aplicables
  cambia según el servicio
  y la reserva.
</p>

<div class="lp-destinations">

  <div class="lp-destination">
    <span class="lp-icon">🏨</span>
    <h4>Hoteles y resorts</h4>
    <span class="lp-status yes">✅ DISPONIBLES</span>
    <p>
      Puedes utilizar puntos
      para reducir el precio
      de hoteles y resorts elegibles.
      <br><br>
      El descuento máximo previsto
      es de hasta <strong>$53
      por reserva elegible</strong>,
      aproximadamente 45 €
      como valor orientativo.
    </p>
  </div>

  <div class="lp-destination">
    <span class="lp-icon">🌴</span>
    <h4>Life Experience</h4>
    <span class="lp-status yes">✅ DISPONIBLES</span>
    <p>
      Los puntos permiten reducir
      considerablemente el precio
      de los paquetes vacacionales
      de grupo de la comunidad.
      <br><br>
      Con Turbo puedes aplicar
      hasta <strong>100 puntos adicionales</strong>
      para un segundo huésped,
      cuando esté previsto.
    </p>
  </div>

  <div class="lp-destination">
    <span class="lp-icon">🏖️</span>
    <h4>The Club</h4>
    <span class="lp-status yes">✅ DISPONIBLES</span>
    <p>
      Puedes utilizar cantidades elevadas
      de Puntos de Fidelidad
      para reducir el coste
      de estancias en hoteles
      y resorts seleccionados,
      según los destinos
      y las fechas disponibles.
    </p>
  </div>

  <div class="lp-destination">
    <span class="lp-icon">🛍️</span>
    <h4>Lifestyle Mall</h4>
    <span class="lp-status yes">✅ DISPONIBLES</span>
    <p>
      Puedes utilizar los puntos
      para comprar artículos elegibles
      dentro del centro comercial
      Lifestyle Mall.
    </p>
  </div>

  <div class="lp-destination">
    <span class="lp-icon">🚢</span>
    <h4>Cruceros</h4>
    <span class="lp-status yes">✅ DISPONIBLES</span>

    <p>
      Puedes utilizar Puntos de Fidelidad
      para reducir el coste de los cruceros
      disponibles en la plataforma.
      <br><br>
      <strong>
        No existe un límite fijo de 400 puntos
        para todos los cruceros.
      </strong>
      <br><br>
      La cantidad de puntos que puedes utilizar
      depende de:
    </p>

    <ul>
      <li>🗺️ Itinerario y destino.</li>
      <li>📅 Duración del crucero.</li>
      <li>🛏️ Tipo de camarote.</li>
      <li>
        🚢 Condiciones de la compañía asociada
        (por ejemplo, MSC o Costa Cruceros).
      </li>
      <li>💰 Valor total de la reserva.</li>
    </ul>

    <div style="
      background:#eaf8f5;
      border-radius:12px;
      padding:14px;
      margin-top:15px;
      color:#315b57;
      font-size:13px;
      line-height:1.7;
    ">
      <strong>💡 Ejemplo práctico</strong>
      <br>
      Si en un crucero la plataforma indica
      que puedes utilizar
      <strong>400 Puntos de Fidelidad</strong>,
      significa que ese es el límite
      calculado para esa reserva concreta.
      <br><br>
      Otro crucero podría permitirte
      utilizar una cantidad mayor
      o menor de puntos.
    </div>
  </div>

  <div class="lp-destination">
    <span class="lp-icon">🎯</span>
    <h4>¿Cómo elijo cuántos puntos utilizar?</h4>
    <p>
      Durante una reserva elegible,
      la plataforma muestra
      las opciones de utilización
      de tus puntos disponibles.
      <br><br>
      El límite depende del tipo de servicio
      y de las condiciones de la oferta.
    </p>
  </div>

</div>

<!-- EXCLUSIONES -->

<h3 class="lp-title">
  🚫 4. ¿Dónde NO puedo utilizar los puntos?
</h3>

<div class="lp-two">

  <div class="lp-card">
    <span class="lp-icon">🚗</span>
    <h4>Alquiler de coches</h4>

    <span class="lp-status no">
      ❌ NO DISPONIBLES
    </span>

    <p>
      Los Puntos de Fidelidad
      no pueden aplicarse
      al servicio de alquiler de coches.
    </p>
  </div>

  <div class="lp-card">
    <span class="lp-icon">⚡</span>
    <h4>Ofertas Flash</h4>

    <span class="lp-status no">
      ❌ NO DISPONIBLES
    </span>

    <p>
      Las Ofertas Flash
      no permiten aplicar
      Puntos de Fidelidad.
    </p>
  </div>

</div>

<div class="lp-warning">
  <strong>⚠️ Atención</strong>
  <br>
  Tener puntos disponibles
  no significa que puedas utilizarlos
  para cualquier producto o reserva.
  <br><br>
  Cada servicio puede establecer
  límites específicos.
</div>

<!-- BENEFICIO DE 12 MESES -->

<h3 class="lp-title">
  🎁 5. El beneficio de los 12 meses
</h3>

<div class="lp-card elite">

  <span class="lp-pill">
    🏝️ BENEFICIO ELITE Y TURBO
  </span>

  <h4 style="font-size:22px">
    Unas vacaciones para 2 personas
    utilizando tus puntos
  </h4>

  <p>
    Al mantener activa
    una membresía Elite o Turbo
    durante <strong>12 meses consecutivos</strong>,
    puedes desbloquear la posibilidad
    de utilizar los Puntos de Fidelidad
    acumulados para cubrir
    <strong>
      hasta el 100 % del coste
      de unas vacaciones Life Experience
      o The Club para 2 personas
    </strong>.
  </p>

</div>

<div class="lp-flow">

  <div class="lp-flow-item">
    <b>⭐ 1. Activa Elite o Turbo</b>
    <span>
      Acumulas puntos con tu membresía.
    </span>
  </div>

  <div class="lp-arrow">→</div>

  <div class="lp-flow-item">
    <b>📅 2. Mantén 12 meses</b>
    <span>
      La membresía permanece activa
      durante 12 meses consecutivos.
    </span>
  </div>

  <div class="lp-arrow">→</div>

  <div class="lp-flow-item">
    <b>🏝️ 3. Canjea las vacaciones</b>
    <span>
      Utilizas tus puntos
      para ofertas elegibles,
      hasta el 100 %.
    </span>
  </div>

</div>

<div class="lp-warning">
  <strong>💡 ¿Qué significa «hasta el 100 %»?</strong>
  <br>
  Puedes llegar a cubrir
  completamente con puntos
  el coste elegible
  de las vacaciones previstas.
  <br><br>
  Esto no significa
  que cualquier viaje
  sea automáticamente gratuito:
  depende de la disponibilidad,
  de los puntos necesarios
  y de las condiciones
  de la oferta seleccionada.
</div>

<details>
  <summary>
    🔍 ¿El beneficio de los 12 meses
    también se aplica a VIP?
  </summary>
  <div>
    No. El beneficio está previsto
    para los miembros
    <strong>Elite y Turbo</strong>
    que mantienen su membresía activa
    durante 12 meses consecutivos.
  </div>
</details>

<!-- CUENTA ACTIVA -->

<h3 class="lp-title">
  🔐 6. Cómo conservar los Puntos de Fidelidad
</h3>

<p class="lp-intro">
  Los puntos están vinculados
  a tu membresía.
  <br><br>
  Para utilizarlos,
  la membresía debe estar
  en estado <strong>Activo</strong>.
</p>

<div class="lp-two">

  <div class="lp-card green">
    <span class="lp-icon">✅</span>
    <h4>Cuenta activa</h4>
    <p>
      Puedes utilizar
      los puntos desbloqueados
      en las secciones
      y reservas elegibles.
    </p>
  </div>

  <div class="lp-card">
    <span class="lp-icon">🔒</span>
    <h4>Pago fallido</h4>
    <p>
      Si un pago mensual
      no se realiza correctamente,
      la cuenta queda bloqueada
      y los Puntos de Fidelidad
      permanecen congelados
      hasta que se reanude
      la facturación.
    </p>
  </div>

</div>

<!-- 180 DÍAS -->

<h3 class="lp-title">
  ⏳ 7. ¿Qué ocurre después de 180 días?
</h3>

<div class="lp-timeline">

  <div class="lp-time">
    <strong>✅ Activo</strong>
    <p>
      Membresía al corriente de pago.
      Puntos disponibles
      según el nivel.
    </p>
  </div>

  <div class="lp-time">
    <strong>🔒 Suspendido</strong>
    <p>
      Pago fallido.
      Puntos congelados temporalmente.
    </p>
  </div>

  <div class="lp-time red">
    <strong>180 días</strong>
    <p>
      Superado este período de suspensión,
      la membresía se cancela
      y el saldo de puntos se pone a cero.
    </p>
  </div>

</div>

<div class="lp-danger">
  <strong>
    🚨 Atención: puedes perder todos tus puntos
  </strong>
  <br><br>
  Si la suspensión
  o el impago supera
  los <strong>180 días</strong>,
  la membresía se cancela
  y <strong>todos los Puntos de Fidelidad
  acumulados se eliminan definitivamente</strong>.
</div>

<!-- CAMBIO DE NIVEL -->

<h3 class="lp-title">
  ⬇️ 8. ¿Qué ocurre si cambio de membresía?
</h3>

<div class="lp-two">

  <div class="lp-card green">
    <span class="lp-icon">⬆️</span>
    <h4>Upgrade de VIP a Elite</h4>
    <p>
      Al pasar de VIP a Elite,
      los puntos VIP
      que estaban bloqueados
      pasan a estar disponibles
      según las condiciones del programa.
    </p>
  </div>

  <div class="lp-card">
    <span class="lp-icon">⬇️</span>
    <h4>Downgrade de Elite a VIP</h4>
    <p>
      Pasar a un nivel inferior
      supone la <strong>pérdida inmediata
      de los puntos desbloqueados
      que hayas acumulado</strong>.
    </p>
  </div>

</div>

<div class="lp-danger">
  <strong>
    ⚠️ Antes de realizar un downgrade
  </strong>
  <br>
  Comprueba siempre
  tus Puntos de Fidelidad.
  <br><br>
  Pasar a un nivel inferior
  puede provocar la pérdida definitiva
  del saldo desbloqueado.
</div>

<!-- TITULARIDAD -->

<h3 class="lp-title">
  👤 9. ¿A quién pertenecen los puntos?
</h3>

<div class="lp-flow">

  <div class="lp-flow-item">
    <b>👤 Titular principal</b>
    <span>
      Es el propietario
      de los Puntos de Fidelidad
      de la membresía.
    </span>
  </div>

  <div class="lp-arrow">→</div>

  <div class="lp-flow-item">
    <b>⭐ Saldo de puntos</b>
    <span>
      Permanece vinculado
      a la cuenta principal.
    </span>
  </div>

  <div class="lp-arrow">→</div>

  <div class="lp-flow-item">
    <b>🔒 No transferibles</b>
    <span>
      No es posible transferir
      los puntos a otra cuenta.
    </span>
  </div>

</div>

<div class="lp-note">
  <strong>💡 Recuerda</strong>
  <br>
  Los Puntos de Fidelidad
  pertenecen exclusivamente
  al titular principal de la cuenta.
  <br><br>
  No pueden cederse
  ni transferirse
  a otras personas.
</div>

<!-- RESUMEN -->

<h3 class="lp-title">
  📋 10. Las reglas de un vistazo
</h3>

<div class="lp-table-wrap">
  <table class="lp-table">
    <thead>
      <tr>
        <th>Regla</th>
        <th>Cómo funciona</th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td>VIP</td>
        <td>20 puntos/mes, bloqueados</td>
      </tr>

      <tr>
        <td>Elite</td>
        <td>
          120 puntos iniciales
          y 120 por renovación mensual
        </td>
      </tr>

      <tr>
        <td>Turbo</td>
        <td>
          250 puntos al activar el upgrade,
          240 puntos/mes
        </td>
      </tr>

      <tr>
        <td>Retirada de efectivo</td>
        <td>No permitida</td>
      </tr>

      <tr>
        <td>Hoteles y resorts</td>
        <td>
          Hasta $53 de descuento
          por reserva elegible
        </td>
      </tr>

      <tr>
        <td>Life Experience</td>
        <td>Se pueden utilizar</td>
      </tr>

      <tr>
        <td>The Club</td>
        <td>Se pueden utilizar</td>
      </tr>

      <tr>
        <td>Lifestyle Mall</td>
        <td>Se pueden utilizar</td>
      </tr>

      <tr>
        <td>Cruceros</td>
        <td>Se pueden utilizar</td>
      </tr>

      <tr>
        <td>Alquiler de coches</td>
        <td>No se pueden utilizar</td>
      </tr>

      <tr>
        <td>Ofertas Flash</td>
        <td>No se pueden utilizar</td>
      </tr>

      <tr>
        <td>Cuenta suspendida</td>
        <td>Puntos congelados</td>
      </tr>

      <tr>
        <td>Suspensión superior a 180 días</td>
        <td>Puntos eliminados</td>
      </tr>

      <tr>
        <td>Downgrade</td>
        <td>Pérdida de los puntos desbloqueados</td>
      </tr>

      <tr>
        <td>Transferencia a otras cuentas</td>
        <td>No permitida</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- CUESTIONARIO -->

<h3 class="lp-title">
  🧠 11. Pon a prueba tus conocimientos
</h3>

<div class="lp-quiz">
  <span class="lp-kicker">PREGUNTA 01</span>
  <h4>
    Tengo una membresía VIP.
    ¿Puedo utilizar inmediatamente
    los 20 puntos mensuales?
  </h4>

  <p>A. Sí, para cualquier hotel.</p>
  <p>B. No, debo realizar un upgrade.</p>

  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Con VIP los puntos se acumulan,
      pero permanecen bloqueados
      hasta cambiar a Elite o Turbo.
    </div>
  </details>
</div>

<div class="lp-quiz">
  <span class="lp-kicker">PREGUNTA 02</span>
  <h4>
    ¿Cuántos puntos recibo cada mes
    con una membresía Turbo?
  </h4>

  <p>A. 120 puntos.</p>
  <p>B. 240 puntos.</p>
  <p>C. 250 puntos cada mes.</p>

  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. 240 puntos.</strong>
      Los 250 puntos corresponden
      a una bonificación única
      al activar el upgrade Turbo.
    </div>
  </details>
</div>

<div class="lp-quiz">
  <span class="lp-kicker">PREGUNTA 03</span>
  <h4>
    ¿Puedo utilizar los puntos
    para alquilar un coche?
  </h4>

  <p>A. Sí.</p>
  <p>B. No.</p>

  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Los Puntos de Fidelidad
      no pueden utilizarse
      para alquilar coches.
    </div>
  </details>
</div>

<div class="lp-quiz">
  <span class="lp-kicker">PREGUNTA 04</span>
  <h4>
    ¿Después de cuántos meses consecutivos
    con Elite o Turbo puedo desbloquear
    el beneficio de las vacaciones para 2 personas?
  </h4>

  <p>A. 6 meses.</p>
  <p>B. 12 meses.</p>
  <p>C. 24 meses.</p>

  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. 12 meses.</strong>
      Se desbloquea la posibilidad
      de cubrir hasta el 100 %
      de unas vacaciones elegibles
      The Club o Life Experience
      para 2 personas utilizando los puntos.
    </div>
  </details>
</div>

<div class="lp-quiz">
  <span class="lp-kicker">PREGUNTA 05</span>
  <h4>
    Si falla el pago de mi membresía,
    ¿qué ocurre con los puntos?
  </h4>

  <p>A. Se eliminan inmediatamente.</p>
  <p>B. Permanecen congelados.</p>

  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Los puntos permanecen congelados
      durante la suspensión.
      <br><br>
      Si esta supera los 180 días,
      se eliminan.
    </div>
  </details>
</div>

<div class="lp-quiz">
  <span class="lp-kicker">PREGUNTA 06</span>
  <h4>
    Paso de Elite a VIP.
    ¿Conservo todos los puntos desbloqueados?
  </h4>

  <p>A. Sí, siempre.</p>
  <p>B. No, pierdo los puntos desbloqueados acumulados.</p>

  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      El downgrade supone
      la pérdida inmediata
      de los puntos desbloqueados
      que hayas acumulado.
    </div>
  </details>
</div>

<!-- CONCLUSIÓN -->

<h3 class="lp-title">
  🎯 La idea que debes recordar
</h3>

<div class="lp-summary">
  <h4>⭐ Los puntos recompensan la continuidad</h4>
  <p>
    Con VIP acumulas puntos bloqueados.
    <br><br>
    Con Elite puedes utilizarlos
    y con Turbo recibes el doble
    cada mes, además de una bonificación inicial.
    <br><br>
    Puedes utilizarlos para reducir
    el coste de viajes y servicios elegibles,
    pero no retirarlos como dinero en efectivo.
    <br><br>
    <strong>
      Mantén activa tu membresía
      y comprueba siempre las reglas
      antes de suspenderla
      o cambiar a un nivel inferior.
    </strong>
  </p>
</div>

</div>
</section>
`);
