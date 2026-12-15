
window.registraSezione("compensi", `
<section class="section" id="compensi" data-group="business">

<style>
#compensi{--pc-ink:#123650;--pc-muted:#536d7d;--pc-line:#deebf0;--pc-teal:#0d8393}
#compensi .pc-title{font-size:23px;color:var(--pc-ink);margin:35px 0 16px}
#compensi .pc-intro{font-size:14px;color:var(--pc-muted);line-height:1.85;margin:12px 0 22px}
#compensi .pc-label{display:inline-block;background:#e8f8f6;color:#087f8b;border-radius:30px;padding:7px 13px;font-size:11px;font-weight:800;letter-spacing:.04em}
#compensi .pc-hero{display:grid;grid-template-columns:1.15fr 1fr;gap:25px;align-items:center;margin-bottom:32px}
#compensi .pc-art{background:linear-gradient(140deg,#092c4e,#148fa0);color:white;border-radius:22px;padding:28px 20px;text-align:center}
#compensi .pc-art-icon{font-size:60px;margin-bottom:12px}
#compensi .pc-art h4{color:white;font-size:22px;margin:10px 0}
#compensi .pc-art p{color:#def4fa;font-size:13px;line-height:1.8}
#compensi .pc-art-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:18px}
#compensi .pc-art-grid div{background:#ffffff20;border:1px solid #ffffff3a;border-radius:12px;padding:12px 6px}
#compensi .pc-art-grid strong{display:block;color:#ffefb0;font-size:24px}
#compensi .pc-art-grid span{font-size:11px;color:#e5f5fa}
#compensi .pc-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin:20px 0}
#compensi .pc-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:20px 0}
#compensi .pc-card{background:#f4f9fc;border:1px solid var(--pc-line);border-radius:18px;padding:21px;min-width:0}
#compensi .pc-card.green{background:#effaf5;border-color:#d3ede0}
#compensi .pc-card.gold{background:#fff8e9;border-color:#f2e3bd}
#compensi .pc-card.blue{background:#eef7ff;border-color:#d0e5f9}
#compensi .pc-card.purple{background:#f6f0ff;border-color:#e5d8fa}
#compensi .pc-card h4{font-size:17px;color:#153953;margin:9px 0 12px}
#compensi .pc-card p{font-size:13px;color:var(--pc-muted);line-height:1.85;margin:8px 0}
#compensi .pc-icon{display:block;font-size:30px;margin-bottom:10px}
#compensi .pc-value{display:block;color:#0b8196;font-size:29px;font-weight:850;margin:12px 0}
#compensi .pc-value small{font-size:12px;color:#6d8594;font-weight:600}
#compensi .pc-chip{display:inline-block;background:#e9f4f8;color:#175d73;border-radius:22px;padding:6px 11px;font-size:11px;font-weight:800}
#compensi .pc-tag{background:#e2f5e9;color:#267348;border-radius:20px;padding:6px 11px;font-size:11px;font-weight:800}
#compensi .pc-tag.residual{background:#eee5fc;color:#69449a}
#compensi .pc-note{background:#eaf8f5;border-left:4px solid #19a998;border-radius:11px;padding:18px;margin:19px 0;color:#315b57;font-size:13px;line-height:1.85}
#compensi .pc-warning{background:#fff8e9;border-left:4px solid #d5a545;border-radius:11px;padding:18px;margin:19px 0;color:#745d32;font-size:13px;line-height:1.85}
#compensi .pc-bonus{background:#f8fbfd;border:1px solid var(--pc-line);border-radius:18px;padding:21px;margin:20px 0}
#compensi .pc-bonus h4{font-size:18px;color:var(--pc-ink);margin:13px 0}
#compensi .pc-bonus p{font-size:13px;color:var(--pc-muted);line-height:1.85}
#compensi .pc-bonus-head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:9px}
#compensi .pc-flow{display:flex;align-items:stretch;gap:9px;margin:20px 0}
#compensi .pc-flow-box{flex:1;min-width:0;background:#edf8fa;border:1px solid #d8e9ef;border-radius:14px;padding:16px 10px;text-align:center}
#compensi .pc-flow-box b{display:block;color:#164b65;font-size:14px;margin-bottom:8px}
#compensi .pc-flow-box span{color:var(--pc-muted);font-size:12px;line-height:1.75}
#compensi .pc-arrow{align-self:center;color:#0b93a4;font-size:23px;font-weight:800}
#compensi .pc-table-wrap{overflow-x:auto;border:1px solid var(--pc-line);border-radius:15px;margin:21px 0}
#compensi .pc-table{width:100%;min-width:510px;border-collapse:collapse}
#compensi .pc-table th{background:#123650;color:white;text-align:left;font-size:12px;padding:14px 12px}
#compensi .pc-table td{font-size:12px;line-height:1.75;padding:13px 12px;border-bottom:1px solid #e1eaf0;color:#3d5f70}
#compensi .pc-table td:first-child{font-weight:750;color:#153a53}
#compensi .pc-table tr:nth-child(even) td{background:#f4f8fb}
#compensi .pc-table tr:last-child td{border-bottom:0}
#compensi .pc-rank{display:flex;align-items:center;justify-content:space-between;gap:15px;background:#f4f9fc;border:1px solid var(--pc-line);border-radius:13px;padding:15px 19px;margin:10px 0}
#compensi .pc-rank-name strong{display:block;color:#173b55;font-size:16px}
#compensi .pc-rank-name span{display:block;color:var(--pc-muted);font-size:12px;margin-top:5px}
#compensi .pc-rank-amount{font-weight:850;font-size:21px;color:#0c8294;text-align:right}
#compensi .pc-rank-amount small{display:block;font-size:11px;color:#718693;font-weight:500}
#compensi .pc-calc{background:#f8fbfd;border:1px solid var(--pc-line);border-radius:18px;padding:22px;margin:20px 0}
#compensi .pc-calc h4{color:var(--pc-ink);font-size:18px;margin:15px 0}
#compensi .pc-calc-row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 0;border-bottom:1px solid #e0eaf0;font-size:13px;color:#456879}
#compensi .pc-calc-row strong{color:#153b55;text-align:right}
#compensi .pc-total{display:flex;justify-content:space-between;align-items:center;gap:10px;border-radius:12px;background:#e5f6ef;color:#225b47;font-size:14px;font-weight:800;padding:17px;margin-top:15px}
#compensi .pc-total b{font-size:23px}
#compensi details{border:1px solid var(--pc-line);border-radius:12px;padding:14px 16px;margin:12px 0;background:white}
#compensi details summary{cursor:pointer;color:#234c60;font-size:13px;font-weight:800}
#compensi details>div{color:var(--pc-muted);font-size:13px;line-height:1.85;margin-top:11px}
#compensi .pc-quiz{background:#f6f1ff;border:1px solid #e7daf9;padding:20px;border-radius:17px;margin:15px 0}
#compensi .pc-quiz h4{font-size:16px;color:#263a55;margin:10px 0}
#compensi .pc-quiz p{font-size:13px;color:#58667d;line-height:1.75}
#compensi .pc-quiz details{background:white}
#compensi .pc-summary{background:linear-gradient(135deg,#0c3656,#118293);color:white;border-radius:18px;padding:25px;margin:24px 0}
#compensi .pc-summary h4{color:white;font-size:21px;margin:0 0 12px}
#compensi .pc-summary p{color:#e3f5f7;font-size:14px;line-height:1.85}
@media(max-width:850px){#compensi .pc-grid{grid-template-columns:1fr}}
@media(max-width:700px){#compensi .pc-hero,#compensi .pc-two{grid-template-columns:1fr}#compensi .pc-flow{flex-direction:column}#compensi .pc-arrow{transform:rotate(90deg)}}
</style>

<!-- ENCABEZADO -->

<div class="section-head">
  <span class="kicker">Capítulo 09 · Oportunidad de negocio</span>
  <h2>Plan de Compensación MWR Life</h2>
  <p>
    Las 9 formas de remuneración,
    los rangos profesionales, las comisiones
    y los ejemplos prácticos para comprender
    cómo funciona el plan de compensación.
  </p>
</div>

<div class="section-body">

<!-- INTRODUCCIÓN -->

<div class="pc-hero">
  <div>
    <span class="pc-label">Empecemos por lo básico</span>
    <h3 class="pc-title">💰 ¿Cómo gana dinero un Lifestyle Ambassador?</h3>
    <p class="pc-intro">
      El plan de compensación de MWR Life contempla
      <strong>9 áreas de remuneración</strong>.
      <br><br>
      Algunas bonificaciones están relacionadas
      con las nuevas inscripciones y el cumplimiento
      de objetivos de producción.
      <br><br>
      Otras dependen de las renovaciones
      de clientes y de la producción
      de la propia organización.
    </p>
    <div class="pc-note">
      <strong>💡 Concepto fundamental</strong>
      <br>
      Las bonificaciones dependen de las membresías elegibles,
      las renovaciones, los requisitos de calificación
      y la actividad de la red.
      No constituyen un salario ni ingresos garantizados.
    </div>
  </div>
  <div class="pc-art">
    <div class="pc-art-icon">💼</div>
    <h4>9 áreas de remuneración</h4>
    <p>
      Un plan que combina bonificaciones por nuevas
      inscripciones y compensaciones recurrentes.
    </p>
    <div class="pc-art-grid">
      <div><strong>5</strong><span>Bonos de producción</span></div>
      <div><strong>4</strong><span>Bonos recurrentes</span></div>
      <div><strong>9</strong><span>Total de bonos</span></div>
    </div>
  </div>
</div>

<!-- REQUISITOS -->

<h3 class="pc-title">🔐 1. Los dos requisitos fundamentales</h3>

<p class="pc-intro">
  Antes de estudiar las bonificaciones, es importante
  distinguir entre un Ambassador <strong>Activo</strong>
  y un Ambassador <strong>Calificado</strong>.
</p>

<div class="pc-two">
  <div class="pc-card blue">
    <span class="pc-icon">✅</span>
    <span class="pc-label">REQUISITO 1</span>
    <h4>Ambassador Activo</h4>
    <span class="pc-value">$99 <small>/año</small></span>
    <p>
      Mantiene al día el pago de la licencia empresarial
      de Lifestyle Ambassador.
    </p>
  </div>
  <div class="pc-card green">
    <span class="pc-icon">🎯</span>
    <span class="pc-label">REQUISITO 2</span>
    <h4>Ambassador Calificado</h4>
    <span class="pc-value">3 <small>puntos personales</small></span>
    <p>
      Cumple el requisito de al menos 3 puntos
      de clientes personales o las condiciones alternativas
      previstas en el plan.
      <br><br>
      Según las reglas indicadas en el material,
      una membresía personal Elite o Turbo activa,
      con valor de 6 puntos, puede satisfacer
      este requisito.
    </p>
  </div>
</div>

<div class="pc-warning">
  <strong>⚠️ Activo y Calificado no significan lo mismo</strong>
  <br>
  Pagar la licencia no significa tener automáticamente
  derecho a todas las bonificaciones.
  Cada compensación puede exigir requisitos adicionales
  de producción, calificación y mantenimiento.
</div>

<!-- PANORAMA -->

<h3 class="pc-title">🧩 2. Las 9 áreas del plan de compensación</h3>

<div class="pc-two">
  <div class="pc-card green">
    <span class="pc-icon">🚀</span>
    <h4>5 bonos de producción</h4>
    <p>
      1. Member Bonus
      <br>2. Fast Start Bonus
      <br>3. Builder Bonus
      <br>4. Boost Bonus
      <br>5. One Time Rank Bonus
    </p>
  </div>
  <div class="pc-card purple">
    <span class="pc-icon">🔄</span>
    <h4>4 bonos recurrentes</h4>
    <p>
      6. Dual Team Residual
      <br>7. Membership Residual
      <br>8. Car Bonus
      <br>9. Presidential Bonus
    </p>
  </div>
</div>

<!-- BONOS DE PRODUCCIÓN -->

<h3 class="pc-title">🚀 3. Los bonos de producción</h3>

<div class="pc-bonus">
  <div class="pc-bonus-head">
    <span class="pc-chip">01 · MEMBER BONUS</span>
    <span class="pc-tag">PRODUCCIÓN</span>
  </div>
  <h4>💵 Member Bonus – Comisión directa</h4>
  <p>
    Comisión por única vez prevista por cada nueva
    membresía elegible de un cliente inscrito personalmente.
  </p>

  <div class="pc-grid">
    <div class="pc-card blue">
      <span class="pc-icon">🌊</span>
      <h4>VIP</h4>
      <span class="pc-value">$20</span>
      <p>Por inscripción elegible.</p>
    </div>
    <div class="pc-card green">
      <span class="pc-icon">⭐</span>
      <h4>Elite</h4>
      <span class="pc-value">$40</span>
      <p>Por inscripción elegible.</p>
    </div>
    <div class="pc-card gold">
      <span class="pc-icon">🚀</span>
      <h4>Turbo</h4>
      <span class="pc-value">$80</span>
      <p>Por inscripción elegible.</p>
    </div>
  </div>

  <div class="pc-note">
    <strong>💡 Ejemplo</strong>
    <br>
    Tres nuevas inscripciones Elite elegibles
    generarían un Member Bonus bruto de
    <strong>3 × $40 = $120</strong>.
  </div>
</div>

<div class="pc-bonus">
  <div class="pc-bonus-head">
    <span class="pc-chip">02 · FAST START BONUS</span>
    <span class="pc-tag">PRODUCCIÓN</span>
  </div>
  <h4>⚡ Fast Start Bonus – Acelerador inicial</h4>
  <span class="pc-value">Hasta $450</span>
  <p>
    Bonificación prevista durante la etapa inicial.
    El primer objetivo indicado consiste en inscribir
    <strong>2 miembros Elite o Turbo elegibles
    durante los primeros 14 días</strong>,
    con una bonificación adicional de $150.
    <br><br>
    El material contempla posibles extensiones
    de 7 días, sujetas a condiciones específicas,
    hasta un máximo total de $450.
  </p>
  <div class="pc-flow">
    <div class="pc-flow-box">
      <b>📅 Primeros 14 días</b>
      <span>2 inscripciones Elite o Turbo elegibles.</span>
    </div>
    <div class="pc-arrow">→</div>
    <div class="pc-flow-box">
      <b>💰 Primer bono</b>
      <span>$150 si se cumplen todos los requisitos.</span>
    </div>
    <div class="pc-arrow">→</div>
    <div class="pc-flow-box">
      <b>⚡ Extensiones</b>
      <span>Bonos adicionales según las condiciones.</span>
    </div>
  </div>
  <div class="pc-warning">
    El Fast Start no se reconoce automáticamente
    por cualquier pareja de inscripciones.
    Comprueba las condiciones de elegibilidad,
    combinación y extensión en el plan oficial.
  </div>
</div>

<div class="pc-bonus">
  <div class="pc-bonus-head">
    <span class="pc-chip">03 · BUILDER BONUS</span>
    <span class="pc-tag">PRODUCCIÓN</span>
  </div>
  <h4>🧱 Builder Bonus – Diferencial empresarial</h4>
  <span class="pc-value">De $10 a $250</span>
  <p>
    Bonificación relacionada con las nuevas
    inscripciones Elite o Turbo elegibles
    realizadas dentro de la red.
    <br><br>
    Puede calcularse a partir de la diferencia
    entre el nivel Builder del Ambassador
    y el nivel del miembro de su organización.
  </p>
  <div class="pc-note">
    <strong>📌 Recuerda</strong>
    <br>
    Según las reglas indicadas,
    las nuevas inscripciones VIP
    no generan Builder Bonus.
  </div>
</div>

<div class="pc-bonus">
  <div class="pc-bonus-head">
    <span class="pc-chip">04 · BOOST BONUS</span>
    <span class="pc-tag">PRODUCCIÓN</span>
  </div>
  <h4>🚀 Boost Bonus – Premio semanal</h4>
  <p>
    Bonificación adicional relacionada
    con determinados volúmenes de producción semanal,
    distribuidos en al menos dos líneas
    de la organización.
  </p>
  <div class="pc-two">
    <div class="pc-card gold">
      <span class="pc-icon">🥇</span>
      <h4>Gold</h4>
      <span class="pc-value">$600 <small>/semana</small></span>
      <p>
        Umbral de referencia indicado:
        <strong>36 puntos semanales</strong>,
        con los requisitos de distribución previstos.
      </p>
    </div>
    <div class="pc-card purple">
      <span class="pc-icon">🏆</span>
      <h4>Platinum</h4>
      <span class="pc-value">$1,200 <small>/semana</small></span>
      <p>
        Umbral de referencia indicado:
        <strong>72 puntos semanales</strong>,
        con los requisitos de distribución previstos.
      </p>
    </div>
  </div>
  <div class="pc-warning">
    Alcanzar Gold o Platinum no basta para recibir
    automáticamente estos importes.
    Deben cumplirse todos los requisitos del Boost Bonus
    durante la semana correspondiente.
  </div>
</div>

<div class="pc-bonus">
  <div class="pc-bonus-head">
    <span class="pc-chip">05 · ONE TIME RANK BONUS</span>
    <span class="pc-tag">PRODUCCIÓN</span>
  </div>
  <h4>🏆 One Time Rank Bonus – Premios por rango</h4>
  <p>
    Premios por única vez relacionados
    con el logro de determinados rangos.
  </p>
  <div class="pc-table-wrap">
    <table class="pc-table">
      <thead>
        <tr><th>Rango</th><th>Premio indicado</th></tr>
      </thead>
      <tbody>
        <tr>
          <td>🏆 Platinum</td>
          <td>$300 de bonificación Life Experience.</td>
        </tr>
        <tr>
          <td>❤️ Ruby</td>
          <td>Premio de $5,000.</td>
        </tr>
        <tr>
          <td>💎 Diamond</td>
          <td>CEO Experience en Miami.</td>
        </tr>
        <tr>
          <td>👑 Black Royal</td>
          <td>
            Hasta $1,000,000 para la compra
            de una villa, según las condiciones del plan.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <p>
    Estos premios requieren alcanzar
    determinados rangos y condiciones específicas.
    No son ganancias ordinarias
    ni se conceden automáticamente.
  </p>
</div>

<!-- BONOS RECURRENTES -->

<h3 class="pc-title">🔄 4. Los cuatro bonos recurrentes</h3>

<div class="pc-bonus">
  <div class="pc-bonus-head">
    <span class="pc-chip">06 · DUAL TEAM RESIDUAL</span>
    <span class="pc-tag residual">RECURRENTE</span>
  </div>
  <h4>⚖️ Dual Team Residual – Sistema binario</h4>
  <p>
    El Dual Team tiene en cuenta la producción
    de dos estructuras de la organización:
    <strong>rama izquierda y rama derecha</strong>.
    <br><br>
    Cada membresía elegible genera
    una puntuación para la red.
  </p>
  <div class="pc-two">
    <div class="pc-card blue">
      <span class="pc-icon">🌊</span>
      <h4>Cliente VIP</h4>
      <span class="pc-value">1 punto</span>
      <p>Puntuación Dual Team atribuida a la membresía VIP.</p>
    </div>
    <div class="pc-card gold">
      <span class="pc-icon">⭐</span>
      <h4>Cliente Elite / Turbo</h4>
      <span class="pc-value">6 puntos</span>
      <p>Puntuación Dual Team atribuida a Elite y Turbo.</p>
    </div>
  </div>

  <div class="pc-card" style="text-align:center">
    <div style="display:inline-block;background:#123650;padding:15px 26px;color:white;border-radius:13px;font-weight:800">
      👤 TÚ — AMBASSADOR
    </div>
    <div style="color:#0b91a1;font-size:28px;margin:14px 0">
      ↙ &nbsp;&nbsp;&nbsp;&nbsp; ↘
    </div>
    <div class="pc-two">
      <div class="pc-card blue">
        <span class="pc-icon">👥</span>
        <h4>Rama izquierda</h4>
        <p>Producción desarrollada en la línea izquierda.</p>
      </div>
      <div class="pc-card green">
        <span class="pc-icon">👥</span>
        <h4>Rama derecha</h4>
        <p>Producción desarrollada en la línea derecha.</p>
      </div>
    </div>
  </div>
  <div class="pc-note">
    <strong>💡 Rama fuerte y rama débil</strong>
    <br>
    La rama fuerte es la que registra mayor volumen.
    La rama débil es la de menor volumen.
    <br><br>
    La distribución de la producción
    entre ambas ramas es importante
    para los rangos y bonos previstos.
  </div>
</div>

<!-- RANGOS -->

<h3 class="pc-title">🏅 5. Rangos y niveles del Dual Team</h3>

<p class="pc-intro">
  Estos son algunos niveles de remuneración
  indicados en el plan de compensación.
  <br><br>
  Los puntos son umbrales de referencia:
  alcanzar el número total no demuestra,
  por sí solo, que se haya conseguido el rango.
</p>

<div class="pc-rank">
  <div class="pc-rank-name">
    <strong>🥈 Silver</strong>
    <span>18 puntos de referencia</span>
  </div>
  <div class="pc-rank-amount">$120<small>Nivel mensual</small></div>
</div>
<div class="pc-rank">
  <div class="pc-rank-name">
    <strong>🥇 Gold</strong>
    <span>72 puntos de referencia</span>
  </div>
  <div class="pc-rank-amount">$300<small>Nivel mensual</small></div>
</div>
<div class="pc-rank">
  <div class="pc-rank-name">
    <strong>🏆 Platinum</strong>
    <span>175 puntos de referencia</span>
  </div>
  <div class="pc-rank-amount">$450<small>Nivel mensual</small></div>
</div>
<div class="pc-rank">
  <div class="pc-rank-name">
    <strong>💎 Titanium</strong>
    <span>350 puntos de referencia</span>
  </div>
  <div class="pc-rank-amount">$750<small>Nivel mensual</small></div>
</div>
<div class="pc-rank">
  <div class="pc-rank-name">
    <strong>💚 Jade</strong>
    <span>700 puntos de referencia</span>
  </div>
  <div class="pc-rank-amount">$1,200<small>Nivel mensual</small></div>
</div>
<div class="pc-rank">
  <div class="pc-rank-name">
    <strong>👑 Black Royal</strong>
    <span>Requisitos avanzados</span>
  </div>
  <div class="pc-rank-amount">
    Hasta $450,000
    <small>Nivel mensual contemplado</small>
  </div>
</div>

<div class="pc-warning">
  <strong>⚠️ El bono no es una renta fija garantizada</strong>
  <br>
  Es necesario comprobar la producción de las líneas,
  la calificación, los requisitos personales
  y las condiciones de mantenimiento.
  <br><br>
  Un rango puede cambiar y la bonificación real
  puede variar o dejar de generarse.
</div>

<!-- MEMBERSHIP RESIDUAL -->

<div class="pc-bonus">
  <div class="pc-bonus-head">
    <span class="pc-chip">07 · MEMBERSHIP RESIDUAL</span>
    <span class="pc-tag residual">RECURRENTE</span>
  </div>
  <h4>🔁 Membership Residual – Renovaciones de clientes directos</h4>
  <p>
    Porcentaje previsto sobre las renovaciones elegibles
    de las membresías de los clientes personales.
    <br><br>
    El porcentaje depende del número
    de clientes que cumplen los requisitos del plan.
  </p>
  <div class="pc-table-wrap">
    <table class="pc-table">
      <thead>
        <tr>
          <th>Clientes personales elegibles</th>
          <th>Porcentaje previsto</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>10–25</td><td><strong>10 %</strong></td></tr>
        <tr><td>26–50</td><td><strong>15 %</strong></td></tr>
        <tr><td>51–100</td><td><strong>20 %</strong></td></tr>
        <tr><td>101 o más</td><td><strong>25 %</strong></td></tr>
      </tbody>
    </table>
  </div>
  <div class="pc-note">
    <strong>📌 Atención</strong>
    <br>
    El porcentaje se aplica sobre la base comisionable
    prevista por el plan, no necesariamente
    sobre el precio íntegro pagado por el cliente.
  </div>
</div>

<!-- CAR BONUS -->

<div class="pc-bonus">
  <div class="pc-bonus-head">
    <span class="pc-chip">08 · CAR BONUS</span>
    <span class="pc-tag residual">RECURRENTE</span>
  </div>
  <h4>🚘 Car Bonus – Contribución para un automóvil</h4>
  <span class="pc-value">$250–$500 <small>/mes</small></span>
  <p>
    Bonificación prevista para determinados Ambassadors
    que cumplen requisitos específicos de rango
    y producción.
    <br><br>
    Entre las condiciones mencionadas:
    <strong>100 puntos distribuidos en al menos
    3 líneas de patrocinio</strong>.
    <br><br>
    El automóvil puede ser de marcas como Audi,
    BMW o Mercedes, con requisitos relacionados
    con la antigüedad del vehículo
    y la presencia del logotipo MWR Life.
  </p>
  <div class="pc-warning">
    No significa recibir un automóvil gratis.
    Es una aportación económica sujeta
    a requisitos específicos.
  </div>
</div>

<!-- PRESIDENTIAL BONUS -->

<div class="pc-bonus">
  <div class="pc-bonus-head">
    <span class="pc-chip">09 · PRESIDENTIAL BONUS</span>
    <span class="pc-tag residual">RECURRENTE</span>
  </div>
  <h4>👑 Presidential Bonus</h4>
  <span class="pc-value">20 %</span>
  <p>
    Bonificación adicional reservada a los miembros
    elegibles del Presidential Club,
    a partir del rango Jade.
    <br><br>
    Está vinculada al volumen de la rama débil,
    según el método de cálculo
    y las condiciones establecidas en el plan.
    <br><br>
    <strong>
      El 20 % no debe interpretarse automáticamente
      como el 20 % de toda la facturación de la red.
    </strong>
  </p>
</div>

<!-- EJEMPLOS -->

<h3 class="pc-title">🧮 6. Ejemplos prácticos de cálculo</h3>

<div class="pc-calc">
  <span class="pc-label">EJEMPLO 01 · PRIMERAS INSCRIPCIONES</span>
  <h4>🎯 Tres nuevos clientes Turbo en 14 días</h4>
  <p class="pc-intro">
    Supongamos que un nuevo Ambassador inscribe
    personalmente a tres clientes Turbo
    y cumple las condiciones del primer Fast Start Bonus.
  </p>
  <div class="pc-calc-row">
    <span>3 Member Bonus Turbo</span>
    <strong>3 × $80 = $240</strong>
  </div>
  <div class="pc-calc-row">
    <span>Primer Fast Start Bonus hipotético</span>
    <strong>$150</strong>
  </div>
  <div class="pc-calc-row">
    <span>Puntos de producción Dual Team</span>
    <strong>3 × 6 = 18 puntos</strong>
  </div>
  <div class="pc-total">
    <span>💰 Bonificaciones iniciales hipotéticas</span>
    <b>$390 brutos</b>
  </div>
  <div class="pc-note">
    <strong>🥈 ¿Y el Silver de $120 mensuales?</strong>
    <br>
    Las tres inscripciones generan 18 puntos de producción.
    Para recibir el bono Dual Team Silver
    también se deben cumplir los requisitos
    de estructura, calificación y mantenimiento.
    <br><br>
    No está incluido en los $390 iniciales.
  </div>
</div>

<div class="pc-calc">
  <span class="pc-label">EJEMPLO 02 · BUILDER BONUS</span>
  <h4>🧱 Titanium y Silver: el diferencial</h4>
  <p class="pc-intro">
    Imaginemos que tienes el rango Titanium
    y un Ambassador Silver de tu organización
    inscribe a un nuevo miembro Elite.
  </p>
  <div class="pc-calc-row">
    <span>Nivel Builder Titanium del ejemplo</span>
    <strong>$40</strong>
  </div>
  <div class="pc-calc-row">
    <span>Nivel Builder Silver del ejemplo</span>
    <strong>$10</strong>
  </div>
  <div class="pc-total">
    <span>🧱 Diferencia Builder</span>
    <b>$30</b>
  </div>
  <div class="pc-note">
    <strong>💡 ¿Cómo funciona?</strong>
    <br>
    En este ejemplo, tu diferencial sería
    <strong>$40 − $10 = $30</strong>.
    <br><br>
    El Ambassador Silver puede generar
    por separado sus propios bonos elegibles,
    como el Member Bonus y el Builder Bonus.
  </div>
</div>

<div class="pc-calc">
  <span class="pc-label">EJEMPLO 03 · MEMBERSHIP RESIDUAL</span>
  <h4>🔁 25 clientes VIP y 6 clientes Elite</h4>
  <p class="pc-intro">
    Supongamos que tenemos 31 clientes personales elegibles,
    con renovaciones regulares y un porcentaje
    de Membership Residual del 15 %.
  </p>
  <div class="pc-calc-row">
    <span>25 VIP × $19.97</span>
    <strong>$499.25</strong>
  </div>
  <div class="pc-calc-row">
    <span>6 Elite × $119.97</span>
    <strong>$719.82</strong>
  </div>
  <div class="pc-calc-row">
    <span>Total teórico de las cuotas</span>
    <strong>$1,219.07</strong>
  </div>
  <div class="pc-calc-row">
    <span>Tramo de 26–50 clientes</span>
    <strong>15 %</strong>
  </div>
  <div class="pc-total">
    <span>💵 15 % del total del ejemplo</span>
    <b>$182.86</b>
  </div>
  <div class="pc-warning">
    <strong>⚠️ Es un cálculo ilustrativo</strong>
    <br>
    El resultado supone que todo el importe
    de las cuotas es comisionable.
    <br><br>
    La bonificación real depende
    de la base comisionable oficial,
    de las renovaciones elegibles
    y de los requisitos establecidos.
  </div>
</div>

<!-- SILVER -->

<h3 class="pc-title">🥈 7. El primer objetivo: Silver</h3>

<div class="pc-two">
  <div class="pc-card gold">
    <span class="pc-icon">🥈</span>
    <h4>Nivel Silver</h4>
    <span class="pc-value">$120 <small>/mes</small></span>
    <p>
      Nivel mensual de Dual Team Residual
      indicado para Silver,
      cuando se genera efectivamente
      la bonificación correspondiente.
    </p>
  </div>
  <div class="pc-card blue">
    <span class="pc-icon">⭐</span>
    <h4>Membresía Elite</h4>
    <span class="pc-value">$119.97 <small>/mes</small></span>
    <p>
      La cuota mensual Elite
      es muy cercana al nivel
      de bonificación Silver indicado.
    </p>
  </div>
</div>

<div class="pc-note">
  <strong>🧮 Comparación económica</strong>
  <br>
  $120 − $119.97 = $0.03.
  <br><br>
  Una bonificación Silver efectivamente pagada
  de $120 cubriría nominalmente
  la mensualidad Elite de $119.97.
  <br><br>
  No incluye la licencia anual, impuestos,
  posibles retenciones ni otros gastos.
</div>

<div class="pc-warning">
  <strong>⚠️ Silver no convierte automáticamente la membresía en gratuita</strong>
  <br>
  La bonificación debe generarse efectivamente
  y puede interrumpirse si no se mantienen
  los requisitos previstos.
  <br><br>
  Tres inscripciones Elite o Turbo
  no garantizan por sí solas el rango Silver.
</div>

<!-- SIMULACIÓN 500 -->

<h3 class="pc-title">💶 8. Simulación: objetivo de 500 € mensuales</h3>

<p class="pc-intro">
  Veamos cómo podría componerse un mes
  con aproximadamente 520 dólares
  de comisiones brutas, suponiendo el nivel Gold
  y producción personal adicional.
</p>

<div class="pc-calc">
  <span class="pc-label">SIMULACIÓN GOLD</span>
  <h4>🥇 Gold + bonificaciones directas + renovaciones</h4>
  <div class="pc-calc-row">
    <span>Dual Team Residual Gold hipotético</span>
    <strong>$300</strong>
  </div>
  <div class="pc-calc-row">
    <span>2 nuevos Member Bonus Turbo</span>
    <strong>$160</strong>
  </div>
  <div class="pc-calc-row">
    <span>Membership Residual hipotético</span>
    <strong>$60</strong>
  </div>
  <div class="pc-total">
    <span>🎯 Total hipotético del mes</span>
    <b>$520 brutos</b>
  </div>
  <p class="pc-intro">
    Para conseguir este resultado deben cumplirse
    simultáneamente estas condiciones:
    <br><br>
    ✅ Haber generado efectivamente el bono Gold de $300.
    <br>✅ Dos nuevas inscripciones Turbo elegibles ese mes.
    <br>✅ Renovaciones que produzcan $60 de Membership Residual.
    <br>✅ Mantener todos los requisitos exigidos.
  </p>
</div>

<div class="pc-warning">
  <strong>💱 $520 no equivalen automáticamente a 500 € netos</strong>
  <br>
  El importe está expresado en dólares estadounidenses
  y no descuenta impuestos, comisiones,
  gastos ni conversiones de divisa.
  <br><br>
  Además, los bonos por nuevas inscripciones
  no vuelven a generarse si no se consiguen nuevos clientes.
  <br><br>
  Esta simulación muestra una posible composición
  de las comisiones, no un ingreso mensual estable.
</div>

<!-- SIMULACIONES AVANZADAS -->

<h3 class="pc-title">📈 9. Simulaciones para rangos superiores</h3>

<div class="pc-two">
  <div class="pc-card blue">
    <span class="pc-chip">OPCIÓN A</span>
    <span class="pc-icon">💎</span>
    <h4>Titanium + Builder Bonus</h4>
    <span class="pc-value">$750 <small>Nivel Dual Team</small></span>
    <p>
      Umbral de referencia: <strong>350 puntos</strong>.
      <br><br>
      Si el Ambassador genera $750 de Dual Team
      y otros $250–$300 de Builder Bonus,
      el total mensual sería
      <strong>$1,000–$1,050 brutos</strong>.
    </p>
  </div>
  <div class="pc-card green">
    <span class="pc-chip">OPCIÓN B</span>
    <span class="pc-icon">💚</span>
    <h4>Jade</h4>
    <span class="pc-value">$1,200 <small>Nivel Dual Team</small></span>
    <p>
      Umbral de referencia: <strong>700 puntos</strong>.
      <br><br>
      El plan contempla un nivel mensual
      de $1,200 para Jade cuando se cumplen
      todas las condiciones de remuneración.
    </p>
  </div>
</div>

<div class="pc-note">
  <strong>🧮 Conversión puramente matemática de los puntos</strong>
  <br>
  Suponiendo únicamente membresías Elite o Turbo de 6 puntos:
  <br><br>
  18 puntos = 3 membresías.
  <br>72 puntos = 12 membresías.
  <br>350 puntos = al menos 59 membresías.
  <br>700 puntos = al menos 117 membresías.
  <br><br>
  Estos números no garantizan los rangos:
  también cuentan la distribución de la red
  y todos los requisitos adicionales del plan.
</div>

<!-- DUPLICACIÓN -->

<h3 class="pc-title">🌱 10. Cómo funciona matemáticamente la duplicación</h3>

<p class="pc-intro">
  El modelo llamado <strong>"3 que ayudan a 3"</strong>
  sirve para ilustrar cómo podría crecer una red
  si cada nuevo Ambassador incorporara
  a tres personas que se convierten en miembros.
</p>

<div class="pc-flow">
  <div class="pc-flow-box">
    <b>👤 Primera fase</b>
    <span>3 nuevos miembros</span>
  </div>
  <div class="pc-arrow">→</div>
  <div class="pc-flow-box">
    <b>👥 Segunda fase</b>
    <span>9 nuevos miembros</span>
  </div>
  <div class="pc-arrow">→</div>
  <div class="pc-flow-box">
    <b>🌱 Tercera fase</b>
    <span>27 nuevos miembros</span>
  </div>
  <div class="pc-arrow">→</div>
  <div class="pc-flow-box">
    <b>🚀 Cuarta fase</b>
    <span>81 nuevos miembros</span>
  </div>
</div>

<div class="pc-table-wrap">
  <table class="pc-table">
    <thead>
      <tr>
        <th>Fase teórica</th>
        <th>Nuevos miembros</th>
        <th>Total acumulado</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Primera fase</td><td>3</td><td>3</td></tr>
      <tr><td>Segunda fase</td><td>9</td><td>12</td></tr>
      <tr><td>Tercera fase</td><td>27</td><td>39</td></tr>
      <tr><td>Cuarta fase</td><td>81</td><td>120</td></tr>
    </tbody>
  </table>
</div>

<div class="pc-warning">
  <strong>⚠️ Es un modelo matemático, no una previsión de crecimiento</strong>
  <br>
  En la realidad, no todos los contactos
  contratan una membresía,
  no todos desarrollan la actividad
  y algunos clientes dejan de renovar.
  <br><br>
  El número total de miembros
  no equivale automáticamente
  a puntos comisionables ni a rangos alcanzados.
</div>

<!-- RESUMEN -->

<h3 class="pc-title">📋 11. Resumen de los 9 bonos</h3>

<div class="pc-table-wrap">
  <table class="pc-table">
    <thead>
      <tr>
        <th>Bono</th>
        <th>Tipo</th>
        <th>Importe o criterio</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Member Bonus</td><td>Producción</td><td>$20 / $40 / $80</td></tr>
      <tr><td>Fast Start Bonus</td><td>Producción</td><td>Hasta $450</td></tr>
      <tr><td>Builder Bonus</td><td>Producción</td><td>De $10 a $250</td></tr>
      <tr><td>Boost Bonus</td><td>Producción</td><td>$600 / $1,200 semanales</td></tr>
      <tr><td>One Time Rank Bonus</td><td>Producción</td><td>Premios por única vez</td></tr>
      <tr>
        <td>Dual Team Residual</td>
        <td>Recurrente</td>
        <td>De $120 hasta los niveles superiores del plan</td>
      </tr>
      <tr><td>Membership Residual</td><td>Recurrente</td><td>Del 10 % al 25 %</td></tr>
      <tr><td>Car Bonus</td><td>Recurrente</td><td>$250–$500 mensuales</td></tr>
      <tr>
        <td>Presidential Bonus</td>
        <td>Recurrente</td>
        <td>20 % según el cálculo previsto por el plan</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- FAQ -->

<h3 class="pc-title">❓ 12. Preguntas frecuentes</h3>

<details>
  <summary>💳 ¿Basta con la licencia Ambassador para recibir todas las comisiones?</summary>
  <div>
    No. Mantener la licencia al día
    permite conservar el estado Activo,
    pero las bonificaciones pueden exigir
    calificación y requisitos específicos de producción.
  </div>
</details>

<details>
  <summary>🥈 ¿Tres inscripciones Elite o Turbo garantizan Silver?</summary>
  <div>
    No. Tres inscripciones equivalen
    a 18 puntos Dual Team,
    pero para alcanzar el rango
    deben cumplirse todas las condiciones
    del plan de compensación.
  </div>
</details>

<details>
  <summary>💵 ¿Cuál es la diferencia entre Member Bonus y Membership Residual?</summary>
  <div>
    El Member Bonus corresponde a una nueva
    inscripción elegible.
    <br><br>
    El Membership Residual corresponde
    a las renovaciones de clientes personales
    y puede generarse en períodos posteriores.
  </div>
</details>

<details>
  <summary>🚗 ¿Con el Car Bonus recibo un automóvil gratis?</summary>
  <div>
    No. Se trata de una aportación económica mensual
    sujeta a requisitos específicos.
    No equivale a recibir un vehículo gratuitamente.
  </div>
</details>

<details>
  <summary>🔄 ¿Los bonos residuales están garantizados para siempre?</summary>
  <div>
    No. Dependen de los requisitos del plan,
    de los clientes y renovaciones elegibles,
    de la producción y de los rangos mantenidos.
  </div>
</details>

<details>
  <summary>📈 ¿Puedo saber con certeza cuánto ganaré cada mes?</summary>
  <div>
    No. Se pueden elaborar simulaciones,
    pero la remuneración efectiva
    depende de las comisiones realmente
    generadas y liquidadas.
  </div>
</details>

<!-- QUIZ -->

<h3 class="pc-title">🧠 13. Pon a prueba tus conocimientos</h3>

<div class="pc-quiz">
  <span class="pc-label">PREGUNTA 01</span>
  <h4>¿Cuántas áreas de remuneración contempla el plan?</h4>
  <p>A. 5</p>
  <p>B. 9</p>
  <p>C. 12</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. 9 áreas.</strong>
      Cinco de producción y cuatro recurrentes.
    </div>
  </details>
</div>

<div class="pc-quiz">
  <span class="pc-label">PREGUNTA 02</span>
  <h4>¿Cuál es el Member Bonus indicado para una nueva inscripción Turbo elegible?</h4>
  <p>A. $20</p>
  <p>B. $40</p>
  <p>C. $80</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>✅ <strong>C. $80.</strong></div>
  </details>
</div>

<div class="pc-quiz">
  <span class="pc-label">PREGUNTA 03</span>
  <h4>¿Cuántos puntos Dual Team genera una membresía Elite?</h4>
  <p>A. 1</p>
  <p>B. 3</p>
  <p>C. 6</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>✅ <strong>C. 6 puntos.</strong></div>
  </details>
</div>

<div class="pc-quiz">
  <span class="pc-label">PREGUNTA 04</span>
  <h4>¿Qué bono depende de las renovaciones de los clientes personales?</h4>
  <p>A. Fast Start Bonus</p>
  <p>B. Membership Residual</p>
  <p>C. One Time Rank Bonus</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>✅ <strong>B. Membership Residual.</strong></div>
  </details>
</div>

<div class="pc-quiz">
  <span class="pc-label">PREGUNTA 05</span>
  <h4>¿Los 18 puntos Dual Team garantizan por sí solos el bono Silver?</h4>
  <p>A. Sí</p>
  <p>B. No, hay otros requisitos</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B.</strong>
      La puntuación total no es la única
      condición para alcanzar el rango.
    </div>
  </details>
</div>

<div class="pc-quiz">
  <span class="pc-label">PREGUNTA 06</span>
  <h4>¿Una bonificación teórica de $520 equivale a 500 € netos garantizados?</h4>
  <p>A. Sí</p>
  <p>B. No</p>
  <details>
    <summary>👀 Descubre la respuesta</summary>
    <div>
      ✅ <strong>B. No.</strong>
      Hay que considerar la conversión de divisas,
      los costes, los impuestos
      y las comisiones realmente generadas.
    </div>
  </details>
</div>

<!-- CONCLUSIÓN -->

<h3 class="pc-title">🎯 El concepto que debes recordar</h3>

<div class="pc-summary">
  <h4>💰 El plan de compensación recompensa la producción elegible</h4>
  <p>
    El plan MWR Life incluye 9 áreas de remuneración,
    divididas entre bonificaciones de producción
    y bonificaciones recurrentes.
    <br><br>
    Las ganancias pueden proceder de nuevas inscripciones,
    renovaciones de clientes,
    producción de la red y rangos alcanzados.
    <br><br>
    <strong>
      Todos los importes están sujetos
      a las condiciones del plan.
      Una simulación no equivale
      a una promesa de ganancias.
    </strong>
    <br><br>
    Antes de presentar cualquier cifra
    a un nuevo Ambassador,
    es importante consultar la versión oficial
    del plan de compensación
    y sus condiciones actualizadas.
  </p>
</div>

</div>
</section>
`);
