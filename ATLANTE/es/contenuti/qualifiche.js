
window.registraSezione("qualifiche", `
<section class="section" id="qualifiche" data-group="business">

<style>
#qualifiche{--qc-ink:#13374e;--qc-sub:#536d7d;--qc-line:#dce9ef}
#qualifiche .qc-title{font-size:23px;color:var(--qc-ink);margin:36px 0 16px}
#qualifiche .qc-lead{color:var(--qc-sub);font-size:14px;line-height:1.85;margin:12px 0 22px}
#qualifiche .qc-hero{display:grid;grid-template-columns:1.13fr 1fr;gap:22px;align-items:center;margin:18px 0 28px}
#qualifiche .qc-hero p{font-size:14px;line-height:1.85;color:var(--qc-sub)}
#qualifiche .qc-art{border-radius:22px;padding:27px 20px;color:white;text-align:center;background:linear-gradient(140deg,#103551,#087e8f)}
#qualifiche .qc-art-emoji{font-size:54px;margin:12px 0}
#qualifiche .qc-art h3{color:white;margin:12px 0 6px;font-size:22px}
#qualifiche .qc-art p{color:#def4f4;font-size:12px}
#qualifiche .qc-art-flow{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:18px}
#qualifiche .qc-art-flow span{display:block;border:1px solid #ffffff48;background:#ffffff19;border-radius:10px;padding:12px 4px;font-size:11px}
#qualifiche .qc-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:18px 0}
#qualifiche .qc-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;margin:18px 0}
#qualifiche .qc-card{border:1px solid var(--qc-line);background:#f4f9fb;border-radius:17px;padding:19px;min-width:0}
#qualifiche .qc-card.blue{background:#edf7ff;border-color:#d1e7f7}
#qualifiche .qc-card.green{background:#eefaf3;border-color:#cfe8da}
#qualifiche .qc-card.gold{background:#fff8e9;border-color:#efe1bd}
#qualifiche .qc-card.purple{background:#f6f1ff;border-color:#e5dafa}
#qualifiche .qc-card h4{color:#153a53;font-size:17px;margin:9px 0}
#qualifiche .qc-card p{font-size:13px;color:var(--qc-sub);line-height:1.82;margin:8px 0}
#qualifiche .qc-icon{font-size:29px;display:block;margin-bottom:6px}
#qualifiche .qc-big{display:block;font-weight:850;font-size:28px;color:#0c8194;margin:10px 0}
#qualifiche .qc-big small{font-size:12px;color:#627e8a}
#qualifiche .qc-kicker{display:inline-block;border-radius:20px;background:#e7f7f3;color:#087e8d;padding:7px 12px;font-weight:800;font-size:11px;letter-spacing:.05em}
#qualifiche .qc-note,#qualifiche .qc-warn{font-size:13px;line-height:1.85;padding:17px 19px;margin:18px 0;border-radius:11px}
#qualifiche .qc-note{background:#eaf8f5;border-left:4px solid #1aab97;color:#305e56}
#qualifiche .qc-warn{background:#fff8e9;border-left:4px solid #d2a345;color:#70582d}
#qualifiche .qc-scroll{overflow-x:auto;border:1px solid var(--qc-line);border-radius:15px;margin:19px 0}
#qualifiche .qc-table{width:100%;border-collapse:collapse;min-width:650px}
#qualifiche .qc-table th{padding:13px 12px;background:#123650;color:white;text-align:left;font-size:12px}
#qualifiche .qc-table td{padding:12px;border-bottom:1px solid #e0eaf0;color:#365b6b;font-size:12px;line-height:1.6}
#qualifiche .qc-table tr:nth-child(even) td{background:#f4f8fa}
#qualifiche .qc-table td:first-child{font-weight:800;color:#153a53}
#qualifiche .qc-rank-group{border-radius:18px;border:1px solid #e0eaf0;padding:19px;margin:17px 0;background:#f8fbfd}
#qualifiche .qc-rank-group h4{margin:0 0 12px;color:#153a53;font-size:17px}
#qualifiche .qc-rank{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(75px,.55fr) minmax(88px,.65fr);gap:10px;align-items:center;padding:12px 5px;border-bottom:1px solid #e0ebf0}
#qualifiche .qc-rank:last-child{border:0}
#qualifiche .qc-rank strong{display:block;color:#173d55;font-size:14px}
#qualifiche .qc-rank small{display:block;color:#658090;font-size:11px;margin-top:3px}
#qualifiche .qc-points{font-weight:800;color:#0b8193;text-align:right}
#qualifiche .qc-sum{font-size:16px;font-weight:850;color:#0b8193;text-align:right}
#qualifiche .qc-sum small{font-weight:500}
#qualifiche .qc-path{display:flex;gap:8px;align-items:stretch;margin:20px 0}
#qualifiche .qc-node{flex:1;background:#edf7fa;border:1px solid #d4e9ed;border-radius:13px;padding:15px 10px;text-align:center}
#qualifiche .qc-node strong{display:block;color:#114b63;font-size:14px;margin-bottom:6px}
#qualifiche .qc-node span{color:#527181;font-size:12px;line-height:1.65}
#qualifiche .qc-arr{align-self:center;color:#0995a0;font-weight:900;font-size:20px}
#qualifiche .qc-quiz{background:#f6f1ff;border:1px solid #e7dcf8;border-radius:16px;margin:15px 0;padding:20px}
#qualifiche .qc-quiz h4{font-size:16px;color:#263c56;margin:10px 0}
#qualifiche .qc-quiz p{font-size:13px;color:#56647a}
#qualifiche .qc-quiz details{background:white;border-radius:10px;padding:12px;margin-top:12px}
#qualifiche details summary{cursor:pointer;font-weight:750;color:#21455c}
#qualifiche details div{font-size:13px;line-height:1.8;color:#4f687c;margin-top:10px}
#qualifiche .qc-final{padding:24px;border-radius:17px;background:linear-gradient(140deg,#123b59,#117b8c);color:white;margin:26px 0}
#qualifiche .qc-final h4{color:white;font-size:20px;margin:0 0 12px}
#qualifiche .qc-final p{font-size:13px;line-height:1.85;color:#e5f5f8}
@media(max-width:800px){#qualifiche .qc-three{grid-template-columns:1fr}}
@media(max-width:690px){#qualifiche .qc-hero,#qualifiche .qc-two{grid-template-columns:1fr}#qualifiche .qc-path{flex-direction:column}#qualifiche .qc-arr{transform:rotate(90deg)}#qualifiche .qc-title{font-size:21px}}
</style>

<!-- ENCABEZADO -->

<div class="section-head">
  <span class="kicker">Capítulo 10 · Oportunidad de negocio</span>
  <h2>Rangos y carrera</h2>
  <p>
    Desde el primer Silver hasta Black Royal:
    puntos, ascensos, patrocinio,
    Dual Team y gestión de la red.
  </p>
</div>

<div class="section-body">

<!-- INTRODUCCIÓN -->

<div class="qc-hero">
  <div>
    <span class="qc-kicker">EL CRECIMIENTO EN EL EQUIPO</span>
    <h3 class="qc-title">🏅 ¿Cuál es el recorrido profesional?</h3>
    <p>
      En MWR Life cada nivel, también llamado
      <strong>rank</strong>, corresponde a un
      rango obtenido al cumplir
      determinadas condiciones del plan.
    </p>
    <p>
      La carrera comienza como
      <strong>New Ambassador</strong> y continúa
      a través de Silver, Gold, Platinum,
      Titanium, Jade y niveles superiores,
      hasta llegar a Black Royal.
    </p>
    <p>
      Aquí explicamos <strong>cómo ascender</strong>.
      Las nueve formas de remuneración
      se explican en el capítulo
      <strong>Plan de Compensación</strong>.
    </p>
  </div>

  <div class="qc-art">
    <div class="qc-art-emoji">🏆</div>
    <h3>Del comienzo al liderazgo</h3>
    <p>
      Cada rango requiere condiciones
      relacionadas con la red y la actividad.
    </p>
    <div class="qc-art-flow">
      <span>🥈<br>Silver</span>
      <span>🥇<br>Gold</span>
      <span>👑<br>Royal</span>
    </div>
  </div>
</div>

<!-- ESTADOS -->

<h3 class="qc-title">
  🔐 1. Activo y Calificado: antes de los rangos
</h3>

<div class="qc-two">
  <div class="qc-card blue">
    <span class="qc-icon">✅</span>
    <h4>Ambassador Activo</h4>
    <span class="qc-big">$99 <small>/año</small></span>
    <p>
      Mantiene al día la licencia anual
      Lifestyle Ambassador, además de las demás
      condiciones administrativas que puedan aplicarse.
    </p>
  </div>

  <div class="qc-card green">
    <span class="qc-icon">🎯</span>
    <h4>Ambassador Calificado</h4>
    <span class="qc-big">3 <small>puntos personales</small></span>
    <p>
      El material indica un requisito
      de al menos 3 puntos de clientes personales.
      También señala que una membresía personal
      Elite o Turbo activa puede satisfacer
      el requisito mediante 6 puntos de calificación.
    </p>
  </div>
</div>

<div class="qc-warn">
  <strong>Estar Activo no significa estar Calificado.</strong>
  <br>
  La licencia anual no concede automáticamente
  el derecho a todos los bonos.
  <br><br>
  Además, estar Calificado no equivale
  a haber alcanzado Silver.
</div>

<!-- PUNTOS -->

<h3 class="qc-title">
  🧮 2. ¿Cuánto vale cada membresía?
</h3>

<div class="qc-three">
  <div class="qc-card blue">
    <span class="qc-icon">🌊</span>
    <h4>VIP</h4>
    <span class="qc-big">1 punto</span>
    <p>
      Puntuación Dual Team
      por una membresía VIP elegible.
    </p>
  </div>

  <div class="qc-card gold">
    <span class="qc-icon">⭐</span>
    <h4>Elite</h4>
    <span class="qc-big">6 puntos</span>
    <p>
      Puntuación Dual Team
      por una membresía Elite elegible.
    </p>
  </div>

  <div class="qc-card green">
    <span class="qc-icon">🚀</span>
    <h4>Turbo</h4>
    <span class="qc-big">6 puntos</span>
    <p>
      Puntuación Dual Team
      por una membresía Turbo elegible.
    </p>
  </div>
</div>

<div class="qc-note">
  <strong>💡 Atención a los tres tipos de puntos</strong>
  <br>
  <strong>Puntos personales:</strong>
  se utilizan para los requisitos
  de calificación del Ambassador.
  <br><br>
  <strong>Puntos Dual Team:</strong>
  se generan mediante la producción elegible
  de la organización.
  <br><br>
  <strong>Puntos de Fidelidad:</strong>
  pertenecen al programa de viajes
  y no sirven para ascender de rango.
</div>

<!-- LOS DOS EQUIPOS -->

<h3 class="qc-title">
  🕸️ 3. Equipo de Patrocinio y Dual Team
</h3>

<div class="qc-two">
  <div class="qc-card blue">
    <span class="qc-icon">🤝</span>
    <h4>Equipo de Patrocinio</h4>
    <p>
      Incluye las personas inscritas directamente
      por ti, las inscritas por tus directos
      y todos los niveles posteriores.
      <br><br>
      Sirve para identificar
      <strong>quién ha patrocinado a quién</strong>.
    </p>
  </div>

  <div class="qc-card green">
    <span class="qc-icon">⚖️</span>
    <h4>Dual Team</h4>
    <p>
      Es la estructura binaria en la que
      los Ambassadors se colocan
      en la <strong>rama izquierda</strong>
      o en la <strong>rama derecha</strong>.
      <br><br>
      Puede incluir inscritos directos
      y personas colocadas por la línea superior.
    </p>
  </div>
</div>

<div class="qc-card">
  <div style="text-align:center">
    <div style="
      display:inline-block;
      padding:13px 24px;
      background:#123650;
      color:white;
      border-radius:12px;
      font-weight:800;
    ">👤 TÚ</div>

    <div style="
      font-size:28px;
      color:#0d8193;
      margin:10px 0;
    ">↙ &nbsp;&nbsp;&nbsp;&nbsp; ↘</div>
  </div>

  <div class="qc-two">
    <div class="qc-card blue">
      <span class="qc-icon">⬅️</span>
      <h4>Rama izquierda</h4>
      <p>
        Miembros y producción
        de la estructura izquierda.
      </p>
    </div>

    <div class="qc-card green">
      <span class="qc-icon">➡️</span>
      <h4>Rama derecha</h4>
      <p>
        Miembros y producción
        de la estructura derecha.
      </p>
    </div>
  </div>
</div>

<div class="qc-note">
  <strong>🌧️ ¿Qué es el spillover?</strong>
  <br>
  Es la colocación en tu estructura
  binaria de personas inscritas
  por un Ambassador de una línea superior.
  <br><br>
  Puede contribuir a la producción
  del Dual Team, pero no equivale
  necesariamente a un patrocinio
  personal y no está garantizado.
</div>

<!-- EQUILIBRIO -->

<h3 class="qc-title">
  ⚖️ 4. La regla de equilibrio
</h3>

<div class="qc-card gold">
  <span class="qc-icon">⚖️</span>
  <h4>La regla del 50 %</h4>

  <p>
    Según el resumen recibido,
    desde el rango <strong>Platinum</strong>
    se exige una cantidad de producción
    procedente del Equipo de Patrocinio.
    <br><br>
    Al menos el 50 % de la puntuación
    requerida debe proceder
    de la propia organización patrocinada,
    distribuida en al menos dos líneas.
    <br><br>
    La parte restante puede proceder
    de la producción del Dual Team,
    incluido el spillover permitido
    por el plan.
  </p>
</div>

<div class="qc-warn">
  <strong>📌 Distinción importante</strong>
  <br>
  El 50 % de producción patrocinada
  y el equilibrio entre las dos ramas
  son dos aspectos diferentes.
  <br><br>
  Para determinar un rango
  es necesario comprobar ambos
  según la versión oficial
  del plan aplicable.
</div>

<!-- RANGOS -->

<h3 class="qc-title">
  🏅 5. Los 19 rangos de carrera
</h3>

<p class="qc-lead">
  Esta es la escala completa indicada
  en el material recibido de Paolo.
  <br><br>
  Los puntos representan los umbrales indicados.
  Los importes corresponden a los niveles
  de bonos Dual Team previstos
  al cumplir todos los requisitos.
</p>

<div class="qc-rank-group">
  <h4>🟢 Etapa inicial</h4>

  <div class="qc-rank">
    <div>
      <strong>🥈 Silver</strong>
      <small>Primer objetivo</small>
    </div>
    <div class="qc-points">18 puntos</div>
    <div class="qc-sum">$120<small>/mes</small></div>
  </div>

  <div class="qc-rank">
    <div>
      <strong>🥇 Gold</strong>
      <small>Desarrollo del primer equipo</small>
    </div>
    <div class="qc-points">72 puntos</div>
    <div class="qc-sum">$300<small>/mes</small></div>
  </div>
</div>

<div class="qc-rank-group">
  <h4>🔵 Desarrollo intermedio</h4>

  <div class="qc-rank">
    <div><strong>🏆 Platinum</strong></div>
    <div class="qc-points">175 puntos</div>
    <div class="qc-sum">$450<small>/mes</small></div>
  </div>

  <div class="qc-rank">
    <div><strong>💎 Titanium</strong></div>
    <div class="qc-points">350 puntos</div>
    <div class="qc-sum">$750<small>/mes</small></div>
  </div>
</div>

<div class="qc-rank-group">
  <h4>🟣 Liderazgo y Presidential Club</h4>

  <div class="qc-rank">
    <div>
      <strong>💚 Jade</strong>
      <small>Entrada al Presidential Club</small>
    </div>
    <div class="qc-points">700 puntos</div>
    <div class="qc-sum">$1.200<small>/mes</small></div>
  </div>

  <div class="qc-rank">
    <div><strong>🤍 Pearl</strong></div>
    <div class="qc-points">1.500 puntos</div>
    <div class="qc-sum">$2.400<small>/mes</small></div>
  </div>

  <div class="qc-rank">
    <div><strong>💚 Emerald</strong></div>
    <div class="qc-points">3.000 puntos</div>
    <div class="qc-sum">$4.500<small>/mes</small></div>
  </div>
</div>

<div class="qc-rank-group">
  <h4>🟡 Alto liderazgo y Diamond Club</h4>

  <div class="qc-rank">
    <div><strong>❤️ Ruby</strong></div>
    <div class="qc-points">6.000 puntos</div>
    <div class="qc-sum">$9.000<small>/mes</small></div>
  </div>

  <div class="qc-rank">
    <div><strong>💙 Sapphire</strong></div>
    <div class="qc-points">10.000 puntos</div>
    <div class="qc-sum">$15.000<small>/mes</small></div>
  </div>

  <div class="qc-rank">
    <div><strong>💎 Diamond</strong></div>
    <div class="qc-points">15.000 puntos</div>
    <div class="qc-sum">$22.500<small>/mes</small></div>
  </div>

  <div class="qc-rank">
    <div><strong>💎 Double Diamond</strong></div>
    <div class="qc-points">20.000 puntos</div>
    <div class="qc-sum">$30.000<small>/mes</small></div>
  </div>

  <div class="qc-rank">
    <div><strong>💎 Triple Diamond</strong></div>
    <div class="qc-points">30.000 puntos</div>
    <div class="qc-sum">$45.000<small>/mes</small></div>
  </div>

  <div class="qc-rank">
    <div><strong>🔷 Blue Diamond</strong></div>
    <div class="qc-points">60.000 puntos</div>
    <div class="qc-sum">$60.000<small>/mes</small></div>
  </div>

  <div class="qc-rank">
    <div><strong>🖤 Black Diamond</strong></div>
    <div class="qc-points">120.000 puntos</div>
    <div class="qc-sum">$90.000<small>/mes</small></div>
  </div>
</div>

<div class="qc-rank-group">
  <h4>🔴 Alta dirección y Royal Club</h4>

  <div class="qc-rank">
    <div><strong>👑 Royal</strong></div>
    <div class="qc-points">200.000 puntos</div>
    <div class="qc-sum">$120.000<small>/mes</small></div>
  </div>

  <div class="qc-rank">
    <div><strong>👑 Double Royal</strong></div>
    <div class="qc-points">300.000 puntos</div>
    <div class="qc-sum">$150.000<small>/mes</small></div>
  </div>

  <div class="qc-rank">
    <div><strong>👑 Triple Royal</strong></div>
    <div class="qc-points">400.000 puntos</div>
    <div class="qc-sum">$225.000<small>/mes</small></div>
  </div>

  <div class="qc-rank">
    <div><strong>🔵 Blue Royal</strong></div>
    <div class="qc-points">500.000 puntos</div>
    <div class="qc-sum">$300.000<small>/mes</small></div>
  </div>

  <div class="qc-rank">
    <div><strong>🖤 Black Royal</strong></div>
    <div class="qc-points">700.000 puntos</div>
    <div class="qc-sum">$450.000<small>/mes</small></div>
  </div>
</div>

<div class="qc-warn">
  <strong>⚠️ Los importes y los rangos no están garantizados</strong>
  <br>
  Los umbrales y los importes se indican
  según el material formativo recibido.
  <br><br>
  Los bonos deben generarse efectivamente
  y pueden exigir calificación personal,
  distribución de la red, renovaciones
  y condiciones de mantenimiento.
</div>

<!-- SILVER -->

<h3 class="qc-title">
  🥈 6. Ejemplo práctico: el primer Silver
</h3>

<div class="qc-card gold">
  <span class="qc-kicker">EJEMPLO SILVER</span>
  <h4>Tres membresías Elite o Turbo</h4>

  <div class="qc-three">
    <div class="qc-card blue">
      <h4>Cliente 1</h4>
      <span class="qc-big">6 puntos</span>
    </div>
    <div class="qc-card blue">
      <h4>Cliente 2</h4>
      <span class="qc-big">6 puntos</span>
    </div>
    <div class="qc-card blue">
      <h4>Cliente 3</h4>
      <span class="qc-big">6 puntos</span>
    </div>
  </div>

  <span class="qc-big">Total: 18 puntos</span>

  <p>
    Tres membresías Elite o Turbo elegibles
    generan aritméticamente
    18 puntos Dual Team.
    <br><br>
    En el material recibido, Silver
    está asociado a un nivel
    de bono de <strong>$120 mensuales</strong>.
  </p>
</div>

<div class="qc-warn">
  Tres inscripciones no garantizan
  automáticamente el bono Silver.
  <br><br>
  También es necesario cumplir
  los requisitos de estructura
  y calificación previstos.
</div>

<!-- GOLD -->

<h3 class="qc-title">
  🥇 7. Ejemplo práctico: de Silver a Gold
</h3>

<p class="qc-lead">
  Veamos el ejemplo de duplicación
  propuesto en el material de Paolo.
  <br><br>
  El Ambassador inscribe a tres miembros
  Elite o Turbo y los ayuda
  a desarrollar, a su vez,
  tres membresías cada uno.
</p>

<div class="qc-card green">
  <span class="qc-kicker">EJEMPLO GOLD</span>

  <h4>El modelo «3 que ayudan a 3»</h4>

  <div class="qc-path">
    <div class="qc-node">
      <strong>👤 Tú</strong>
      <span>3 directos</span>
    </div>
    <div class="qc-arr">→</div>
    <div class="qc-node">
      <strong>👥 Tus directos</strong>
      <span>3 nuevos miembros cada uno</span>
    </div>
    <div class="qc-arr">→</div>
    <div class="qc-node">
      <strong>🌱 Nuevos miembros</strong>
      <span>9 inscripciones adicionales</span>
    </div>
    <div class="qc-arr">→</div>
    <div class="qc-node">
      <strong>🧮 Total</strong>
      <span>12 membresías</span>
    </div>
  </div>

  <p>
    12 membresías Elite o Turbo
    × 6 puntos cada una
    = <strong>72 puntos Dual Team</strong>.
  </p>
</div>

<h3 class="qc-title">
  ⚖️ Ejemplo de distribución entre las dos ramas
</h3>

<div class="qc-two">
  <div class="qc-card blue">
    <span class="qc-icon">⬅️</span>
    <h4>Rama izquierda</h4>
    <span class="qc-big">48 puntos</span>
    <p>
      Marco y Elena,
      junto con la producción
      de sus respectivas redes,
      generan en el ejemplo
      8 membresías en total.
      <br><br>
      8 × 6 = 48 puntos.
    </p>
  </div>

  <div class="qc-card green">
    <span class="qc-icon">➡️</span>
    <h4>Rama derecha</h4>
    <span class="qc-big">24 puntos</span>
    <p>
      Stefano, junto con la producción
      de su red,
      genera en el ejemplo
      4 membresías en total.
      <br><br>
      4 × 6 = 24 puntos.
    </p>
  </div>
</div>

<div class="qc-note">
  <strong>🧮 Total de la simulación</strong>
  <br>
  48 puntos a la izquierda
  + 24 puntos a la derecha
  = <strong>72 puntos</strong>.
  <br><br>
  En el plan formativo recibido,
  Gold está asociado a un nivel
  de bono de $300 mensuales.
</div>

<div class="qc-warn">
  <strong>📌 Este ejemplo no certifica el rango Gold.</strong>
  <br>
  La distribución 48/24 ilustra
  el funcionamiento matemático de la red.
  Para obtener realmente el rango
  es necesario comprobar todos
  los requisitos previstos por el plan.
</div>

<!-- COLOCACIÓN -->

<h3 class="qc-title">
  📍 8. ¿Cómo se colocan los Ambassadors?
</h3>

<p class="qc-lead">
  La colocación determina dónde
  se incorpora un nuevo Ambassador
  dentro de la estructura Dual Team.
  <br><br>
  Según las indicaciones recibidas,
  el proceso utiliza una
  <strong>Holding Tank</strong>,
  es decir, una zona temporal de espera.
</p>

<div class="qc-three">
  <div class="qc-card blue">
    <span class="qc-icon">📦</span>
    <h4>Holding Tank</h4>
    <span class="qc-big">30 <small>días</small></span>
    <p>
      El resumen indica
      un período inicial
      durante el cual se puede decidir
      manualmente dónde colocar
      al nuevo Ambassador.
    </p>
  </div>

  <div class="qc-card green">
    <span class="qc-icon">🤖</span>
    <h4>Colocación automática</h4>
    <p>
      Si no se realiza
      una acción manual,
      el sistema se describe
      como configurado para
      colocar automáticamente
      al nuevo miembro
      en la rama débil.
    </p>
  </div>

  <div class="qc-card gold">
    <span class="qc-icon">↔️</span>
    <h4>Corrección</h4>
    <span class="qc-big">72 <small>horas</small></span>
    <p>
      El material indica
      la posibilidad de solicitar
      un cambio de colocación
      dentro de las 72 horas,
      una sola vez.
    </p>
  </div>
</div>

<div class="qc-note">
  <strong>👥 ¿Y los clientes sin licencia Ambassador?</strong>
  <br>
  Según el resumen recibido,
  los puntos generados por los clientes
  de Travel Advantage
  se asignan automáticamente
  a la rama débil.
  <br><br>
  No se requiere colocar
  manualmente al cliente.
</div>

<div class="qc-warn">
  <strong>⚠️ Comprueba las reglas en Biz Center.</strong>
  <br>
  Los períodos de 30 días
  y 72 horas proceden
  del material de Paolo,
  pero deben contrastarse
  con las normas operativas
  realmente vigentes
  antes de realizar
  una colocación definitiva.
</div>

<!-- SPILLOVER -->

<h3 class="qc-title">
  🌿 9. Spillover y estrategia de las líneas exteriores
</h3>

<div class="qc-two">
  <div class="qc-card green">
    <span class="qc-icon">🌧️</span>
    <h4>Posible ventaja del spillover</h4>
    <p>
      Si un Ambassador de una línea
      superior coloca a una persona
      en tu estructura binaria,
      esa producción puede contribuir
      a tu Dual Team
      según las condiciones del plan.
      <br><br>
      Sin embargo, no está garantizado.
    </p>
  </div>

  <div class="qc-card purple">
    <span class="qc-icon">🧭</span>
    <h4>Estrategia de las líneas exteriores</h4>
    <p>
      Paolo recomienda desarrollar
      las líneas exteriores izquierda
      y derecha para favorecer
      el crecimiento de la estructura
      en profundidad.
      <br><br>
      Es una estrategia propuesta
      por el equipo, no un requisito
      universal para obtener un rango.
    </p>
  </div>
</div>

<div class="qc-warn">
  <strong>No existe una colocación ideal para todos.</strong>
  <br>
  Antes de decidir la rama,
  es necesario considerar
  la estructura existente,
  las normas del sistema
  y los objetivos reales
  de cada Ambassador.
</div>

<!-- FUNCIONES -->

<h3 class="qc-title">
  🎓 10. ¿Cómo cambian las responsabilidades durante la carrera?
</h3>

<div class="qc-three">
  <div class="qc-card blue">
    <span class="qc-icon">🌱</span>
    <h4>New Ambassador</h4>
    <p>
      Conoce la plataforma,
      prepara las herramientas,
      define sus primeros objetivos
      e inicia conversaciones
      con sus contactos.
    </p>
  </div>

  <div class="qc-card green">
    <span class="qc-icon">🤝</span>
    <h4>Sponsor</h4>
    <p>
      Recibe y acompaña
      a los nuevos miembros,
      los orienta durante la formación
      y los apoya en sus
      primeras reuniones.
    </p>
  </div>

  <div class="qc-card gold">
    <span class="qc-icon">🥈</span>
    <h4>Silver</h4>
    <p>
      Desarrolla autonomía
      para presentar Travel Advantage,
      realizar el seguimiento
      y acompañar
      a los primeros clientes.
    </p>
  </div>

  <div class="qc-card purple">
    <span class="qc-icon">🥇</span>
    <h4>Gold</h4>
    <p>
      Empieza a guiar al grupo,
      acompañar a los Ambassadors,
      explicar el plan de compensación
      y favorecer la formación.
    </p>
  </div>

  <div class="qc-card blue">
    <span class="qc-icon">🏆</span>
    <h4>Rangos intermedios</h4>
    <p>
      Refuerza el apoyo
      al equipo,
      la colaboración
      y la calidad
      de la formación.
    </p>
  </div>

  <div class="qc-card green">
    <span class="qc-icon">👑</span>
    <h4>Liderazgo avanzado</h4>
    <p>
      Favorece el desarrollo
      de nuevos líderes,
      la coordinación
      y el crecimiento sostenible
      de la comunidad.
    </p>
  </div>
</div>

<div class="qc-note">
  <strong>📚 Las funciones formativas y los rangos son diferentes.</strong>
  <br>
  Las responsabilidades descritas
  son indicaciones organizativas
  del equipo, no requisitos
  oficiales adicionales
  para conseguir un rango.
</div>

<!-- PREMIOS -->

<h3 class="qc-title">
  🎁 11. Premios y reconocimientos de carrera
</h3>

<div class="qc-scroll">
  <table class="qc-table">
    <thead>
      <tr>
        <th>Rango</th>
        <th>Premio o beneficio indicado</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Gold</td>
        <td>
          Acceso al Boost Bonus
          Gold, al cumplir
          los requisitos semanales.
        </td>
      </tr>
      <tr>
        <td>Platinum</td>
        <td>
          $300 para Life Experience,
          Team Trips y acceso
          al Boost Bonus Platinum
          según sus condiciones.
        </td>
      </tr>
      <tr>
        <td>Jade</td>
        <td>
          Presidential Club,
          Retreat y vacaciones para dos
          según el reglamento.
        </td>
      </tr>
      <tr>
        <td>Ruby</td>
        <td>$5.000 en un único pago.</td>
      </tr>
      <tr>
        <td>Diamond</td>
        <td>
          CEO Experience en Miami,
          con estancia, vuelos
          y beneficios indicados en el plan.
        </td>
      </tr>
      <tr>
        <td>Triple Diamond</td>
        <td>$25.000 en un único pago.</td>
      </tr>
      <tr>
        <td>Black Diamond</td>
        <td>
          Coche de lujo,
          según las condiciones previstas.
        </td>
      </tr>
      <tr>
        <td>Royal</td>
        <td>$150.000 en un único pago.</td>
      </tr>
      <tr>
        <td>Double Royal</td>
        <td>$200.000 en un único pago.</td>
      </tr>
      <tr>
        <td>Triple Royal</td>
        <td>
          Superdeportivo,
          según el reglamento.
        </td>
      </tr>
      <tr>
        <td>Blue Royal</td>
        <td>$500.000 en un único pago.</td>
      </tr>
      <tr>
        <td>Black Royal</td>
        <td>
          Hasta $1.000.000
          destinados a la compra
          de una villa de lujo.
        </td>
      </tr>
    </tbody>
  </table>
</div>

<div class="qc-warn">
  <strong>⚠️ Premios sujetos a requisitos.</strong>
  <br>
  Los premios de carrera indicados
  no son automáticos.
  Las condiciones para obtenerlos,
  recibirlos y mantenerlos
  deben comprobarse
  en el reglamento oficial.
</div>

<!-- PRESIDENTIAL CLUB -->

<h3 class="qc-title">
  👑 12. ¿Qué cambia al entrar en el Presidential Club?
</h3>

<div class="qc-card purple">
  <span class="qc-icon">👑</span>
  <h4>El rango Jade</h4>
  <p>
    Según el material recibido,
    Jade representa la entrada
    en el Presidential Club.
    <br><br>
    Además de los reconocimientos de carrera,
    las personas elegibles pueden acceder
    al Presidential Bonus,
    vinculado al volumen
    de la rama débil
    según la fórmula del plan.
  </p>
</div>

<div class="qc-warn">
  <strong>Atención al cálculo del 20 %.</strong>
  <br>
  El texto recibido menciona
  un bono equivalente al 20 %
  de los puntos de la rama débil.
  <br><br>
  No es correcto convertir
  directamente 400 puntos
  en $80 sin conocer
  la fórmula oficial
  de conversión monetaria.
</div>

<!-- MANTENIMIENTO -->

<h3 class="qc-title">
  🔁 13. ¿Cómo mantener un rango?
</h3>

<div class="qc-path">
  <div class="qc-node">
    <strong>✅ Licencia</strong>
    <span>Estado Activo</span>
  </div>
  <div class="qc-arr">→</div>
  <div class="qc-node">
    <strong>🎯 Requisitos</strong>
    <span>Estado Calificado</span>
  </div>
  <div class="qc-arr">→</div>
  <div class="qc-node">
    <strong>👥 Clientes</strong>
    <span>Membresías elegibles</span>
  </div>
  <div class="qc-arr">→</div>
  <div class="qc-node">
    <strong>🏅 Rango</strong>
    <span>Condiciones del nivel</span>
  </div>
</div>

<p class="qc-lead">
  El material recibido
  no especifica completamente
  con qué frecuencia deben
  confirmarse nuevamente los rangos,
  cómo se gestionan los puntos
  en caso de falta de renovación
  ni la posible diferencia
  entre el rango histórico
  y el rango que genera comisiones.
  <br><br>
  Estos aspectos deben comprobarse
  en las condiciones oficiales,
  sin considerar que un rango
  se conserva automáticamente
  para siempre.
</p>

<!-- PREGUNTAS FRECUENTES -->

<h3 class="qc-title">
  ❓ 14. Preguntas frecuentes
</h3>

<details>
  <summary>🥈 ¿Tres Elite o Turbo bastan para alcanzar Silver?</summary>
  <div>
    Tres membresías elegibles generan
    18 puntos Dual Team.
    <br><br>
    Sin embargo, el rango exige
    comprobar todos los requisitos
    previstos por el plan.
  </div>
</details>

<details>
  <summary>🥇 Si mis tres directos alcanzan Silver, ¿yo alcanzo Gold?</summary>
  <div>
    El material formativo
    propone este recorrido
    como modelo de crecimiento.
    <br><br>
    No debe considerarse que Gold
    se obtiene automáticamente
    sin verificar la estructura
    y los demás requisitos.
  </div>
</details>

<details>
  <summary>⚖️ ¿Patrocinio y colocación son lo mismo?</summary>
  <div>
    No.
    <br><br>
    El patrocinio indica
    quién inscribió directamente
    a un nuevo Ambassador.
    <br><br>
    La colocación indica
    dónde se sitúa
    dentro de la estructura Dual Team.
  </div>
</details>

<details>
  <summary>🌧️ ¿El spillover está garantizado?</summary>
  <div>
    No. Depende de la actividad
    y de las colocaciones
    realizadas por la línea superior.
    <br><br>
    No puede considerarse
    una fuente garantizada
    de producción.
  </div>
</details>

<details>
  <summary>💰 ¿Gold garantiza $300 todos los meses?</summary>
  <div>
    No. El plan indica
    un nivel de bono
    de $300 mensuales,
    pero debe generarse
    cumpliendo todas
    las condiciones previstas.
  </div>
</details>

<!-- CUESTIONARIO -->

<h3 class="qc-title">
  🧠 15. Pon a prueba tus conocimientos
</h3>

<div class="qc-quiz">
  <span class="qc-kicker">PREGUNTA 01</span>
  <h4>
    ¿Cuál es la diferencia entre el Equipo de Patrocinio y Dual Team?
  </h4>
  <p>A. Ninguna</p>
  <p>
    B. Uno indica quién patrocina a quién;
    el otro, la colocación dentro de la red.
  </p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      El patrocinio y la colocación
      son dos relaciones diferentes.
    </div>
  </details>
</div>

<div class="qc-quiz">
  <span class="qc-kicker">PREGUNTA 02</span>
  <h4>¿Cuántos puntos Dual Team genera una membresía Elite?</h4>
  <p>A. 1 punto</p>
  <p>B. 6 puntos</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. 6 puntos.</strong>
    </div>
  </details>
</div>

<div class="qc-quiz">
  <span class="qc-kicker">PREGUNTA 03</span>
  <h4>¿A partir de qué rango el material indica la regla del 50 %?</h4>
  <p>A. Silver</p>
  <p>B. Platinum</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. Platinum.</strong>
      La regla concreta debe comprobarse
      en el plan oficial.
    </div>
  </details>
</div>

<div class="qc-quiz">
  <span class="qc-kicker">PREGUNTA 04</span>
  <h4>¿Cuál es el período inicial indicado para la colocación?</h4>
  <p>A. 7 días</p>
  <p>B. 30 días</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. 30 días.</strong>
      Es el período indicado
      en el material recibido.
    </div>
  </details>
</div>

<div class="qc-quiz">
  <span class="qc-kicker">PREGUNTA 05</span>
  <h4>¿Tener 72 puntos en total garantiza automáticamente Gold?</h4>
  <p>A. Sí</p>
  <p>B. No</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. No.</strong>
      También deben cumplirse
      los demás requisitos.
    </div>
  </details>
</div>

<div class="qc-quiz">
  <span class="qc-kicker">PREGUNTA 06</span>
  <h4>
    ¿400 puntos de la rama débil equivalen automáticamente a $80?
  </h4>
  <p>A. Sí</p>
  <p>B. No, se necesita la fórmula oficial</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      No es posible convertir
      directamente los puntos en dólares
      sin conocer el cálculo oficial.
    </div>
  </details>
</div>

<!-- CONCLUSIÓN -->

<h3 class="qc-title">
  🎯 El concepto que debes recordar
</h3>

<div class="qc-final">
  <h4>🏆 La carrera es un recorrido de crecimiento</h4>

  <p>
    Los rangos de MWR Life
    representan diferentes
    niveles de desarrollo
    de la organización.
    <br><br>
    Para ascender es importante
    comprender Dual Team,
    los puntos, el patrocinio
    y la colocación
    dentro de la propia red.
    <br><br>
    <strong>
      La puntuación total
      no basta por sí sola
      para demostrar un rango.
    </strong>
    <br><br>
    El crecimiento del equipo
    debe basarse en la formación,
    en clientes realmente interesados
    y en el cumplimiento
    de las condiciones previstas.
  </p>
</div>

<div class="qc-note">
  <strong>📚 Fuentes del capítulo</strong>
  <br>
  Los rangos, los puntos
  y la información sobre Dual Team
  proceden del resumen
  de IA de Paolo facilitado
  para la formación.
  <br><br>
  Las indicaciones sobre las funciones
  corresponden al material
  formativo del equipo.
  <br><br>
  Antes de utilizar
  cifras, premios y requisitos
  como declaraciones oficiales,
  es necesario contrastarlos
  con el plan MWR Life vigente.
</div>

</div>
</section>
`);
