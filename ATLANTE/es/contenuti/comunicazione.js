
window.registraSezione("comunicazione", `
<section class="section" id="comunicazione" data-group="formazione">

<style>
#comunicazione{--cm-ink:#123650;--cm-muted:#536d7d;--cm-line:#dfebf0}
#comunicazione .cm-title{font-size:23px;color:var(--cm-ink);margin:36px 0 16px}
#comunicazione .cm-lead{color:var(--cm-muted);font-size:14px;line-height:1.85;margin:12px 0 22px}
#comunicazione .cm-hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:23px;align-items:center;margin:18px 0 30px}
#comunicazione .cm-art{border-radius:22px;padding:28px 19px;text-align:center;background:linear-gradient(140deg,#102e52,#0a8998);color:white}
#comunicazione .cm-art-icon{font-size:62px;margin:12px auto}
#comunicazione .cm-art h4{color:white;font-size:22px;margin:10px 0}
#comunicazione .cm-art p{font-size:13px;line-height:1.8;color:#e1f6f8}
#comunicazione .cm-art-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:20px}
#comunicazione .cm-art-grid div{background:#ffffff22;border:1px solid #ffffff42;border-radius:12px;padding:14px 5px;font-size:11px;color:white}
#comunicazione .cm-art-grid span{display:block;font-size:24px;margin-bottom:7px}
#comunicazione .cm-kicker{display:inline-block;background:#e4f6f2;border-radius:30px;padding:7px 12px;color:#087d86;font-size:11px;font-weight:800;letter-spacing:.04em}
#comunicazione .cm-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:20px 0}
#comunicazione .cm-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:20px 0}
#comunicazione .cm-card{border:1px solid var(--cm-line);background:#f5f9fc;padding:21px;border-radius:17px;min-width:0}
#comunicazione .cm-card.blue{background:#edf7ff;border-color:#d0e5f7}
#comunicazione .cm-card.green{background:#eefaf4;border-color:#d1eadc}
#comunicazione .cm-card.gold{background:#fff8e9;border-color:#f0e1bc}
#comunicazione .cm-card.purple{background:#f6f0ff;border-color:#e6dafa}
#comunicazione .cm-card h4{font-size:17px;color:#153953;margin:9px 0}
#comunicazione .cm-card p{color:var(--cm-muted);font-size:13px;line-height:1.85;margin:8px 0}
#comunicazione .cm-icon{display:block;font-size:30px;margin:0 0 9px}
#comunicazione .cm-note{background:#eaf8f5;color:#315d56;border-left:4px solid #1aab96;border-radius:11px;padding:18px;margin:20px 0;font-size:13px;line-height:1.85}
#comunicazione .cm-warning{background:#fff8e9;color:#745c31;border-left:4px solid #d5a545;border-radius:11px;padding:18px;margin:20px 0;font-size:13px;line-height:1.85}
#comunicazione .cm-flow{display:flex;align-items:stretch;gap:9px;margin:24px 0}
#comunicazione .cm-flow-item{flex:1;min-width:0;background:#eff8fa;border:1px solid #d8ebef;border-radius:14px;padding:16px 11px;text-align:center}
#comunicazione .cm-flow-item strong{display:block;font-size:14px;color:#164b67;margin-bottom:8px}
#comunicazione .cm-flow-item span{display:block;font-size:12px;color:#597482;line-height:1.65}
#comunicazione .cm-arrow{align-self:center;font-size:23px;color:#0f9aaa;font-weight:850}
#comunicazione .cm-step{display:flex;gap:14px;align-items:flex-start;padding:16px 0;border-bottom:1px solid #e2edf0}
#comunicazione .cm-step:last-child{border-bottom:0}
#comunicazione .cm-step-number{background:#0d8997;color:white;border-radius:50%;width:36px;height:36px;flex:none;display:flex;align-items:center;justify-content:center;font-weight:800}
#comunicazione .cm-step strong{color:#193d55;font-size:15px}
#comunicazione .cm-step p{font-size:13px;line-height:1.8;color:var(--cm-muted);margin:7px 0}
#comunicazione .cm-script{background:#f6fafc;border:1px solid var(--cm-line);border-radius:17px;padding:21px;margin:19px 0}
#comunicazione .cm-script h4{color:#163d55;font-size:17px;margin:12px 0}
#comunicazione .cm-script p{font-size:13px;color:var(--cm-muted);line-height:1.85}
#comunicazione .cm-script blockquote{background:white;border-left:4px solid #0e97a2;border-radius:9px;padding:17px;margin:13px 0;color:#345a6e;font-size:14px;line-height:1.85}
#comunicazione .cm-number{font-size:30px;font-weight:850;color:#0b8b97}
#comunicazione .cm-bar{display:flex;overflow:hidden;height:14px;border-radius:15px;margin:24px 0}
#comunicazione .cm-bar-70{width:70%;background:#20aa92}
#comunicazione .cm-bar-20{width:20%;background:#379fd5}
#comunicazione .cm-bar-10{width:10%;background:#e5b54d}
#comunicazione .cm-table-wrap{overflow-x:auto;border:1px solid var(--cm-line);border-radius:14px;margin:19px 0}
#comunicazione .cm-table{width:100%;min-width:520px;border-collapse:collapse}
#comunicazione .cm-table th{background:#123650;color:white;text-align:left;padding:14px;font-size:12px}
#comunicazione .cm-table td{padding:13px;border-bottom:1px solid #e3edf1;color:#496779;font-size:12px;line-height:1.8;vertical-align:top}
#comunicazione .cm-table tr:nth-child(even) td{background:#f5f9fc}
#comunicazione details{border:1px solid var(--cm-line);border-radius:12px;padding:14px 16px;background:white;margin:12px 0}
#comunicazione details summary{font-size:13px;color:#1d5067;font-weight:800;cursor:pointer}
#comunicazione details>div{color:var(--cm-muted);font-size:13px;line-height:1.85;margin-top:12px}
#comunicazione .cm-quiz{background:#f6f1ff;border:1px solid #e5dcfa;border-radius:17px;padding:20px;margin:16px 0}
#comunicazione .cm-quiz h4{color:#263a55;font-size:16px;line-height:1.6;margin:11px 0}
#comunicazione .cm-quiz p{color:#57697d;font-size:13px;line-height:1.8}
#comunicazione .cm-quiz details{background:white}
#comunicazione .cm-final{background:linear-gradient(130deg,#103652,#0d8595);color:white;border-radius:18px;padding:25px;margin:24px 0}
#comunicazione .cm-final h4{font-size:21px;color:white;margin:0 0 12px}
#comunicazione .cm-final p{color:#e2f5f7;font-size:14px;line-height:1.85}
@media(max-width:850px){#comunicazione .cm-three{grid-template-columns:1fr}}
@media(max-width:700px){#comunicazione .cm-hero,#comunicazione .cm-two{grid-template-columns:1fr}#comunicazione .cm-flow{flex-direction:column}#comunicazione .cm-arrow{transform:rotate(90deg)}}
</style>

<!-- ENCABEZADO -->

<div class="section-head">
  <span class="kicker">Capítulo 11 · Formación Ambassador</span>
  <h2>Compartir y comunicar</h2>
  <p>
    Aprende a hablar de Travel Advantage con naturalidad,
    despertar interés, proponer recursos informativos
    y utilizar las redes sociales y las llamadas a tres.
  </p>
</div>

<div class="section-body">

<!-- INTRODUCCIÓN -->

<div class="cm-hero">
  <div>
    <span class="cm-kicker">LA BASE DE COMPARTIR</span>
    <h3 class="cm-title">💬 No intentes convencer: inicia una conversación</h3>
    <p class="cm-lead">
      En el método de formación de
      <strong>The Travel Legends</strong>,
      la comunicación es una de las herramientas
      fundamentales del Ambassador.
      <br><br>
      El objetivo no es convencer a todo el mundo
      de que se inscriba, sino descubrir si
      Travel Advantage puede resultar interesante
      para esa persona.
      <br><br>
      El principio es sencillo:
      <strong>escucha, haz preguntas,
      comparte información relevante
      y respeta las decisiones de los demás.</strong>
    </p>
  </div>

  <div class="cm-art">
    <div class="cm-art-icon">💬</div>
    <h4>Compartir, no perseguir</h4>
    <p>
      Una buena conversación comienza
      con la escucha y la curiosidad mutua.
    </p>
    <div class="cm-art-grid">
      <div><span>👂</span>Escucha</div>
      <div><span>❓</span>Pregunta</div>
      <div><span>🤝</span>Comparte</div>
    </div>
  </div>
</div>

<!-- PRINCIPIOS -->

<h3 class="cm-title">🧭 1. Los tres principios de la comunicación</h3>

<div class="cm-three">
  <div class="cm-card blue">
    <span class="cm-icon">👂</span>
    <h4>Quien pregunta dirige la conversación</h4>
    <p>
      Este principio formativo invita a hacer preguntas
      y escuchar las respuestas,
      en lugar de hablar constantemente del producto.
      <br><br>
      Las preguntas sirven para comprender,
      no para controlar a la otra persona.
    </p>
  </div>
  <div class="cm-card green">
    <span class="cm-icon">🎥</span>
    <h4>Propón una herramienta</h4>
    <p>
      El primer mensaje no necesita contener
      toda la presentación.
      <br><br>
      Puedes proponer un video, un webinar,
      un Travel Party o una llamada a tres
      para profundizar en el tema.
    </p>
  </div>
  <div class="cm-card gold">
    <span class="cm-icon">🦁</span>
    <h4>Corazón de león, piel de cordero</h4>
    <p>
      En el método del equipo,
      esta expresión representa la confianza
      en lo que compartes, acompañada
      de un tono tranquilo, amable y relajado.
      <br><br>
      Seguridad sin arrogancia ni presión.
    </p>
  </div>
</div>

<div class="cm-note">
  <strong>💡 Sorting: ¿qué significa?</strong>
  <br>
  Es el proceso de identificar qué personas
  tienen verdadero interés en conocer
  la plataforma o la actividad comercial.
  <br><br>
  No todos tienen que convertirse en clientes
  o Ambassadors. Un «no» es una respuesta válida
  que debemos respetar.
</div>

<!-- PRIMER CONTACTO -->

<h3 class="cm-title">🎯 2. ¿Cuál es el verdadero objetivo del primer contacto?</h3>

<div class="cm-flow">
  <div class="cm-flow-item">
    <strong>👋 Saludo</strong>
    <span>Comienza de manera personal.</span>
  </div>
  <div class="cm-arrow">→</div>
  <div class="cm-flow-item">
    <strong>❓ Interés</strong>
    <span>Descubre si a la persona le gusta viajar.</span>
  </div>
  <div class="cm-arrow">→</div>
  <div class="cm-flow-item">
    <strong>💡 Curiosidad</strong>
    <span>Explica brevemente qué podría interesarle.</span>
  </div>
  <div class="cm-arrow">→</div>
  <div class="cm-flow-item">
    <strong>🎥 Información</strong>
    <span>Propón un recurso informativo, si lo desea.</span>
  </div>
</div>

<div class="cm-two">
  <div class="cm-card green">
    <span class="cm-icon">✅</span>
    <h4>Qué hacer</h4>
    <p>
      ✅ Hacer una pregunta sencilla.
      <br>✅ Escuchar atentamente.
      <br>✅ Comprender su verdadero interés.
      <br>✅ Pedir permiso antes de enviar información.
      <br>✅ Responder con sinceridad.
    </p>
  </div>
  <div class="cm-card gold">
    <span class="cm-icon">🚫</span>
    <h4>Qué evitar</h4>
    <p>
      ❌ Enviar el mismo mensaje a todos.
      <br>❌ Insistir después de un rechazo.
      <br>❌ Enviar enlaces no solicitados.
      <br>❌ Prometer ganancias económicas.
      <br>❌ Ocultar información cuando te la preguntan.
    </p>
  </div>
</div>

<!-- TRES PREGUNTAS -->

<h3 class="cm-title">❓ 3. Las tres preguntas para despertar interés</h3>

<p class="cm-lead">
  El material formativo de Paolo propone
  una secuencia de tres preguntas
  para conocer el interés de cada persona.
  <br><br>
  Puedes utilizarlas como orientación,
  sin convertir la conversación en un interrogatorio.
</p>

<div class="cm-card">
  <div class="cm-step">
    <div class="cm-step-number">1</div>
    <div>
      <strong>¿Te gusta viajar?</strong>
      <p>Una pregunta sencilla para empezar a hablar de un interés común.</p>
    </div>
  </div>
  <div class="cm-step">
    <div class="cm-step-number">2</div>
    <div>
      <strong>¿Te gustaría viajar ahorrando dinero?</strong>
      <p>
        Permite descubrir si la persona
        quiere comparar alternativas para sus vacaciones.
      </p>
    </div>
  </div>
  <div class="cm-step">
    <div class="cm-step-number">3</div>
    <div>
      <strong>
        ¿Y si existiera una manera de viajar,
        ahorrar y conocer también una oportunidad
        para generar ingresos? ¿Te gustaría conocerla?
      </strong>
      <p>
        Introduce la posibilidad de conocer
        la actividad Ambassador, sin prometer
        resultados económicos.
      </p>
    </div>
  </div>
</div>

<div class="cm-warning">
  <strong>⚠️ No necesitas conseguir tres respuestas afirmativas.</strong>
  <br>
  La secuencia es una técnica de conversación,
  no una regla obligatoria.
  <br><br>
  Si a una persona solo le interesan los viajes,
  no es necesario proponerle el negocio.
  <br><br>
  Si pregunta directamente por precios o condiciones,
  responde de manera transparente,
  sin obligarla a ver un video primero.
</div>


<div class="cm-note">
  <strong>🎓 ¿Quieres aprender más sobre estas técnicas?</strong>
  <p>
    Descubre la formación práctica sobre
    invitación, presentación, edificación y cierre.
  </p>
  <a href="#formazione-invito-closing"
     style="display:inline-block;margin-top:10px;
            padding:11px 17px;border-radius:10px;
            background:#0c8b96;color:white;
            text-decoration:none;font-weight:700;">
    📚 Ir a la formación completa →
  </a>
</div>


<div class="cm-note">
  <strong>💬 ¿Quieres aprender a manejar las objeciones?</strong>
  <p>
    Descubre cómo responder a las dudas más comunes,
    comunicarte con empatía y resolver inquietudes
    sin presionar a nadie.
  </p>
  <a href="#formazione-obiezioni"
     style="display:inline-block;margin-top:10px;
            padding:11px 17px;border-radius:10px;
            background:#0c8b96;color:white;
            text-decoration:none;font-weight:700;">
    📚 Ir a la formación sobre objeciones →
  </a>
</div>


<div class="cm-note">
  <strong>🗣️ Comunicación correcta: qué decir y qué evitar</strong>
  <p>
    Descubre los errores más comunes al comunicar,
    cómo presentar Travel Advantage correctamente
    y qué expresiones conviene utilizar o evitar.
  </p>
  <a href="#formazione-comunicazione-corretta"
     style="display:inline-block;margin-top:10px;
            padding:11px 17px;border-radius:10px;
            background:#0c8b96;color:white;
            text-decoration:none;font-weight:700;">
    📚 Ir a la formación sobre comunicación →
  </a>
</div>



<!-- INVITACIÓN GO PRO -->

<h3 class="cm-title">🎥 4. La fórmula de invitación «Go Pro»</h3>

<p class="cm-lead">
  Cuando descubres que la persona tiene interés,
  puedes ofrecerle más información
  sin enviarla automáticamente.
</p>

<div class="cm-script">
  <span class="cm-kicker">FÓRMULA DE INVITACIÓN</span>
  <h4>La pregunta propuesta por el método</h4>
  <blockquote>
    «Si te enviara un video corto
    o te invitara a una presentación
    de 20 a 30 minutos donde explican
    cómo funciona, ¿lo verías
    o te conectarías?»
  </blockquote>
  <p>
    Así permites que la persona decida
    si desea recibir la información.
  </p>
</div>

<div class="cm-two">
  <div class="cm-card green">
    <h4>✅ Si responde que sí</h4>
    <p>
      Pregunta qué formato prefiere:
      video, webinar o llamada.
      <br><br>
      Comparte el material acordado
      y, si lo desea, concierta
      otro momento para conversar.
    </p>
  </div>
  <div class="cm-card gold">
    <h4>🤝 Si responde que no</h4>
    <p>
      Respeta su respuesta.
      <br><br>
      Puedes decir:
      «¡No hay problema, gracias de todos modos!».
      No es necesario intentar convencerla.
    </p>
  </div>
</div>

<!-- TIPOS DE INTERÉS -->

<h3 class="cm-title">✈️ 5. Descubre qué le interesa realmente</h3>

<div class="cm-two">
  <div class="cm-card blue">
    <span class="cm-icon">🏖️</span>
    <h4>Interés por los viajes</h4>
    <p>
      La persona quiere viajar, comparar precios
      o conocer las condiciones de la plataforma.
      <br><br>
      Puedes explicarle las membresías
      o proponerle un Guest Pass,
      cuando sea apropiado.
    </p>
  </div>
  <div class="cm-card purple">
    <span class="cm-icon">💼</span>
    <h4>Interés por la actividad</h4>
    <p>
      La persona quiere conocer
      la oportunidad Ambassador.
      <br><br>
      Puedes proponerle una presentación
      sobre la actividad, explicando
      los costes, el compromiso necesario
      y las condiciones reales.
    </p>
  </div>
</div>

<div class="cm-note">
  <strong>💡 No todas las personas buscan lo mismo.</strong>
  <br>
  A alguien que le gusta viajar
  no necesariamente le interesa desarrollar
  una red comercial.
  <br><br>
  La conversación debe seguir
  sus intereses, no un recorrido obligatorio.
</div>

<!-- MENSAJES PRÁCTICOS -->

<h3 class="cm-title">💬 6. Ejemplos de primeros mensajes</h3>

<p class="cm-lead">
  Los siguientes mensajes son ejemplos prácticos
  adaptados a los principios del equipo.
  No son guiones oficiales que debas repetir palabra por palabra.
</p>

<div class="cm-script">
  <span class="cm-kicker">EJEMPLO 01 · AMIGO O CONOCIDO</span>
  <h4>Una conversación sencilla</h4>
  <blockquote>
    «¡Hola! 😊 Quería preguntarte algo:
    ¿a ti te gusta viajar?
    <br><br>
    Estoy conociendo una plataforma de viajes
    y me acordé de ti».
  </blockquote>
  <p>
    Objetivo: descubrir si el tema
    le interesa, sin enviarle toda
    la información de inmediato.
  </p>
</div>

<div class="cm-script">
  <span class="cm-kicker">EJEMPLO 02 · PERSONA INTERESADA EN VIAJAR</span>
  <h4>Proponer más información</h4>
  <blockquote>
    «¡Qué interesante! 😊
    Utilizo una plataforma donde se pueden buscar
    hoteles y otros servicios de viaje
    con tarifas para miembros.
    <br><br>
    Si te apetece, puedo enseñarte cómo funciona».
  </blockquote>
  <p>
    Objetivo: ofrecer información relevante
    para los intereses de esa persona.
  </p>
</div>

<div class="cm-script">
  <span class="cm-kicker">EJEMPLO 03 · INTERÉS EN INGRESOS ADICIONALES</span>
  <h4>Presentar la oportunidad</h4>
  <blockquote>
    «¡Hola! 😊 Vi que te interesan
    las oportunidades para trabajar desde casa.
    <br><br>
    Estoy desarrollando una actividad independiente
    relacionada con el mundo de los viajes.
    <br><br>
    Si te llama la atención este sector,
    puedo enviarte una presentación
    para que conozcas cómo funciona».
  </blockquote>
  <p>
    Objetivo: explicar la naturaleza
    de la actividad sin prometer ingresos.
  </p>
</div>

<div class="cm-script">
  <span class="cm-kicker">EJEMPLO 04 · CONTACTO DE REDES SOCIALES</span>
  <h4>Partir de una interacción real</h4>
  <blockquote>
    «¡Hola! 😊 Vi tu publicación
    sobre el viaje a [destino].
    ¡Me encantó!
    <br><br>
    ¿Sueles organizar escapadas
    de fin de semana o vacaciones?»
  </blockquote>
  <p>
    Utilízalo solamente si realmente
    viste esa publicación.
    <br><br>
    Los cumplidos deben ser sinceros,
    no una excusa artificial
    para hablar del negocio.
  </p>
</div>

<!-- LLAMADA A TRES -->

<h3 class="cm-title">📞 7. Las llamadas a tres: 3-Way Call</h3>

<p class="cm-lead">
  En una 3-Way Call participan tres personas:
  el contacto interesado, el Ambassador
  y su Sponsor u otro miembro con más experiencia.
  <br><br>
  Es una herramienta de acompañamiento
  especialmente útil en las primeras presentaciones.
</p>

<div class="cm-three">
  <div class="cm-card blue">
    <span class="cm-icon">🤝</span>
    <h4>Tú</h4>
    <p>
      Conoces a la persona, has iniciado
      la conversación y puedes explicar
      cuáles son sus intereses.
    </p>
  </div>
  <div class="cm-card green">
    <span class="cm-icon">🎓</span>
    <h4>Tu Sponsor</h4>
    <p>
      Conoce mejor el servicio
      y puede ayudar a aclarar
      preguntas específicas.
    </p>
  </div>
  <div class="cm-card gold">
    <span class="cm-icon">👤</span>
    <h4>El contacto</h4>
    <p>
      Puede preguntar, profundizar
      y decidir libremente si el servicio
      o la actividad se adapta a sus necesidades.
    </p>
  </div>
</div>

<h3 class="cm-title">🤝 El triángulo de la confianza</h3>

<div class="cm-flow">
  <div class="cm-flow-item">
    <strong>👤 Contacto</strong>
    <span>Desea recibir información.</span>
  </div>
  <div class="cm-arrow">↔</div>
  <div class="cm-flow-item">
    <strong>🤝 Ambassador</strong>
    <span>Presenta a las personas y facilita el diálogo.</span>
  </div>
  <div class="cm-arrow">↔</div>
  <div class="cm-flow-item">
    <strong>🎓 Sponsor</strong>
    <span>Comparte su experiencia y responde preguntas.</span>
  </div>
</div>

<div class="cm-script">
  <span class="cm-kicker">PRESENTACIÓN DEL SPONSOR</span>
  <h4>Cómo iniciar una llamada a tres</h4>
  <blockquote>
    «Hola, [Nombre], te presento
    a [Nombre del Sponsor].
    <br><br>
    Es una persona de nuestro equipo
    que conoce bien Travel Advantage
    y puede ayudarnos a resolver tus dudas.
    <br><br>
    Podemos dedicar unos minutos
    a hablar sobre lo que más te interesa».
  </blockquote>
  <p>
    Describe la experiencia real del Sponsor.
    Evita inventar resultados o utilizar frases
    que generen presión.
  </p>
</div>

<h3 class="cm-title">📝 Cómo actuar durante la llamada</h3>

<div class="cm-card">
  <div class="cm-step">
    <div class="cm-step-number">1</div>
    <div>
      <strong>Antes de la llamada</strong>
      <p>
        Explica quién participará,
        qué tema se tratará
        y pregunta si está de acuerdo.
      </p>
    </div>
  </div>
  <div class="cm-step">
    <div class="cm-step-number">2</div>
    <div>
      <strong>Presenta a los participantes</strong>
      <p>
        Haz una introducción breve
        y explica al Sponsor cuál es
        el interés principal del contacto.
      </p>
    </div>
  </div>
  <div class="cm-step">
    <div class="cm-step-number">3</div>
    <div>
      <strong>Deja intervenir a quien tiene experiencia</strong>
      <p>
        Escucha y toma notas, evitando
        interrumpir constantemente al Sponsor.
      </p>
    </div>
  </div>
  <div class="cm-step">
    <div class="cm-step-number">4</div>
    <div>
      <strong>Concluye sin presionar</strong>
      <p>
        Pregunta si hay más dudas
        o si desea profundizar en algún aspecto.
      </p>
    </div>
  </div>
</div>

<div class="cm-warning">
  <strong>⚠️ El Sponsor no debe utilizarse para presionar.</strong>
  <br>
  Evita frases como «tiene la agenda llenísima»
  o «conseguí una cita excepcional»,
  si no son ciertas.
  <br><br>
  La autoridad se construye con conocimientos,
  no con urgencia artificial.
</div>

<!-- REDES SOCIALES -->

<h3 class="cm-title">📱 8. Cómo comunicar en las redes sociales</h3>

<p class="cm-lead">
  El método del equipo propone la distribución
  <strong>Content Mix 70 / 20 / 10</strong>.
  <br><br>
  Es una proporción orientativa
  para que tu perfil no se convierta
  en una sucesión de publicaciones comerciales.
</p>

<div class="cm-bar">
  <div class="cm-bar-70"></div>
  <div class="cm-bar-20"></div>
  <div class="cm-bar-10"></div>
</div>

<div class="cm-three">
  <div class="cm-card green">
    <span class="cm-number">70%</span>
    <h4>🌍 Valor e inspiración</h4>
    <p>
      Destinos, consejos de viaje,
      ideas para escapadas,
      experiencias personales
      y contenido útil.
      <br><br>
      Ofrece algo interesante
      incluso a quienes no se hagan clientes.
    </p>
  </div>
  <div class="cm-card blue">
    <span class="cm-number">20%</span>
    <h4>🤝 Comunidad y conexión</h4>
    <p>
      Detrás de cámaras, formación,
      eventos, experiencias en la comunidad
      y tu propio recorrido.
      <br><br>
      Muestra el lado humano de la actividad.
    </p>
  </div>
  <div class="cm-card gold">
    <span class="cm-number">10%</span>
    <h4>💼 Negocio e invitaciones</h4>
    <p>
      Presentaciones, oportunidad Ambassador,
      explicación de servicios e invitaciones
      para recibir información.
      <br><br>
      Ofrece una posibilidad
      a quien desea profundizar.
    </p>
  </div>
</div>

<div class="cm-note">
  <strong>🧮 Ejemplo de 10 publicaciones</strong>
  <br>
  7 contenidos sobre viajes y valor.
  <br>2 contenidos personales o de comunidad.
  <br>1 contenido sobre la actividad comercial.
  <br><br>
  Es una orientación editorial del equipo,
  no una regla obligatoria de las redes sociales.
</div>

<!-- PERSONAL BRAND -->

<h3 class="cm-title">🌱 9. Las tres C de la marca personal</h3>

<div class="cm-three">
  <div class="cm-card purple">
    <span class="cm-icon">🌱</span>
    <h4>Change · Cambio</h4>
    <p>
      Cuenta lo que estás aprendiendo
      y cómo cambia tu manera de entender
      los viajes o tu actividad.
    </p>
  </div>
  <div class="cm-card blue">
    <span class="cm-icon">📚</span>
    <h4>Commitment · Compromiso</h4>
    <p>
      Muestra tu dedicación:
      formación, estudio, participación
      en eventos y desarrollo de habilidades.
    </p>
  </div>
  <div class="cm-card green">
    <span class="cm-icon">📅</span>
    <h4>Consistency · Constancia</h4>
    <p>
      Comunica regularmente,
      con un estilo reconocible y sostenible,
      sin tener que publicar a todas horas.
    </p>
  </div>
</div>

<div class="cm-warning">
  <strong>📌 Comparte experiencias reales.</strong>
  <br>
  No presentes como tuyos los viajes,
  resultados económicos o testimonios
  de otras personas.
  <br><br>
  Si utilizas experiencias ajenas,
  aclara su procedencia y respeta
  el consentimiento de sus protagonistas.
</div>

<!-- MENSAJES DIRECTOS -->

<h3 class="cm-title">💌 10. Los mensajes privados en redes sociales</h3>

<p class="cm-lead">
  En los mensajes directos de Instagram,
  TikTok y otras plataformas,
  conviene crear una conversación auténtica
  antes de ofrecer información comercial.
</p>

<div class="cm-two">
  <div class="cm-card green">
    <span class="cm-icon">✅</span>
    <h4>Buenas prácticas</h4>
    <p>
      ✅ Interactúa con publicaciones reales.
      <br>✅ Haz preguntas relevantes.
      <br>✅ Personaliza tus mensajes.
      <br>✅ Pide permiso antes de enviar enlaces.
      <br>✅ Respeta las negativas.
    </p>
  </div>
  <div class="cm-card gold">
    <span class="cm-icon">🚫</span>
    <h4>Qué debes evitar</h4>
    <p>
      ❌ Enlaces enviados sin contexto.
      <br>❌ Copiar y pegar mensajes masivamente.
      <br>❌ Elogios falsos.
      <br>❌ Insistir después de un rechazo.
      <br>❌ Promesas de ganancias
      o beneficios no verificados.
    </p>
  </div>
</div>

<div class="cm-script">
  <span class="cm-kicker">EJEMPLO DE MENSAJE PRIVADO</span>
  <h4>Pide permiso antes de enviar información</h4>
  <blockquote>
    «Si te interesa, puedo enviarte
    una breve presentación que explica
    cómo funciona Travel Advantage.
    <br><br>
    ¿Te gustaría verla?»
  </blockquote>
</div>

<!-- CANALES -->

<h3 class="cm-title">📲 11. ¿Qué canal utilizar?</h3>

<div class="cm-table-wrap">
  <table class="cm-table">
    <thead>
      <tr>
        <th>Canal</th>
        <th>Cómo utilizarlo</th>
        <th>Qué evitar</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>WhatsApp</td>
        <td>Conversaciones personales, citas y seguimientos acordados.</td>
        <td>Mensajes promocionales repetitivos o no solicitados.</td>
      </tr>
      <tr>
        <td>Instagram</td>
        <td>Historias, contenido útil, experiencias y conversaciones.</td>
        <td>Mensajes comerciales masivos.</td>
      </tr>
      <tr>
        <td>TikTok</td>
        <td>Videos sobre destinos, consejos y curiosidades de viaje.</td>
        <td>Promesas económicas sin fundamento.</td>
      </tr>
      <tr>
        <td>Webinar</td>
        <td>Presentaciones detalladas para personas interesadas.</td>
        <td>Invitar sin explicar el tema de la reunión.</td>
      </tr>
      <tr>
        <td>Travel Party</td>
        <td>Reuniones para conocer la plataforma y la comunidad.</td>
        <td>Presionar para conseguir inscripciones inmediatas.</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- SITUACIONES FRECUENTES -->

<h3 class="cm-title">🗣️ 12. Situaciones frecuentes en una conversación</h3>

<details>
  <summary>❓ «¿Cuánto cuesta?»</summary>
  <div>
    Responde con información correcta
    sobre las membresías disponibles
    o pregunta qué servicio desea conocer.
    <br><br>
    Si no sabes algún detalle,
    compruébalo antes de responder.
    No es necesario ocultar el precio
    para conseguir una cita.
  </div>
</details>

<details>
  <summary>💼 «¿Es marketing multinivel?»</summary>
  <div>
    Sí. MWR Life ofrece una actividad independiente
    que incluye la promoción de membresías
    y el desarrollo de una red.
    <br><br>
    Para conocer las comisiones,
    deben consultarse el plan oficial
    y sus requisitos.
  </div>
</details>

<details>
  <summary>⏰ «No tengo tiempo»</summary>
  <div>
    Respeta su situación.
    Puedes preguntar si prefiere
    recibir información en otro momento,
    pero sin insistir.
  </div>
</details>

<details>
  <summary>🤔 «No sé si esto es para mí»</summary>
  <div>
    Puedes preguntarle qué le genera dudas
    y ofrecer la información que le falta.
    La decisión final le corresponde a esa persona.
  </div>
</details>

<details>
  <summary>🚫 «No me interesa»</summary>
  <div>
    Agradece su sinceridad
    y cierra la conversación cordialmente.
    No envíes nuevos mensajes promocionales
    sin que la persona vuelva a mostrar interés.
  </div>
</details>

<!-- SIMULACIÓN -->

<h3 class="cm-title">
  🎭 Simulación práctica: desde la primera invitación hasta la llamada a tres
</h3>

<p class="cm-lead">
  Veamos una conversación simulada
  entre una Ambassador y una persona conocida.
  <br><br>
  Aprenderás a iniciar el diálogo,
  proponer videos, acordar un seguimiento
  y presentar a tu Sponsor cuando sea necesario.
</p>

<div class="cm-note">
  <strong>🎯 Objetivo del ejercicio</strong>
  <br>
  No memorices frases perfectas.
  Aprende a conversar con naturalidad,
  escuchar y proporcionar información transparente.
</div>

<!-- FASE 1 -->

<h3 class="cm-title">📞 Fase 1 – El primer contacto</h3>

<div class="cm-script">
  <span class="cm-kicker">ESCENARIO 1 · PRIMERA LLAMADA</span>
  <h4>Cómo iniciar la conversación</h4>

  <p><strong>👩 Ambassador:</strong></p>
  <blockquote>
    «¡Hola! ¿Sabes que he conocido
    una plataforma de viajes muy interesante
    y me acordé de ti?»
  </blockquote>

  <p><strong>👤 Contacto:</strong></p>
  <blockquote>
    «¿De verdad? ¿Es como Booking
    o Tripadvisor? ¿De qué se trata?»
  </blockquote>

  <p><strong>👩 Ambassador:</strong></p>
  <blockquote>
    «Es una plataforma que permite acceder
    a tarifas para miembros
    en hoteles y otros servicios de viaje.
    <br><br>
    Me llamó la atención porque
    en algunas reservas puedes encontrar
    precios convenientes.
    <br><br>
    ¿Te gustaría conocerla mejor?»
  </blockquote>
</div>

<div class="cm-note">
  <strong>💡 ¿Qué aprendemos?</strong>
  <br>
  Empieza por un interés compartido
  y explica brevemente el posible beneficio.
  <br><br>
  No prometas que todos los viajes
  costarán menos: el ahorro depende
  de cada reserva y sus condiciones.
</div>

<!-- FASE 2 -->

<h3 class="cm-title">🎥 Fase 2 – Proponer los videos</h3>

<div class="cm-script">
  <span class="cm-kicker">ESCENARIO 2 · INTERÉS INICIAL</span>
  <h4>La fórmula de invitación</h4>

  <p><strong>👤 Contacto:</strong></p>
  <blockquote>
    «¡Parece interesante!
    ¿Pero cómo funciona?
    ¿Hay que pagar una suscripción?»
  </blockquote>

  <p><strong>👩 Ambassador:</strong></p>
  <blockquote>
    «Sí, existen diferentes tipos
    de membresía, con servicios
    y precios distintos.
    <br><br>
    Para explicártelo mejor
    tengo un video corto sobre la plataforma.
    <br><br>
    ¿Te gustaría verlo?»
  </blockquote>

  <p><strong>👤 Contacto:</strong></p>
  <blockquote>
    «Sí, ¡envíamelo! ¿Cuánto dura?»
  </blockquote>

  <p><strong>👩 Ambassador:</strong></p>
  <blockquote>
    «En realidad son dos videos,
    de unos 10 minutos cada uno:
    uno explica la parte de los viajes
    y otro la oportunidad de negocio.
    <br><br>
    Si prefieres, puedes ver
    solamente el que te interese.
    <br><br>
    ¿Qué te parece si hablamos
    el martes a las 10
    o el miércoles a las 18,
    para que me cuentes qué opinas?»
  </blockquote>

  <p><strong>👤 Contacto:</strong></p>
  <blockquote>
    «¡Perfecto, el martes a las 10!
    Envíame los enlaces por WhatsApp».
  </blockquote>
</div>

<div class="cm-card green">
  <span class="cm-icon">✅</span>
  <h4>Tres cosas que hiciste bien</h4>
  <p>
    <strong>1. Propusiste una herramienta:</strong>
    el video permite informarse con tranquilidad.
    <br><br>
    <strong>2. Indicaste la duración:</strong>
    la persona sabe cuánto tiempo necesita.
    <br><br>
    <strong>3. Acordaste un seguimiento:</strong>
    ofreciste dos horarios concretos
    sin imponer una cita.
  </p>
</div>

<div class="cm-warning">
  <strong>📌 Transparencia sobre los precios</strong>
  <br>
  El video es un recurso útil,
  pero no debe servir para evitar preguntas directas.
  <br><br>
  Si alguien quiere conocer inmediatamente
  el coste de la membresía, es correcto
  comunicárselo y después proponerle el video.
</div>

<!-- FASE 3 -->

<h3 class="cm-title">📩 Fase 3 – Recordatorio antes de la cita</h3>

<p class="cm-lead">
  La cita es el martes a las 10.
  <br><br>
  Si así lo acordaron, puedes enviar
  un recordatorio unos 15 minutos antes.
</p>

<div class="cm-script">
  <span class="cm-kicker">MENSAJE DE WHATSAPP · 09:45</span>
  <h4>Recordatorio amistoso</h4>
  <blockquote>
    «¡Hola! 👋 ¿Seguimos en pie
    para hablar a las 10?
    <br><br>
    ¿Pudiste ver los videos?
    Así podemos concentrarnos
    en lo que te interesa
    y en tus preguntas.
    <br><br>
    ¡Hablamos en un ratito! 😊»
  </blockquote>
</div>

<div class="cm-two">
  <div class="cm-card green">
    <span class="cm-icon">✅</span>
    <h4>Situación A – Ya vio los videos</h4>
    <p>
      Confirma que los ha visto.
      <br><br>
      Puedes llamar a la hora acordada
      y comenzar preguntando
      qué parte le resultó más interesante.
    </p>
  </div>
  <div class="cm-card gold">
    <span class="cm-icon">📅</span>
    <h4>Situación B – Todavía no los vio</h4>
    <p>
      No necesitas reprochárselo
      ni insistir.
      <br><br>
      Puedes proponer otra fecha
      cuando tenga tiempo para verlos.
    </p>
  </div>
</div>

<div class="cm-script">
  <span class="cm-kicker">EJEMPLO · VIDEOS TODAVÍA NO VISTOS</span>
  <blockquote>
    «¡No te preocupes! 😊
    Míralos cuando tengas un momento.
    <br><br>
    Si te viene bien,
    podemos hablar mañana
    o más adelante,
    cuando hayas tenido tiempo».
  </blockquote>
</div>

<!-- FASE 4 -->

<h3 class="cm-title">💬 Fase 4 – El seguimiento después de los videos</h3>

<div class="cm-script">
  <span class="cm-kicker">ESCENARIO 3 · SEGUNDA LLAMADA</span>
  <h4>Descubrir qué llamó su atención</h4>

  <p><strong>👩 Ambassador:</strong></p>
  <blockquote>
    «¡Hola! 😊 ¿Pudiste ver los dos videos?
    <br><br>
    ¿Qué parte te gustó más?
    ¿Hay algo que quieras conocer mejor?»
  </blockquote>

  <p><strong>👤 Contacto:</strong></p>
  <blockquote>
    «Me gustó mucho lo de los posibles
    descuentos en los hoteles.
    <br><br>
    Pero soy un poco escéptico
    sobre las ganancias.
    Me parece demasiado bueno para ser verdad».
  </blockquote>
</div>

<div class="cm-note">
  <strong>💡 Una pregunta útil</strong>
  <br>
  «¿Qué fue lo que más te gustó?»
  ayuda a descubrir los aspectos positivos.
  <br><br>
  También debes dejar espacio
  para críticas, dudas y cosas
  que no le convencen.
</div>

<!-- FASE 5 -->

<h3 class="cm-title">🤝 Fase 5 – Responder al escepticismo</h3>

<div class="cm-script">
  <span class="cm-kicker">ESCENARIO 4 · OBJECIONES Y DUDAS</span>
  <h4>Compartir tu experiencia personal</h4>

  <p><strong>👩 Ambassador:</strong></p>
  <blockquote>
    «Te entiendo, porque yo también
    tenía dudas cuando conocí
    esta plataforma. 😊
    <br><br>
    De hecho, la utilicé personalmente
    durante varios meses antes de empezar
    a desarrollar la parte del negocio.
    <br><br>
    Si no hubiera probado el servicio,
    no me sentiría cómoda
    recomendándolo a otras personas.
    <br><br>
    Cuando algo nos gusta,
    muchas veces lo compartimos naturalmente».
  </blockquote>

  <p><strong>👤 Contacto:</strong></p>
  <blockquote>
    «¡Así tiene más sentido!
    <br><br>
    Me tranquiliza saber
    que tú misma has usado la plataforma.
    <br><br>
    Pero si quisiera saber cómo empezar,
    ¿qué tendría que hacer?»
  </blockquote>
</div>

<div class="cm-card blue">
  <span class="cm-icon">🧠</span>
  <h4>La técnica Feel – Felt – Found</h4>
  <p>
    Este enfoque ayuda a responder a las dudas
    con empatía y experiencias personales reales.
    <br><br>
    <strong>Feel:</strong> reconoces lo que siente.
    <br><strong>Felt:</strong> explicas que tuviste
    una sensación similar, si es verdad.
    <br><strong>Found:</strong> compartes
    lo que descubriste con tu experiencia.
  </p>
</div>

<div class="cm-warning">
  <strong>⚠️ Cuenta solamente experiencias verdaderas.</strong>
  <br>
  No tienes que decir que usaste
  la plataforma durante meses si no es cierto.
  <br><br>
  Además, haber tenido una buena experiencia
  de viaje no demuestra que la actividad
  garantice ingresos.
  Las comisiones dependen del plan
  y de los resultados reales.
</div>

<!-- FASE 6 -->

<h3 class="cm-title">📞 Fase 6 – Proponer una llamada a tres</h3>

<div class="cm-script">
  <span class="cm-kicker">ESCENARIO 5 · INVITACIÓN AL SPONSOR</span>
  <h4>Involucrar a una persona con más experiencia</h4>

  <p><strong>👩 Ambassador:</strong></p>
  <blockquote>
    «Para entender bien los primeros pasos,
    te propongo una videollamada corta
    junto con Alessia, una persona
    de nuestro equipo con la que colaboro.
    <br><br>
    Conoce muy bien la organización
    y puede ayudarnos a resolver tus preguntas
    sobre los costes, la formación
    y el funcionamiento de la actividad.
    <br><br>
    ¿Te viene bien mañana a las 18
    o prefieres otro momento?»
  </blockquote>

  <p><strong>👤 Contacto:</strong></p>
  <blockquote>
    «Sí, mañana a las 18 me va perfecto.
    Así también vemos la parte del negocio».
  </blockquote>

  <p><strong>👩 Ambassador:</strong></p>
  <blockquote>
    «¡Perfecto! 😊 Entonces hablamos
    mañana a las 18.
    <br><br>
    Si mientras tanto se te ocurren
    otras preguntas, anótalas
    y las resolvemos juntos».
  </blockquote>
</div>

<div class="cm-note">
  <strong>💡 ¿Por qué es útil una llamada a tres?</strong>
  <br>
  Tú conoces al contacto
  y has desarrollado la relación.
  <br><br>
  El Sponsor aporta experiencia
  y conocimiento de la plataforma.
  <br><br>
  La persona interesada puede profundizar
  sin sentirse obligada
  a tomar una decisión inmediatamente.
</div>

<h3 class="cm-title">🗺️ El recorrido completo de la conversación</h3>

<div class="cm-flow">
  <div class="cm-flow-item">
    <strong>👋 Invitación</strong>
    <span>Inicia el diálogo y descubre el interés.</span>
  </div>
  <div class="cm-arrow">→</div>
  <div class="cm-flow-item">
    <strong>🎥 Videos</strong>
    <span>Propón los recursos informativos acordados.</span>
  </div>
  <div class="cm-arrow">→</div>
  <div class="cm-flow-item">
    <strong>📅 Seguimiento</strong>
    <span>Vuelvan a hablar a la hora acordada.</span>
  </div>
  <div class="cm-arrow">→</div>
  <div class="cm-flow-item">
    <strong>🤝 Llamada a tres</strong>
    <span>Profundicen con el Sponsor.</span>
  </div>
</div>

<h3 class="cm-title">✅ Las siete cosas que debes recordar</h3>

<div class="cm-card green">
  <p>
    ✅ Comienza con una conversación natural.
    <br><br>
    ✅ Explica los beneficios sin exagerar.
    <br><br>
    ✅ Pide permiso antes de enviar videos.
    <br><br>
    ✅ Indica la duración y el tema del material.
    <br><br>
    ✅ Acuerda un seguimiento sin imponerlo.
    <br><br>
    ✅ Responde a las dudas con empatía e información verdadera.
    <br><br>
    ✅ Involucra al Sponsor cuando sea necesario profundizar.
  </p>
</div>

<!-- QUIZ DE LA SIMULACIÓN -->

<h3 class="cm-title">🧠 Evaluación práctica: ¿qué aprendiste?</h3>

<div class="cm-quiz">
  <span class="cm-kicker">PREGUNTA PRÁCTICA 01</span>
  <h4>El contacto pregunta cuánto cuesta Travel Advantage. ¿Qué haces?</h4>
  <p>A. Evito responder siempre.</p>
  <p>B. Respondo con transparencia y puedo proponer un video.</p>
  <details>
    <summary>👀 Ver la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      El video ayuda a explicar el servicio,
      pero no sustituye la transparencia.
    </div>
  </details>
</div>

<div class="cm-quiz">
  <span class="cm-kicker">PREGUNTA PRÁCTICA 02</span>
  <h4>El contacto todavía no vio los videos. ¿Qué haces?</h4>
  <p>A. Lo regaño e insisto.</p>
  <p>B. Propongo hablar cuando esté disponible.</p>
  <details>
    <summary>👀 Ver la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Hay que respetar su disponibilidad.
    </div>
  </details>
</div>

<div class="cm-quiz">
  <span class="cm-kicker">PREGUNTA PRÁCTICA 03</span>
  <h4>La persona duda de las ganancias. ¿Cuál es la mejor respuesta?</h4>
  <p>A. Prometerle que ganará dinero con seguridad.</p>
  <p>B. Escuchar sus dudas y aclarar las condiciones del plan.</p>
  <details>
    <summary>👀 Ver la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      No se deben prometer resultados económicos garantizados.
    </div>
  </details>
</div>

<div class="cm-quiz">
  <span class="cm-kicker">PREGUNTA PRÁCTICA 04</span>
  <h4>¿Cuándo es útil una llamada a tres?</h4>
  <p>A. Cuando la persona quiere hablar con alguien más experimentado.</p>
  <p>B. Para obligarla a inscribirse.</p>
  <details>
    <summary>👀 Ver la respuesta</summary>
    <div>
      ✅ <strong>A.</strong>
      Sirve para aclarar y acompañar,
      no para ejercer presión.
    </div>
  </details>
</div>

<!-- CHECKLIST -->

<h3 class="cm-title">✅ 13. Lista de verificación antes de enviar un mensaje</h3>

<div class="cm-card">
  <p>
    Utiliza estas preguntas como control personal
    antes de contactar con alguien.
  </p>
  <p>
    ☐ ¿Tengo una razón real para escribir?
    <br><br>
    ☐ ¿El mensaje está personalizado?
    <br><br>
    ☐ ¿He evitado promesas exageradas?
    <br><br>
    ☐ ¿Estoy preguntando en lugar de suponer que tiene interés?
    <br><br>
    ☐ ¿He pedido permiso antes de enviar información?
    <br><br>
    ☐ ¿Estoy preparada para respetar una respuesta negativa?
  </p>
</div>

<!-- QUIZ FINAL -->

<h3 class="cm-title">🧠 14. Comprueba tus conocimientos</h3>

<div class="cm-quiz">
  <span class="cm-kicker">PREGUNTA 01</span>
  <h4>¿Cuál es el objetivo del primer mensaje?</h4>
  <p>A. Explicar todo el plan de compensación.</p>
  <p>B. Conocer el interés e iniciar una conversación.</p>
  <details>
    <summary>👀 Ver la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      El primer mensaje sirve para abrir un diálogo.
    </div>
  </details>
</div>

<div class="cm-quiz">
  <span class="cm-kicker">PREGUNTA 02</span>
  <h4>¿Qué significa «quien pregunta dirige la conversación»?</h4>
  <p>A. Hacer preguntas para forzar una respuesta.</p>
  <p>B. Escuchar y comprender a la persona.</p>
  <details>
    <summary>👀 Ver la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Hacer preguntas útiles y escuchar las respuestas.
    </div>
  </details>
</div>

<div class="cm-quiz">
  <span class="cm-kicker">PREGUNTA 03</span>
  <h4>¿Qué representa el Content Mix 70/20/10?</h4>
  <p>A. Una distribución orientativa del contenido social.</p>
  <p>B. Una fórmula para calcular comisiones.</p>
  <details>
    <summary>👀 Ver la respuesta</summary>
    <div>
      ✅ <strong>A.</strong>
      70 % valor, 20 % comunidad y 10 % negocio.
    </div>
  </details>
</div>

<div class="cm-quiz">
  <span class="cm-kicker">PREGUNTA 04</span>
  <h4>¿Para qué sirve una 3-Way Call?</h4>
  <p>A. Para incluir al Sponsor y profundizar.</p>
  <p>B. Para obligar al contacto a inscribirse.</p>
  <details>
    <summary>👀 Ver la respuesta</summary>
    <div>
      ✅ <strong>A.</strong>
      Es una herramienta de acompañamiento
      y aclaración de dudas.
    </div>
  </details>
</div>

<div class="cm-quiz">
  <span class="cm-kicker">PREGUNTA 05</span>
  <h4>¿Qué debes hacer antes de enviar un enlace por mensaje privado?</h4>
  <p>A. Enviarlo inmediatamente.</p>
  <p>B. Preguntar si desea recibirlo.</p>
  <details>
    <summary>👀 Ver la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Es importante pedir permiso
      antes de enviar materiales.
    </div>
  </details>
</div>

<div class="cm-quiz">
  <span class="cm-kicker">PREGUNTA 06</span>
  <h4>¿Qué haces si una persona dice que no le interesa?</h4>
  <p>A. Insistir con más mensajes.</p>
  <p>B. Respetar su decisión.</p>
  <details>
    <summary>👀 Ver la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      Una respuesta negativa debe respetarse.
    </div>
  </details>
</div>

<!-- CONCLUSIÓN -->

<h3 class="cm-title">🎯 La idea principal</h3>

<div class="cm-final">
  <h4>🤝 La confianza viene antes que la presentación</h4>
  <p>
    Compartir Travel Advantage significa
    conversar con las personas,
    escuchar sus necesidades
    y ofrecer información útil.
    <br><br>
    Las preguntas, los videos, los webinars,
    las redes sociales y las llamadas a tres
    son herramientas de apoyo.
    <br><br>
    <strong>
      No tienes que convencer a todo el mundo:
      debes comunicarte con claridad
      con quienes desean conocer
      el servicio o la oportunidad.
    </strong>
  </p>
</div>

<div class="cm-note">
  <strong>📚 Fuente formativa</strong>
  <br>
  Este capítulo recoge los principios
  y las técnicas compartidos
  en los materiales The Travel Legends
  proporcionados por la IA de Paolo.
  <br><br>
  Los ejemplos de mensajes son adaptaciones
  con fines formativos.
  Las recomendaciones de comunicación
  del equipo no sustituyen las condiciones
  oficiales de MWR Life ni las normas aplicables.
</div>

</div>
</section>
`);
