
window.registraSezione("garanzie", `
<section class="section" id="garanzie" data-group="viaggi">

<style>
#garanzie .gz-title{color:#09243d;font-size:24px;margin:35px 0 16px}
#garanzie .gz-intro{color:#536d7d;font-size:15px;line-height:1.8;margin:12px 0 22px}
#garanzie .gz-kicker{display:inline-block;background:#e8f8f6;color:#087f8b;border-radius:25px;padding:7px 13px;font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}
#garanzie .gz-hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);align-items:center;gap:24px;margin:0 0 30px}
#garanzie .gz-hero .gz-title{margin:15px 0}
#garanzie .gz-hero-art{background:linear-gradient(145deg,#092c4e,#117f9a);border-radius:22px;padding:27px 19px;text-align:center;color:white;overflow:hidden}
#garanzie .gz-shield{display:flex;justify-content:center;align-items:center;width:108px;height:108px;background:#ffffff20;border:2px solid #ffffff55;border-radius:50%;margin:0 auto 18px;font-size:58px}
#garanzie .gz-hero-art h4{color:white;font-size:22px;margin:10px 0}
#garanzie .gz-hero-art p{color:#e1f4f7;font-size:13px;line-height:1.75}
#garanzie .gz-hero-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:19px}
#garanzie .gz-hero-stats div{background:#ffffff1d;border:1px solid #ffffff35;border-radius:12px;padding:13px 7px}
#garanzie .gz-hero-stats b{display:block;color:#fff2b7;font-size:21px}
#garanzie .gz-hero-stats span{display:block;color:#e5f7fa;font-size:11px;margin-top:6px}
#garanzie .gz-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin:20px 0}
#garanzie .gz-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:20px 0}
#garanzie .gz-card{min-width:0;border:1px solid #dfeaf0;background:#f4f9fc;border-radius:18px;padding:22px}
#garanzie .gz-card.blue{background:#eef7ff;border-color:#cfe6fa}
#garanzie .gz-card.green{background:#effaf5;border-color:#d2ece0}
#garanzie .gz-card.gold{background:#fff8e8;border-color:#f1e3bd}
#garanzie .gz-card.purple{background:#f6f0ff;border-color:#e4d8fa}
#garanzie .gz-card h4{font-size:18px;color:#153953;margin:10px 0}
#garanzie .gz-card p{color:#536d7d;font-size:13px;line-height:1.8;margin:8px 0}
#garanzie .gz-icon{display:block;font-size:30px;margin-bottom:9px}
#garanzie .gz-number{display:block;font-size:32px;line-height:1.2;font-weight:850;color:#087f95;margin:9px 0}
#garanzie .gz-number small{font-size:12px;font-weight:600;color:#708695}
#garanzie .gz-pill{display:inline-block;background:#ffffffc9;padding:6px 11px;border-radius:25px;color:#31566b;font-size:11px;font-weight:800}
#garanzie .gz-note{background:#eaf8f5;border-left:4px solid #19a998;border-radius:11px;padding:18px;margin:20px 0;color:#315b57;font-size:13px;line-height:1.8}
#garanzie .gz-warning{background:#fff8e9;border-left:4px solid #d5a545;border-radius:11px;padding:18px;margin:20px 0;color:#745d32;font-size:13px;line-height:1.8}
#garanzie .gz-danger{background:#fff0f0;border-left:4px solid #d85b5b;border-radius:11px;padding:18px;margin:20px 0;color:#873c3c;font-size:13px;line-height:1.8}
#garanzie .gz-flow{display:flex;align-items:stretch;gap:9px;margin:23px 0}
#garanzie .gz-flow-item{flex:1;min-width:0;text-align:center;border:1px solid #d4e9ef;border-radius:14px;padding:17px 11px;background:#edf8fa}
#garanzie .gz-flow-item b{display:block;font-size:14px;color:#164b67;margin-bottom:8px}
#garanzie .gz-flow-item span{color:#536d7d;font-size:12px;line-height:1.7}
#garanzie .gz-arrow{color:#1299a6;font-size:23px;font-weight:800;align-self:center}
#garanzie .gz-step{display:flex;align-items:flex-start;gap:15px;padding:17px 0;border-bottom:1px solid #e1eaf0}
#garanzie .gz-step:last-child{border-bottom:0}
#garanzie .gz-step-num{width:36px;height:36px;min-width:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#0d7e95;color:white;font-weight:800}
#garanzie .gz-step-content{flex:1;min-width:0}
#garanzie .gz-step-content b{color:#153a54;font-size:15px}
#garanzie .gz-step-content p{font-size:13px;line-height:1.8;color:#536d7d;margin:7px 0}
#garanzie .gz-table-wrap{overflow-x:auto;border:1px solid #dce8ef;border-radius:15px;margin:23px 0}
#garanzie .gz-table{min-width:550px;width:100%;border-collapse:collapse}
#garanzie .gz-table th{background:#123650;color:white;font-size:13px;padding:15px 12px;text-align:left}
#garanzie .gz-table td{font-size:12px;line-height:1.75;padding:14px 12px;color:#36586e;border-bottom:1px solid #e2eaf0}
#garanzie .gz-table td:first-child{font-weight:750;color:#153a54}
#garanzie .gz-table tr:nth-child(even) td{background:#f4f8fb}
#garanzie .gz-table tr:last-child td{border-bottom:0}
#garanzie .gz-price-box{background:#f5f9fc;border:1px solid #dce8ef;border-radius:19px;padding:23px;margin:20px 0}
#garanzie .gz-price-row{display:flex;justify-content:space-between;align-items:flex-start;gap:15px;padding:14px 0;border-bottom:1px dashed #d6e4eb;color:#48677a;font-size:14px}
#garanzie .gz-price-row b{color:#153a54;text-align:right}
#garanzie .gz-price-total{background:linear-gradient(135deg,#0d7d83,#1da38f);border-radius:14px;color:white;display:flex;align-items:center;justify-content:space-between;gap:15px;padding:19px;margin-top:17px}
#garanzie .gz-price-total strong{color:white;font-size:29px}
#garanzie .gz-checklist{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:20px 0}
#garanzie .gz-check{background:#effaf5;border:1px solid #d2ecdf;border-radius:13px;padding:15px;font-size:13px;line-height:1.6;color:#315b57}
#garanzie .gz-check strong{display:block;margin-bottom:6px;color:#175947}
#garanzie .gz-contact{background:#f4f9fc;border:1px solid #dce8ef;border-radius:14px;padding:17px;margin:10px 0}
#garanzie .gz-contact b{display:block;font-size:15px;color:#153a54;margin-bottom:6px}
#garanzie .gz-contact p{color:#536d7d;font-size:13px;line-height:1.7;margin:5px 0}
#garanzie .gz-contact a{overflow-wrap:anywhere;color:#087f95;font-weight:750}
#garanzie .gz-quiz{background:#f6f0ff;border:1px solid #e7dafb;border-radius:17px;padding:22px;margin:18px 0}
#garanzie .gz-quiz h4{color:#253453;font-size:17px;margin:10px 0}
#garanzie .gz-quiz p{color:#5c637e;font-size:13px;line-height:1.8;margin:6px 0}
#garanzie .gz-quiz details{background:white;padding:12px;border-radius:12px;margin-top:13px}
#garanzie .gz-summary{background:linear-gradient(135deg,#0c3557,#117d91);color:white;border-radius:18px;padding:25px;margin:24px 0}
#garanzie .gz-summary h4{color:white;font-size:21px;margin:0 0 12px}
#garanzie .gz-summary p{color:#e0f5f6;font-size:14px;line-height:1.85}
@media(max-width:850px){#garanzie .gz-grid{grid-template-columns:1fr}}
@media(max-width:700px){#garanzie .gz-hero,#garanzie .gz-two,#garanzie .gz-checklist{grid-template-columns:1fr}#garanzie .gz-flow{flex-direction:column}#garanzie .gz-arrow{transform:rotate(90deg)}}
@media(max-width:600px){#garanzie .gz-title{font-size:21px}#garanzie .gz-price-total strong{font-size:23px}}
</style>

<div class="section-head">
  <span class="kicker">Capítulo 07 · Viaja con tranquilidad</span>
  <h2>Garantías y reembolsos</h2>
  <p>
    Todo lo que necesitas saber sobre los reembolsos
    de las membresías, la garantía del mejor precio,
    las cancelaciones y la asistencia de Travel Advantage.
  </p>
</div>

<div class="section-body">

<!-- INTRODUCCIÓN -->

<div class="gz-hero">
  <div>
    <span class="gz-kicker">Empecemos por lo básico</span>
    <h3 class="gz-title">🛡️ ¿Qué garantías tienes a tu disposición?</h3>
    <p class="gz-intro">
      Travel Advantage y MWR Life contemplan diferentes
      protecciones para quienes utilizan la plataforma
      y para quienes desarrollan la actividad como Ambassador.
      <br><br>
      Algunas garantías están relacionadas con las membresías;
      otras, con las reservas, los pagos o los servicios de viaje.
    </p>
    <div class="gz-note">
      <strong>💡 Tres aspectos fundamentales</strong>
      <br>✅ Reembolso inicial dentro de los 14 días.
      <br>✅ Garantía del 150 % sobre el mejor precio hotelero.
      <br>✅ Asistencia durante las reservas y los viajes.
    </div>
  </div>

  <div class="gz-hero-art">
    <div class="gz-shield">🛡️</div>
    <h4>Viaja con más tranquilidad</h4>
    <p>
      Conoce tus derechos, comprueba las condiciones
      y sabe a quién acudir cuando necesites ayuda.
    </p>
    <div class="gz-hero-stats">
      <div><b>14</b><span>Días para desistir</span></div>
      <div><b>150%</b><span>Garantía hotelera</span></div>
      <div><b>24/7</b><span>Asistencia</span></div>
    </div>
  </div>
</div>

<!-- 1. REEMBOLSO INICIAL -->

<h3 class="gz-title">
  💳 1. Garantía de reembolso dentro de los 14 días
</h3>

<div class="gz-grid">
  <div class="gz-card green">
    <span class="gz-icon">✅</span>
    <span class="gz-number">100%</span>
    <h4>Reembolso inicial</h4>
    <p>
      Se contempla el reembolso íntegro del importe
      inicial elegible si solicitas el desistimiento
      dentro de los <strong>14 días naturales</strong>
      posteriores a la inscripción o al primer pago.
    </p>
  </div>

  <div class="gz-card blue">
    <span class="gz-icon">📅</span>
    <span class="gz-number">14 días</span>
    <h4>Plazo para solicitarlo</h4>
    <p>
      Dispones de 14 días naturales para enviar
      la solicitud de desistimiento.
      <br><br>
      No son 14 días laborables.
    </p>
  </div>

  <div class="gz-card gold">
    <span class="gz-icon">↩️</span>
    <span class="gz-number">
      10 <small>días laborables</small>
    </span>
    <h4>Plazo de reembolso</h4>
    <p>
      El reembolso se realiza dentro de los
      10 días laborables, según las condiciones
      del procedimiento de desistimiento.
    </p>
  </div>
</div>

<div class="gz-two">
  <div class="gz-card blue">
    <span class="gz-icon">✈️</span>
    <h4>Membresía Travel Advantage</h4>
    <p>
      La garantía inicial se aplica a las membresías
      <strong>VIP, Elite y Turbo</strong>,
      según las condiciones de activación.
    </p>
  </div>

  <div class="gz-card purple">
    <span class="gz-icon">💼</span>
    <h4>Licencia Ambassador MWR Life</h4>
    <p>
      La cuota inicial para convertirse en
      <strong>Lifestyle Ambassador</strong>
      también está incluida en la garantía
      de desistimiento de 14 días.
    </p>
  </div>
</div>

<h3 class="gz-title">📧 Cómo solicitar el reembolso inicial</h3>

<div class="gz-flow">
  <div class="gz-flow-item">
    <b>📅 Comprueba la fecha</b>
    <span>Verifica que estás dentro de los 14 días desde la activación.</span>
  </div>
  <div class="gz-arrow">→</div>
  <div class="gz-flow-item">
    <b>📧 Envía un correo</b>
    <span>Escribe a soporte para solicitar el desistimiento.</span>
  </div>
  <div class="gz-arrow">→</div>
  <div class="gz-flow-item">
    <b>✅ Espera la gestión</b>
    <span>La solicitud será revisada y tramitada.</span>
  </div>
  <div class="gz-arrow">→</div>
  <div class="gz-flow-item">
    <b>↩️ Reembolso</b>
    <span>Se procesa según los plazos previstos.</span>
  </div>
</div>

<div class="gz-contact">
  <b>📧 Correo para solicitar el desistimiento</b>
  <p>
    <a href="mailto:support@mwrlife.com">
      support@mwrlife.com
    </a>
  </p>
</div>

<div class="gz-card">
  <h4>📝 Ejemplo de correo para solicitar el desistimiento</h4>

  <div style="background:white;border:1px solid #dce8ef;border-radius:12px;padding:18px;color:#36586e;font-size:13px;line-height:1.85">
    <strong>Asunto:</strong>
    Solicitud de desistimiento dentro de los 14 días
    <br><br>

    Buenos días:
    <br><br>

    Deseo ejercer mi derecho de desistimiento
    en relación con mi inscripción
    y solicitar el reembolso del importe abonado.
    <br><br>

    Nombre y apellidos: [Nombre]
    <br>
    Correo electrónico de la cuenta: [Email]
    <br>
    Tipo de inscripción: [Membresía / Ambassador]
    <br>
    Fecha de activación: [Fecha]
    <br><br>

    Les agradecería que confirmaran
    la recepción de mi solicitud
    y el inicio del procedimiento de reembolso.
    <br><br>

    Muchas gracias.
  </div>
</div>

<!-- 2. CANCELACIÓN DE MEMBRESÍAS -->

<h3 class="gz-title">
  🔄 2. ¿Puedo cancelar la membresía cuando quiera?
</h3>

<div class="gz-two">
  <div class="gz-card green">
    <span class="gz-icon">✅</span>
    <h4>Sin compromiso de permanencia</h4>
    <p>
      Después de los primeros 14 días,
      puedes solicitar la suspensión
      o cancelación de la membresía
      o de la licencia Ambassador
      a través de soporte,
      según las condiciones aplicables.
    </p>
  </div>

  <div class="gz-card gold">
    <span class="gz-icon">💳</span>
    <h4>Mensualidades ya utilizadas</h4>
    <p>
      Las cuotas correspondientes a períodos
      ya disfrutados no se reembolsan
      por el simple hecho de decidir
      interrumpir la suscripción.
    </p>
  </div>
</div>

<div class="gz-warning">
  <strong>📌 Antes de interrumpir una membresía</strong>
  <br>
  Comprueba los Puntos de Fidelidad acumulados,
  los Créditos de Viaje disponibles
  y las futuras reservas.
  <br><br>
  Cancelar la membresía no es lo mismo
  que cancelar una reserva de hotel.
</div>

<!-- 3. MEJOR PRECIO -->

<h3 class="gz-title">
  🏆 3. Garantía del 150 % sobre el mejor precio
</h3>

<div class="gz-card gold">
  <span class="gz-pill">🏨 EXCLUSIVA PARA RESERVAS DE HOTEL</span>
  <span class="gz-number">150%</span>
  <h4>¿Encuentras el mismo hotel a un precio inferior?</h4>
  <p>
    Si dentro de las <strong>24 horas posteriores
    a la reserva</strong> encuentras la misma habitación
    a un precio más bajo en una plataforma pública,
    puedes solicitar la Garantía del Mejor Precio.
    <br><br>
    Si la solicitud cumple todos los requisitos,
    se reconoce el <strong>150 % de la diferencia</strong>
    en forma de <strong>Créditos de Viaje</strong>.
  </p>
</div>

<h3 class="gz-title">
  🧮 Ejemplo práctico de la garantía
</h3>

<div class="gz-price-box">
  <span class="gz-pill">EJEMPLO DE COMPARACIÓN HOTELERA</span>

  <div class="gz-price-row">
    <span>🏨 Precio Travel Advantage</span>
    <b>500 €</b>
  </div>

  <div class="gz-price-row">
    <span>🔎 Misma habitación en un portal público</span>
    <b>450 €</b>
  </div>

  <div class="gz-price-row">
    <span>💰 Diferencia de precio</span>
    <b>50 €</b>
  </div>

  <div class="gz-price-row">
    <span>🎁 Bonificación del 50 % sobre la diferencia</span>
    <b>25 €</b>
  </div>

  <div class="gz-price-total">
    <span>🏆 Valor total del 150 %</span>
    <strong>75 €</strong>
  </div>
</div>

<div class="gz-note">
  <strong>💡 ¿Cómo se reconoce el beneficio?</strong>
  <br>
  Se acredita en forma de Créditos de Viaje,
  no como dinero en tu cuenta bancaria.
  <br><br>
  El ejemplo está expresado en euros por simplicidad.
  El procedimiento oficial de comparación
  exige configurar los precios en
  <strong>dólares estadounidenses</strong>.
</div>

<!-- 4. REQUISITOS -->

<h3 class="gz-title">
  📋 4. Todos los requisitos de la garantía del 150 %
</h3>

<p class="gz-intro">
  Para presentar una solicitud válida
  no basta con encontrar un hotel
  a un precio más bajo.
  Debes cumplir todas las condiciones
  de la comparación.
</p>

<div class="gz-checklist">
  <div class="gz-check">
    <strong>✅ Dentro de las 24 horas</strong>
    Envía la reclamación dentro de las 24 horas posteriores a la reserva.
  </div>

  <div class="gz-check">
    <strong>✅ Desde un ordenador</strong>
    Realiza la comprobación desde un PC o equipo de escritorio, no desde un teléfono móvil.
  </div>

  <div class="gz-check">
    <strong>✅ Precios en dólares estadounidenses</strong>
    Configura la moneda en USD ($) para comparar.
  </div>

  <div class="gz-check">
    <strong>✅ Mismo hotel</strong>
    El establecimiento debe ser exactamente el mismo.
  </div>

  <div class="gz-check">
    <strong>✅ Mismas fechas</strong>
    Las fechas de entrada y salida deben coincidir.
  </div>

  <div class="gz-check">
    <strong>✅ Mismos huéspedes</strong>
    El número de adultos y niños debe ser idéntico.
  </div>

  <div class="gz-check">
    <strong>✅ Misma habitación</strong>
    Deben coincidir el tipo de habitación y la ocupación.
  </div>

  <div class="gz-check">
    <strong>✅ Mismo régimen y condiciones</strong>
    Desayuno, comidas, servicios incluidos y condiciones equivalentes.
  </div>

  <div class="gz-check">
    <strong>✅ Tarifa pública</strong>
    La tarifa competidora debe ser accesible públicamente.
  </div>

  <div class="gz-check">
    <strong>✅ Sin puntos ni créditos aplicados</strong>
    No deben haberse utilizado Puntos de Fidelidad ni Créditos de Viaje en la reserva de Travel Advantage.
  </div>
</div>

<h3 class="gz-title">
  🚫 ¿Qué comparaciones NO son válidas?
</h3>

<div class="gz-grid">
  <div class="gz-card">
    <span class="gz-icon">🏷️</span>
    <h4>Códigos de descuento personales</h4>
    <p>
      No se aceptan tarifas obtenidas mediante
      cupones privados o códigos de descuento personales.
    </p>
  </div>

  <div class="gz-card">
    <span class="gz-icon">⭐</span>
    <h4>Programas de fidelización privados</h4>
    <p>
      Se excluyen las tarifas reservadas
      a programas como Genius de Booking.
    </p>
  </div>

  <div class="gz-card">
    <span class="gz-icon">👥</span>
    <h4>Tarifas para grupos</h4>
    <p>
      No se aceptan ofertas reservadas
      a grupos o categorías especiales de clientes.
    </p>
  </div>

  <div class="gz-card">
    <span class="gz-icon">🏨</span>
    <h4>Página web del propio hotel</h4>
    <p>
      La comparación con la web oficial
      del hotel no está incluida
      entre los portales competidores admitidos.
    </p>
  </div>

  <div class="gz-card">
    <span class="gz-icon">💵</span>
    <h4>Reservas con puntos o créditos</h4>
    <p>
      Si ya aplicaste Puntos de Fidelidad
      o Créditos de Viaje a la reserva,
      la solicitud no es elegible.
    </p>
  </div>

  <div class="gz-card">
    <span class="gz-icon">📅</span>
    <h4>Condiciones diferentes</h4>
    <p>
      Una habitación, unas fechas
      o un régimen distinto impiden
      una comparación equivalente.
    </p>
  </div>
</div>

<!-- 5. PROCEDIMIENTO -->

<h3 class="gz-title">
  🚀 5. Cómo solicitar el reembolso del 150 %
</h3>

<div class="gz-card">

  <div class="gz-step">
    <div class="gz-step-num">1</div>
    <div class="gz-step-content">
      <b>Accede a tu cuenta</b>
      <p>
        Entra en Travel Advantage dentro
        de las 24 horas posteriores
        a la reserva del hotel.
      </p>
    </div>
  </div>

  <div class="gz-step">
    <div class="gz-step-num">2</div>
    <div class="gz-step-content">
      <b>Abre la reserva correspondiente</b>
      <p>
        Busca en los detalles de la reserva
        la opción «Garantía del mejor precio»
        o «Envía tu reclamación».
      </p>
    </div>
  </div>

  <div class="gz-step">
    <div class="gz-step-num">3</div>
    <div class="gz-step-content">
      <b>Prepara la comparación</b>
      <p>
        Desde el ordenador, configura la moneda
        en dólares estadounidenses.
        <br><br>
        Verifica que la habitación
        y todas las condiciones sean idénticas.
      </p>
    </div>
  </div>

  <div class="gz-step">
    <div class="gz-step-num">4</div>
    <div class="gz-step-content">
      <b>Completa la solicitud</b>
      <p>
        Selecciona la reserva
        e introduce la URL directa
        de la oferta pública
        encontrada a un precio inferior.
      </p>
    </div>
  </div>

  <div class="gz-step">
    <div class="gz-step-num">5</div>
    <div class="gz-step-content">
      <b>Envía la solicitud dentro de las 24 horas</b>
      <p>
        Comprueba los datos
        y envía la reclamación antes de que termine el plazo.
      </p>
    </div>
  </div>

  <div class="gz-step">
    <div class="gz-step-num">6</div>
    <div class="gz-step-content">
      <b>Espera la verificación</b>
      <p>
        Soporte revisa la solicitud
        y comprueba que las condiciones coinciden.
        <br><br>
        Si se aprueba, se acredita el valor
        del 150 % de la diferencia
        en Créditos de Viaje.
      </p>
    </div>
  </div>

</div>

<div class="gz-warning">
  <strong>⚠️ Antes de enviar la reclamación</strong>
  <br>
  Comprueba especialmente los cuatro errores más frecuentes:
  <br><br>
  ❌ Realizar la comparación desde un teléfono móvil.
  <br>
  ❌ Mostrar los precios en euros en lugar de dólares estadounidenses.
  <br>
  ❌ Utilizar una tarifa reservada a usuarios registrados o a programas de fidelización.
  <br>
  ❌ Haber aplicado Puntos de Fidelidad o Créditos de Viaje a la reserva.
</div>

<!-- 6. CANCELACIONES -->

<h3 class="gz-title">
  🏨 6. Cancelación de reservas
</h3>

<div class="gz-two">
  <div class="gz-card green">
    <span class="gz-icon">✅</span>
    <h4>Habitación con cancelación gratuita</h4>
    <p>
      Algunas ofertas de hoteles permiten cancelar
      sin penalización hasta una fecha determinada.
      <br><br>
      El plazo aparece en las condiciones
      de la habitación.
      <br><br>
      Si cancelas dentro del plazo,
      el reembolso se realizará
      según las condiciones de la reserva.
    </p>
  </div>

  <div class="gz-card gold">
    <span class="gz-icon">🔒</span>
    <h4>Habitación no reembolsable</h4>
    <p>
      Algunas tarifas no permiten reembolsos
      en caso de cancelación.
      <br><br>
      Antes de confirmar, comprueba siempre
      la política de cancelación
      y la posibilidad de añadir una protección.
    </p>
  </div>
</div>

<div class="gz-note">
  <strong>📌 ¿Dónde puedo comprobar las condiciones?</strong>
  <br>
  En la ficha de la habitación
  y en el resumen de la reserva.
  <br><br>
  Revisa especialmente la fecha límite,
  la posible penalización y las condiciones
  aplicables después de ese plazo.
</div>

<!-- 7. SEGURO -->

<h3 class="gz-title">
  🩺 7. Seguro de la reserva
</h3>

<div class="gz-card blue">
  <span class="gz-icon">🛡️</span>
  <h4>Protección opcional frente a determinados imprevistos</h4>
  <p>
    Durante el proceso de pago puedes valorar
    añadir una cobertura de seguro
    para proteger tu reserva.
    <br><br>
    La cobertura puede permitir
    el reembolso de determinadas tarifas
    inicialmente no reembolsables,
    cuando la cancelación se debe
    a circunstancias cubiertas por la póliza.
  </p>
</div>

<div class="gz-warning">
  <strong>⚠️ Qué debes comprobar antes de contratarla</strong>
  <br>
  Revisa los acontecimientos cubiertos,
  las exclusiones, los posibles períodos de carencia,
  las franquicias, los límites máximos
  y el procedimiento para solicitar una indemnización.
  <br><br>
  Tener un seguro no significa automáticamente
  recibir un reembolso por cualquier motivo.
</div>

<!-- 8. PENDIENTE -->

<h3 class="gz-title">
  ⏳ 8. Reserva de hotel «Pendiente»
</h3>

<p class="gz-intro">
  En algunos casos, la habitación seleccionada
  no se confirma inmediatamente.
  <br><br>
  Puede ocurrir cuando la disponibilidad
  mostrada por el proveedor no está
  perfectamente sincronizada
  con el inventario real.
</p>

<div class="gz-flow">
  <div class="gz-flow-item">
    <b>🏨 Reservas la habitación</b>
    <span>El sistema inicia la confirmación de disponibilidad.</span>
  </div>
  <div class="gz-arrow">→</div>
  <div class="gz-flow-item">
    <b>⏳ Pendiente</b>
    <span>Se busca disponibilidad con otros proveedores.</span>
  </div>
  <div class="gz-arrow">→</div>
  <div class="gz-flow-item">
    <b>⏱️ 30 minutos</b>
    <span>El sistema continúa la búsqueda durante el período previsto.</span>
  </div>
  <div class="gz-arrow">→</div>
  <div class="gz-flow-item">
    <b>✅ o ↩️</b>
    <span>Confirmación o cancelación de la transacción.</span>
  </div>
</div>

<div class="gz-two">
  <div class="gz-card green">
    <span class="gz-icon">✅</span>
    <h4>Habitación encontrada</h4>
    <p>
      Si se encuentra disponibilidad adecuada,
      la reserva se confirma.
    </p>
  </div>

  <div class="gz-card gold">
    <span class="gz-icon">↩️</span>
    <h4>Habitación no encontrada</h4>
    <p>
      Si el sistema no consigue confirmarla,
      la operación se cancela
      y se inicia el reembolso
      a la tarjeta utilizada.
    </p>
  </div>
</div>

<div class="gz-note">
  <strong>💳 ¿Cuánto tarda en aparecer el reembolso?</strong>
  <br>
  La cancelación y el proceso de reembolso
  pueden iniciarse inmediatamente.
  <br><br>
  La aparición del importe en la tarjeta
  depende de los plazos técnicos
  del banco o de la red de pagos.
</div>

<!-- 9. REGISTROS Y PROTECCIONES -->

<h3 class="gz-title">
  🌍 9. Registros y protecciones en el sector turístico
</h3>

<p class="gz-intro">
  Travel Advantage opera en el sector turístico
  a través de una estructura que incluye
  referencias profesionales, registros
  y coberturas relacionados con su actividad.
</p>

<div class="gz-grid">
  <div class="gz-card blue">
    <span class="gz-icon">🌐</span>
    <h4>ETOA</h4>
    <p>
      European Tourism Association:
      asociación profesional
      del turismo europeo.
    </p>
  </div>

  <div class="gz-card green">
    <span class="gz-icon">🇫🇷</span>
    <h4>ATOUT France</h4>
    <p>
      Organismo francés que, entre otras funciones,
      gestiona el registro de operadores
      del sector turístico.
    </p>
  </div>

  <div class="gz-card blue">
    <span class="gz-icon">✈️</span>
    <h4>IATA-TIDS</h4>
    <p>
      Sistema internacional de identificación
      de operadores e intermediarios
      del sector de los viajes.
    </p>
  </div>

  <div class="gz-card gold">
    <span class="gz-icon">🔐</span>
    <h4>Fondo de garantía Allianz</h4>
    <p>
      Cobertura relacionada con las protecciones
      previstas para la actividad turística,
      con referencia a la responsabilidad civil
      y a las garantías aplicables a los viajeros.
      <br><br>
      La protección efectiva, los acontecimientos
      cubiertos y los procedimientos de reembolso
      o asistencia dependen de la garantía
      y del contrato correspondiente.
    </p>
  </div>
</div>

<!-- 10. PUNTOS Y CRÉDITOS -->

<h3 class="gz-title">
  ⭐ 10. ¿Qué ocurre con los puntos y créditos
  si interrumpo la membresía?
</h3>

<div class="gz-two">
  <div class="gz-card green">
    <span class="gz-icon">💵</span>
    <h4>Créditos de Viaje</h4>
    <p>
      Los Créditos de Viaje son el cashback
      acumulado en la cuenta.
      <br><br>
      <strong>No tienen fecha de caducidad</strong>
      y permanecen registrados
      en el saldo del perfil.
      <br><br>
      Las formas de utilizarlos dependen
      de los accesos disponibles en la cuenta.
    </p>
  </div>

  <div class="gz-card gold">
    <span class="gz-icon">⭐</span>
    <h4>Puntos de Fidelidad</h4>
    <p>
      Los Puntos de Fidelidad
      están vinculados a la membresía.
      <br><br>
      No pueden convertirse en efectivo
      y están sujetos a reglas
      de mantenimiento, suspensión y pérdida.
    </p>
  </div>
</div>

<div class="gz-grid">
  <div class="gz-card">
    <span class="gz-icon">🔒</span>
    <h4>Pago fallido</h4>
    <p>
      Cuando una renovación no se completa,
      los Puntos de Fidelidad
      se congelan durante la suspensión
      de la cuenta.
    </p>
  </div>

  <div class="gz-card gold">
    <span class="gz-icon">⏳</span>
    <span class="gz-number">180 <small>días</small></span>
    <h4>Suspensión prolongada</h4>
    <p>
      Si el impago o la suspensión
      supera los 180 días,
      la membresía se cancela
      y los Puntos de Fidelidad
      acumulados se eliminan del saldo.
    </p>
  </div>

  <div class="gz-card">
    <span class="gz-icon">⬇️</span>
    <h4>Downgrade</h4>
    <p>
      Al pasar de Elite a un nivel inferior,
      como VIP, se pierden
      los Puntos de Fidelidad
      desbloqueados y acumulados.
    </p>
  </div>
</div>

<div class="gz-danger">
  <strong>🚨 Atención a los puntos Life Experience</strong>
  <br>
  Si utilizas Puntos de Fidelidad
  para reservar una Life Experience
  y posteriormente cancelas
  voluntariamente la reserva,
  los puntos canjeados
  <strong>no se reembolsan</strong>.
</div>

<div class="gz-warning">
  <strong>📌 Antes de cancelar o cambiar a un plan inferior</strong>
  <br>
  Comprueba el saldo de puntos,
  las reservas realizadas,
  las condiciones de cancelación
  y las consecuencias para tu membresía.
</div>

<!-- 11. ATENCIÓN AL CLIENTE -->

<h3 class="gz-title">
  📞 11. Atención al cliente las 24 horas
</h3>

<div class="gz-card green" style="text-align:center">
  <span class="gz-icon">🌍</span>
  <span class="gz-number">24/7</span>
  <h4>Asistencia multilingüe</h4>
  <p>
    Servicio de asistencia disponible
    las 24 horas del día,
    los 7 días de la semana,
    durante todo el año.
  </p>
</div>

<div class="gz-grid">
  <div class="gz-card blue">
    <span class="gz-icon">💬</span>
    <h4>Chat en vivo</h4>
    <p>
      Accede a la plataforma
      y selecciona el icono del chat
      en la esquina inferior derecha.
      <br><br>
      Es uno de los canales más rápidos
      para solicitar ayuda.
    </p>
  </div>

  <div class="gz-card green">
    <span class="gz-icon">📱</span>
    <h4>WhatsApp</h4>
    <p>
      Asistencia mediante mensajes de texto
      en el número internacional:
      <br><br>
      <strong>
        <a href="https://wa.me/19543618134">
          +1 954-361-8134
        </a>
      </strong>
      <br><br>
      Canal destinado a mensajes,
      no a llamadas de WhatsApp.
    </p>
  </div>

  <div class="gz-card gold">
    <span class="gz-icon">📧</span>
    <h4>Correo electrónico y formulario en línea</h4>
    <p>
      Puedes enviar una solicitud escrita
      mediante el formulario de asistencia
      disponible en la plataforma.
      <br><br>
      Para solicitudes de desistimiento:
      <br>
      <a href="mailto:support@mwrlife.com">
        support@mwrlife.com
      </a>
    </p>
  </div>
</div>

<!-- 12. TELÉFONOS -->

<h3 class="gz-title">
  🌍 12. Números telefónicos internacionales
</h3>

<div class="gz-two">
  <div class="gz-contact">
    <b>🇮🇹 Italia</b>
    <p>
      <a href="tel:+390294755846">
        +39 02 94755 846
      </a>
    </p>
  </div>

  <div class="gz-contact">
    <b>🇫🇷 Francia</b>
    <p>
      <a href="tel:+33276863387">
        +33 27 68 63 387
      </a>
    </p>
  </div>

  <div class="gz-contact">
    <b>🇪🇸 España</b>
    <p>
      <a href="tel:+34951568176">
        +34 95 156 81 76
      </a>
    </p>
  </div>

  <div class="gz-contact">
    <b>🇺🇸 EE. UU. / Canadá</b>
    <p>
      <a href="tel:+18577632085">
        +1 857 763 2085
      </a>
    </p>
  </div>
</div>

<div class="gz-note">
  <strong>📍 ¿Dónde encuentro los datos de contacto?</strong>
  <br>
  En la plataforma, desplázate
  hasta la sección <strong>Soporte</strong>.
  <br><br>
  Allí encontrarás los contactos disponibles
  para tu país y las opciones de asistencia.
</div>

<!-- 13. ASISTENCIA DURANTE EL VIAJE -->

<h3 class="gz-title">
  🧳 13. Asistencia prioritaria durante el viaje
</h3>

<div class="gz-card purple">
  <span class="gz-icon">🚨</span>
  <h4>¿Tienes un imprevisto mientras estás de viaje?</h4>
  <p>
    Durante la estancia se contempla
    una línea de asistencia prioritaria
    para los problemas relacionados
    con una reserva en curso.
    <br><br>
    Para una gestión más rápida,
    utiliza los datos de contacto
    indicados en tu cuenta
    o en la documentación de la reserva.
  </p>
</div>

<div class="gz-card">
  <h4>📋 Qué preparar antes de contactar con soporte</h4>

  <div class="gz-step">
    <div class="gz-step-num">1</div>
    <div class="gz-step-content">
      <b>Número de reserva</b>
      <p>
        Ten a mano el código de confirmación
        del viaje o de la estancia.
      </p>
    </div>
  </div>

  <div class="gz-step">
    <div class="gz-step-num">2</div>
    <div class="gz-step-content">
      <b>Datos del titular</b>
      <p>
        Nombre, apellidos y correo electrónico
        utilizados para realizar la reserva.
      </p>
    </div>
  </div>

  <div class="gz-step">
    <div class="gz-step-num">3</div>
    <div class="gz-step-content">
      <b>Detalles de la estancia</b>
      <p>
        Establecimiento, destino,
        fechas de llegada y salida.
      </p>
    </div>
  </div>

  <div class="gz-step">
    <div class="gz-step-num">4</div>
    <div class="gz-step-content">
      <b>Descripción del problema</b>
      <p>
        Explica claramente lo sucedido
        y adjunta capturas de pantalla
        o documentos útiles.
      </p>
    </div>
  </div>
</div>

<!-- 14. TABLA COMPARATIVA -->

<h3 class="gz-title">
  📊 14. Todas las garantías comparadas
</h3>

<div class="gz-table-wrap">
  <table class="gz-table">
    <thead>
      <tr>
        <th>Garantía</th>
        <th>Cuándo se aplica</th>
        <th>Beneficio</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Desistimiento inicial</td>
        <td>Dentro de los 14 días</td>
        <td>Reembolso inicial previsto</td>
      </tr>
      <tr>
        <td>Garantía del mejor precio</td>
        <td>Reclamación hotelera dentro de las 24 horas</td>
        <td>150 % de la diferencia en Créditos de Viaje</td>
      </tr>
      <tr>
        <td>Cancelación gratuita</td>
        <td>Antes del plazo indicado por la tarifa</td>
        <td>Reembolso según las condiciones de la habitación</td>
      </tr>
      <tr>
        <td>Seguro de la reserva</td>
        <td>Acontecimientos cubiertos por la póliza contratada</td>
        <td>Indemnización según las condiciones del seguro</td>
      </tr>
      <tr>
        <td>Reserva pendiente</td>
        <td>Habitación no confirmada por el proveedor</td>
        <td>Búsqueda alternativa o cancelación y reembolso</td>
      </tr>
      <tr>
        <td>Fondo de garantía Allianz</td>
        <td>Situaciones cubiertas por las garantías aplicables</td>
        <td>Protección según los términos contractuales</td>
      </tr>
      <tr>
        <td>Asistencia 24/7</td>
        <td>Solicitudes de ayuda y problemas durante el viaje</td>
        <td>Asistencia multilingüe</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- 15. PREGUNTAS FRECUENTES -->

<h3 class="gz-title">
  ❓ 15. Preguntas frecuentes
</h3>

<details>
  <summary>📅 ¿Los 14 días son laborables o naturales?</summary>
  <div>
    Son <strong>14 días naturales</strong>.
    <br><br>
    El plazo comienza en la fecha de inscripción
    o del primer pago, según las condiciones
    aplicables a la activación.
  </div>
</details>

<details>
  <summary>
    💼 ¿La garantía de 14 días también se aplica a los Ambassadors?
  </summary>
  <div>
    Sí. La garantía inicial también contempla
    la cuota de inscripción de la licencia Ambassador,
    según las condiciones correspondientes.
  </div>
</details>

<details>
  <summary>
    🏨 ¿Puedo solicitar el 150 % comparando con la web del propio hotel?
  </summary>
  <div>
    No.
    <br><br>
    La comparación debe realizarse
    con una tarifa pública elegible
    en un portal competidor.
    La web directa del hotel está excluida.
  </div>
</details>

<details>
  <summary>
    📱 ¿Puedo presentar la reclamación del 150 % desde el móvil?
  </summary>
  <div>
    La comparación exigida para la garantía
    debe realizarse desde un PC u ordenador de escritorio,
    configurando la moneda en dólares estadounidenses.
  </div>
</details>

<details>
  <summary>
    ⭐ ¿Puedo utilizar primero los Puntos de Fidelidad
    y después solicitar el 150 %?
  </summary>
  <div>
    No.
    <br><br>
    Para solicitar la Garantía del Mejor Precio,
    no debes haber utilizado Puntos de Fidelidad
    ni Créditos de Viaje en esa reserva.
  </div>
</details>

<details>
  <summary>
    ⏳ ¿Qué ocurre si la habitación permanece «Pendiente»?
  </summary>
  <div>
    El sistema busca durante aproximadamente 30 minutos
    disponibilidad con otros proveedores.
    <br><br>
    Si no consigue confirmar la habitación,
    la transacción se cancela
    y se inicia el reembolso a la tarjeta.
  </div>
</details>

<details>
  <summary>
    🌴 Si cancelo una Life Experience,
    ¿recupero los Puntos de Fidelidad utilizados?
  </summary>
  <div>
    Si cancelas voluntariamente la reserva,
    los puntos utilizados para canjear
    la Life Experience no son reembolsables.
  </div>
</details>

<details>
  <summary>
    💬 ¿Cuál es la forma más rápida de contactar con soporte?
  </summary>
  <div>
    Puedes acceder al chat en vivo
    desde la plataforma,
    mediante el icono situado
    en la esquina inferior derecha.
    <br><br>
    También existen canales telefónicos,
    WhatsApp y correo electrónico.
  </div>
</details>

<!-- 16. CUESTIONARIO -->

<h3 class="gz-title">
  🧠 16. Pon a prueba tus conocimientos
</h3>

<div class="gz-quiz">
  <span class="gz-kicker">PREGUNTA 01</span>
  <h4>¿Dentro de cuántos días puedo solicitar el reembolso inicial?</h4>
  <p>A. 7 días</p>
  <p>B. 14 días naturales</p>
  <p>C. 30 días laborables</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong> Dentro de los 14 días naturales.
    </div>
  </details>
</div>

<div class="gz-quiz">
  <span class="gz-kicker">PREGUNTA 02</span>
  <h4>
    ¿Cuánto tiempo tengo para informar de una tarifa
    hotelera más baja y solicitar la garantía del 150 %?
  </h4>
  <p>A. 24 horas</p>
  <p>B. 7 días</p>
  <p>C. 30 días</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>A.</strong> Dentro de las 24 horas posteriores a la reserva.
    </div>
  </details>
</div>

<div class="gz-quiz">
  <span class="gz-kicker">PREGUNTA 03</span>
  <h4>¿En qué moneda debo realizar la comparación de precios?</h4>
  <p>A. Euros</p>
  <p>B. Dólares estadounidenses</p>
  <p>C. Cualquier moneda</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong> Dólares estadounidenses ($).
    </div>
  </details>
</div>

<div class="gz-quiz">
  <span class="gz-kicker">PREGUNTA 04</span>
  <h4>
    Si el portal competidor muestra una tarifa Genius,
    ¿puedo utilizarla para solicitar la garantía?
  </h4>
  <p>A. Sí</p>
  <p>B. No</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Las tarifas reservadas a programas
      privados de fidelización están excluidas.
    </div>
  </details>
</div>

<div class="gz-quiz">
  <span class="gz-kicker">PREGUNTA 05</span>
  <h4>¿Cómo se reconoce el beneficio del 150 %?</h4>
  <p>A. En efectivo</p>
  <p>B. En Créditos de Viaje</p>
  <p>C. En Puntos de Fidelidad</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Mediante Créditos de Viaje
      acreditados en la cuenta.
    </div>
  </details>
</div>

<div class="gz-quiz">
  <span class="gz-kicker">PREGUNTA 06</span>
  <h4>
    ¿Qué ocurre con los Puntos de Fidelidad
    después de más de 180 días de suspensión?
  </h4>
  <p>A. Se transfieren automáticamente</p>
  <p>B. Permanecen disponibles para siempre</p>
  <p>C. Se eliminan del saldo</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>C.</strong>
      Los puntos se eliminan cuando
      la membresía se cancela
      después del período previsto.
    </div>
  </details>
</div>

<div class="gz-quiz">
  <span class="gz-kicker">PREGUNTA 07</span>
  <h4>
    ¿Una reserva no reembolsable pasa a ser
    siempre reembolsable al contratar un seguro?
  </h4>
  <p>A. Sí, por cualquier motivo</p>
  <p>B. Solo para acontecimientos cubiertos por la póliza</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      El reembolso depende de los acontecimientos
      asegurados y de las condiciones de cobertura.
    </div>
  </details>
</div>

<!-- CONCLUSIÓN -->

<h3 class="gz-title">
  🎯 La idea que debes recordar
</h3>

<div class="gz-summary">
  <h4>🛡️ Conocer las garantías marca la diferencia</h4>
  <p>
    Puedes solicitar el desistimiento inicial
    dentro de los 14 días,
    utilizar la garantía del mejor precio hotelero
    y elegir reservas con condiciones
    adecuadas a tus necesidades.
    <br><br>
    Para la garantía del 150 %, recuerda especialmente:
    <strong>
      24 horas, ordenador, dólares estadounidenses,
      condiciones idénticas
      y ningún punto ni crédito aplicado a la reserva.
    </strong>
    <br><br>
    Si tienes dificultades,
    puedes contactar con el servicio
    de asistencia multilingüe disponible 24/7.
  </p>
</div>

</div>
</section>
`);
