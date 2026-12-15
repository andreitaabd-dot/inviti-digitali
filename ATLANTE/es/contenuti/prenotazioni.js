
window.registraSezione("prenotazioni", `
<section class="section" id="prenotazioni" data-group="viaggi">

<style>
#prenotazioni .pr-title{color:#09243d;font-size:24px;margin:35px 0 16px}
#prenotazioni .pr-intro{color:#536d7d;font-size:15px;line-height:1.8;margin:12px 0 22px}
#prenotazioni .pr-kicker{display:inline-block;background:#e8f8f6;color:#087f8b;border-radius:25px;padding:7px 13px;font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}
#prenotazioni .pr-hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:24px;align-items:center;margin:0 0 30px}
#prenotazioni .pr-hero .pr-title{margin:15px 0}
#prenotazioni .pr-hero-art{min-width:0;background:linear-gradient(145deg,#092c4e,#117f9a);border-radius:22px;padding:26px 19px;color:white;text-align:center;overflow:hidden}
#prenotazioni .pr-hero-art h4{color:white;font-size:21px;margin:14px 0 8px}
#prenotazioni .pr-hero-art p{color:#d7f1f6;font-size:13px;line-height:1.7}
#prenotazioni .pr-globe{display:flex;align-items:center;justify-content:center;width:112px;height:112px;margin:0 auto 18px;border:2px solid #ffffff68;background:radial-gradient(circle at 30% 25%,#61d2e0,#12627e);border-radius:50%;font-size:64px;box-shadow:0 15px 30px #02243c80}
#prenotazioni .pr-hero-icons{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:20px}
#prenotazioni .pr-hero-icons div{background:#ffffff18;border:1px solid #ffffff35;border-radius:12px;padding:11px 6px;font-size:12px;line-height:1.5}
#prenotazioni .pr-hero-icons span{display:block;font-size:23px;margin-bottom:5px}
#prenotazioni .pr-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin:20px 0}
#prenotazioni .pr-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:20px 0}
#prenotazioni .pr-card{min-width:0;background:#f4f9fc;border:1px solid #dfebf0;border-radius:18px;padding:21px}
#prenotazioni .pr-card.blue{background:#eef7ff;border-color:#cde5fa}
#prenotazioni .pr-card.green{background:#eefaf5;border-color:#d3ece1}
#prenotazioni .pr-card.gold{background:#fff8e8;border-color:#f1e2bd}
#prenotazioni .pr-card.purple{background:#f6f0ff;border-color:#e5d8fa}
#prenotazioni .pr-card h4{color:#153953;font-size:18px;margin:9px 0}
#prenotazioni .pr-card p{color:#536d7d;font-size:13px;line-height:1.8;margin:8px 0}
#prenotazioni .pr-icon{display:block;font-size:30px;margin-bottom:8px}
#prenotazioni .pr-number{font-size:32px;font-weight:850;color:#087f95;line-height:1.25}
#prenotazioni .pr-number small{font-size:12px;font-weight:600;color:#698392}
#prenotazioni .pr-badge{display:inline-block;background:#ffffffc7;border-radius:25px;padding:6px 11px;font-size:11px;font-weight:800;color:#31566b}
#prenotazioni .pr-note{background:#eaf8f5;border-left:4px solid #19a998;border-radius:11px;padding:18px;margin:20px 0;color:#315b57;font-size:13px;line-height:1.8}
#prenotazioni .pr-warning{background:#fff8e9;border-left:4px solid #d5a545;border-radius:11px;padding:18px;margin:20px 0;color:#745d32;font-size:13px;line-height:1.8}
#prenotazioni .pr-danger{background:#fff0f0;border-left:4px solid #d85b5b;border-radius:11px;padding:18px;margin:20px 0;color:#873c3c;font-size:13px;line-height:1.8}
#prenotazioni .pr-service-group{margin:23px 0;border:1px solid #e0ebf0;border-radius:19px;padding:20px;background:#fbfdff}
#prenotazioni .pr-service-group h4{color:#103b59;font-size:19px;margin:0 0 7px}
#prenotazioni .pr-service-group>p{color:#60798a;font-size:13px;line-height:1.7}
#prenotazioni .pr-service-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:16px}
#prenotazioni .pr-service{background:#f2f8fb;border:1px solid #e0ebf0;border-radius:14px;padding:16px;min-width:0}
#prenotazioni .pr-service .pr-service-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
#prenotazioni .pr-service h5{color:#163b56;font-size:15px;margin:9px 0}
#prenotazioni .pr-service p{color:#536d7d;font-size:12px;line-height:1.75;margin:8px 0}
#prenotazioni .pr-tier{font-size:10px;font-weight:800;border-radius:20px;padding:5px 9px;background:#d9edff;color:#125887}
#prenotazioni .pr-tier.elite{background:#ffefd0;color:#896014}
#prenotazioni .pr-flow{display:flex;gap:9px;align-items:stretch;margin:23px 0}
#prenotazioni .pr-flow-item{flex:1;min-width:0;background:#edf8fa;border:1px solid #d4e9ef;border-radius:14px;padding:17px 11px;text-align:center}
#prenotazioni .pr-flow-item b{display:block;color:#164b67;font-size:14px;margin-bottom:7px}
#prenotazioni .pr-flow-item span{color:#536d7d;font-size:12px;line-height:1.65}
#prenotazioni .pr-arrow{align-self:center;color:#1299a6;font-size:23px;font-weight:800}
#prenotazioni .pr-step{display:flex;align-items:flex-start;gap:15px;padding:17px 0;border-bottom:1px solid #e1eaf0}
#prenotazioni .pr-step:last-child{border-bottom:0}
#prenotazioni .pr-step-num{display:flex;align-items:center;justify-content:center;width:36px;height:36px;min-width:36px;border-radius:50%;color:white;background:#0d7e95;font-weight:800}
#prenotazioni .pr-step-body{flex:1;min-width:0}
#prenotazioni .pr-step-body b{color:#153a54;font-size:15px}
#prenotazioni .pr-step-body p{color:#536d7d;font-size:13px;line-height:1.8;margin:7px 0}
#prenotazioni .pr-table-wrap{overflow-x:auto;border:1px solid #dce8ef;border-radius:15px;margin:22px 0}
#prenotazioni .pr-table{width:100%;border-collapse:collapse;min-width:540px}
#prenotazioni .pr-table th{background:#123650;color:white;font-size:13px;padding:15px 12px;text-align:center}
#prenotazioni .pr-table td{color:#36586e;font-size:12px;padding:14px 12px;line-height:1.6;text-align:center;border-bottom:1px solid #e2eaf0}
#prenotazioni .pr-table th:first-child,#prenotazioni .pr-table td:first-child{text-align:left}
#prenotazioni .pr-table td:first-child{font-weight:750;color:#153a54}
#prenotazioni .pr-table tr:nth-child(even) td{background:#f4f8fb}
#prenotazioni .pr-table tr:last-child td{border-bottom:0}
#prenotazioni .pr-price-example{background:#f6f9fc;border:1px solid #dce8ef;border-radius:18px;padding:22px;margin:20px 0}
#prenotazioni .pr-price-row{display:flex;justify-content:space-between;gap:15px;padding:13px 0;color:#48677a;border-bottom:1px dashed #d6e4eb;font-size:14px}
#prenotazioni .pr-price-row b{color:#153a54}
#prenotazioni .pr-total{background:linear-gradient(135deg,#0d7d83,#1da38f);color:white;border-radius:14px;padding:20px;margin-top:16px;display:flex;justify-content:space-between;gap:12px;align-items:center}
#prenotazioni .pr-total strong{color:white;font-size:27px}
#prenotazioni .pr-quiz{background:#f6f0ff;border:1px solid #e7dafb;border-radius:17px;padding:22px;margin:18px 0}
#prenotazioni .pr-quiz h4{color:#253453;font-size:17px;margin:10px 0}
#prenotazioni .pr-quiz p{color:#5c637e;font-size:13px;line-height:1.8;margin:6px 0}
#prenotazioni .pr-quiz details{background:white;padding:12px;border-radius:12px;margin-top:13px}
#prenotazioni .pr-summary{background:linear-gradient(135deg,#0c3557,#117d91);border-radius:18px;padding:25px;color:white;margin:23px 0}
#prenotazioni .pr-summary h4{color:white;font-size:21px;margin:0 0 12px}
#prenotazioni .pr-summary p{color:#e0f5f6;font-size:14px;line-height:1.85}
@media(max-width:850px){#prenotazioni .pr-grid{grid-template-columns:1fr}}
@media(max-width:700px){#prenotazioni .pr-hero,#prenotazioni .pr-two,#prenotazioni .pr-service-list{grid-template-columns:1fr}#prenotazioni .pr-flow{flex-direction:column}#prenotazioni .pr-arrow{transform:rotate(90deg)}}
@media(max-width:600px){#prenotazioni .pr-title{font-size:21px}}
</style>

<!-- ENCABEZADO -->

<div class="section-head">
  <span class="kicker">Capítulo 06 · Organiza tus viajes</span>
  <h2>Reservas y servicios</h2>
  <p>
    Descubre todos los servicios de Travel Advantage,
    cómo realizar una reserva, cómo utilizar las ventajas
    y qué garantías y modalidades de asistencia están disponibles.
  </p>
</div>

<div class="section-body">

<!-- INTRODUCCIÓN -->

<div class="pr-hero">
  <div>
    <span class="pr-kicker">Empecemos por lo básico</span>
    <h3 class="pr-title">🌍 Todo tu viaje en una sola plataforma</h3>
    <p class="pr-intro">
      <strong>Travel Advantage</strong> es una plataforma privada
      de reservas de viajes propiedad de MWR Life.
      <br><br>
      Reúne <strong>20 servicios</strong> relacionados
      con alojamientos, transportes, experiencias,
      protección del viaje y lifestyle.
      <br><br>
      Permite buscar y comparar tarifas reservadas
      para miembros dentro de un catálogo
      de más de <strong>2 millones de alojamientos</strong>
      en todo el mundo.
    </p>
  </div>

  <div class="pr-hero-art">
    <div class="pr-globe">🌍</div>
    <h4>Todo tu viaje, en un solo lugar</h4>
    <p>
      Desde el hotel hasta el vuelo,
      desde las excursiones hasta los seguros.
    </p>
    <div class="pr-hero-icons">
      <div><span>🏨</span>Alojamientos</div>
      <div><span>✈️</span>Transportes</div>
      <div><span>🛡️</span>Protección</div>
      <div><span>🎟️</span>Experiencias</div>
      <div><span>💵</span>Cashback</div>
      <div><span>⭐</span>Puntos</div>
    </div>
  </div>
</div>

<!-- CIFRAS PRINCIPALES -->

<h3 class="pr-title">📊 La plataforma de un vistazo</h3>

<div class="pr-grid">
  <div class="pr-card blue">
    <span class="pr-icon">🏨</span>
    <div class="pr-number">2 millones+</div>
    <h4>Alojamientos</h4>
    <p>
      Hoteles, B&B, resorts y otras modalidades
      de alojamiento en todo el mundo.
    </p>
  </div>

  <div class="pr-card green">
    <span class="pr-icon">🧩</span>
    <div class="pr-number">20</div>
    <h4>Servicios disponibles</h4>
    <p>
      Un ecosistema de servicios para organizar
      tus viajes y vivir nuevas experiencias.
    </p>
  </div>

  <div class="pr-card gold">
    <span class="pr-icon">🌐</span>
    <div class="pr-number">24/7</div>
    <h4>Asistencia</h4>
    <p>
      Atención multilingüe disponible
      todos los días del año.
    </p>
  </div>
</div>

<!-- CATÁLOGO -->

<h3 class="pr-title">🧭 1. Los 20 servicios de Travel Advantage</h3>

<p class="pr-intro">
  Los servicios se dividen en cuatro categorías.
  <br><br>
  La membresía VIP incluye los 9 servicios básicos.
  Elite y Turbo permiten acceder a la gama completa.
</p>

<!-- ALOJAMIENTOS -->

<div class="pr-service-group">
  <h4>🏠 Alojamientos y estancias</h4>
  <p>
    Desde escapadas cortas hasta resorts de lujo
    y experiencias organizadas para la comunidad.
  </p>

  <div class="pr-service-list">
    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🏨</span>
        <span class="pr-tier">VIP + ELITE</span>
      </div>
      <h5>1. Hoteles y resorts</h5>
      <p>
        Más de 2 millones de alojamientos,
        desde hostales y B&B hasta hoteles
        de cinco estrellas, resorts y alojamientos de lujo.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🏡</span>
        <span class="pr-tier elite">ELITE / TURBO</span>
      </div>
      <h5>2. Estancias y casas vacacionales</h5>
      <p>
        Apartamentos, viviendas y casas privadas
        para estancias de distinta duración,
        con un funcionamiento parecido
        al de las plataformas de alquiler turístico.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🏰</span>
        <span class="pr-tier elite">ELITE / TURBO</span>
      </div>
      <h5>3. Villas de lujo</h5>
      <p>
        Residencias exclusivas de alta gama,
        pensadas para estancias de prestigio
        y vacaciones especiales.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">⚡</span>
        <span class="pr-tier elite">ELITE / TURBO</span>
      </div>
      <h5>4. Ofertas Flash</h5>
      <p>
        Ofertas especiales en 3 alojamientos seleccionados
        de cuatro o cinco estrellas,
        actualizadas mensualmente.
        <br><br>
        Se aplican a semanas
        y períodos previamente establecidos.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🏖️</span>
        <span class="pr-tier elite">ELITE / TURBO</span>
      </div>
      <h5>5. The Club</h5>
      <p>
        Sección dedicada a hoteles
        y resorts de alta calidad.
        <br><br>
        Permite aplicar grandes cantidades
        de Puntos de Fidelidad,
        reduciendo considerablemente
        el coste de la estancia.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🌴</span>
        <span class="pr-tier elite">ELITE / TURBO</span>
      </div>
      <h5>6. Life Experience</h5>
      <p>
        Paquetes vacacionales de grupo
        organizados para la comunidad.
        <br><br>
        Pueden incluir bienvenida VIP,
        traslados privados, excursiones y otras actividades.
        <br><br>
        Pueden canjearse parcial o totalmente
        mediante Puntos de Fidelidad cuando esté permitido.
      </p>
    </div>
  </div>
</div>

<!-- TRANSPORTES -->

<div class="pr-service-group">
  <h4>✈️ Desplazamientos y transportes</h4>
  <p>
    Todo lo que necesitas para llegar a tu destino
    y desplazarte durante las vacaciones.
  </p>

  <div class="pr-service-list">
    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">✈️</span>
        <span class="pr-tier">VIP + ELITE</span>
      </div>
      <h5>7. Vuelos</h5>
      <p>
        Vuelos nacionales e internacionales.
        <br><br>
        Permite comparar las tarifas disponibles,
        también en clase business y primera clase.
        <br><br>
        Los ahorros más interesantes pueden aparecer
        en rutas intercontinentales de categorías superiores.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🚗</span>
        <span class="pr-tier">VIP + ELITE</span>
      </div>
      <h5>8. Alquiler de coches</h5>
      <p>
        Compara ofertas de alquiler
        para el período deseado.
        <br><br>
        <strong>
          Al recoger el vehículo se requiere
          una tarjeta de crédito a nombre
          del conductor principal.
        </strong>
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🚐</span>
        <span class="pr-tier">VIP + ELITE</span>
      </div>
      <h5>9. Traslados privados</h5>
      <p>
        Servicios de transporte con conductor,
        por ejemplo, del aeropuerto al hotel
        y viceversa.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🚆</span>
        <span class="pr-tier elite">ELITE / TURBO</span>
      </div>
      <h5>10. Trenes y autobuses</h5>
      <p>
        Reservas de conexiones ferroviarias
        y de autobuses de larga distancia,
        incluso mediante operadores
        como FlixBus y Eurostar,
        según las rutas disponibles.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🚢</span>
        <span class="pr-tier elite">ELITE / TURBO</span>
      </div>
      <h5>11. Cruceros</h5>
      <p>
        Cruceros e itinerarios en diferentes destinos,
        con compañías como MSC Cruceros y Costa Cruceros.
        <br><br>
        Es posible utilizar Puntos de Fidelidad
        en las ofertas elegibles.
      </p>
    </div>
  </div>
</div>

<!-- PROTECCIÓN -->

<div class="pr-service-group">
  <h4>🛡️ Seguridad y protección del viaje</h4>
  <p>
    Servicios útiles antes de la salida
    y durante el viaje.
  </p>

  <div class="pr-service-list">
    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">📋</span>
        <span class="pr-tier">VIP + ELITE</span>
      </div>
      <h5>12. Seguro de reserva</h5>
      <p>
        Protección opcional para algunas reservas,
        incluso no reembolsables,
        ante imprevistos cubiertos por la póliza.
        <br><br>
        Los reembolsos dependen de las condiciones,
        exclusiones y límites previstos.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🏥</span>
        <span class="pr-tier">VIP + ELITE</span>
      </div>
      <h5>13. Seguro médico</h5>
      <p>
        Coberturas médicas para proteger tu salud
        durante los viajes, con características
        que dependen de la póliza elegida.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🛂</span>
        <span class="pr-tier">VIP + ELITE</span>
      </div>
      <h5>14. Visados turísticos</h5>
      <p>
        Servicio para gestionar y solicitar
        los visados necesarios para entrar
        en los países que los exigen.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">📱</span>
        <span class="pr-tier">VIP + ELITE</span>
      </div>
      <h5>15. eSIM</h5>
      <p>
        SIM digital para utilizar datos móviles
        durante los viajes al extranjero,
        con planes disponibles
        para distintos destinos.
      </p>
    </div>
  </div>
</div>

<!-- EXPERIENCIAS -->

<div class="pr-service-group">
  <h4>🎯 Experiencias, compras e inteligencia artificial</h4>
  <p>
    Herramientas y experiencias para enriquecer
    las vacaciones y organizar mejor el tiempo.
  </p>

  <div class="pr-service-list">
    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🎟️</span>
        <span class="pr-tier">VIP + ELITE</span>
      </div>
      <h5>16. Actividades y excursiones</h5>
      <p>
        Visitas guiadas, degustaciones,
        entradas sin colas, atracciones
        y otras experiencias locales.
        <br><br>
        También puede haber recorridos gratuitos
        en distintas ciudades.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🎤</span>
        <span class="pr-tier elite">ELITE / TURBO</span>
      </div>
      <h5>17. Entradas para eventos</h5>
      <p>
        Conciertos, acontecimientos deportivos,
        espectáculos teatrales y festivales.
        <br><br>
        Se ofrecen propuestas mediante
        servicios asociados como Ticketmaster.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🛍️</span>
        <span class="pr-tier elite">ELITE / TURBO</span>
      </div>
      <h5>18. Lifestyle Mall</h5>
      <p>
        Centro comercial online reservado
        para miembros Elite y Turbo,
        con más de 3 millones
        de productos de marca.
        <br><br>
        Las ofertas seleccionadas
        pueden incluir descuentos de hasta el 80 %.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🤖</span>
        <span class="pr-tier elite">ELITE / TURBO</span>
      </div>
      <h5>19. Planificador de viajes con IA</h5>
      <p>
        Herramienta de inteligencia artificial
        para generar itinerarios personalizados
        según presupuesto, intereses,
        destino y duración del viaje.
      </p>
    </div>

    <div class="pr-service">
      <div class="pr-service-top">
        <span class="pr-icon">🔎</span>
        <span class="pr-tier elite">ELITE / TURBO</span>
      </div>
      <h5>20. Smart Finder</h5>
      <p>
        Comparador automático para encontrar
        ofertas hoteleras interesantes
        en los períodos seleccionados.
      </p>
    </div>
  </div>
</div>

<!-- VIP Y ELITE -->

<h3 class="pr-title">🎟️ 2. ¿Qué servicios puedo reservar?</h3>

<div class="pr-two">
  <div class="pr-card blue">
    <span class="pr-icon">🌊</span>
    <h4>Membresía VIP</h4>
    <div class="pr-number">9 servicios</div>
    <p>
      Hoteles, resorts, vuelos, alquiler de coches,
      traslados privados, actividades y excursiones,
      visados turísticos, eSIM y seguros.
    </p>
  </div>

  <div class="pr-card gold">
    <span class="pr-icon">⭐</span>
    <h4>Elite y Turbo</h4>
    <div class="pr-number">20 servicios</div>
    <p>
      Todos los servicios VIP y las funciones adicionales:
      cruceros, casas vacacionales, villas,
      Ofertas Flash, The Club, Life Experience,
      trenes y autobuses, eventos,
      Lifestyle Mall, IA y Smart Finder.
    </p>
  </div>
</div>

<div class="pr-note">
  <strong>💡 ¿Cómo elegir?</strong>
  <br>
  Si te interesan principalmente hoteles, vuelos
  y servicios tradicionales de viaje,
  VIP permite empezar con una cuota más reducida.
  <br><br>
  Si quieres acceder también a The Club,
  Life Experience, cruceros y herramientas avanzadas,
  puedes valorar Elite o Turbo.
</div>

<!-- RESERVAS -->

<h3 class="pr-title">🏨 3. Cómo reservar un hotel</h3>

<p class="pr-intro">
  El procedimiento es similar al de las plataformas
  de reserva habituales, con las ventajas adicionales
  de tu membresía.
</p>

<div class="pr-card">
  <div class="pr-step">
    <div class="pr-step-num">1</div>
    <div class="pr-step-body">
      <b>Entra en Travel Advantage</b>
      <p>
        Accede a la plataforma con tu cuenta
        y abre la sección de hoteles.
      </p>
    </div>
  </div>

  <div class="pr-step">
    <div class="pr-step-num">2</div>
    <div class="pr-step-body">
      <b>Introduce el destino y las fechas</b>
      <p>
        Elige la ciudad, la fecha de llegada
        y la fecha de salida.
      </p>
    </div>
  </div>

  <div class="pr-step">
    <div class="pr-step-num">3</div>
    <div class="pr-step-body">
      <b>Indica los huéspedes y las habitaciones</b>
      <p>
        Selecciona el número de adultos,
        niños y habitaciones necesarias.
      </p>
    </div>
  </div>

  <div class="pr-step">
    <div class="pr-step-num">4</div>
    <div class="pr-step-body">
      <b>Compara las ofertas</b>
      <p>
        Comprueba el establecimiento,
        el tipo de habitación,
        los servicios incluidos,
        las condiciones de cancelación
        y el precio total.
      </p>
    </div>
  </div>

  <div class="pr-step">
    <div class="pr-step-num">5</div>
    <div class="pr-step-body">
      <b>Utiliza los beneficios disponibles</b>
      <p>
        Si la reserva lo permite,
        aplica Puntos de Fidelidad
        y Créditos de Viaje.
      </p>
    </div>
  </div>

  <div class="pr-step">
    <div class="pr-step-num">6</div>
    <div class="pr-step-body">
      <b>Completa el pago</b>
      <p>
        Selecciona un método de pago disponible
        y confirma la reserva.
      </p>
    </div>
  </div>

  <div class="pr-step">
    <div class="pr-step-num">7</div>
    <div class="pr-step-body">
      <b>Comprueba la confirmación</b>
      <p>
        Verifica el estado de la reserva
        y conserva el bono de confirmación
        y las referencias necesarias para la estancia.
      </p>
    </div>
  </div>
</div>

<!-- CAPACIDAD -->

<h3 class="pr-title">👨‍👩‍👧‍👦 4. ¿Para cuántas personas puedo reservar?</h3>

<div class="pr-card green" style="text-align:center">
  <span class="pr-kicker">Por cada cuenta</span>

  <div class="pr-grid">
    <div>
      <span class="pr-icon">👨‍👩‍👧</span>
      <div class="pr-number">10</div>
      <p>Adultos</p>
    </div>
    <div>
      <span class="pr-icon">🧒</span>
      <div class="pr-number">6</div>
      <p>Niños</p>
    </div>
    <div>
      <span class="pr-icon">🛏️</span>
      <div class="pr-number">5</div>
      <p>Habitaciones simultáneamente</p>
    </div>
  </div>
</div>

<div class="pr-table-wrap">
  <table class="pr-table">
    <thead>
      <tr>
        <th>Membresía</th>
        <th>Cuentas totales</th>
        <th>Adultos</th>
        <th>Niños</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>VIP</td><td>2</td><td>20</td><td>12</td></tr>
      <tr><td>Elite</td><td>5</td><td>50</td><td>30</td></tr>
      <tr><td>Turbo</td><td>5</td><td>50</td><td>30</td></tr>
    </tbody>
  </table>
</div>

<div class="pr-note">
  <strong>🧮 ¿Cómo se calcula?</strong>
  <br>
  El titular y cada Usuario Adicional tienen una cuenta independiente.
  <br><br>
  VIP incluye 2 cuentas en total.
  Elite y Turbo incluyen 5.
  <br><br>
  La capacidad indicada es la suma
  de las capacidades de cada cuenta,
  no una única reserva para 50 adultos.
</div>

<div class="pr-two">
  <div class="pr-card blue">
    <span class="pr-icon">📱</span>
    <h4>Usuarios Adicionales</h4>
    <p>
      Disponen de correo electrónico,
      contraseña y acceso independiente.
      Pueden realizar sus propias reservas
      aunque no viajen con el titular.
    </p>
  </div>

  <div class="pr-card gold">
    <span class="pr-icon">👥</span>
    <h4>Huéspedes</h4>
    <p>
      Son personas incluidas en el perfil
      o en una reserva concreta.
      No disponen de una cuenta independiente
      para reservar.
    </p>
  </div>
</div>

<details>
  <summary>🔄 ¿Qué membresía permite cambiar los Usuarios Adicionales?</summary>
  <div>
    El plan <strong>Turbo</strong>, gracias a Flex Traveler,
    permite modificar o sustituir
    los cuatro Usuarios Adicionales cada 6 meses.
    <br><br>
    En VIP y Elite, los Usuarios Adicionales son fijos.
  </div>
</details>

<!-- PRECIOS -->

<h3 class="pr-title">💰 5. ¿Cómo funcionan las tarifas para miembros?</h3>

<div class="pr-flow">
  <div class="pr-flow-item">
    <b>🏨 Proveedores</b>
    <span>
      Hoteles, resorts y mayoristas
      del sector turístico.
    </span>
  </div>
  <div class="pr-arrow">→</div>
  <div class="pr-flow-item">
    <b>✈️ Travel Advantage</b>
    <span>
      Reúne disponibilidad y tarifas
      reservadas para los miembros.
    </span>
  </div>
  <div class="pr-arrow">→</div>
  <div class="pr-flow-item">
    <b>🧳 Miembro</b>
    <span>
      Compara las ofertas
      y reserva el servicio deseado.
    </span>
  </div>
</div>

<div class="pr-two">
  <div class="pr-card green">
    <span class="pr-icon">🏨</span>
    <h4>Hoteles y resorts</h4>
    <p>
      Es una de las categorías donde pueden encontrarse
      algunos de los mayores ahorros.
      <br><br>
      En ofertas concretas, la diferencia
      respecto a las tarifas públicas
      puede superar el 60 %.
    </p>
  </div>

  <div class="pr-card blue">
    <span class="pr-icon">✈️</span>
    <h4>Vuelos y otros servicios</h4>
    <p>
      En vuelos, alquiler de coches,
      trenes y actividades, los precios
      pueden ser similares a los públicos.
      <br><br>
      La ventaja también puede proceder
      del cashback y del uso de Créditos de Viaje.
    </p>
  </div>
</div>

<div class="pr-warning">
  <strong>💡 Cómo comparar los precios correctamente</strong>
  <br>
  Utiliza siempre el mismo alojamiento,
  las mismas fechas, el mismo número
  de huéspedes y el mismo tipo de habitación.
  <br><br>
  Comprueba también el régimen incluido,
  los impuestos, las condiciones
  de cancelación y el pago.
  <br><br>
  Las tarifas para miembros no garantizan
  que todas las reservas sean siempre
  más baratas que en cualquier portal público.
</div>

<!-- PAGOS -->

<h3 class="pr-title">💳 6. ¿Cómo puedo pagar?</h3>

<div class="pr-grid">
  <div class="pr-card blue">
    <span class="pr-icon">💳</span>
    <h4>Tarjetas</h4>
    <p>
      Tarjetas de crédito y débito
      de las redes aceptadas durante el pago.
    </p>
  </div>

  <div class="pr-card green">
    <span class="pr-icon">📱</span>
    <h4>Apple Pay y Google Pay</h4>
    <p>
      Pagos digitales desde dispositivos compatibles,
      cuando estén disponibles.
    </p>
  </div>

  <div class="pr-card purple">
    <span class="pr-icon">🪙</span>
    <h4>Criptomonedas</h4>
    <p>
      Posibilidad de pagar con USDT y USDC
      en los servicios que lo admitan.
    </p>
  </div>

  <div class="pr-card gold">
    <span class="pr-icon">🛒</span>
    <h4>Klarna</h4>
    <p>
      Opciones de pago a plazos
      donde estén disponibles
      y previa aprobación del proveedor.
    </p>
  </div>

  <div class="pr-card green">
    <span class="pr-icon">💵</span>
    <h4>Créditos de Viaje</h4>
    <p>
      Puedes utilizar el cashback acumulado
      para reducir o cubrir el coste
      de las reservas elegibles.
    </p>
  </div>

  <div class="pr-card gold">
    <span class="pr-icon">⭐</span>
    <h4>Puntos de Fidelidad</h4>
    <p>
      Puedes utilizarlos en los servicios elegibles,
      respetando los límites previstos
      para cada categoría.
    </p>
  </div>
</div>

<div class="pr-note">
  <strong>📌 Los métodos pueden variar</strong>
  <br>
  No todas las opciones están necesariamente disponibles
  para todos los servicios, países o reservas.
  <br><br>
  Los métodos que realmente puedes utilizar
  aparecen durante el proceso de pago.
</div>

<!-- PUNTOS Y CASHBACK -->

<h3 class="pr-title">⭐ 7. Puntos de Fidelidad y Créditos de Viaje</h3>

<div class="pr-two">
  <div class="pr-card gold">
    <span class="pr-icon">⭐</span>
    <h4>Puntos de Fidelidad</h4>
    <p>
      Están vinculados a la cuota mensual de la membresía.
      <br><br>
      Elite recibe 120 puntos al mes.
      Turbo recibe 240 puntos al mes.
      <br><br>
      Para hoteles, el límite aplicable
      puede alcanzar hasta 53 $
      por reserva.
    </p>
  </div>

  <div class="pr-card green">
    <span class="pr-icon">💵</span>
    <h4>Créditos de Viaje</h4>
    <p>
      Son el cashback acumulado mediante
      reservas y otras iniciativas.
      <br><br>
      No tienen fecha de caducidad
      y pueden utilizarse para cubrir
      hasta el 100 % de una reserva elegible.
      <br><br>
      <strong>100 CV = 1 $.</strong>
    </p>
  </div>
</div>

<div class="pr-flow">
  <div class="pr-flow-item">
    <b>🏨 Precio del hotel</b>
    <span>
      Comienzas con el precio reservado
      para tu membresía.
    </span>
  </div>
  <div class="pr-arrow">→</div>
  <div class="pr-flow-item">
    <b>⭐ Aplicas los puntos</b>
    <span>
      Canjeas los puntos permitidos
      para ese alojamiento.
    </span>
  </div>
  <div class="pr-arrow">→</div>
  <div class="pr-flow-item">
    <b>💵 Utilizas los CV</b>
    <span>
      Cubres una parte o todo
      el importe restante.
    </span>
  </div>
</div>

<div class="pr-price-example">
  <span class="pr-badge">🧩 EJEMPLO PRÁCTICO</span>
  <h4 style="color:#153953;font-size:19px;margin:15px 0">
    Una habitación de 209 €
  </h4>

  <div class="pr-price-row">
    <span>Precio inicial</span>
    <b>209,00 €</b>
  </div>
  <div class="pr-price-row">
    <span>Descuento con Puntos de Fidelidad del ejemplo</span>
    <b>-13,00 €</b>
  </div>
  <div class="pr-price-row">
    <span>Importe restante</span>
    <b>196,00 €</b>
  </div>
  <div class="pr-price-row">
    <span>Importe cubierto con Créditos de Viaje</span>
    <b>196,00 €</b>
  </div>
  <div class="pr-total">
    <span>🎉 Total que debes pagar con tarjeta</span>
    <strong>0,00 €</strong>
  </div>
</div>

<div class="pr-note">
  <strong>💡 ¿Cómo funciona?</strong>
  <br>
  Si tienes suficientes Créditos de Viaje
  y la reserva es elegible,
  puedes cubrir todo el importe restante.
  <br><br>
  Los Créditos de Viaje se valoran en dólares:
  si la reserva está expresada en euros,
  se aplica la conversión utilizada durante el pago.
</div>

<details>
  <summary>🚢 ¿Cuántos puntos puedo utilizar en los cruceros?</summary>
  <div>
    No existe un límite fijo igual para todos los cruceros.
    <br><br>
    La cantidad aplicable depende del itinerario,
    de la duración, de la categoría de camarote,
    del valor de la reserva
    y de las condiciones de la compañía asociada.
    <br><br>
    Si una oferta muestra un límite de 400 puntos,
    ese límite corresponde a la oferta concreta.
  </div>
</details>

<!-- GARANTÍA DEL MEJOR PRECIO -->

<h3 class="pr-title">🏆 8. Garantía del 150 % sobre el mejor precio</h3>

<div class="pr-card gold">
  <span class="pr-icon">🏆</span>
  <h4>¿Encuentras el mismo hotel a un precio más bajo?</h4>
  <p>
    Si dentro de las <strong>24 horas posteriores
    a la reserva</strong> encuentras en un portal público
    la misma habitación a un precio inferior,
    puedes solicitar la aplicación
    de la Garantía del Mejor Precio.
    <br><br>
    Cuando se cumplen todos los requisitos,
    se reconoce el <strong>150 % de la diferencia
    en forma de Créditos de Viaje</strong>.
  </p>
</div>

<div class="pr-flow">
  <div class="pr-flow-item">
    <b>🏨 Travel Advantage</b>
    <span>Hotel a 500 €</span>
  </div>
  <div class="pr-arrow">→</div>
  <div class="pr-flow-item">
    <b>🔎 Portal público</b>
    <span>
      Mismo hotel y condiciones a 450 €
    </span>
  </div>
  <div class="pr-arrow">→</div>
  <div class="pr-flow-item">
    <b>💵 Garantía del 150 %</b>
    <span>
      Diferencia: 50 €.
      Valor del 150 %: 75 €.
    </span>
  </div>
</div>

<div class="pr-warning">
  <strong>⚠️ Condiciones que debes cumplir</strong>
  <br>
  La comparación debe realizarse
  con el mismo alojamiento, tipo de habitación,
  fechas, número de huéspedes,
  régimen y condiciones de reserva.
  <br><br>
  La solicitud debe presentarse
  dentro de las 24 horas.
  <br><br>
  El beneficio se reconoce mediante Créditos de Viaje,
  no como un reembolso en efectivo.
</div>

<!-- RESERVAS PENDIENTES -->

<h3 class="pr-title">⏳ 9. ¿Qué significa «Pendiente»?</h3>

<p class="pr-intro">
  A veces una habitación seleccionada
  no se confirma inmediatamente.
  <br><br>
  Puede suceder cuando la disponibilidad
  mostrada por los proveedores
  todavía no está sincronizada
  con la disponibilidad real.
</p>

<div class="pr-flow">
  <div class="pr-flow-item">
    <b>🏨 Habitación seleccionada</b>
    <span>
      Inicias la reserva.
    </span>
  </div>
  <div class="pr-arrow">→</div>
  <div class="pr-flow-item">
    <b>⏳ Estado «Pendiente»</b>
    <span>
      El sistema comprueba
      la disponibilidad con otros proveedores.
    </span>
  </div>
  <div class="pr-arrow">→</div>
  <div class="pr-flow-item">
    <b>✅ o ❌</b>
    <span>
      Confirmación de la habitación
      o cancelación de la operación.
    </span>
  </div>
</div>

<div class="pr-two">
  <div class="pr-card green">
    <span class="pr-icon">✅</span>
    <h4>Si encuentra la habitación</h4>
    <p>
      La reserva se confirma
      y puedes utilizar el bono correspondiente.
    </p>
  </div>

  <div class="pr-card gold">
    <span class="pr-icon">↩️</span>
    <h4>Si no encuentra la habitación</h4>
    <p>
      El sistema cancela la transacción
      e inicia la devolución del importe
      a la tarjeta utilizada.
    </p>
  </div>
</div>

<div class="pr-note">
  <strong>⏱️ ¿Cuánto dura la búsqueda?</strong>
  <br>
  El sistema puede buscar disponibilidad alternativa
  durante aproximadamente <strong>30 minutos</strong>.
  <br><br>
  Si la reserva no se confirma,
  comprueba su estado antes de considerarla definitiva.
  Los tiempos de devolución pueden depender
  del proveedor de pagos.
</div>

<!-- ALQUILER DE COCHES -->

<h3 class="pr-title">🚗 10. Atención al alquiler de coches</h3>

<div class="pr-card gold">
  <span class="pr-icon">💳</span>
  <h4>La tarjeta de crédito al recoger el vehículo</h4>
  <p>
    Para recoger el vehículo reservado se requiere
    una <strong>tarjeta de crédito a nombre
    del conductor principal</strong>.
    <br><br>
    La compañía de alquiler puede utilizar
    esa tarjeta para el depósito de garantía
    y las comprobaciones previstas.
  </p>
</div>

<div class="pr-warning">
  <strong>⚠️ No confundas el pago con la recogida</strong>
  <br>
  Aunque hayas pagado la reserva por internet,
  en el mostrador pueden solicitar
  una tarjeta de crédito, permiso de conducir válido,
  documento de identidad y otros requisitos.
  <br><br>
  Comprueba siempre las condiciones
  de la empresa seleccionada.
</div>

<!-- SEGURIDAD -->

<h3 class="pr-title">🛡️ 11. Protección y seguridad</h3>

<div class="pr-grid">
  <div class="pr-card blue">
    <span class="pr-icon">🌐</span>
    <h4>ETOA</h4>
    <p>
      European Tourism Association,
      organización profesional
      del sector turístico europeo.
    </p>
  </div>

  <div class="pr-card green">
    <span class="pr-icon">🇫🇷</span>
    <h4>ATOUT France</h4>
    <p>
      Agencia francesa de desarrollo turístico
      y registro de operadores.
    </p>
  </div>

  <div class="pr-card blue">
    <span class="pr-icon">✈️</span>
    <h4>IATA-TIDS</h4>
    <p>
      Sistema internacional de identificación
      de operadores del sector de los viajes.
    </p>
  </div>

  <div class="pr-card gold">
    <span class="pr-icon">🔐</span>
    <h4>Allianz</h4>
    <p>
      Referencia al fondo de garantía
      relacionado con las protecciones aplicables
      en el ámbito de los servicios turísticos.
    </p>
  </div>

  <div class="pr-card green">
    <span class="pr-icon">🩺</span>
    <h4>Seguro médico</h4>
    <p>
      Soluciones de cobertura médica
      y asistencia ante problemas de salud
      durante el viaje.
    </p>
  </div>

  <div class="pr-card purple">
    <span class="pr-icon">📋</span>
    <h4>Protección de la reserva</h4>
    <p>
      Pólizas opcionales que pueden ofrecer
      protección para algunas reservas no reembolsables,
      en los casos cubiertos.
    </p>
  </div>
</div>

<div class="pr-note">
  <strong>📌 Antes de viajar</strong>
  <br>
  Comprueba siempre las condiciones contractuales
  del servicio adquirido y las posibles coberturas.
  <br><br>
  Los registros profesionales,
  las asociaciones del sector
  y los seguros tienen funciones diferentes.
</div>

<!-- ASISTENCIA -->

<h3 class="pr-title">📞 12. Asistencia Travel Advantage</h3>

<div class="pr-card green" style="text-align:center">
  <span class="pr-icon">🌍</span>
  <div class="pr-number">24/7</div>
  <h4>Asistencia multilingüe</h4>
  <p>
    Atención disponible las 24 horas del día,
    los 7 días de la semana, durante todo el año.
  </p>
</div>

<div class="pr-grid">
  <div class="pr-card blue">
    <span class="pr-icon">💬</span>
    <h4>Chat</h4>
    <p>
      Asistencia mediante el chat
      disponible dentro de la plataforma.
    </p>
  </div>

  <div class="pr-card green">
    <span class="pr-icon">📧</span>
    <h4>Correo electrónico</h4>
    <p>
      Posibilidad de contactar con atención al cliente
      mediante correo electrónico.
    </p>
  </div>

  <div class="pr-card gold">
    <span class="pr-icon">📱</span>
    <h4>WhatsApp y teléfono</h4>
    <p>
      Canales de asistencia y números internacionales,
      según disponibilidad.
    </p>
  </div>
</div>

<div class="pr-note">
  <strong>🧳 Antes de contactar con asistencia</strong>
  <br>
  Ten a mano el número de reserva,
  el nombre del titular, las fechas del viaje
  y una descripción clara del problema.
</div>

<!-- CONSEJOS PRÁCTICOS -->

<h3 class="pr-title">🎯 13. Cómo aprovechar mejor la plataforma</h3>

<div class="pr-two">
  <div class="pr-card green">
    <span class="pr-icon">📅</span>
    <h4>Compara varias fechas</h4>
    <p>
      Si tienes flexibilidad, prueba períodos diferentes.
      Un pequeño cambio de fechas puede modificar
      considerablemente el precio.
    </p>
  </div>

  <div class="pr-card blue">
    <span class="pr-icon">🏨</span>
    <h4>Comprueba el tipo de habitación</h4>
    <p>
      Antes de comparar dos precios,
      verifica que las habitaciones
      y los regímenes sean equivalentes.
    </p>
  </div>

  <div class="pr-card gold">
    <span class="pr-icon">⭐</span>
    <h4>Comprueba los puntos disponibles</h4>
    <p>
      Con Elite o Turbo,
      revisa cuántos Puntos de Fidelidad
      puedes aplicar a la reserva.
    </p>
  </div>

  <div class="pr-card purple">
    <span class="pr-icon">💵</span>
    <h4>Utiliza el cashback</h4>
    <p>
      Los Créditos de Viaje pueden reducir
      el importe final, incluso hasta cero
      en las reservas elegibles.
    </p>
  </div>

  <div class="pr-card blue">
    <span class="pr-icon">🎫</span>
    <h4>Comparte con los Usuarios Adicionales</h4>
    <p>
      Las cuentas adicionales pueden reservar
      independientemente y generar
      Créditos de Viaje para el titular principal.
    </p>
  </div>

  <div class="pr-card green">
    <span class="pr-icon">🔎</span>
    <h4>Comprueba todas las condiciones</h4>
    <p>
      Antes de pagar, verifica
      las condiciones de cancelación,
      impuestos, servicios incluidos,
      confirmación y requisitos de la reserva.
    </p>
  </div>
</div>

<!-- PREGUNTAS FRECUENTES -->

<h3 class="pr-title">❓ 14. Preguntas frecuentes</h3>

<details>
  <summary>🏨 ¿Cuántos hoteles están disponibles?</summary>
  <div>
    El catálogo incluye más de 2 millones
    de alojamientos en todo el mundo.
    <br><br>
    La disponibilidad real depende
    del destino, de las fechas y de los proveedores.
  </div>
</details>

<details>
  <summary>✈️ ¿Los vuelos siempre cuestan menos que en las webs públicas?</summary>
  <div>
    No necesariamente.
    <br><br>
    Los precios pueden ser similares
    a los de las aerolíneas.
    La ventaja también puede proceder
    de los Créditos de Viaje
    o de condiciones específicas de la reserva.
  </div>
</details>

<details>
  <summary>🏨 ¿Cuántas habitaciones puedo reservar con una sola cuenta?</summary>
  <div>
    Una cuenta permite reservar hasta 5 habitaciones
    simultáneamente, para un máximo de 10 adultos
    y 6 niños.
  </div>
</details>

<details>
  <summary>💵 ¿Cuándo recibo el cashback?</summary>
  <div>
    Los Créditos de Viaje generados
    por las reservas elegibles se acreditan
    7 días después de finalizar la estancia o el viaje.
  </div>
</details>

<details>
  <summary>🚗 ¿Puedo recoger un coche de alquiler sin tarjeta de crédito?</summary>
  <div>
    El procedimiento de alquiler requiere
    una tarjeta de crédito a nombre
    del conductor principal.
    <br><br>
    Antes de reservar, comprueba los requisitos
    y las condiciones de la compañía.
  </div>
</details>

<details>
  <summary>⏳ Mi reserva aparece como «Pendiente». ¿Qué hago?</summary>
  <div>
    Comprueba el estado de la reserva.
    <br><br>
    El sistema puede buscar disponibilidad
    con otros proveedores durante unos 30 minutos.
    <br><br>
    Si no consigue confirmarla,
    la transacción se cancela
    y se inicia la devolución del importe.
  </div>
</details>

<details>
  <summary>🎟️ ¿Puedo reservar un crucero con VIP?</summary>
  <div>
    Los cruceros forman parte de los servicios adicionales
    disponibles para miembros Elite y Turbo.
  </div>
</details>

<details>
  <summary>🏝️ ¿Qué diferencia hay entre The Club y Life Experience?</summary>
  <div>
    <strong>The Club:</strong>
    sección dedicada a estancias seleccionadas
    en hoteles y resorts, con posibilidad
    de aplicar grandes cantidades de puntos.
    <br><br>
    <strong>Life Experience:</strong>
    paquetes vacacionales y experiencias de grupo
    organizadas para la comunidad,
    con actividades y servicios específicos.
  </div>
</details>

<!-- CUESTIONARIO -->

<h3 class="pr-title">🧠 15. Pon a prueba tus conocimientos</h3>

<div class="pr-quiz">
  <span class="pr-kicker">PREGUNTA 01</span>
  <h4>¿Cuántos servicios incluye Travel Advantage?</h4>
  <p>A. 9 en total</p>
  <p>B. 20 en total</p>
  <p>C. 50 en total</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. 20 servicios.</strong>
      VIP incluye los 9 servicios básicos,
      mientras que Elite y Turbo ofrecen la gama completa.
    </div>
  </details>
</div>

<div class="pr-quiz">
  <span class="pr-kicker">PREGUNTA 02</span>
  <h4>¿Cuántas habitaciones puedo incluir en una reserva con una cuenta?</h4>
  <p>A. 2</p>
  <p>B. 5</p>
  <p>C. 10</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. 5 habitaciones.</strong>
      El límite por cuenta es de 10 adultos y 6 niños.
    </div>
  </details>
</div>

<div class="pr-quiz">
  <span class="pr-kicker">PREGUNTA 03</span>
  <h4>¿En qué categorías pueden encontrarse algunos de los mayores descuentos?</h4>
  <p>A. Principalmente hoteles y resorts</p>
  <p>B. Siempre en los vuelos económicos</p>
  <p>C. Solamente en el alquiler de coches</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>A.</strong>
      Hoteles y resorts están entre las categorías
      con mayor potencial de ahorro.
    </div>
  </details>
</div>

<div class="pr-quiz">
  <span class="pr-kicker">PREGUNTA 04</span>
  <h4>Si encuentro una habitación más barata en otra web, ¿cuándo debo solicitar la garantía del 150 %?</h4>
  <p>A. Dentro de las 24 horas</p>
  <p>B. Dentro de 7 días</p>
  <p>C. Dentro de un mes</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>A. Dentro de las 24 horas.</strong>
      La comparación debe referirse
      a la misma habitación y condiciones equivalentes.
    </div>
  </details>
</div>

<div class="pr-quiz">
  <span class="pr-kicker">PREGUNTA 05</span>
  <h4>¿Cuánto puede durar la verificación de una reserva «Pendiente»?</h4>
  <p>A. Aproximadamente 30 minutos</p>
  <p>B. 7 días</p>
  <p>C. 30 días</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>A.</strong>
      El sistema puede buscar la habitación
      con otros proveedores durante unos 30 minutos.
    </div>
  </details>
</div>

<div class="pr-quiz">
  <span class="pr-kicker">PREGUNTA 06</span>
  <h4>¿Puedo combinar Puntos de Fidelidad y Créditos de Viaje en una reserva elegible?</h4>
  <p>A. Sí</p>
  <p>B. No</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>A. Sí.</strong>
      Puedes aplicar primero los puntos permitidos
      y después utilizar Créditos de Viaje
      para reducir el importe restante.
    </div>
  </details>
</div>

<div class="pr-quiz">
  <span class="pr-kicker">PREGUNTA 07</span>
  <h4>Al recoger un coche de alquiler, ¿qué tarjeta se requiere?</h4>
  <p>A. Cualquier tarjeta</p>
  <p>B. Una tarjeta de crédito del conductor principal</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      La tarjeta debe estar a nombre
      del conductor principal.
    </div>
  </details>
</div>

<!-- RESUMEN -->

<h3 class="pr-title">🎯 La idea que debes recordar</h3>

<div class="pr-summary">
  <h4>🌍 Una plataforma, muchas posibilidades</h4>
  <p>
    Travel Advantage permite organizar viajes
    desde un único portal con 20 servicios.
    <br><br>
    Puedes buscar hoteles y resorts,
    reservar transportes, organizar experiencias
    y elegir servicios de protección del viaje.
    <br><br>
    Los miembros Elite y Turbo
    también tienen acceso a The Club,
    Life Experience, cruceros
    y herramientas de búsqueda avanzadas.
    <br><br>
    <strong>
      Para aprovechar mejor la plataforma,
      compara siempre las condiciones completas,
      comprueba los beneficios disponibles
      y conserva la confirmación de la reserva.
    </strong>
  </p>
</div>

</div>
</section>
`);
