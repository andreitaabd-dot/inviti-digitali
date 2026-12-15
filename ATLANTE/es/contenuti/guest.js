
window.registraSezione("guest", `
<section class="section" id="guest" data-group="viaggi">

<style>
#guest .gp-title{font-size:24px;color:#09243d;margin:35px 0 16px}
#guest .gp-intro{color:#536d7d;font-size:15px;line-height:1.8;margin:12px 0 22px}
#guest .gp-kicker{display:inline-block;background:#e8f8f6;color:#087f8b;border-radius:25px;padding:7px 13px;font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}
#guest .gp-hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:24px;align-items:center;margin-bottom:30px}
#guest .gp-hero .gp-title{margin:15px 0}
#guest .gp-art{background:linear-gradient(135deg,#073652,#128da1);border-radius:22px;padding:26px 20px;color:white;text-align:center;overflow:hidden}
#guest .gp-ticket{max-width:270px;margin:5px auto 20px;background:linear-gradient(145deg,#fff,#e5f7fb);border-radius:17px;padding:25px 15px;color:#12405c;border:2px dashed #a6d5dc;box-shadow:0 15px 26px #03243b55;transform:rotate(-3deg)}
#guest .gp-ticket .big{display:block;font-size:43px;margin-bottom:8px}
#guest .gp-ticket strong{display:block;font-size:23px;letter-spacing:.06em}
#guest .gp-ticket small{display:block;color:#618595;font-size:12px;margin-top:10px}
#guest .gp-art p{color:#def6f8;font-size:13px;line-height:1.8}
#guest .gp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin:20px 0}
#guest .gp-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:20px 0}
#guest .gp-card{background:#f4f9fc;border:1px solid #e0ebf0;border-radius:18px;padding:21px;min-width:0}
#guest .gp-card.blue{background:#eef7ff;border-color:#cfe5f7}
#guest .gp-card.green{background:#eefaf5;border-color:#d0ecde}
#guest .gp-card.gold{background:#fff8e8;border-color:#f1e2bc}
#guest .gp-card.purple{background:#f6f0ff;border-color:#e4d8fa}
#guest .gp-card h4{color:#173a55;font-size:18px;margin:9px 0}
#guest .gp-card p{color:#526d7e;font-size:13px;line-height:1.8;margin:8px 0}
#guest .gp-icon{font-size:31px;display:block;margin-bottom:10px}
#guest .gp-number{font-size:31px;font-weight:850;color:#147e9c;line-height:1.3}
#guest .gp-number small{font-size:12px;font-weight:600;color:#718795}
#guest .gp-pill{display:inline-block;background:#ffffffba;border-radius:22px;padding:6px 11px;font-size:11px;font-weight:800;color:#31566d}
#guest .gp-flow{display:flex;gap:9px;align-items:stretch;margin:22px 0}
#guest .gp-flow-item{flex:1;min-width:0;background:#eff8fa;border:1px solid #d5eaf0;border-radius:14px;padding:16px 10px;text-align:center}
#guest .gp-flow-item b{display:block;color:#164b67;font-size:14px;margin-bottom:8px}
#guest .gp-flow-item span{display:block;color:#536d7d;font-size:12px;line-height:1.7}
#guest .gp-arrow{color:#1299a6;font-size:23px;font-weight:800;align-self:center}
#guest .gp-note{background:#eaf8f5;border-left:4px solid #19a998;border-radius:11px;padding:18px;margin:20px 0;color:#315b57;font-size:13px;line-height:1.8}
#guest .gp-warning{background:#fff8e9;border-left:4px solid #d5a545;border-radius:11px;padding:18px;margin:20px 0;color:#745d32;font-size:13px;line-height:1.8}
#guest .gp-comparison{overflow-x:auto;border-radius:15px;border:1px solid #dce8ef;margin:20px 0}
#guest .gp-comparison table{border-collapse:collapse;width:100%;min-width:500px}
#guest .gp-comparison th{background:#123650;color:white;text-align:left;padding:14px;font-size:12px}
#guest .gp-comparison td{padding:13px 14px;border-bottom:1px solid #e2eaf0;font-size:12px;color:#36586e;line-height:1.65}
#guest .gp-comparison tr:nth-child(even) td{background:#f4f8fb}
#guest .gp-comparison td:first-child{font-weight:750;color:#153a54}
#guest .gp-step{display:flex;align-items:flex-start;gap:14px;padding:17px 0;border-bottom:1px solid #e1eaf0}
#guest .gp-step:last-child{border-bottom:0}
#guest .gp-step-num{width:36px;height:36px;min-width:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#0d7e95;color:white;font-weight:800}
#guest .gp-step-content{flex:1;min-width:0}
#guest .gp-step-content b{font-size:15px;color:#153a54}
#guest .gp-step-content p{font-size:13px;color:#536d7d;line-height:1.8;margin:7px 0}
#guest .gp-script{background:#f6fafc;border:1px solid #dce8ef;border-radius:17px;padding:21px;margin:20px 0}
#guest .gp-script h4{font-size:18px;color:#153a54;margin:12px 0}
#guest .gp-message{background:white;border-left:4px solid #14a0a9;border-radius:10px;padding:18px;white-space:pre-line;font-size:13px;line-height:1.85;color:#36586e;margin:15px 0}
#guest .gp-copy{background:#123650;color:white;border:0;border-radius:10px;padding:11px 16px;font-family:inherit;font-weight:800;font-size:12px;cursor:pointer}
#guest .gp-copy:hover{background:#0e8292}
#guest details{background:white;border:1px solid #dce8ef;border-radius:12px;padding:14px 16px;margin:13px 0}
#guest details summary{font-weight:800;color:#195168;font-size:13px;cursor:pointer}
#guest details>div{color:#536d7d;font-size:13px;line-height:1.85;margin-top:12px}
#guest .gp-quiz{background:#f6f0ff;border:1px solid #e7dafb;border-radius:17px;padding:21px;margin:17px 0}
#guest .gp-quiz h4{color:#253453;font-size:17px;margin:10px 0}
#guest .gp-quiz p{color:#5c637e;font-size:13px;line-height:1.8;margin:6px 0}
#guest .gp-quiz details{background:white}
#guest .gp-summary{background:linear-gradient(135deg,#0c3557,#117d91);color:white;border-radius:18px;padding:25px;margin:24px 0}
#guest .gp-summary h4{color:white;font-size:21px;margin:0 0 12px}
#guest .gp-summary p{color:#e0f5f6;font-size:14px;line-height:1.85}
@media(max-width:850px){#guest .gp-grid{grid-template-columns:1fr}}
@media(max-width:700px){#guest .gp-hero,#guest .gp-two{grid-template-columns:1fr}#guest .gp-flow{flex-direction:column}#guest .gp-arrow{transform:rotate(90deg)}}
@media(max-width:600px){#guest .gp-title{font-size:21px}}
</style>

<!-- ENCABEZADO -->

<div class="section-head">
  <span class="kicker">
    Capítulo 05 · Comparte los beneficios
  </span>
  <h2>Guest Pass</h2>
  <p>
    El pase gratuito para dar a conocer
    Travel Advantage.
    Descubre cómo funciona,
    cómo regalarlo y cómo puede
    generar Créditos de Viaje
    o comisiones.
  </p>
</div>

<div class="section-body">

<!-- INTRODUCCIÓN -->

<div class="gp-hero">

  <div>
    <span class="gp-kicker">Empecemos por lo básico</span>
    <h3 class="gp-title">
      🎁 ¿Qué es un Guest Pass?
    </h3>
    <p class="gp-intro">
      El <strong>Guest Pass</strong>
      es un pase de acceso gratuito
      a Travel Advantage,
      pensado para permitir
      a amigos y conocidos
      descubrir la plataforma
      y probar las tarifas
      exclusivas de hoteles.
      <br><br>
      No es necesario activar
      una membresía de pago
      para recibir el pase.
    </p>

    <div class="gp-note">
      <strong>🎉 Tres ventajas inmediatas</strong>
      <br>
      ✅ Completamente gratuito.
      <br>
      ✅ No requiere tarjeta de crédito.
      <br>
      ✅ Cuenta de invitado sin caducidad.
    </div>
  </div>

  <div class="gp-art">
    <div class="gp-ticket">
      <span class="big">🎟️</span>
      <strong>GUEST PASS</strong>
      <small>TRAVEL ADVANTAGE</small>
      <hr style="border:0;border-top:1px dashed #9cbcc6;margin:17px 0">
      <div style="font-size:28px;font-weight:850;color:#0d8892">
        GRATIS
      </div>
      <small>Tu acceso al mundo de los viajes</small>
    </div>

    <p>
      🎁 Regala el pase<br>
      🔎 Descubre las tarifas hoteleras<br>
      🏨 Reserva tu primera estancia
    </p>
  </div>

</div>

<!-- CARACTERÍSTICAS -->

<h3 class="gp-title">
  🌍 1. ¿Qué puede hacer un invitado?
</h3>

<div class="gp-grid">

  <div class="gp-card green">
    <span class="gp-icon">♾️</span>
    <h4>Acceso gratuito de por vida</h4>
    <p>
      La activación es gratuita,
      no requiere tarjeta de crédito
      y la cuenta de invitado
      no tiene fecha de caducidad.
    </p>
  </div>

  <div class="gp-card blue">
    <span class="gp-icon">🏷️</span>
    <h4>Tarifas hoteleras exclusivas</h4>
    <p>
      El invitado puede consultar
      las mismas tarifas de hoteles
      disponibles para los miembros
      VIP y Elite.
      <br><br>
      No están incluidos
      los descuentos adicionales Turbo
      ni el uso de los Puntos de Fidelidad.
    </p>
  </div>

  <div class="gp-card gold">
    <span class="gp-icon">🏨</span>
    <h4>Una reserva</h4>
    <p>
      El pase permite realizar
      <strong>una única reserva
      de hotel para una estancia
      máxima de 2 noches</strong>.
      <br><br>
      Se pueden explorar otras categorías,
      pero no reservarlas
      utilizando solamente el Guest Pass.
    </p>
  </div>

</div>

<div class="gp-warning">
  <strong>⚠️ Gratis no significa alojamiento gratuito</strong>
  <br>
  El Guest Pass permite acceder gratuitamente
  a las tarifas exclusivas.
  El coste de la habitación
  lo paga el propio invitado.
</div>

<!-- COMPARACIÓN GUEST PASS Y VIP -->

<h3 class="gp-title">
  ⚖️ Guest Pass y VIP: ¿los descuentos son iguales?
</h3>

<div class="gp-note">
  <strong>✅ ¡Sí! Las tarifas base de los hoteles son las mismas.</strong>
  <br><br>
  Con un Guest Pass puedes consultar
  las mismas tarifas hoteleras exclusivas
  disponibles para los miembros VIP y Elite.
  <br><br>
  La diferencia no está en el descuento base,
  sino en la libertad de uso
  y en los servicios disponibles.
  No se incluyen los descuentos adicionales Turbo.
</div>

<div class="gp-comparison">
  <table>
    <thead>
      <tr>
        <th>Característica</th>
        <th>🎁 Guest Pass</th>
        <th>🌊 VIP</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Descuentos básicos en hoteles</td>
        <td>✅ Iguales</td>
        <td>✅ Iguales</td>
      </tr>
      <tr>
        <td>Reservas de hotel</td>
        <td>Una sola</td>
        <td>Ilimitadas</td>
      </tr>
      <tr>
        <td>Duración de la estancia</td>
        <td>Máximo 2 noches</td>
        <td>Sin el límite del Guest Pass</td>
      </tr>
      <tr>
        <td>Servicios que se pueden reservar</td>
        <td>Solo hoteles</td>
        <td>9 servicios</td>
      </tr>
      <tr>
        <td>Usuarios Adicionales</td>
        <td>0</td>
        <td>1</td>
      </tr>
      <tr>
        <td>Puntos de Fidelidad</td>
        <td>No incluidos</td>
        <td>20 al mes, bloqueados</td>
      </tr>
      <tr>
        <td>Coste</td>
        <td>Gratuito</td>
        <td>$19.97 al mes</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="gp-card green">
  <span class="gp-icon">🏨</span>
  <h4>🧩 Ejemplo práctico</h4>
  <p>
    Un hotel ofrece una habitación
    a <strong>150 €</strong> en la plataforma,
    con las mismas fechas y condiciones.
    <br><br>
    El titular de un Guest Pass
    y un miembro VIP ven la misma tarifa base.
    <br><br>
    La diferencia es que el Guest Pass
    permite una sola reserva de hasta 2 noches,
    mientras que VIP permite volver a reservar
    y utilizar los demás servicios
    incluidos en la membresía.
  </p>
</div>

<!-- LÍMITES -->

<h3 class="gp-title">
  🔒 2. Los límites del Guest Pass
</h3>

<div class="gp-two">

  <div class="gp-card green">
    <span class="gp-icon">✅</span>
    <h4>¿Qué está permitido?</h4>
    <p>
      ✅ Registrarse gratuitamente.
      <br>
      ✅ Consultar las tarifas hoteleras.
      <br>
      ✅ Comparar precios.
      <br>
      ✅ Realizar una reserva de hotel
      de hasta 2 noches.
    </p>
  </div>

  <div class="gp-card">
    <span class="gp-icon">🚫</span>
    <h4>¿Qué no está incluido?</h4>
    <p>
      ❌ Más de una reserva.
      <br>
      ❌ Estancias de más de 2 noches.
      <br>
      ❌ Reservas de otras categorías de servicios.
      <br>
      ❌ Descuento adicional Turbo.
      <br>
      ❌ Uso de Puntos de Fidelidad.
    </p>
  </div>

</div>

<!-- LÍMITE DE TRES NOCHES -->

<h3 class="gp-title">
  🔓 3. ¿Qué ocurre si busco 3 noches?
</h3>

<p class="gp-intro">
  El límite de 2 noches permite
  al invitado probar el servicio.
  Si desea reservar una estancia más larga,
  puede valorar la posibilidad
  de contratar una membresía de pago.
</p>

<div class="gp-flow">

  <div class="gp-flow-item">
    <b>🔎 Búsqueda de hotel</b>
    <span>
      El invitado busca
      una estancia de 3 noches o más.
    </span>
  </div>

  <div class="gp-arrow">→</div>

  <div class="gp-flow-item">
    <b>🔒 Límite del Guest Pass</b>
    <span>
      La plataforma indica
      que la estancia supera
      el límite gratuito.
    </span>
  </div>

  <div class="gp-arrow">→</div>

  <div class="gp-flow-item">
    <b>💡 Propuesta de upgrade</b>
    <span>
      Se muestra la posibilidad
      de activar VIP
      para desbloquear la reserva.
    </span>
  </div>

</div>

<div class="gp-card gold">
  <span class="gp-pill">🧩 EJEMPLO PRÁCTICO</span>

  <h4>Un fin de semana largo de 3 noches</h4>

  <p>
    Una persona busca un hotel
    para 3 noches.
    El Guest Pass permite reservar
    como máximo 2.
    <br><br>
    La plataforma puede mostrar
    un mensaje con el ahorro potencial
    que podría conseguirse
    activando VIP.
    <br><br>
    Por ejemplo:
    <strong>115 € de ahorro potencial</strong>
    en una búsqueda,
    con la posibilidad de activar VIP
    desde <strong>$19.97 al mes</strong>.
  </p>
</div>

<div class="gp-note">
  <strong>🎯 ¿Por qué es útil?</strong>
  <br>
  El invitado puede comparar
  el precio de la estancia
  y el coste de la membresía
  antes de decidir si suscribirse.
  <br><br>
  El ahorro mostrado depende de la búsqueda:
  no todas las reservas ofrecen
  la misma ventaja.
</div>

<!-- RECOMPENSAS -->

<h3 class="gp-title">
  💰 4. ¿Cómo se obtienen Créditos de Viaje
  o comisiones?
</h3>

<p class="gp-intro">
  Cuando una persona que ha recibido
  un Guest Pass decide activar
  una membresía de pago,
  puede generar una recompensa
  para quien le regaló el pase.
  <br><br>
  El tipo de recompensa depende
  de la función de quien lo envió.
</p>

<div class="gp-two">

  <div class="gp-card green">
    <span class="gp-icon">🧳</span>
    <h4>Si eres cliente de Travel Advantage</h4>
    <p>
      Puedes recibir
      <strong>$20, $40 u $80
      en Créditos de Viaje</strong>,
      según la membresía
      que active la persona invitada.
      <br><br>
      Los créditos se añaden a tu saldo
      y puedes utilizarlos para tus viajes.
    </p>
  </div>

  <div class="gp-card gold">
    <span class="gp-icon">💼</span>
    <h4>Si eres Ambassador</h4>
    <p>
      La conversión puede generar
      una <strong>comisión directa
      de $20, $40 u $80</strong>,
      denominada Member Bonus.
      <br><br>
      Además, se reconoce
      <strong>1 o 6 puntos
      para la calificación de la red</strong>,
      según las reglas
      del plan de compensación.
    </p>
  </div>

</div>

<div class="gp-grid">

  <div class="gp-card green" style="text-align:center">
    <span class="gp-icon">💵</span>
    <div class="gp-number">$20</div>
    <p>Recompensa prevista por conversión</p>
  </div>

  <div class="gp-card green" style="text-align:center">
    <span class="gp-icon">💵</span>
    <div class="gp-number">$40</div>
    <p>Recompensa prevista por conversión</p>
  </div>

  <div class="gp-card green" style="text-align:center">
    <span class="gp-icon">💵</span>
    <div class="gp-number">$80</div>
    <p>Recompensa prevista por conversión</p>
  </div>

</div>

<div class="gp-warning">
  <strong>⚠️ ¿Cuándo se genera la recompensa?</strong>
  <br>
  No basta con enviar un pase
  ni con que la persona cree
  una cuenta gratuita.
  <br><br>
  La recompensa está vinculada
  a la conversión a una membresía de pago,
  con las condiciones previstas por el programa.
  <br><br>
  El importe depende de la membresía elegida.
</div>

<!-- CANTIDADES -->

<h3 class="gp-title">
  🎟️ 5. ¿Cuántos Guest Pass recibo?
</h3>

<div class="gp-comparison">
  <table>
    <thead>
      <tr>
        <th>Membresía</th>
        <th>Al inicio</th>
        <th>Renovaciones</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>VIP mensual</td>
        <td>15 pases</td>
        <td>+3 cada mes</td>
      </tr>
      <tr>
        <td>VIP semestral</td>
        <td>25 pases</td>
        <td>+25 cada 6 meses</td>
      </tr>
      <tr>
        <td>Elite</td>
        <td>50 pases</td>
        <td>+20 cada mes</td>
      </tr>
      <tr>
        <td>Elite Turbo</td>
        <td>1.500 pases</td>
        <td>+20 cada mes</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="gp-two">

  <div class="gp-card green">
    <span class="gp-icon">🏨</span>
    <h4>Bonificación por reserva de hotel</h4>
    <div class="gp-number">+3 pases</div>
    <p>
      Cada reserva de hotel realizada
      por un miembro VIP, Elite o Turbo
      genera automáticamente
      <strong>3 Guest Pass adicionales</strong>.
    </p>
  </div>

  <div class="gp-card purple">
    <span class="gp-icon">🚀</span>
    <h4>Bonificación Turbo</h4>
    <div class="gp-number">1.500 pases</div>
    <p>
      El upgrade Turbo ofrece
      una dotación inicial de 1.500 pases,
      con un valor comercial indicado
      de <strong>$300</strong>.
    </p>
  </div>

</div>

<details>
  <summary>🛒 ¿Puedo comprar más Guest Pass?</summary>
  <div>
    Se contemplan paquetes adicionales
    para actividades y campañas de distribución.
    <br><br>
    Un ejemplo es un paquete de
    <strong>500 Guest Pass por $99</strong>.
    <br><br>
    Es una opción que se puede valorar
    especialmente cuando se prevé
    distribuir muchos pases,
    por ejemplo, a través
    de establecimientos comerciales.
  </div>
</details>

<!-- DISTRIBUCIÓN -->

<h3 class="gp-title">
  📲 6. ¿Cómo regalo un Guest Pass?
</h3>

<div class="gp-grid">

  <div class="gp-card blue">
    <span class="gp-icon">🔗</span>
    <h4>Enlace personal</h4>
    <p>
      Puedes compartir tu enlace de invitación
      mediante WhatsApp, mensajes privados
      u otros canales.
      <br><br>
      El enlace lleva a la página
      de registro del invitado,
      con el video de presentación previsto.
    </p>
  </div>

  <div class="gp-card green">
    <span class="gp-icon">📱</span>
    <h4>Código QR</h4>
    <p>
      Desde la aplicación móvil,
      mediante la función
      <strong>Invitar a un miembro</strong>,
      puedes mostrar un código QR.
      <br><br>
      La persona lo escanea con el teléfono
      y accede al proceso de activación del pase.
    </p>
  </div>

  <div class="gp-card gold">
    <span class="gp-icon">🎫</span>
    <h4>Vale impreso</h4>
    <p>
      Puedes imprimir un pase
      en formato PDF y entregarlo personalmente.
      <br><br>
      Cada vale contiene un código único
      que se puede canjear en el portal
      <strong>guestmember.com</strong>.
    </p>
  </div>

</div>

<div class="gp-note">
  <strong>📌 ¿Cuál es la mejor opción?</strong>
  <br>
  Con amigos y conocidos,
  WhatsApp resulta cómodo porque permite
  acompañar el enlace con un mensaje personal.
  <br><br>
  Para tiendas y establecimientos comerciales,
  los códigos QR y los vales impresos
  facilitan la distribución.
</div>

<!-- ACTIVACIÓN -->

<h3 class="gp-title">
  🔐 7. ¿Cómo se activa el pase?
</h3>

<div class="gp-card">

  <div class="gp-step">
    <div class="gp-step-num">1</div>
    <div class="gp-step-content">
      <b>Recibe el enlace, código QR o vale</b>
      <p>
        La persona abre la página
        de activación asociada al pase.
      </p>
    </div>
  </div>

  <div class="gp-step">
    <div class="gp-step-num">2</div>
    <div class="gp-step-content">
      <b>Introduce los datos solicitados</b>
      <p>
        Completa el registro gratuito
        con su correo electrónico.
        No se requiere tarjeta de crédito.
      </p>
    </div>
  </div>

  <div class="gp-step">
    <div class="gp-step-num">3</div>
    <div class="gp-step-content">
      <b>Verifica el correo electrónico</b>
      <p>
        Si recibe un código OTP,
        lo introduce en la pantalla de confirmación.
      </p>
    </div>
  </div>

  <div class="gp-step">
    <div class="gp-step-num">4</div>
    <div class="gp-step-content">
      <b>Accede a la plataforma</b>
      <p>
        Una vez completado el registro,
        puede explorar las tarifas
        y utilizar su acceso de invitado.
      </p>
    </div>
  </div>

</div>

<div class="gp-warning">
  <strong>🛠️ Problema frecuente con el OTP</strong>
  <br>
  Si el sistema muestra varias casillas
  para introducir el código,
  prueba a copiar el OTP completo
  recibido por correo electrónico
  y pegarlo directamente en la primera casilla.
  <br><br>
  Si no funciona, comprueba
  que el código no haya caducado
  y solicita uno nuevo.
</div>

<!-- MARKETING -->

<h3 class="gp-title">
  🎯 8. Estrategias para distribuir los pases
</h3>

<div class="gp-grid">

  <div class="gp-card blue">
    <span class="gp-icon">🎁</span>
    <h4>Regalo espontáneo</h4>
    <p>
      Regala el pase a personas
      que conoces y a las que les gusta viajar.
      <br><br>
      Preséntalo como una oportunidad gratuita
      para comparar tarifas hoteleras.
    </p>
  </div>

  <div class="gp-card green">
    <span class="gp-icon">✈️</span>
    <h4>Viaje próximo</h4>
    <p>
      Cuando una persona está organizando
      una escapada de fin de semana,
      puedes ofrecerle el Guest Pass
      para consultar las tarifas
      antes de reservar.
    </p>
  </div>

  <div class="gp-card gold">
    <span class="gp-icon">🤝</span>
    <h4>Alternativa a la membresía</h4>
    <p>
      ¿Una persona no quiere activar
      una membresía?
      <br><br>
      Puedes ofrecerle el Guest Pass
      para conocer el servicio gratuitamente,
      sin obligación de compra.
    </p>
  </div>

</div>

<!-- B2B -->

<h3 class="gp-title">
  🏪 9. Guest Pass en establecimientos comerciales
</h3>

<p class="gp-intro">
  Los Guest Pass también pueden utilizarse
  en tiendas y negocios locales
  como iniciativa promocional
  o regalo para sus clientes.
</p>

<div class="gp-two">

  <div class="gp-card gold">
    <span class="gp-icon">💇</span>
    <h4>Peluquerías y centros de estética</h4>
    <p>
      El establecimiento puede regalar
      un Guest Pass a los clientes
      que alcancen un importe determinado.
      <br><br>
      <strong>Ejemplo:</strong>
      gasta 100 € o contrata 3 tratamientos
      y recibe un pase gratuito
      para acceder a las tarifas hoteleras exclusivas.
    </p>
  </div>

  <div class="gp-card blue">
    <span class="gp-icon">🏡</span>
    <h4>Bed & Breakfast y alojamientos turísticos</h4>
    <p>
      Un B&B puede colocar un cartel
      con un código QR en la mesita de noche,
      en recepción o en una zona común.
      <br><br>
      Los huéspedes pueden escanearlo
      y activar gratuitamente su Guest Pass.
    </p>
  </div>

  <div class="gp-card green">
    <span class="gp-icon">🛍️</span>
    <h4>Boutiques y tiendas</h4>
    <p>
      El pase puede entregarse como obsequio
      después de una compra mínima
      o junto con un producto especial.
      <br><br>
      No es necesario reducir directamente
      el precio de los productos.
    </p>
  </div>

  <div class="gp-card purple">
    <span class="gp-icon">🏋️</span>
    <h4>Gimnasios y otros negocios</h4>
    <p>
      Los pases pueden convertirse
      en un regalo para nuevos socios,
      clientes habituales o participantes
      en iniciativas promocionales.
    </p>
  </div>

</div>

<div class="gp-note">
  <strong>💡 Ejemplo de cartel con código QR</strong>
  <br><br>
  <strong>🎁 ¡Un regalo para tu próxima escapada!</strong>
  <br>
  Escanea el código QR y activa gratuitamente
  tu Guest Pass Travel Advantage.
  <br><br>
  Podrás comparar tarifas hoteleras exclusivas
  y reservar una estancia de hasta 2 noches.
  No necesitas tarjeta de crédito
  para activar el pase.
</div>

<!-- EJEMPLO DE CAMPAÑA -->

<h3 class="gp-title">
  📊 10. Ejemplo de campaña con 500 pases
</h3>

<div class="gp-grid">

  <div class="gp-card blue" style="text-align:center">
    <span class="gp-icon">🎟️</span>
    <div class="gp-number">500</div>
    <h4>Guest Pass</h4>
    <p>
      Número de pases comprados para la campaña.
    </p>
  </div>

  <div class="gp-card gold" style="text-align:center">
    <span class="gp-icon">💳</span>
    <div class="gp-number">$99</div>
    <h4>Coste del paquete</h4>
    <p>
      Ejemplo del coste
      de 500 pases adicionales.
    </p>
  </div>

  <div class="gp-card green" style="text-align:center">
    <span class="gp-icon">📈</span>
    <div class="gp-number">1%</div>
    <h4>Conversión hipotética</h4>
    <p>
      5 personas de 500
      activan una membresía.
    </p>
  </div>

</div>

<div class="gp-card green">
  <h4>🧮 Hagamos las cuentas</h4>
  <p>
    Si 5 personas realizan una conversión
    que genera una recompensa de $20 cada una:
    <br><br>
    <strong>5 × $20 = $100</strong>
    <br><br>
    Frente a un coste de compra de $99,
    la recompensa bruta hipotética
    supera el coste en $1.
  </p>
</div>

<div class="gp-warning">
  <strong>⚠️ Cómo interpretar este ejemplo</strong>
  <br>
  Es una simulación matemática,
  no una previsión de ganancias.
  <br><br>
  No incluye otros gastos,
  posibles impuestos,
  pases que no lleguen a utilizarse
  ni condiciones específicas
  para el reconocimiento de las recompensas.
  Las conversiones no están garantizadas.
</div>

<!-- GESTIÓN DE CONTACTOS -->

<h3 class="gp-title">
  🗂️ 11. Cómo gestionar los contactos Guest Pass
</h3>

<p class="gp-intro">
  El Guest Pass también puede ser útil
  para construir con el tiempo
  una red de personas interesadas en los viajes.
  <br><br>
  Cuando se activa un pase,
  el sistema puede enviar
  una notificación por correo electrónico
  y registrar el nombre y el correo
  del contacto en el panel de empresa.
</p>

<div class="gp-flow">

  <div class="gp-flow-item">
    <b>🎟️ Activación</b>
    <span>
      El contacto activa el Guest Pass.
    </span>
  </div>

  <div class="gp-arrow">→</div>

  <div class="gp-flow-item">
    <b>📩 Notificación</b>
    <span>
      Recibes el aviso y encuentras
      el contacto en el panel.
    </span>
  </div>

  <div class="gp-arrow">→</div>

  <div class="gp-flow-item">
    <b>🤝 Ayuda</b>
    <span>
      Ayudas a la persona
      a conocer el servicio.
    </span>
  </div>

  <div class="gp-arrow">→</div>

  <div class="gp-flow-item">
    <b>📅 Seguimiento</b>
    <span>
      Mantienes el contacto
      cuando resulta útil y es deseado.
    </span>
  </div>

</div>

<div class="gp-card">

  <div class="gp-step">
    <div class="gp-step-num">1</div>
    <div class="gp-step-content">
      <b>Bienvenida dentro de 24–48 horas</b>
      <p>
        Comprueba que la persona
        haya completado correctamente
        su registro.
        Ofrécele ayuda para realizar
        las primeras búsquedas.
      </p>
    </div>
  </div>

  <div class="gp-step">
    <div class="gp-step-num">2</div>
    <div class="gp-step-content">
      <b>Comprender sus necesidades</b>
      <p>
        Si la persona está interesada,
        pregúntale qué tipo de viajes organiza,
        qué destinos prefiere
        y si tiene alguna salida prevista.
      </p>
    </div>
  </div>

  <div class="gp-step">
    <div class="gp-step-num">3</div>
    <div class="gp-step-content">
      <b>Seguimiento cada 2–3 meses</b>
      <p>
        Con las personas que desean recibir novedades,
        puedes volver a contactar
        antes de los puentes festivos,
        las vacaciones de verano o Navidad.
      </p>
    </div>
  </div>

  <div class="gp-step">
    <div class="gp-step-num">4</div>
    <div class="gp-step-content">
      <b>Ayuda con un posible upgrade</b>
      <p>
        Si la persona desea reservar más de 2 noches
        y te solicita información,
        podéis comparar el coste de la membresía
        con el ahorro disponible.
      </p>
    </div>
  </div>

</div>

<div class="gp-warning">
  <strong>🔐 Respeta siempre la privacidad</strong>
  <br>
  El registro de un Guest Pass
  no significa automáticamente
  que la persona quiera recibir
  mensajes promocionales periódicos.
  <br><br>
  Utiliza los contactos según
  las autorizaciones disponibles,
  solicita el consentimiento cuando sea necesario
  y respeta siempre la decisión
  de no recibir nuevas comunicaciones.
</div>

<!-- MENSAJES -->

<h3 class="gp-title">
  💬 12. Mensajes listos para enviar
</h3>

<p class="gp-intro">
  La mejor forma de regalar un Guest Pass
  es ofrecerlo con naturalidad,
  permitiendo que la otra persona decida.
  <br><br>
  Aquí tienes tres mensajes
  que puedes personalizar
  según la situación.
</p>

<div class="gp-script">

  <span class="gp-pill">💚 MENSAJE 01</span>
  <h4>El regalo espontáneo</h4>

  <div class="gp-message" id="gp-msg-1">¡Hola, [Nombre]! 👋

Sé que te gusta viajar y hacer alguna escapada de fin de semana.

Tengo unos pases de regalo para acceder a una plataforma privada de viajes con tarifas exclusivas de hoteles.

El pase es gratuito, no requiere tarjeta de crédito y no te obliga a contratar una membresía.

¡Me acordé de ti! 😊

¿Te apetece que te envíe el enlace para activarlo?</div>

  <button class="gp-copy" type="button"
    onclick="navigator.clipboard.writeText(document.getElementById('gp-msg-1').innerText)">
    📋 Copiar mensaje
  </button>

  <details>
    <summary>💡 ¿Cuándo utilizarlo?</summary>
    <div>
      Con amigos y conocidos
      a los que les gusta viajar,
      aunque no tengan
      una salida programada.
    </div>
  </details>

</div>

<div class="gp-script">

  <span class="gp-pill">✈️ MENSAJE 02</span>
  <h4>El viaje próximo</h4>

  <div class="gp-message" id="gp-msg-2">¡Hola, [Nombre]! 😊

¡He visto que estás organizando un viaje a [Destino]!

Tengo un pase gratuito para una plataforma privada de reservas de hoteles.

Te permite comparar tarifas exclusivas y realizar una reserva de hasta 2 noches, sin necesidad de contratar una membresía.

Si quieres, te envío el enlace para que compruebes si encuentras algo interesante para tu viaje. ✈️</div>

  <button class="gp-copy" type="button"
    onclick="navigator.clipboard.writeText(document.getElementById('gp-msg-2').innerText)">
    📋 Copiar mensaje
  </button>

  <details>
    <summary>💡 ¿Cuándo utilizarlo?</summary>
    <div>
      Cuando sabes que una persona
      está organizando una escapada,
      ha publicado una historia
      sobre un viaje o te ha hablado
      de una salida próxima.
    </div>
  </details>

</div>

<div class="gp-script">

  <span class="gp-pill">🤝 MENSAJE 03</span>
  <h4>La prueba y la opinión</h4>

  <div class="gp-message" id="gp-msg-3">¡Hola, [Nombre]! 😊

¿Te puedo pedir un pequeño favor?

Estoy dando a conocer una plataforma privada de viajes y me gustaría saber qué opinas.

Tengo un pase gratuito que permite comparar tarifas de hoteles y realizar una reserva de hasta 2 noches.

¿Te apetecería probarlo y decirme sinceramente si encuentras precios interesantes en comparación con las páginas que utilizas normalmente?

Si quieres, te envío el enlace, ¡sin compromiso! 😊</div>

  <button class="gp-copy" type="button"
    onclick="navigator.clipboard.writeText(document.getElementById('gp-msg-3').innerText)">
    📋 Copiar mensaje
  </button>

  <details>
    <summary>💡 ¿Cuándo utilizarlo?</summary>
    <div>
      Con una persona cuya opinión valoras,
      cuando deseas recibir comentarios sinceros
      sobre las tarifas
      y la experiencia de uso.
    </div>
  </details>

</div>

<!-- COMUNICACIÓN -->

<h3 class="gp-title">
  🗣️ 13. Las 3 reglas para ofrecer correctamente un pase
</h3>

<div class="gp-grid">

  <div class="gp-card green">
    <span class="gp-icon">✋</span>
    <h4>1. Pide permiso primero</h4>
    <p>
      No envíes inmediatamente el enlace
      en el primer mensaje.
      <br><br>
      Explica brevemente de qué se trata
      y pregunta si la persona
      desea recibirlo.
    </p>
  </div>

  <div class="gp-card blue">
    <span class="gp-icon">🔎</span>
    <h4>2. Explica los límites</h4>
    <p>
      Recuerda siempre que el pase
      permite una única reserva de hotel
      de hasta 2 noches.
      <br><br>
      El registro es gratuito,
      pero la estancia tiene un coste.
    </p>
  </div>

  <div class="gp-card gold">
    <span class="gp-icon">🤝</span>
    <h4>3. Ofrece ayuda</h4>
    <p>
      Ayuda a la persona si encuentra dificultades
      con la activación, la verificación OTP
      o la primera búsqueda.
      <br><br>
      No insistas si no está interesada.
    </p>
  </div>

</div>

<!-- EJEMPLOS DE SEGUIMIENTO -->

<h3 class="gp-title">
  📅 14. Ejemplos de mensajes de seguimiento
</h3>

<details>
  <summary>👋 Mensaje de bienvenida</summary>
  <div>
    ¡Hola, [Nombre]! 😊
    <br><br>
    Quería saber si has podido activar
    el Guest Pass y acceder a la plataforma.
    <br><br>
    Si tienes alguna duda
    sobre la búsqueda de hoteles,
    ¡escríbeme cuando quieras!
  </div>
</details>

<details>
  <summary>🌷 Mensaje antes de un puente festivo</summary>
  <div>
    ¡Hola, [Nombre]! 😊
    <br><br>
    Se acerca un puente festivo
    y me he acordado de que habías activado
    el Guest Pass Travel Advantage.
    <br><br>
    Si estás organizando una escapada,
    puedes echar un vistazo
    a las tarifas de hoteles.
  </div>
</details>

<details>
  <summary>🏖️ Mensaje antes de las vacaciones</summary>
  <div>
    ¡Hola, [Nombre]! ☀️
    <br><br>
    ¿Qué tal?
    Quería recordarte que tu Guest Pass
    Travel Advantage sigue activo.
    <br><br>
    Si estás pensando en hacer
    una escapada de fin de semana,
    puedes utilizarlo para comparar
    las tarifas hoteleras.
  </div>
</details>

<details>
  <summary>🏨 Mensaje cuando necesitas más de 2 noches</summary>
  <div>
    ¡Hola, [Nombre]! 😊
    <br><br>
    Con el Guest Pass puedes reservar
    hasta 2 noches.
    <br><br>
    Si quieres alojarte durante más tiempo,
    podemos comparar el ahorro disponible
    con el coste de la membresía VIP.
    <br><br>
    Así podrás decidir
    si realmente te conviene contratarla.
  </div>
</details>

<!-- CUESTIONARIO -->

<h3 class="gp-title">
  🧠 15. Pon a prueba tus conocimientos
</h3>

<div class="gp-quiz">
  <span class="gp-kicker">PREGUNTA 01</span>
  <h4>
    ¿Es necesario introducir una tarjeta de crédito
    para activar un Guest Pass?
  </h4>
  <p>A. Sí</p>
  <p>B. No</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. No.</strong>
      La activación es gratuita
      y no requiere tarjeta de crédito.
    </div>
  </details>
</div>

<div class="gp-quiz">
  <span class="gp-kicker">PREGUNTA 02</span>
  <h4>
    ¿Cuántas noches puedo reservar
    con un Guest Pass?
  </h4>
  <p>A. Máximo 2 noches</p>
  <p>B. Máximo 7 noches</p>
  <p>C. Sin límites</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>A.</strong>
      Una única reserva de hotel
      de hasta 2 noches.
    </div>
  </details>
</div>

<div class="gp-quiz">
  <span class="gp-kicker">PREGUNTA 03</span>
  <h4>
    ¿Un cliente VIP puede recibir Créditos de Viaje
    al regalar Guest Pass?
  </h4>
  <p>A. No, solamente los Ambassadors</p>
  <p>B. Sí, cuando se produce una conversión elegible</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Puede recibir $20, $40 u $80
      en Créditos de Viaje,
      según la membresía contratada.
    </div>
  </details>
</div>

<div class="gp-quiz">
  <span class="gp-kicker">PREGUNTA 04</span>
  <h4>
    ¿Cuántos Guest Pass adicionales
    genera una reserva de hotel de un miembro?
  </h4>
  <p>A. 1</p>
  <p>B. 3</p>
  <p>C. 10</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. 3 Guest Pass.</strong>
    </div>
  </details>
</div>

<div class="gp-quiz">
  <span class="gp-kicker">PREGUNTA 05</span>
  <h4>
    ¿Qué membresía ofrece
    1.500 Guest Pass iniciales?
  </h4>
  <p>A. VIP</p>
  <p>B. Elite</p>
  <p>C. Turbo</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>C. Turbo.</strong>
      Incluye 1.500 pases iniciales
      y 20 pases cada mes.
    </div>
  </details>
</div>

<div class="gp-quiz">
  <span class="gp-kicker">PREGUNTA 06</span>
  <h4>
    ¿Basta con enviar un Guest Pass
    para recibir una comisión?
  </h4>
  <p>A. Sí</p>
  <p>B. No, es necesaria una conversión elegible</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      La recompensa está vinculada
      a la activación de una membresía de pago.
    </div>
  </details>
</div>

<div class="gp-quiz">
  <span class="gp-kicker">PREGUNTA 07</span>
  <h4>
    ¿Un Guest Pass permite utilizar
    el descuento adicional Turbo?
  </h4>
  <p>A. Sí</p>
  <p>B. No</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      El invitado accede a las tarifas hoteleras
      de los niveles VIP y Elite,
      pero no recibe el descuento adicional Turbo.
    </div>
  </details>
</div>

<!-- RESUMEN -->

<h3 class="gp-title">
  🎯 El concepto que debes recordar
</h3>

<div class="gp-summary">
  <h4>🎁 El Guest Pass es un regalo útil</h4>
  <p>
    Permite a una persona conocer
    Travel Advantage gratuitamente,
    sin tarjeta de crédito
    y sin obligación de contratar
    una membresía.
    <br><br>
    El invitado puede reservar
    una estancia de hotel
    de hasta 2 noches.
    <br><br>
    Si posteriormente elige
    una membresía de pago,
    puede generar Créditos de Viaje
    para un cliente o comisiones
    para un Ambassador.
    <br><br>
    <strong>
      La mejor manera de distribuirlo es sencilla:
      ofrecer una ventaja real,
      explicar claramente los límites
      y dejar que la persona decida libremente.
    </strong>
  </p>
</div>

</div>
</section>
`);
