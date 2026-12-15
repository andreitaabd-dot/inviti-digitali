
window.registraSezione("crediti", `
<section class="section" id="crediti" data-group="viaggi">

<style>
#crediti .tc-title{color:#09243d;font-size:24px;margin:34px 0 16px}
#crediti .tc-intro{color:#536d7d;font-size:15px;line-height:1.85;margin:12px 0 22px}
#crediti .tc-label{display:inline-block;padding:7px 13px;background:#e8f8f6;color:#087f8b;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;border-radius:25px}
#crediti .tc-hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);align-items:center;gap:24px;margin:0 0 30px}
#crediti .tc-hero .tc-title{margin:14px 0}
#crediti .tc-graphic{background:linear-gradient(145deg,#083454,#138f9f);border-radius:22px;padding:25px 18px;color:white;text-align:center;overflow:hidden}
#crediti .tc-graphic .tc-coin{width:100px;height:100px;border-radius:50%;margin:5px auto 15px;background:linear-gradient(135deg,#ffeaa1,#ffbb42);border:6px solid #efad34;display:flex;justify-content:center;align-items:center;font-size:46px;box-shadow:0 12px 25px #001d2c50}
#crediti .tc-graphic h4{color:white;font-size:23px;margin:8px 0}
#crediti .tc-graphic p{color:#d6f3fa;font-size:13px;line-height:1.7}
#crediti .tc-graphic-flow{display:flex;gap:6px;align-items:center;margin-top:18px}
#crediti .tc-graphic-flow div{flex:1;padding:11px 5px;background:#ffffff21;border:1px solid #ffffff45;border-radius:12px;font-size:12px;font-weight:700}
#crediti .tc-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin:20px 0}
#crediti .tc-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:20px 0}
#crediti .tc-card{min-width:0;background:#f4f9fc;border:1px solid #dfebf0;border-radius:18px;padding:22px}
#crediti .tc-card.green{background:#effaf5;border-color:#d4ede0}
#crediti .tc-card.gold{background:#fff8e8;border-color:#f1e3bd}
#crediti .tc-card.blue{background:#eef7ff;border-color:#cfe6fb}
#crediti .tc-card.purple{background:#f6f0ff;border-color:#e5d8fa}
#crediti .tc-card h4{font-size:18px;color:#153953;margin:9px 0}
#crediti .tc-card p{color:#536d7d;font-size:13px;line-height:1.8;margin:8px 0}
#crediti .tc-icon{display:block;font-size:30px;margin-bottom:8px}
#crediti .tc-number{font-size:32px;font-weight:850;color:#087c95;line-height:1.2}
#crediti .tc-number small{font-size:12px;font-weight:600;color:#69818f}
#crediti .tc-note{background:#eaf8f5;border-left:4px solid #19a998;border-radius:11px;padding:18px;margin:20px 0;font-size:13px;line-height:1.8;color:#315b57}
#crediti .tc-warning{background:#fff8e9;border-left:4px solid #d6a54b;border-radius:11px;padding:18px;margin:20px 0;font-size:13px;line-height:1.8;color:#765e30}
#crediti .tc-flow{display:flex;align-items:stretch;gap:10px;margin:24px 0}
#crediti .tc-flow-box{flex:1;min-width:0;background:#eff8fa;border:1px solid #d5eaf0;border-radius:15px;padding:17px 12px;text-align:center}
#crediti .tc-flow-box strong{display:block;color:#164b67;font-size:15px;margin-bottom:7px}
#crediti .tc-flow-box span{color:#536d7d;font-size:12px;line-height:1.65}
#crediti .tc-arrow{align-self:center;color:#1399a6;font-size:23px;font-weight:800}
#crediti .tc-table-wrap{overflow-x:auto;border:1px solid #dce8ef;border-radius:15px;margin:22px 0}
#crediti .tc-table{width:100%;border-collapse:collapse;min-width:480px}
#crediti .tc-table th{background:#123650;color:white;font-size:13px;text-align:left;padding:15px 13px}
#crediti .tc-table td{padding:14px 13px;border-bottom:1px solid #e2eaf0;color:#36586e;font-size:13px;line-height:1.6}
#crediti .tc-table tr:nth-child(even) td{background:#f4f8fb}
#crediti .tc-table tr:last-child td{border-bottom:0}
#crediti .tc-table td:first-child{font-weight:750;color:#153a54}
#crediti .tc-badge{display:inline-block;padding:6px 11px;background:#ffffffbd;border-radius:25px;color:#31566b;font-size:11px;font-weight:800}
#crediti .tc-checkout{background:#f5f9fc;border:1px solid #dce8ef;border-radius:20px;padding:24px;margin:23px 0}
#crediti .tc-checkout h4{color:#153953;font-size:20px;margin:0 0 18px}
#crediti .tc-receipt-row{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;padding:14px 0;border-bottom:1px dashed #d6e4eb;color:#48677a;font-size:14px;line-height:1.5}
#crediti .tc-receipt-row strong{color:#153a54;text-align:right;white-space:nowrap}
#crediti .tc-receipt-row:last-child{border-bottom:0}
#crediti .tc-receipt-total{margin-top:16px;border-radius:14px;background:linear-gradient(135deg,#0d7d83,#1da38f);display:flex;justify-content:space-between;align-items:center;gap:12px;padding:21px;color:white}
#crediti .tc-receipt-total b{font-size:32px;color:white}
#crediti .tc-comparison{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:20px 0}
#crediti .tc-versus{border-radius:18px;padding:22px;background:#fff8e8;border:1px solid #f1e3bd}
#crediti .tc-versus:last-child{background:#ecf8f6;border-color:#cfe9e4}
#crediti .tc-versus h4{color:#163b56;margin:0 0 12px;font-size:19px}
#crediti .tc-versus p{color:#536d7d;font-size:13px;line-height:1.8}
#crediti .tc-quiz{background:#f6f0ff;border:1px solid #e7dafb;border-radius:17px;padding:22px;margin:18px 0}
#crediti .tc-quiz h4{color:#253453;margin:10px 0;font-size:17px}
#crediti .tc-quiz p{color:#5c637e;font-size:13px;line-height:1.8;margin:6px 0}
#crediti .tc-quiz details{margin-top:13px;background:white;border-radius:12px;padding:12px}
#crediti .tc-summary{background:linear-gradient(135deg,#0c3557,#117d91);color:white;padding:25px;border-radius:18px;margin:23px 0}
#crediti .tc-summary h4{color:white;margin:0 0 12px;font-size:21px}
#crediti .tc-summary p{color:#e0f5f6;line-height:1.85;font-size:14px}
@media(max-width:850px){#crediti .tc-grid{grid-template-columns:1fr}}
@media(max-width:700px){#crediti .tc-hero,#crediti .tc-two,#crediti .tc-comparison{grid-template-columns:1fr}#crediti .tc-flow{flex-direction:column}#crediti .tc-arrow{transform:rotate(90deg)}}
@media(max-width:600px){#crediti .tc-title{font-size:21px}#crediti .tc-receipt-total b{font-size:26px}}
</style>

<!-- ENCABEZADO -->

<div class="section-head">
  <span class="kicker">
    Capítulo 04 · Cashback en los viajes
  </span>
  <h2>Créditos de Viaje</h2>
  <p>
    El cashback de Travel Advantage.
    Descubre cómo acumular Créditos de Viaje,
    cuánto valen y cómo utilizarlos
    para reducir el coste de tus vacaciones.
  </p>
</div>

<div class="section-body">

<!-- INTRODUCCIÓN -->

<div class="tc-hero">
  <div>
    <span class="tc-label">Empecemos por lo básico</span>
    <h3 class="tc-title">
      💵 ¿Qué son los Créditos de Viaje?
    </h3>
    <p class="tc-intro">
      Los <strong>Créditos de Viaje</strong>,
      también llamados Travel Credits,
      son el sistema de cashback
      de Travel Advantage.
      <br><br>
      Cada vez que reservas un servicio
      de viaje elegible, puedes acumular
      créditos para utilizarlos
      en tus próximas reservas.
    </p>
    <div class="tc-note">
      <strong>💡 La principal ventaja</strong>
      <br>
      Los créditos son acumulables,
      no tienen fecha de caducidad
      y pueden cubrir hasta el 100 %
      de una reserva elegible.
    </div>
  </div>

  <div class="tc-graphic">
    <div class="tc-coin">💵</div>
    <h4>Viaja y acumula</h4>
    <p>
      Cada reserva puede ayudarte
      a ahorrar en tu próximo viaje.
    </p>
    <div class="tc-graphic-flow">
      <div>✈️<br>Reserva</div>
      <div>→</div>
      <div>💰<br>Acumula</div>
      <div>→</div>
      <div>🏝️<br>Ahorra</div>
    </div>
  </div>
</div>

<!-- VALOR DE LOS CRÉDITOS -->

<h3 class="tc-title">
  💱 1. ¿Cuánto valen los Créditos de Viaje?
</h3>

<div class="tc-card green" style="text-align:center">
  <span class="tc-label">Conversión de los créditos</span>
  <div class="tc-number" style="font-size:38px;margin:17px 0">
    100 CV = 1 $
  </div>
  <p>
    Cada 100 Créditos de Viaje
    equivalen a un dólar estadounidense.
  </p>
</div>

<div class="tc-grid">
  <div class="tc-card blue">
    <span class="tc-icon">💵</span>
    <div class="tc-number">1.000 CV</div>
    <h4>= 10 $</h4>
    <p>Una primera cantidad acumulada.</p>
  </div>

  <div class="tc-card green">
    <span class="tc-icon">💰</span>
    <div class="tc-number">10.000 CV</div>
    <h4>= 100 $</h4>
    <p>Un saldo más importante para viajar.</p>
  </div>

  <div class="tc-card gold">
    <span class="tc-icon">🏝️</span>
    <div class="tc-number">25.000 CV</div>
    <h4>= 250 $</h4>
    <p>Para utilizar en reservas elegibles.</p>
  </div>
</div>

<div class="tc-two">
  <div class="tc-card green">
    <span class="tc-icon">♾️</span>
    <h4>Sin fecha de caducidad</h4>
    <p>
      Los Créditos de Viaje no tienen
      una fecha de vencimiento
      y se pueden acumular
      con el tiempo en tu cuenta.
    </p>
  </div>

  <div class="tc-card blue">
    <span class="tc-icon">💳</span>
    <h4>Hasta el 100 %</h4>
    <p>
      Pueden utilizarse como crédito digital
      para pagar incluso el importe completo
      de una reserva elegible.
    </p>
  </div>

  <div class="tc-card gold">
    <span class="tc-icon">🔄</span>
    <h4>Compra y transferencia</h4>
    <p>
      Los Créditos de Viaje pueden
      comprarse y transferirse
      a otros miembros de la plataforma
      mediante las funciones disponibles.
    </p>
  </div>

  <div class="tc-card purple">
    <span class="tc-icon">🏦</span>
    <h4>No se pueden retirar</h4>
    <p>
      No pueden convertirse
      en una transferencia bancaria
      ni retirarse en efectivo.
      Están destinados a utilizarse
      dentro de la plataforma.
    </p>
  </div>
</div>

<div class="tc-warning">
  <strong>💱 Dólares y euros</strong>
  <br>
  El valor de los créditos se expresa
  en dólares estadounidenses.
  Cuando una reserva se muestra en euros,
  el valor aplicado depende del tipo de cambio
  utilizado durante el proceso de pago.
</div>

<!-- ACUMULACIÓN -->

<h3 class="tc-title">
  🎁 2. ¿Cómo se acumulan?
</h3>

<p class="tc-intro">
  Existen diferentes posibilidades
  para conseguir Créditos de Viaje:
  no solamente reservando vacaciones,
  sino también compartiendo la plataforma
  y participando en las iniciativas disponibles.
</p>

<div class="tc-grid">

  <div class="tc-card blue">
    <span class="tc-badge">01 · RESERVAS</span>
    <span class="tc-icon">✈️</span>
    <h4>Reservas personales</h4>
    <p>
      Al reservar hoteles, vuelos,
      trenes, coches de alquiler,
      actividades y otros servicios
      de viaje elegibles,
      puedes recibir cashback
      en forma de Créditos de Viaje.
      <br><br>
      El cashback se acredita
      <strong>7 días después
      de finalizar el viaje
      o la estancia</strong>.
    </p>
  </div>

  <div class="tc-card green">
    <span class="tc-badge">02 · COMPARTIR</span>
    <span class="tc-icon">👥</span>
    <h4>Usuarios Adicionales</h4>
    <p>
      Cuando un Usuario Adicional
      realiza una reserva,
      los Créditos de Viaje generados
      se acreditan en la cuenta
      del <strong>titular principal</strong>.
      <br><br>
      El Usuario Adicional
      puede reservar de forma independiente,
      pero el cashback se acumula
      en el saldo del titular.
    </p>
  </div>

  <div class="tc-card gold">
    <span class="tc-badge">03 · GUEST PASS</span>
    <span class="tc-icon">🎟️</span>
    <h4>Conversión de Guest Pass</h4>
    <p>
      Cuando regalas un Guest Pass
      y la persona que lo recibe
      decide activar una membresía de pago,
      puedes recibir una recompensa
      en Créditos de Viaje.
      <br><br>
      Los importes previstos son
      <strong>20 $, 40 $ u 80 $</strong>,
      dependiendo de la membresía contratada.
    </p>
  </div>

  <div class="tc-card blue">
    <span class="tc-badge">04 · GARANTÍA</span>
    <span class="tc-icon">🏆</span>
    <h4>Garantía del 150 %</h4>
    <p>
      Si encuentras la misma habitación
      de hotel a un precio inferior
      en una página web pública
      y la solicitud cumple
      los requisitos de la garantía,
      la cantidad reconocida
      se acredita en forma de
      <strong>Créditos de Viaje</strong>.
    </p>
  </div>

  <div class="tc-card purple">
    <span class="tc-badge">05 · REDES SOCIALES</span>
    <span class="tc-icon">🎬</span>
    <h4>Travel Stories Contest</h4>
    <p>
      Puedes participar en los concursos
      dedicados a videos de viajes
      publicando un Reel
      de <strong>30 a 60 segundos</strong>
      en Instagram o TikTok,
      etiquetando las cuentas oficiales.
      <br><br>
      Entre los premios previstos
      se encuentran
      <strong>10.000 CV semanales</strong>
      y <strong>20.000 CV mensuales</strong>.
      Son premios de concurso,
      no créditos automáticos.
    </p>
  </div>

  <div class="tc-card gold">
    <span class="tc-badge">06 · AMBASSADOR</span>
    <span class="tc-icon">💼</span>
    <h4>Comisiones Ambassador</h4>
    <p>
      Los Ambassadors de MWR Life
      pueden elegir recibir
      sus comisiones comerciales
      en Créditos de Viaje
      a través de E-Wallet,
      según las opciones
      disponibles en su cuenta.
    </p>
  </div>
</div>

<!-- PLAZOS DEL CASHBACK -->

<h3 class="tc-title">
  ⏳ 3. ¿Cuándo llegan los créditos?
</h3>

<div class="tc-flow">
  <div class="tc-flow-box">
    <strong>📱 Reservas</strong>
    <span>
      Contratas un servicio
      en la plataforma.
    </span>
  </div>
  <div class="tc-arrow">→</div>
  <div class="tc-flow-box">
    <strong>🏖️ Viajas</strong>
    <span>
      Finalizas la estancia
      o el viaje.
    </span>
  </div>
  <div class="tc-arrow">→</div>
  <div class="tc-flow-box">
    <strong>📅 Pasan 7 días</strong>
    <span>
      Termina el período previsto
      para la acreditación.
    </span>
  </div>
  <div class="tc-arrow">→</div>
  <div class="tc-flow-box">
    <strong>💰 Recibes los CV</strong>
    <span>
      El cashback se acredita
      en tu saldo.
    </span>
  </div>
</div>

<div class="tc-note">
  <strong>💡 Ejemplo</strong>
  <br>
  Reservas un hotel en noviembre
  para unas vacaciones que terminan
  el 15 de diciembre.
  <br><br>
  Los Créditos de Viaje generados
  por esa reserva se acreditan
  7 días después de finalizar la estancia,
  es decir, el 22 de diciembre,
  según el mecanismo habitual de acreditación.
</div>

<!-- GUEST PASS -->

<h3 class="tc-title">
  🎟️ 4. Créditos de Viaje con los Guest Pass
</h3>

<div class="tc-flow">
  <div class="tc-flow-box">
    <strong>🎁 Regalas un pase</strong>
    <span>
      Invitas a una persona
      a conocer Travel Advantage.
    </span>
  </div>
  <div class="tc-arrow">→</div>
  <div class="tc-flow-box">
    <strong>👤 La persona prueba</strong>
    <span>
      Utiliza el acceso
      de invitado disponible.
    </span>
  </div>
  <div class="tc-arrow">→</div>
  <div class="tc-flow-box">
    <strong>⭐ Se suscribe</strong>
    <span>
      Activa una membresía de pago.
    </span>
  </div>
  <div class="tc-arrow">→</div>
  <div class="tc-flow-box">
    <strong>💵 Recibes créditos</strong>
    <span>
      Obtienes la recompensa
      prevista por la conversión.
    </span>
  </div>
</div>

<div class="tc-grid">
  <div class="tc-card green">
    <span class="tc-icon">🎫</span>
    <div class="tc-number">20 $</div>
    <p>
      Uno de los importes previstos
      por la conversión de un Guest Pass.
    </p>
  </div>

  <div class="tc-card green">
    <span class="tc-icon">🎫</span>
    <div class="tc-number">40 $</div>
    <p>
      Recompensa prevista para otro nivel
      de membresía contratada.
    </p>
  </div>

  <div class="tc-card green">
    <span class="tc-icon">🎫</span>
    <div class="tc-number">80 $</div>
    <p>
      Recompensa prevista para una
      de las membresías que dan acceso
      al beneficio de mayor importe.
    </p>
  </div>
</div>

<div class="tc-note">
  <strong>🎯 Recuerda</strong>
  <br>
  El importe de la recompensa depende
  de la membresía elegida por la persona invitada.
  El simple envío de un Guest Pass
  no genera automáticamente
  la recompensa por conversión.
</div>

<!-- TRANSFERENCIAS -->

<h3 class="tc-title">
  🔄 5. ¿Puedo transferir Créditos de Viaje?
</h3>

<div class="tc-two">
  <div class="tc-card green">
    <span class="tc-icon">✅</span>
    <h4>Sí, a otro miembro</h4>
    <p>
      Los Créditos de Viaje
      pueden transferirse
      a otros miembros de Travel Advantage
      mediante las funciones
      disponibles en la plataforma.
    </p>
  </div>

  <div class="tc-card blue">
    <span class="tc-icon">🛒</span>
    <h4>También pueden comprarse</h4>
    <p>
      Existe la posibilidad
      de comprar Créditos de Viaje
      según las condiciones
      disponibles en tu cuenta.
    </p>
  </div>
</div>

<div class="tc-warning">
  <strong>⚠️ Una diferencia importante</strong>
  <br>
  Los Créditos de Viaje pueden transferirse
  a otros miembros.
  <br><br>
  Los Puntos de Fidelidad, en cambio,
  pertenecen exclusivamente al titular
  y no son transferibles.
</div>

<!-- PUNTOS VS CRÉDITOS -->

<h3 class="tc-title">
  ⚖️ 6. Puntos de Fidelidad y Créditos de Viaje:
  ¿cuál es la diferencia?
</h3>

<div class="tc-comparison">
  <div class="tc-versus">
    <span class="tc-icon">⭐</span>
    <h4>Puntos de Fidelidad</h4>
    <p>
      Están vinculados
      a tu membresía mensual.
    </p>
    <p>
      <strong>¿Cómo los consigues?</strong>
      <br>
      Mediante las acreditaciones
      de la membresía VIP, Elite o Turbo.
    </p>
    <p>
      <strong>¿Cuánto puedes utilizar?</strong>
      <br>
      Depende del servicio.
      Para hoteles, por ejemplo,
      el límite puede alcanzar
      hasta 53 $ por reserva.
    </p>
    <p>
      <strong>¿Puedes transferirlos?</strong>
      <br>
      No.
    </p>
  </div>

  <div class="tc-versus">
    <span class="tc-icon">💵</span>
    <h4>Créditos de Viaje</h4>
    <p>
      Están vinculados al cashback,
      a las recompensas y a las demás
      formas de acumulación.
    </p>
    <p>
      <strong>¿Cómo los consigues?</strong>
      <br>
      Reservas, Guest Pass,
      garantías, concursos
      y otras actividades previstas.
    </p>
    <p>
      <strong>¿Cuánto puedes utilizar?</strong>
      <br>
      Hasta el 100 % de una reserva elegible,
      dentro del saldo disponible.
    </p>
    <p>
      <strong>¿Puedes transferirlos?</strong>
      <br>
      Sí, a otros miembros.
    </p>
  </div>
</div>

<div class="tc-table-wrap">
  <table class="tc-table">
    <thead>
      <tr>
        <th>Característica</th>
        <th>Puntos de Fidelidad</th>
        <th>Créditos de Viaje</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Origen</td>
        <td>Membresía</td>
        <td>Cashback y recompensas</td>
      </tr>
      <tr>
        <td>Valor</td>
        <td>1 PF = 1 $</td>
        <td>100 CV = 1 $</td>
      </tr>
      <tr>
        <td>Uso</td>
        <td>Límites según el servicio</td>
        <td>Hasta el 100 %</td>
      </tr>
      <tr>
        <td>Hoteles</td>
        <td>Hasta 53 $ de descuento</td>
        <td>Hasta el saldo disponible</td>
      </tr>
      <tr>
        <td>Transferibles</td>
        <td>No</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Retirables en efectivo</td>
        <td>No</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Caducidad</td>
        <td>Vinculados al estado de la membresía</td>
        <td>Sin fecha de caducidad</td>
      </tr>
      <tr>
        <td>¿Se pueden combinar?</td>
        <td>Sí</td>
        <td>Sí</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- EJEMPLO DE PAGO -->

<h3 class="tc-title">
  🧮 7. Ejemplo práctico:
  cómo pagar 0 € por un hotel
</h3>

<p class="tc-intro">
  Imagina que reservas una habitación
  de hotel en Travel Advantage
  por el precio para miembros
  de <strong>209,00 €</strong>.
  <br><br>
  En tu cuenta tienes Puntos de Fidelidad
  disponibles y un saldo
  de <strong>23.193 Créditos de Viaje</strong>.
</p>

<div class="tc-flow">
  <div class="tc-flow-box">
    <strong>🏨 Hotel</strong>
    <span>
      Precio inicial
      <br>
      <strong>209,00 €</strong>
    </span>
  </div>
  <div class="tc-arrow">→</div>
  <div class="tc-flow-box">
    <strong>⭐ Puntos de Fidelidad</strong>
    <span>
      Aplicas 13 puntos.
      <br>
      En el ejemplo: -13 €
    </span>
  </div>
  <div class="tc-arrow">→</div>
  <div class="tc-flow-box">
    <strong>💵 Créditos de Viaje</strong>
    <span>
      Cubres el importe
      restante con CV.
    </span>
  </div>
  <div class="tc-arrow">→</div>
  <div class="tc-flow-box">
    <strong>🎉 Total</strong>
    <span>
      Pago con tarjeta:
      <br>
      <strong>0,00 €</strong>
    </span>
  </div>
</div>

<div class="tc-checkout">
  <h4>🧾 Resumen de la reserva</h4>

  <div class="tc-receipt-row">
    <span>🏨 Precio inicial del hotel</span>
    <strong>209,00 €</strong>
  </div>

  <div class="tc-receipt-row">
    <span>⭐ Puntos de Fidelidad utilizados</span>
    <strong>13 puntos</strong>
  </div>

  <div class="tc-receipt-row">
    <span>💶 Descuento por puntos en el ejemplo</span>
    <strong>-13,00 €</strong>
  </div>

  <div class="tc-receipt-row">
    <span>📉 Importe restante</span>
    <strong>196,00 €</strong>
  </div>

  <div class="tc-receipt-row">
    <span>💵 Saldo de Créditos de Viaje disponible</span>
    <strong>23.193 CV</strong>
  </div>

  <div class="tc-receipt-row">
    <span>✅ Importe restante cubierto con CV</span>
    <strong>196,00 €</strong>
  </div>

  <div class="tc-receipt-total">
    <span>
      <strong>🎉 Total que debes pagar con tarjeta</strong>
    </span>
    <b>0,00 €</b>
  </div>
</div>

<div class="tc-note">
  <strong>💡 ¿Cómo funciona el proceso de pago?</strong>
  <br>
  Primero utilizas los Puntos de Fidelidad
  dentro del límite permitido por la reserva.
  <br><br>
  Después puedes utilizar los Créditos de Viaje
  para cubrir el coste restante,
  hasta llegar a cero.
  <br><br>
  El saldo de 23.193 CV equivale a
  231,93 dólares estadounidenses.
  La cantidad exacta de CV necesaria
  para cubrir 196 € depende
  del tipo de cambio aplicado.
</div>

<!-- CASHBACK EN RESERVAS PAGADAS CON CRÉDITOS -->

<h3 class="tc-title">
  🔁 8. ¿Y si pago 0 €,
  recibo igualmente cashback?
</h3>

<div class="tc-card green" style="text-align:center">
  <span class="tc-icon">🎉</span>
  <div class="tc-number">+258 CV</div>

  <h4>
    Nuevo cashback por la reserva del ejemplo
  </h4>

  <p>
    Incluso cuando el coste
    de la reserva queda completamente cubierto
    utilizando Puntos de Fidelidad
    y Créditos de Viaje,
    puede reconocerse un nuevo cashback.
    <br><br>
    En el ejemplo se generan
    <strong>258 nuevos Créditos de Viaje</strong>,
    que se acreditarán
    <strong>7 días después
    de finalizar la estancia</strong>.
  </p>
</div>

<div class="tc-flow">
  <div class="tc-flow-box">
    <strong>💳 Pagas 0 €</strong>
    <span>
      Utilizas puntos
      y Créditos de Viaje.
    </span>
  </div>
  <div class="tc-arrow">→</div>
  <div class="tc-flow-box">
    <strong>🏨 Finalizas la estancia</strong>
    <span>
      El viaje termina
      con normalidad.
    </span>
  </div>
  <div class="tc-arrow">→</div>
  <div class="tc-flow-box">
    <strong>💰 Recibes 258 CV</strong>
    <span>
      Nuevo cashback
      en este ejemplo.
    </span>
  </div>
</div>

<div class="tc-note">
  <strong>⭐ La ventaja del cashback recurrente</strong>
  <br>
  Puedes utilizar los créditos acumulados
  para una reserva y, cuando el servicio
  lo permita, recibir nuevos créditos
  para utilizar en próximos viajes.
  <br><br>
  La cantidad de cashback varía
  según las condiciones de cada reserva.
</div>

<!-- PREGUNTAS FRECUENTES -->

<h3 class="tc-title">
  ❓ 9. Preguntas frecuentes
</h3>

<details>
  <summary>
    💵 ¿Puedo retirar mis CV a una cuenta bancaria?
  </summary>
  <div>
    No. Los Créditos de Viaje
    no pueden retirarse como dinero en efectivo.
    Pueden utilizarse dentro de Travel Advantage.
  </div>
</details>

<details>
  <summary>
    📅 ¿Caducan los Créditos de Viaje?
  </summary>
  <div>
    No. Los Créditos de Viaje son acumulables
    y no tienen fecha de caducidad.
  </div>
</details>

<details>
  <summary>
    👥 ¿Quién recibe los créditos de las reservas
    de los Usuarios Adicionales?
  </summary>
  <div>
    El titular principal de la membresía.
    Los Usuarios Adicionales pueden
    reservar por su cuenta,
    pero el cashback generado
    se acredita en el saldo principal.
  </div>
</details>

<details>
  <summary>
    ⏰ ¿Recibo los créditos en cuanto reservo el hotel?
  </summary>
  <div>
    No. El cashback de las reservas
    se acredita 7 días después
    de finalizar la estancia o el viaje.
  </div>
</details>

<details>
  <summary>
    🎟️ ¿Basta con regalar un Guest Pass
    para recibir la recompensa?
  </summary>
  <div>
    No. La recompensa por conversión
    está vinculada a la activación
    de una membresía de pago
    por parte de la persona invitada.
  </div>
</details>

<details>
  <summary>
    🔄 ¿Puedo regalar Créditos de Viaje a otro miembro?
  </summary>
  <div>
    Es posible transferir Créditos de Viaje
    a otros miembros mediante las funciones
    disponibles en la plataforma.
  </div>
</details>

<!-- CUESTIONARIO -->

<h3 class="tc-title">
  🧠 10. Pon a prueba tus conocimientos
</h3>

<div class="tc-quiz">
  <span class="tc-label">PREGUNTA 01</span>
  <h4>¿Cuánto valen 10.000 Créditos de Viaje?</h4>
  <p>A. 10 $</p>
  <p>B. 100 $</p>
  <p>C. 1.000 $</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. 100 $.</strong>
      La equivalencia es 100 CV = 1 $.
    </div>
  </details>
</div>

<div class="tc-quiz">
  <span class="tc-label">PREGUNTA 02</span>
  <h4>
    ¿Cuántos días después de finalizar
    la estancia llegan los CV?
  </h4>
  <p>A. Inmediatamente</p>
  <p>B. Después de 7 días</p>
  <p>C. Después de 30 días</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. Después de 7 días.</strong>
      La acreditación se realiza
      después de finalizar
      la estancia o el viaje.
    </div>
  </details>
</div>

<div class="tc-quiz">
  <span class="tc-label">PREGUNTA 03</span>
  <h4>
    ¿Puedo usar los Créditos de Viaje
    para pagar el 100 % de una reserva elegible?
  </h4>
  <p>A. Sí, si tengo suficiente saldo</p>
  <p>B. No, como máximo el 10 %</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>A.</strong>
      Los Créditos de Viaje pueden cubrir
      incluso el importe completo
      de una reserva elegible.
    </div>
  </details>
</div>

<div class="tc-quiz">
  <span class="tc-label">PREGUNTA 04</span>
  <h4>
    ¿Se pueden transferir los Créditos de Viaje?
  </h4>
  <p>A. No, nunca</p>
  <p>B. Sí, a otros miembros</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      A diferencia de los Puntos de Fidelidad,
      los Créditos de Viaje pueden transferirse.
    </div>
  </details>
</div>

<div class="tc-quiz">
  <span class="tc-label">PREGUNTA 05</span>
  <h4>
    ¿Quién recibe el cashback
    generado por un Usuario Adicional?
  </h4>
  <p>A. El Usuario Adicional</p>
  <p>B. El titular principal</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Todos los CV generados
      por los Usuarios Adicionales
      se acreditan al titular principal.
    </div>
  </details>
</div>

<div class="tc-quiz">
  <span class="tc-label">PREGUNTA 06</span>
  <h4>
    Si pago una reserva por completo
    con puntos y CV, ¿puedo recibir nuevo cashback?
  </h4>
  <p>A. Sí, si la reserva lo contempla</p>
  <p>B. No, nunca es posible</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>A.</strong>
      En el ejemplo de la reserva
      pagada con un total de 0 €,
      se reconocen 258 nuevos CV
      después de finalizar la estancia.
    </div>
  </details>
</div>

<!-- RESUMEN -->

<h3 class="tc-title">
  🎯 La idea que debes recordar
</h3>

<div class="tc-summary">
  <h4>
    💰 Los Créditos de Viaje recompensan tus viajes
  </h4>
  <p>
    Cada 100 CV equivalen a 1 $.
    <br><br>
    Puedes acumularlos mediante reservas,
    Usuarios Adicionales, Guest Pass,
    garantías, concursos y otras
    oportunidades previstas.
    <br><br>
    No tienen fecha de caducidad,
    pueden transferirse a otros miembros
    y, si dispones de saldo suficiente,
    pueden cubrir hasta el 100 %
    de una reserva elegible.
    <br><br>
    <strong>
      ¿Lo más interesante?
      Puedes combinar Puntos de Fidelidad
      y Créditos de Viaje para reducir
      el coste de tus próximas vacaciones,
      incluso hasta llegar a cero.
    </strong>
  </p>
</div>

</div>
</section>
`);
