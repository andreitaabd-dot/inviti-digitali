
window.registraSezione("piattaforma", `
<section class="section" id="piattaforma" data-group="viaggi">

<style>
#piattaforma .eco-intro {
  display:grid;
  grid-template-columns:1.15fr 1fr;
  gap:22px;
  align-items:center;
  margin-bottom:28px;
}
#piattaforma .eco-intro img {
  display:block;
  width:100%;
  height:auto;
  max-height:420px;
  object-fit:contain;
  object-position:center;
  border-radius:18px;
}
#piattaforma .eco-intro p {
  color:#536d7d;
  line-height:1.75;
}
#piattaforma .eco-eyebrow {
  display:inline-block;
  color:#087f8b;
  background:#e8f8f6;
  font-size:11px;
  font-weight:800;
  letter-spacing:.09em;
  text-transform:uppercase;
  border-radius:30px;
  padding:7px 12px;
}
#piattaforma .eco-title {
  font-size:25px;
  color:#09243d;
  margin:26px 0 15px;
}
#piattaforma .eco-small {
  color:#718795;
  font-size:12px;
  line-height:1.6;
}
#piattaforma .eco-flow {
  background:linear-gradient(145deg,#09243d,#0b5a77);
  border-radius:22px;
  padding:28px 20px;
  color:white;
  margin:25px 0;
  text-align:center;
}
#piattaforma .eco-node {
  border:1px solid #ffffff55;
  background:#ffffff15;
  border-radius:17px;
  padding:19px;
  max-width:430px;
  margin:auto;
}
#piattaforma .eco-node strong {
  display:block;
  font-size:22px;
  margin-bottom:7px;
}
#piattaforma .eco-node span {
  display:block;
  color:#d6edf4;
  font-size:13px;
  line-height:1.6;
}
#piattaforma .eco-node.travel {
  background:#ffffff;
  color:#09243d;
}
#piattaforma .eco-node.travel span {
  color:#536d7d;
}
#piattaforma .eco-arrow {
  padding:13px;
  font-size:23px;
  color:#92e7e1;
}
#piattaforma .eco-branches {
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:12px;
  max-width:530px;
  margin:16px auto 0;
}
#piattaforma .eco-branch {
  background:#ffffff14;
  border:1px solid #ffffff35;
  border-radius:15px;
  padding:17px 12px;
}
#piattaforma .eco-branch b {
  display:block;
  font-size:17px;
  margin-bottom:6px;
}
#piattaforma .eco-branch span {
  font-size:12px;
  line-height:1.6;
  color:#d6edf4;
}
#piattaforma .eco-grid {
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:14px;
  margin:18px 0;
}
#piattaforma .eco-card {
  padding:22px;
  background:#f2f8fb;
  border:1px solid #e0edf3;
  border-radius:17px;
}
#piattaforma .eco-card.blue {
  background:#eef7ff;
}
#piattaforma .eco-card.gold {
  background:#fff8e8;
  border-color:#f7e5b5;
}
#piattaforma .eco-card.green {
  background:#ecf9f8;
}
#piattaforma .eco-card .emoji {
  font-size:29px;
  margin-bottom:12px;
}
#piattaforma .eco-card h4 {
  font-size:18px;
  margin:0 0 9px;
}
#piattaforma .eco-card p {
  margin:0;
  color:#526c7c;
  font-size:13px;
  line-height:1.7;
}
#piattaforma .eco-stat {
  font-family:Outfit,sans-serif;
  font-size:30px;
  font-weight:800;
  color:#0878b9;
  margin-bottom:6px;
}
#piattaforma .eco-label {
  display:inline-block;
  border-radius:20px;
  padding:5px 10px;
  background:#e8f8f6;
  color:#087f8b;
  font-weight:800;
  font-size:11px;
  margin-bottom:10px;
}
#piattaforma .eco-chain {
  display:flex;
  align-items:stretch;
  justify-content:space-between;
  gap:8px;
  margin:20px 0;
}
#piattaforma .eco-chain > div {
  flex:1;
  min-width:0;
  padding:17px 10px;
  border-radius:14px;
  background:#eef7fa;
  text-align:center;
  font-size:13px;
  line-height:1.55;
}
#piattaforma .eco-chain b {
  display:block;
  margin-bottom:5px;
  color:#0c526f;
}
#piattaforma .eco-chain .eco-separator {
  flex:0 0 auto;
  align-self:center;
  padding:0;
  background:transparent;
  color:#1594a1;
  font-weight:bold;
  font-size:23px;
}
#piattaforma .eco-quiz {
  background:#f6f1ff;
  border:1px solid #e8defd;
  border-radius:18px;
  padding:22px;
  margin:20px 0;
}
#piattaforma .eco-quiz h4 {
  margin:0 0 12px;
  font-size:18px;
}
#piattaforma .eco-quiz details {
  margin-top:13px;
  background:#fff;
}
#piattaforma .eco-answer {
  color:#315b4d;
}
#piattaforma .eco-placeholder {
  background:repeating-linear-gradient(
    -45deg,#f4f8fa,#f4f8fa 12px,#edf3f6 12px,#edf3f6 24px
  );
  border:2px dashed #bdd2dd;
  border-radius:18px;
  min-height:170px;
  padding:25px;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:9px;
  text-align:center;
  margin:18px 0;
}
#piattaforma .eco-placeholder span {
  font-size:38px;
}
#piattaforma .eco-placeholder strong {
  color:#31556b;
}
#piattaforma .eco-placeholder small {
  color:#718795;
}
#piattaforma .eco-note {
  margin-top:22px;
  padding:16px 19px;
  background:#f8fbfc;
  border:1px solid #e1ebf0;
  border-radius:13px;
  color:#647e8d;
  font-size:12px;
  line-height:1.75;
}
@media(max-width:700px) {
  #piattaforma .eco-intro,
  #piattaforma .eco-grid {
    grid-template-columns:1fr;
  }
  #piattaforma .eco-chain {
    flex-direction:column;
  }
  #piattaforma .eco-chain .eco-separator {
    transform:rotate(90deg);
  }
  #piattaforma .eco-flow {
    padding:20px 13px;
  }
  #piattaforma .eco-branches {
    grid-template-columns:1fr;
  }
}
</style>

<div class="section-head">
  <span class="kicker">Capítulo 01 · Los fundamentos</span>
  <h2>MWR Life y Travel Advantage</h2>
  <p>
    Dos nombres, un único ecosistema. Descubre quién gestiona
    el proyecto, cómo funciona el servicio de viajes
    y qué papel desempeñan los clientes y los Ambassadors.
  </p>
</div>

<div class="section-body">

  <!-- INTRODUCCIÓN -->

  <div class="eco-intro">
    <div>
      <span class="eco-eyebrow">Empecemos por lo básico</span>
      <h3 style="font-size:27px;margin:14px 0">
        ¿Cuál es la diferencia?
      </h3>
      <p>
        <strong>MWR Life</strong> es la empresa matriz:
        gestiona la infraestructura comercial,
        administrativa y la oportunidad de negocio.
      </p>
      <p>
        <strong>Travel Advantage</strong> es el servicio
        que permite a los clientes buscar
        y reservar viajes a través de una plataforma
        privada reservada a los miembros.
      </p>
    </div>

    <img
      src="../assets/intro-ecosistema-es.webp"
      alt="Viajes y destinos de Travel Advantage"
      loading="lazy"
    >
  </div>

  <!-- MAPA DEL ECOSISTEMA -->

  <h3 class="eco-title">🧭 El mapa del ecosistema</h3>

  <div class="eco-flow">

    <div class="eco-node">
      <strong>🏢 MWR LIFE</strong>
      <span>
        Empresa matriz · Propietaria de la plataforma
        <br>
        Estructura comercial · Plan de compensación
      </span>
    </div>

    <div class="eco-arrow">↓</div>

    <div class="eco-node travel">
      <strong>✈️ TRAVEL ADVANTAGE</strong>
      <span>
        Plataforma privada para reservar viajes,
        reservada a miembros con suscripción.
      </span>
    </div>

    <div class="eco-arrow">↓</div>

    <div class="eco-branches">

      <div class="eco-branch">
        <b>🧳 CLIENTE</b>
        <span>
          Utiliza los servicios de viaje
          y las ventajas de la membresía.
        </span>
      </div>

      <div class="eco-branch">
        <b>🤝 AMBASSADOR</b>
        <span>
          Promociona las membresías
          y desarrolla una actividad independiente.
        </span>
      </div>

    </div>

  </div>

  <!-- INFOGRAFÍA DEL ECOSISTEMA -->

  <div style="
    display:flex;
    justify-content:center;
    align-items:center;
    width:100%;
    margin:30px auto;
  ">
    <img
      src="../assets/infografica-ecosistema-es.webp"
      alt="Ecosistema MWR Life y Travel Advantage"
      loading="lazy"
      style="
        display:block;
        width:100%;
        max-width:1100px;
        height:auto;
        object-fit:contain;
        border-radius:18px;
      "
    >
  </div>

  <!-- MWR LIFE -->

  <h3 class="eco-title">🏢 1. Conozcamos MWR Life</h3>

  <div class="eco-grid">

    <div class="eco-card blue">
      <div class="emoji">📅</div>
      <div class="eco-stat">2013</div>
      <h4>Su fundación</h4>
      <p>
        MWR Life fue fundada por
        <strong>Yoni Ashurov</strong>.
        Opera en el sector del network marketing,
        también conocido como marketing de referencia.
      </p>
    </div>

    <div class="eco-card green">
      <div class="emoji">🌍</div>
      <div class="eco-stat">150+</div>
      <h4>Presencia internacional</h4>
      <p>
        Según la información de la empresa
        proporcionada, MWR Life está presente
        en más de 150 países, operando dentro
        del marco de la normativa aplicable.
      </p>
    </div>

    <div class="eco-card">
      <div class="emoji">🧩</div>
      <h4>Su función</h4>
      <p>
        Es la empresa propietaria de
        Travel Advantage y gestiona la estructura
        comercial y administrativa del ecosistema.
      </p>
    </div>

    <div class="eco-card gold">
      <div class="emoji">💼</div>
      <div class="eco-stat">$99</div>
      <h4>Licencia Ambassador</h4>
      <p>
        Quien desee promocionar el servicio
        como actividad puede activar la licencia
        <strong>Lifestyle Ambassador</strong>,
        cuyo coste indicado es de
        <strong>99 dólares al año</strong>.
      </p>
    </div>

  </div>

  <details>
    <summary>🔍 ¿Qué significa network marketing?</summary>
    <div>
      Es un modelo de distribución basado
      en la promoción y en la relación directa
      con los clientes, en lugar de depender
      exclusivamente de los canales publicitarios
      tradicionales.
      <br><br>
      En el modelo MWR Life descrito,
      la parte económica debe estar vinculada
      a las membresías y sus renovaciones,
      no al simple hecho de incorporar
      a nuevas personas.
    </div>
  </details>

  <details>
    <summary>💰 ¿Cómo funciona el plan de compensación?</summary>
    <div>
      El plan se presenta como
      <strong>meritocrático</strong> y está organizado
      en <strong>9 áreas de remuneración</strong>.
      <br><br>
      Las comisiones están relacionadas
      con la activación y la renovación
      de las membresías VIP, Elite y Turbo.
      <br><br>
      <strong>No se contemplan comisiones
      por el simple reclutamiento.</strong>
      <br><br>
      Cada área, sus condiciones y requisitos
      se explicarán en el capítulo dedicado
      al plan de compensación.
    </div>
  </details>

  <div class="fact caution">
    <strong>⚠️ Recuerda</strong>
    <br>
    Convertirse en Ambassador no garantiza
    automáticamente ingresos.
    Las comisiones dependen de las actividades
    realmente realizadas y del cumplimiento
    de las condiciones del plan.
  </div>

  <!-- TRAVEL ADVANTAGE -->

  <h3 class="eco-title">✈️ 2. Conozcamos Travel Advantage</h3>

  <div class="eco-grid">

    <div class="eco-card blue">
      <div class="emoji">🗺️</div>
      <h4>¿Qué es?</h4>
      <p>
        Una plataforma privada para reservar viajes,
        que puede clasificarse como
        <strong>Online Travel Agency (OTA)</strong>.
        Está reservada a los usuarios
        que disponen de una membresía.
      </p>
    </div>

    <div class="eco-card">
      <div class="emoji">🏛️</div>
      <div class="eco-stat">2017</div>
      <h4>Incorporación a MWR Life</h4>
      <p>
        Según el material proporcionado,
        MWR Life adquirió Travel Advantage
        en 2017. La plataforma se presenta
        como registrada en Europa.
      </p>
    </div>

  </div>

  <div class="eco-note">
  <strong>🌍 Formación sobre la plataforma Travel Advantage</strong>
  <p>
    Aprende a utilizar la plataforma, explorar todas
    sus funcionalidades, realizar búsquedas, comparar
    precios y aprovechar al máximo los beneficios disponibles.
  </p>
  <a href="#formazione-piattaforma"
     style="display:inline-block;margin-top:10px;
            padding:11px 17px;border-radius:10px;
            background:#0c8b96;color:white;
            text-decoration:none;font-weight:700;">
    📚 Ir a la formación sobre la plataforma →
  </a>
</div>

  <h3 class="eco-title">🔄 ¿Cómo funciona el modelo comercial?</h3>

  <div class="eco-chain">

    <div>
      <b>🏨 Proveedores</b>
      Hoteles, resorts y mayoristas
      del sector turístico
    </div>

    <div class="eco-separator">→</div>

    <div>
      <b>✈️ Travel Advantage</b>
      Acceso a tarifas exclusivas
      y servicios de viaje
    </div>

    <div class="eco-separator">→</div>

    <div>
      <b>🧳 Miembro</b>
      Busca, compara y reserva
    </div>

  </div>

  <div class="fact">
    <strong>💡 La idea detrás del modelo</strong>
    <br>
    Travel Advantage declara que utiliza
    relaciones comerciales con proveedores mayoristas
    (<em>wholesalers</em>) y un sistema de acceso
    mediante membresía, reduciendo algunos componentes
    de coste habituales en la distribución pública.
    <br><br>
    El objetivo es ofrecer tarifas competitivas
    frente a plataformas públicas como Booking.com
    o Expedia.
    <br><br>
    Sin embargo, el ahorro real debe comprobarse
    en cada reserva, comparando condiciones equivalentes.
  </div>

  <!-- MEMBRESÍAS -->

  <h3 class="eco-title">🎟️ 3. Las tres membresías</h3>

  <div class="tiles">

    <div class="tile blue">
      <span class="eco-label">Nivel 1</span>
      <h3>VIP</h3>
      <p>
        Membresía privada con una cuota
        mensual de suscripción y acceso
        a los servicios incluidos en el plan.
      </p>
    </div>

    <div class="tile gold">
      <span class="eco-label">Nivel 2</span>
      <h3>Elite</h3>
      <p>
        Membresía con condiciones
        y beneficios específicos
        del nivel Elite.
      </p>
    </div>

    <div class="tile purple">
      <span class="eco-label">Nivel 3</span>
      <h3>Turbo</h3>
      <p>
        Membresía con beneficios adicionales,
        incluido el sistema mejorado
        de Puntos de Fidelidad descrito
        en el material formativo.
      </p>
    </div>

  </div>

  <p class="eco-small">
    Los precios, características y diferencias
    operativas se explican con más detalle
    en el Capítulo 2 — Membresías VIP, Elite y Turbo.
  </p>

  <!-- PUNTOS Y CRÉDITOS -->

  <h3 class="eco-title">🎁 4. Las ventajas relacionadas con los viajes</h3>

  <div class="eco-grid">

    <div class="eco-card green">
      <div class="emoji">⭐</div>
      <h4>Puntos de Fidelidad</h4>
      <p>
        El sistema descrito contempla
        la asignación de puntos vinculados
        a la cuota mensual.
        <br><br>
        El valor reconocido equivale
        al 100 % de la cuota
        o hasta el doble con el nivel Turbo.
        <br><br>
        Los puntos pueden utilizarse
        conforme a las normas del programa
        para hoteles, resorts
        <strong>The Club</strong> y paquetes
        <strong>Life Experience</strong>.
      </p>
    </div>

    <div class="eco-card gold">
      <div class="emoji">💵</div>
      <h4>Créditos de Viaje</h4>
      <p>
        Un mecanismo de devolución de valor
        presentado como
        <strong>cashback en dólares</strong>,
        generado por las reservas elegibles.
        <br><br>
        Puede incluir vuelos, alojamientos,
        transportes y actividades.
        <br><br>
        Según el material proporcionado,
        los créditos no tienen fecha de caducidad.
        Su uso y disponibilidad están sujetos
        a las normas del programa.
      </p>
    </div>

  </div>

  <div class="fact caution">
    <strong>
      ⭐ Los puntos y 💵 los créditos no son lo mismo.
    </strong>
    <br>
    Los puntos forman parte del programa
    de fidelidad y tienen formas de uso específicas.
    Los Créditos de Viaje proceden
    de reservas elegibles.
    <br><br>
    Ninguno debe confundirse
    con dinero que se pueda retirar libremente.
  </div>

  <!-- GARANTÍAS -->

  <h3 class="eco-title">🛡️ 5. Seguridad y garantías</h3>

  <p style="line-height:1.75;color:#536d7d">
    Viajar con tranquilidad también significa
    conocer las protecciones disponibles.
    Travel Advantage ofrece dos garantías importantes:
    una relacionada con la membresía
    y otra con el precio de las reservas.
  </p>

  <div class="eco-grid">

    <div class="eco-card green">
      <div class="emoji">✅</div>
      <div class="eco-stat">14 días</div>
      <h4>Garantía de satisfacción o reembolso</h4>
      <p>
        ¿Has activado una membresía Travel Advantage
        y has cambiado de opinión?
        <br><br>
        Durante los primeros
        <strong>14 días</strong>
        puedes solicitar el
        <strong>reembolso íntegro de la membresía</strong>,
        por cualquier motivo.
        <br><br>
        Esta garantía se aplica a las membresías,
        <strong>
          tanto si solo deseas viajar
          como si decides desarrollar
          la actividad como Ambassador.
        </strong>
        <br><br>
        Sin preguntas, sin retenciones
        y sin llamadas para convencerte de continuar.
      </p>
    </div>

    <div class="eco-card gold">
      <div class="emoji">🏆</div>
      <div class="eco-stat">150%</div>
      <h4>Garantía del mejor precio</h4>
      <p>
        ¿Has reservado un hotel en Travel Advantage
        y encuentras el mismo establecimiento,
        en las mismas fechas y condiciones,
        a un precio inferior en un portal público?
        <br><br>
        Para las reservas que cumplen
        las condiciones de la garantía,
        Travel Advantage reconoce
        <strong>el 150 % de la diferencia</strong>:
        la diferencia de precio más una bonificación
        adicional equivalente al 50 %
        de esa misma diferencia.
      </p>
    </div>

  </div>

  <h3 class="eco-title">💡 Ejemplo práctico: garantía del 150 %</h3>

  <div class="eco-chain">

    <div>
      <b>✈️ Travel Advantage</b>
      Hotel reservado por
      <strong>500 €</strong>
    </div>

    <div class="eco-separator">→</div>

    <div>
      <b>🔎 Portal público</b>
      Mismo hotel y condiciones
      por <strong>450 €</strong>
    </div>

    <div class="eco-separator">→</div>

    <div>
      <b>🎁 Garantía del 150 %</b>
      Diferencia de 50 € + bonificación de 25 €
      = <strong>75 €</strong>
    </div>

  </div>

  <div class="fact">
    <strong>🎯 ¿Qué significa?</strong>
    <br>
    En el ejemplo, la diferencia de precio es de 50 €.
    La garantía del 150 % contempla
    un reconocimiento total de
    <strong>75 €</strong>,
    siempre que la reserva cumpla
    todos los requisitos establecidos.
  </div>

  <h3 class="eco-title">🌍 Referencias y protecciones turísticas</h3>

  <p style="line-height:1.75;color:#536d7d">
    Travel Advantage opera en el sector
    turístico europeo y presenta
    las siguientes referencias profesionales
    y mecanismos de protección.
  </p>

  <div class="eco-grid">

    <div class="eco-card">
      <div class="emoji">🌐</div>
      <h4>ETOA</h4>
      <p>
        European Tourism Association:
        asociación profesional
        del sector turístico europeo.
      </p>
    </div>

    <div class="eco-card blue">
      <div class="emoji">🇫🇷</div>
      <h4>ATOUT France</h4>
      <p>
        Agencia francesa de desarrollo turístico
        que también desempeña funciones
        de registro de operadores turísticos.
      </p>
    </div>

    <div class="eco-card green">
      <div class="emoji">✈️</div>
      <h4>IATA-TIDS</h4>
      <p>
        Sistema internacional de identificación
        de operadores e intermediarios
        del sector de los viajes.
      </p>
    </div>

    <div class="eco-card gold">
      <div class="emoji">🔐</div>
      <h4>Allianz</h4>
      <p>
        Fondo de garantía indicado
        para las protecciones previstas
        en el ámbito de los servicios turísticos.
      </p>
    </div>

  </div>

  <h3 class="eco-title">🧠 Pon a prueba tus conocimientos</h3>

  <div class="eco-quiz">
    <span class="eco-label">PREGUNTA</span>
    <h4>
      Si activo solamente una membresía Travel Advantage,
      sin convertirme en Ambassador,
      ¿tengo igualmente la garantía de los 14 días?
    </h4>

    <p>A. No, solo se aplica a quienes desarrollan la actividad</p>
    <p>B. Sí, se aplica a las membresías Travel Advantage</p>

    <details>
      <summary>👀 Descubre la respuesta</summary>
      <div class="eco-answer">
        ✅ <strong>B. ¡Correcto!</strong>
        <br>
        La garantía corresponde a la membresía,
        independientemente de la decisión
        de convertirse en Ambassador.
      </div>
    </details>
  </div>

  <!-- SINERGIA -->

  <h3 class="eco-title">🤝 6. ¿Por qué trabajan juntos?</h3>

  <div class="eco-chain">

    <div>
      <b>🏢 MWR Life</b>
      Gestiona la empresa y la red comercial
    </div>

    <div class="eco-separator">+</div>

    <div>
      <b>✈️ Travel Advantage</b>
      Ofrece un servicio turístico concreto
    </div>

    <div class="eco-separator">=</div>

    <div>
      <b>🌍 Ecosistema</b>
      Uso personal y promoción del servicio
    </div>

  </div>

  <div class="quote">
    «Travel Advantage es el servicio.
    MWR Life es la empresa que lo respalda
    y organiza su promoción».
  </div>

  <div class="eco-grid">

    <div class="eco-card blue">
      <div class="emoji">🧳</div>
      <h4>Si quieres viajar</h4>
      <p>
        Puedes utilizar la plataforma
        como cliente, eligiendo
        la membresía que mejor se adapte
        a tus necesidades y reservando
        los servicios disponibles.
      </p>
    </div>

    <div class="eco-card gold">
      <div class="emoji">🚀</div>
      <h4>Si quieres desarrollar una actividad</h4>
      <p>
        También puedes valorar el papel
        de Lifestyle Ambassador:
        promocionas las membresías
        y puedes generar comisiones
        conforme al plan y a los requisitos
        establecidos.
      </p>
    </div>

  </div>

  <details>
    <summary>
      📌 ¿Qué significa desarrollar una actividad independiente?
    </summary>
    <div>
      El Ambassador puede dedicarse
      a la promoción del servicio
      y al desarrollo de su propia
      actividad comercial.
      <br><br>
      La posibilidad de generar
      comisiones de forma continuada
      depende de los clientes activos,
      las renovaciones y las condiciones del plan.
      <br><br>
      No representa una renta automática,
      garantizada o independiente
      de cualquier actividad.
    </div>
  </details>

  <!-- QUIZ -->

  <h3 class="eco-title">🧠 7. Pon a prueba tus conocimientos</h3>

  <div class="eco-quiz">
    <span class="eco-label">PREGUNTA 01</span>
    <h4>¿Quién es el propietario de Travel Advantage?</h4>

    <p>A. Los Ambassadors</p>
    <p>B. MWR Life</p>
    <p>C. Los clientes VIP</p>

    <details>
      <summary>👀 Descubre la respuesta</summary>
      <div class="eco-answer">
        ✅ <strong>B. MWR Life.</strong>
        <br>
        Es la empresa matriz propietaria
        de la plataforma.
      </div>
    </details>
  </div>

  <div class="eco-quiz">
    <span class="eco-label">PREGUNTA 02</span>
    <h4>
      ¿Es necesario convertirse en Ambassador
      para reservar unas vacaciones?
    </h4>

    <p>A. Sí, siempre</p>
    <p>B. No, puedes ser simplemente cliente</p>

    <details>
      <summary>👀 Descubre la respuesta</summary>
      <div class="eco-answer">
        ✅ <strong>B.</strong>
        <br>
        El cliente utiliza la plataforma
        mediante una membresía,
        sin necesidad de activar
        la licencia Ambassador.
      </div>
    </details>
  </div>

  <div class="eco-quiz">
    <span class="eco-label">PREGUNTA 03</span>
    <h4>
      ¿Un Ambassador recibe comisiones
      simplemente por incorporar
      a una persona nueva?
    </h4>

    <p>A. Sí</p>
    <p>B. No, las comisiones están vinculadas a las membresías</p>

    <details>
      <summary>👀 Descubre la respuesta</summary>
      <div class="eco-answer">
        ✅ <strong>B.</strong>
        <br>
        El modelo descrito vincula
        las comisiones con la activación
        y renovación de las membresías,
        no con el simple reclutamiento.
      </div>
    </details>
  </div>

  <div class="eco-quiz">
    <span class="eco-label">PREGUNTA 04</span>
    <h4>
      ¿Los Puntos de Fidelidad
      y los Créditos de Viaje son lo mismo?
    </h4>

    <p>A. Sí</p>
    <p>B. No, funcionan de manera diferente</p>

    <details>
      <summary>👀 Descubre la respuesta</summary>
      <div class="eco-answer">
        ✅ <strong>B.</strong>
        <br>
        Los puntos están vinculados
        al programa de fidelidad;
        los Créditos de Viaje proceden
        de las reservas elegibles.
      </div>
    </details>
  </div>

  <!-- RESUMEN -->

  <h3 class="eco-title">🎯 La idea que debes recordar</h3>

  <div class="fact">
    <strong>
      MWR Life = empresa y oportunidad comercial.
    </strong>
    <br>
    <strong>
      Travel Advantage = plataforma y servicios de viaje.
    </strong>
    <br><br>
    El cliente utiliza el servicio.
    El Ambassador puede promocionarlo
    como actividad, conforme a las normas
    del plan de compensación.
  </div>

  <div class="eco-note">
    <strong>Nota para el Atlas del Equipo:</strong>
    capítulo formativo basado en la información
    proporcionada para el proyecto.
    <br><br>
    Los costes, beneficios, rangos,
    registros, coberturas y condiciones económicas
    deben contrastarse con la documentación
    oficial vigente antes de su uso público.
    <br><br>
    Este material no constituye
    una comunicación oficial
    de MWR Life o Travel Advantage.
  </div>

</div>
</section>
`);
