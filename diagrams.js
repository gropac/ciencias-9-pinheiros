'use strict';
/**
 * diagrams.js — Biblioteca de Componentes Visuais Interativos
 * Site de Ciências 9º Ano — 2º Trimestre
 *
 * Cada componente expõe:
 *   render()         → string HTML do componente
 *   init(container)  → inicializa lógica/animação; retorna função de cleanup
 */

window.diagramComponents = window.diagramComponents || {};

(function () {

  /* ───────────────────── Utilitários compartilhados ───────────────────── */

  function attrs(el, obj) {
    if (!el) return;
    Object.entries(obj).forEach(([k, v]) => el.setAttribute(k, v));
  }
  function show(el) { if (el) el.style.display = ''; }
  function hide(el) { if (el) el.style.display = 'none'; }
  
  // Helpers polimórficos que aceitam tanto (seletor, container) quanto (container, seletor)
  function $(a, b = document) {
    const sel = typeof a === 'string' ? a : b;
    const c = typeof a === 'string' ? b : a;
    return (c || document).querySelector(sel);
  }
  function $a(a, b = document) {
    const sel = typeof a === 'string' ? a : b;
    const c = typeof a === 'string' ? b : a;
    return Array.from((c || document).querySelectorAll(sel));
  }

  function findCrestsInView(nc, ph, W) {
    const crests = [], range = Math.ceil(nc) + 3;
    for (let k = -range; k <= range; k++) {
      const cx = (Math.PI / 2 + ph + 2 * Math.PI * k) / (2 * Math.PI * nc) * W;
      if (cx >= 8 && cx <= W - 8) crests.push(cx);
    }
    return crests.sort((a, b) => a - b);
  }

  function formatHz(hz) {
    if (hz >= 1000) return (hz / 1000).toFixed(0) + ' kHz';
    return hz + ' Hz';
  }


  /* ════════════════════════════════════════════════════════════════════════
     COMPONENTE 1 — onda-interativa  (Aula 18 — Elementos das Ondas)
  ════════════════════════════════════════════════════════════════════════ */

  window.diagramComponents['onda-interativa'] = {

    render() {
      return `
<div class="diagrama-container" data-componente="onda-interativa">
  <div class="diagrama-header">
    <div class="diagrama-header-info">
      <span class="diagrama-icon">〰️</span>
      <div>
        <h4 class="diagrama-titulo">Explore os Elementos de uma Onda</h4>
        <p class="diagrama-subtitulo">Arraste os controles para ver como a onda se modifica em tempo real</p>
      </div>
    </div>
    <button class="diagrama-play-btn" id="onda-play-btn">⏸ Pausar</button>
  </div>

  <div class="diagrama-svg-wrap">
    <svg id="onda-svg" viewBox="0 0 800 280" class="diagrama-svg"
         role="img" aria-label="Diagrama interativo de onda física">
      <line class="onda-eq" x1="10" y1="140" x2="790" y2="140"/>
      <text class="onda-eq-label" x="15" y="133">equilíbrio</text>
      <text class="onda-speed-svg-label" id="onda-speed-svg" text-anchor="end" x="788" y="24">⚡ v = 100 m/s</text>
      <path id="onda-fill" class="onda-fill-path"/>
      <path id="onda-wave" class="onda-wave-path"/>
      <circle id="onda-crista-dot" r="6" class="onda-point-dot"/>
      <text id="onda-crista-txt" class="onda-label-ann" text-anchor="middle">Crista</text>
      <circle id="onda-vale-dot" r="6" class="onda-point-dot"/>
      <text id="onda-vale-txt" class="onda-label-ann" text-anchor="middle">Vale</text>
    </svg>
  </div>

  <div class="onda-speed-display">
    <span class="onda-speed-icon">⚡</span>
    <span class="onda-speed-formula" id="onda-speed-formula">v = 2.0 Hz × 50 m = 100 m/s</span>
    <span class="onda-speed-value">100 m/s</span>
  </div>

  <div class="diagrama-controls">
    <div class="control-group">
      <div class="control-label-row">
        <span class="control-name">↕ Amplitude (A)</span>
        <span class="control-badge" id="onda-amp-badge">55</span>
      </div>
      <input type="range" class="diagrama-slider" id="onda-amp-slider" min="25" max="95" value="55">
    </div>
    <div class="control-group">
      <div class="control-label-row">
        <span class="control-name">〰 Frequência (f)</span>
        <span class="control-badge" id="onda-freq-badge">2.0 Hz</span>
      </div>
      <input type="range" class="diagrama-slider" id="onda-freq-slider" min="10" max="40" value="20" step="5">
    </div>
    <div class="control-group control-group-full">
      <div class="control-label-row">
        <span class="control-name">↔ Comprimento de Onda (λ)</span>
        <span class="control-badge" id="onda-lam-badge">50 m</span>
      </div>
      <input type="range" class="diagrama-slider" id="onda-lam-slider" min="25" max="100" value="50" step="1">
    </div>
  </div>

  <div class="diagrama-legenda">
    <div class="legenda-pill">▲ <strong>Crista</strong> — ponto mais alto</div>
    <div class="legenda-pill">▼ <strong>Vale</strong> — ponto mais baixo</div>
    <div class="legenda-pill">⚡ <strong>v = f × λ</strong> — constante (100 m/s)</div>
  </div>
</div>`;
    },

    init(container) {
      const SVG_W = 800, CY = 140, SVG_H = 280;
      const PHASE_RATE = 1.2, V_PHYS = 100;

      const wavePath     = $('#onda-wave', container);
      const fillPath     = $('#onda-fill', container);
      const cristaDot    = $('#onda-crista-dot', container);
      const cristaTxt    = $('#onda-crista-txt', container);
      const valeDot      = $('#onda-vale-dot', container);
      const valeTxt      = $('#onda-vale-txt', container);
      const playBtn      = $('#onda-play-btn', container);
      const ampSlider    = $('#onda-amp-slider', container);
      const freqSlider   = $('#onda-freq-slider', container);
      const lamSlider    = $('#onda-lam-slider', container);
      const ampBadge     = $('#onda-amp-badge', container);
      const freqBadge    = $('#onda-freq-badge', container);
      const lamBadge     = $('#onda-lam-badge', container);
      const speedFormula = $('#onda-speed-formula', container);

      let phase = 0, animating = true, animId = null, lastTs = null;

      const getParams = () => ({ amp: parseInt(ampSlider.value), nc: parseInt(freqSlider.value) / 10 });

      function buildPaths(amp, nc, ph) {
        let main = '', fill = '';
        for (let x = 0; x <= SVG_W; x += 4) {
          const y = CY - amp * Math.sin(2 * Math.PI * nc * x / SVG_W - ph);
          if (x === 0) { main = `M 0,${y.toFixed(2)}`; fill = `M 0,${SVG_H} L 0,${y.toFixed(2)}`; }
          else { main += ` L ${x},${y.toFixed(2)}`; fill += ` L ${x},${y.toFixed(2)}`; }
        }
        return { main, fill: fill + ` L ${SVG_W},${SVG_H} Z` };
      }

      function updateAnnotations(amp, nc, ph) {
        const crests = findCrestsInView(nc, ph, SVG_W);
        if (!crests.length) { hide(cristaDot); hide(cristaTxt); hide(valeDot); hide(valeTxt); return; }
        const ref = crests.find(c => c > 60) || crests[0];
        const tx = ref + SVG_W / nc / 2;
        attrs(cristaDot, { cx: ref.toFixed(1), cy: CY - amp });
        attrs(cristaTxt, { x: ref.toFixed(1), y: CY - amp - 16 });
        show(cristaDot); show(cristaTxt);
        if (tx > 8 && tx < SVG_W - 8) {
          attrs(valeDot, { cx: tx.toFixed(1), cy: CY + amp });
          attrs(valeTxt, { x: tx.toFixed(1), y: CY + amp + 24 });
          show(valeDot); show(valeTxt);
        } else { hide(valeDot); hide(valeTxt); }
      }

      function updateBadges() {
        const { amp, nc } = getParams();
        const lam = V_PHYS / nc;
        ampBadge.textContent = amp;
        freqBadge.textContent = nc.toFixed(1) + ' Hz';
        lamBadge.textContent = lam.toFixed(0) + ' m';
        if (speedFormula) speedFormula.textContent = `v = ${nc.toFixed(1)} Hz × ${lam.toFixed(0)} m = ${V_PHYS} m/s`;
      }

      function redraw() {
        const { amp, nc } = getParams();
        const { main, fill } = buildPaths(amp, nc, phase);
        wavePath.setAttribute('d', main);
        fillPath.setAttribute('d', fill);
        updateAnnotations(amp, nc, phase);
      }

      function draw(ts) {
        if (animating) {
          if (lastTs !== null) { const { nc } = getParams(); phase += PHASE_RATE * nc * (ts - lastTs) / 1000; }
          lastTs = ts;
        }
        redraw();
        if (animating) animId = requestAnimationFrame(draw);
      }

      freqSlider.addEventListener('input', () => {
        lamSlider.value = (V_PHYS / (parseInt(freqSlider.value) / 10)).toFixed(0);
        updateBadges(); if (!animating) redraw();
      });
      lamSlider.addEventListener('input', () => {
        const lam = parseInt(lamSlider.value);
        if (lam > 0) freqSlider.value = Math.round((V_PHYS / lam) * 10 / 5) * 5;
        updateBadges(); if (!animating) redraw();
      });
      ampSlider.addEventListener('input', () => { updateBadges(); if (!animating) redraw(); });
      playBtn.addEventListener('click', () => {
        animating = !animating;
        if (animating) { playBtn.textContent = '⏸ Pausar'; lastTs = null; animId = requestAnimationFrame(draw); }
        else { playBtn.textContent = '▶ Animar'; cancelAnimationFrame(animId); }
      });

      updateBadges();
      animId = requestAnimationFrame(draw);
      return () => cancelAnimationFrame(animId);
    }
  };


  /* ════════════════════════════════════════════════════════════════════════
     COMPONENTE 2 — espectro-sonoro  (Aula 19 — Acústica)
  ════════════════════════════════════════════════════════════════════════ */

  window.diagramComponents['espectro-sonoro'] = {

    render() {
      // Escala logarítmica: f(Hz) → x(px) no SVG de 800px
      const f2x = hz => (Math.log10(hz) / 5 * 800).toFixed(1);

      const x20   = +f2x(20);       // ≈ 208
      const x20k  = +f2x(20000);    // ≈ 688
      const xMid1 = (x20 / 2).toFixed(1);
      const xMid2 = ((x20 + x20k) / 2).toFixed(1);
      const xMid3 = ((x20k + 800) / 2).toFixed(1);

      // Animais: posição X = característica audição principal
      const animals = [
        { id: 'baleia',   emoji: '🐋', name: 'Baleia-Azul', freq: 15,    fmin: 10,  fmax: 31,    zone: 'Infrassom',         row: 0 },
        { id: 'elefante', emoji: '🐘', name: 'Elefante',    freq: 20,    fmin: 14,  fmax: 12000, zone: 'Infrassom+Audível', row: 1 },
        { id: 'humano',   emoji: '🧑', name: 'Humano',      freq: 1000,  fmin: 20,  fmax: 20000, zone: 'Audível',           row: 0 },
        { id: 'cachorro', emoji: '🐕', name: 'Cachorro',    freq: 8000,  fmin: 40,  fmax: 65000, zone: 'Audível+Ultrassom', row: 1 },
        { id: 'morcego',  emoji: '🦇', name: 'Morcego',     freq: 30000, fmin: 2000,fmax: 110000,zone: 'Ultrassom',         row: 1 },
        { id: 'golfinho', emoji: '🐬', name: 'Golfinho',    freq: 75000, fmin: 200, fmax: 150000,zone: 'Audível+Ultrassom', row: 0 },
      ];

      const ROW_Y = [215, 260]; // y do centro das duas linhas de animais

      const animalSVG = animals.map(a => {
        const ax = Math.min(Math.max(parseFloat(f2x(a.freq)), 18), 782).toFixed(1);
        const ay = ROW_Y[a.row];
        return `
      <g class="animal-btn" data-animal="${a.id}" tabindex="0" role="button" aria-label="${a.name}" style="cursor:pointer;">
        <!-- Área de clique transparente para não falhar o evento -->
        <rect x="${ax - 40}" y="${ay - 30}" width="80" height="75" fill="transparent"/>
        <circle cx="${ax}" cy="${ay}" r="20" class="animal-circle" id="ac-${a.id}" style="pointer-events:none;"/>
        <text x="${ax}" y="${+ay + 8}" text-anchor="middle" font-size="20" style="pointer-events:none;user-select:none">${a.emoji}</text>
        <text x="${ax}" y="${+ay + 36}" text-anchor="middle" class="animal-name-label" style="pointer-events:none;user-select:none">${a.name}</text>
      </g>`;
      }).join('');

      // Ticks do eixo
      const ticks = [[1,'1 Hz'],[10,'10'],[20,'20 Hz'],[100,'100'],[1000,'1 kHz'],[10000,'10 kHz'],[20000,'20 kHz'],[100000,'100 kHz']];
      const tickSVG = ticks.map(([hz, lbl]) => {
        const tx = Math.max(0, Math.min(800, parseFloat(f2x(hz)))).toFixed(1);
        return `<line x1="${tx}" y1="162" x2="${tx}" y2="172" class="espectro-tick"/>
      <text x="${tx}" y="186" text-anchor="middle" class="espectro-tick-label">${lbl}</text>`;
      }).join('\n      ');

      return `
<div class="diagrama-container" data-componente="espectro-sonoro">
  <div class="diagrama-header">
    <div class="diagrama-header-info">
      <span class="diagrama-icon">🔊</span>
      <div>
        <h4 class="diagrama-titulo">Espectro Sonoro</h4>
        <p class="diagrama-subtitulo">Clique em um animal para descobrir sua faixa auditiva</p>
      </div>
    </div>
  </div>

  <div class="diagrama-svg-wrap">
    <svg viewBox="0 0 800 305" class="diagrama-svg" role="img" aria-label="Espectro de frequências sonoras">
      <!-- Zonas coloridas -->
      <rect class="espectro-zona espectro-infra" x="2"          y="22" width="${x20 - 4}"              height="135" rx="10"/>
      <rect class="espectro-zona espectro-audio" x="${x20 + 2}" y="22" width="${x20k - x20 - 4}"        height="135" rx="0"/>
      <rect class="espectro-zona espectro-ultra" x="${x20k + 2}" y="22" width="${800 - x20k - 4}"       height="135" rx="10"/>

      <!-- Labels das zonas -->
      <text class="espectro-zona-title" x="${xMid1}" y="50"  text-anchor="middle">Infrassons</text>
      <text class="espectro-zona-sub"   x="${xMid1}" y="67"  text-anchor="middle">&lt; 20 Hz</text>
      <text class="espectro-zona-note"  x="${xMid1}" y="114" text-anchor="middle">Inaudível</text>
      <text class="espectro-zona-note"  x="${xMid1}" y="131" text-anchor="middle">p/ humanos</text>

      <text class="espectro-zona-title" x="${xMid2}" y="50"  text-anchor="middle">Sons Audíveis</text>
      <text class="espectro-zona-sub"   x="${xMid2}" y="67"  text-anchor="middle">20 Hz — 20.000 Hz</text>

      <text class="espectro-zona-title" x="${xMid3}" y="50"  text-anchor="middle">Ultrassons</text>
      <text class="espectro-zona-sub"   x="${xMid3}" y="67"  text-anchor="middle">&gt; 20 kHz</text>
      <text class="espectro-zona-note"  x="${xMid3}" y="114" text-anchor="middle">Inaudível</text>
      <text class="espectro-zona-note"  x="${xMid3}" y="131" text-anchor="middle">p/ humanos</text>

      <!-- Divisores verticais -->
      <line x1="${x20}" y1="22" x2="${x20}" y2="157" class="espectro-divider"/>
      <line x1="${x20k}" y1="22" x2="${x20k}" y2="157" class="espectro-divider"/>

      <!-- Eixo de frequência -->
      <line x1="2" y1="160" x2="798" y2="160" class="espectro-axis"/>
      ${tickSVG}

      <!-- Animais -->
      ${animalSVG}
    </svg>
  </div>

  <!-- Painel de info (atualizado ao clicar) -->
  <div class="espectro-info-panel" id="esp-info">
    <p class="espectro-hint">👆 Clique em um animal para ver sua faixa auditiva</p>
  </div>

  <div class="diagrama-legenda">
    <div class="legenda-pill espectro-pill-infra">⬛ Infrassons &lt; 20 Hz</div>
    <div class="legenda-pill espectro-pill-audio">⬛ Sons Audíveis</div>
    <div class="legenda-pill espectro-pill-ultra">⬛ Ultrassons &gt; 20 kHz</div>
  </div>
</div>`;
    },

    init(container) {
      try {
        const animalData = {
          baleia:   { emoji: '🐋', name: 'Baleia-Azul',  fmin: 10,   fmax: 31,     zone: 'Infrassom',
            desc: 'Produz os sons mais intensos do reino animal! Seus chamados de infrassom viajam por <strong>milhares de quilômetros</strong> nos oceanos para comunicação entre baleias.' },
          elefante: { emoji: '🐘', name: 'Elefante',     fmin: 14,   fmax: 12000,  zone: 'Infrassom + Audível',
            desc: 'Usa infrassons inaudíveis para humanos para se comunicar a até <strong>10 km de distância</strong>. Eles "ouvem" essas vibrações também pelos pés!' },
          humano:   { emoji: '🧑', name: 'Humano',       fmin: 20,   fmax: 20000,  zone: 'Audível',
            desc: 'Nossa faixa auditiva vai de 20 Hz a 20.000 Hz — mas <strong>diminui com a idade</strong>. A maioria dos adultos só ouve até ~16.000 Hz.' },
          cachorro: { emoji: '🐕', name: 'Cachorro',     fmin: 40,   fmax: 65000,  zone: 'Audível + Ultrassom',
            desc: 'Ouve frequências <strong>3× mais altas</strong> que humanos — por isso reage a apitos "silenciosos". Ouvidos móveis ajudam a localizar sons com mais precisão.' },
          morcego:  { emoji: '🦇', name: 'Morcego',      fmin: 2000, fmax: 110000, zone: 'Ultrassom',
            desc: 'Mestre da ecolocalização: emite pulsos de ultrassom e analisa o eco para navegar no <strong>escuro absoluto</strong> com precisão de milímetros.' },
          golfinho: { emoji: '🐬', name: 'Golfinho',     fmin: 200,  fmax: 150000, zone: 'Audível + Ultrassom',
            desc: 'Emite <em>clicks</em> de ultrassom para "enxergar" com o som. Consegue detectar um peixe a <strong>100 metros</strong> de distância!' },
        };

        const infoPainel = $('#esp-info', container);
        let activeId = null;

        const btns = $a(container, '.animal-btn');
        if (btns.length === 0) {
           console.error("Nenhum botão de animal encontrado!");
           return () => {};
        }

        btns.forEach(btn => {
          const id = btn.dataset.animal;
          // Garante que o grupo inteiro aceita cliques na caixa delimitadora
          btn.style.pointerEvents = "all";
          
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            try {
              // Reset previous
              $a(container, '.animal-circle').forEach(c => c.classList.remove('active'));
              if (activeId === id) {
                activeId = null;
                infoPainel.innerHTML = '<p class="espectro-hint">👆 Clique em um animal para ver sua faixa auditiva</p>';
                return;
              }
              activeId = id;
              btn.querySelector('.animal-circle').classList.add('active');

              const d = animalData[id];
              const zoneBadge = d.zone.includes('Infrassom') ? 'espectro-badge-infra' : d.zone.includes('Ultrassom') ? 'espectro-badge-ultra' : 'espectro-badge-audio';
              infoPainel.innerHTML = `
                <div class="espectro-info-card">
                  <span class="espectro-info-emoji">${d.emoji}</span>
                  <div class="espectro-info-body">
                    <div class="espectro-info-header">
                      <strong class="espectro-info-name">${d.name}</strong>
                      <span class="espectro-badge ${zoneBadge}">${d.zone}</span>
                    </div>
                    <div class="espectro-info-range">
                      <span class="espectro-freq-range">🎵 ${formatHz(d.fmin)} — ${formatHz(d.fmax)}</span>
                    </div>
                    <p class="espectro-info-desc">${d.desc}</p>
                  </div>
                </div>`;
            } catch (innerErr) {
              alert("Erro ao renderizar painel: " + innerErr.message);
            }
          });
        });

        return () => {}; // sem animação contínua — cleanup vazio
      } catch (err) {
        alert("Erro fatal no init: " + err.message);
        return () => {};
      }
    }
  };


  /* ════════════════════════════════════════════════════════════════════════
     COMPONENTE 3 — reflexao-refracao  (Aula 22 — Propriedades da Luz)
  ════════════════════════════════════════════════════════════════════════ */

  window.diagramComponents['reflexao-refracao'] = {

    render() {
      return `
<div class="diagrama-container" data-componente="reflexao-refracao">
  <div class="diagrama-header">
    <div class="diagrama-header-info">
      <span class="diagrama-icon">💡</span>
      <div>
        <h4 class="diagrama-titulo">Reflexão e Refração da Luz</h4>
        <p class="diagrama-subtitulo">Ajuste o ângulo e o meio para ver o raio de luz se dobrar</p>
      </div>
    </div>
  </div>

  <!-- Seletor de meios -->
  <div class="refr-medium-selector">
    <button class="medium-btn active" data-n1="1.00" data-n2="1.33" data-lbl1="Ar" data-lbl2="Água">Ar → Água</button>
    <button class="medium-btn" data-n1="1.00" data-n2="1.50" data-lbl1="Ar" data-lbl2="Vidro">Ar → Vidro</button>
    <button class="medium-btn" data-n1="1.50" data-n2="1.00" data-lbl1="Vidro" data-lbl2="Ar">Vidro → Ar ⚠️</button>
  </div>

  <div class="diagrama-svg-wrap refr-wrap">
    <svg id="refr-svg" viewBox="0 0 800 360" class="diagrama-svg" role="img" aria-label="Diagrama de reflexão e refração da luz">
      <defs>
        <marker id="arrow-inc" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0.5 L6,3 L0,5.5 Z" class="refr-arrow-inc"/>
        </marker>
        <marker id="arrow-ref" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0.5 L6,3 L0,5.5 Z" class="refr-arrow-ref"/>
        </marker>
        <marker id="arrow-rfr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0.5 L6,3 L0,5.5 Z" class="refr-arrow-rfr"/>
        </marker>
        <filter id="ray-glow">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <!-- Meio superior -->
      <rect id="refr-upper-bg" class="refr-upper-bg" x="0" y="0" width="800" height="180"/>
      <text id="refr-lbl1" class="refr-medium-label" x="60" y="48">Ar</text>
      <text id="refr-n1"   class="refr-n-label"      x="60" y="68">n₁ = 1.00</text>

      <!-- Meio inferior -->
      <rect id="refr-lower-bg" class="refr-lower-bg" x="0" y="180" width="800" height="180"/>
      <text id="refr-lbl2" class="refr-medium-label" x="60" y="220">Água</text>
      <text id="refr-n2"   class="refr-n-label"      x="60" y="240">n₂ = 1.33</text>

      <!-- Interface -->
      <line x1="0" y1="180" x2="800" y2="180" class="refr-interface"/>

      <!-- Normal -->
      <line x1="400" y1="10" x2="400" y2="350" class="refr-normal"/>
      <text class="refr-normal-label" x="408" y="22">Normal</text>

      <!-- Raio incidente (do início até o ponto de incidência) -->
      <line id="refr-ray-i" class="refr-ray-incident" marker-end="url(#arrow-inc)" filter="url(#ray-glow)"/>
      <!-- Raio refletido -->
      <line id="refr-ray-r" class="refr-ray-reflected" marker-end="url(#arrow-ref)" filter="url(#ray-glow)"/>
      <!-- Raio refratado (ou TIR) -->
      <line id="refr-ray-t" class="refr-ray-refracted" marker-end="url(#arrow-rfr)" filter="url(#ray-glow)"/>

      <!-- Arcos de ângulo -->
      <path id="refr-arc-i" class="refr-arc"/>
      <path id="refr-arc-r" class="refr-arc"/>
      <path id="refr-arc-t" class="refr-arc refr-arc-t"/>

      <!-- Labels de ângulo -->
      <text id="refr-lbl-i" class="refr-angle-lbl">θᵢ</text>
      <text id="refr-lbl-r" class="refr-angle-lbl">θᵣ</text>
      <text id="refr-lbl-t" class="refr-angle-lbl refr-angle-lbl-t">θₜ</text>

      <!-- Labels dos raios -->
      <text id="refr-txt-i" class="refr-ray-lbl">Raio Incidente</text>
      <text id="refr-txt-r" class="refr-ray-lbl refr-ray-lbl-r">Raio Refletido</text>
      <text id="refr-txt-t" class="refr-ray-lbl refr-ray-lbl-t">Raio Refratado</text>

      <!-- Mensagem de Reflexão Total Interna -->
      <text id="refr-tir" class="refr-tir-msg" display="none" x="400" y="100" text-anchor="middle">⚠️ Reflexão Total Interna!</text>

      <!-- Pontos animados de luz -->
      <circle id="refr-dot-i" r="5" class="refr-dot refr-dot-i"/>
      <circle id="refr-dot-r" r="5" class="refr-dot refr-dot-r"/>
      <circle id="refr-dot-t" r="5" class="refr-dot refr-dot-t"/>
    </svg>
  </div>

  <!-- Ângulos badge display -->
  <div class="refr-angles-display">
    <div class="refr-angle-badge refr-badge-i">θᵢ = <span id="refr-val-i">30</span>°</div>
    <div class="refr-angle-badge refr-badge-r">θᵣ = <span id="refr-val-r">30</span>°</div>
    <div class="refr-angle-badge refr-badge-t" id="refr-badge-t">θₜ = <span id="refr-val-t">22</span>°</div>
  </div>

  <div class="diagrama-controls">
    <div class="control-group control-group-full">
      <div class="control-label-row">
        <span class="control-name">📐 Ângulo de Incidência (θᵢ)</span>
        <span class="control-badge" id="refr-angle-badge">30°</span>
      </div>
      <input type="range" class="diagrama-slider" id="refr-angle-slider" min="0" max="89" value="30" step="1">
    </div>
  </div>

  <div class="diagrama-legenda">
    <div class="legenda-pill" style="border-color:rgba(250,204,21,0.6)">🟡 Raio Incidente</div>
    <div class="legenda-pill" style="border-color:rgba(167,243,208,0.6)">🟢 Raio Refletido</div>
    <div class="legenda-pill" style="border-color:rgba(147,197,253,0.6)">🔵 Raio Refratado</div>
    <div class="legenda-pill">⚠️ Vidro→Ar: Reflexão Total Interna (&gt;42°)</div>
  </div>
</div>`;
    },

    init(container) {
      const CX = 400, IY = 180;    // ponto de incidência
      const RAY_LEN = 175;         // comprimento dos raios (px)
      const ARC_R = 48;            // raio dos arcos de ângulo

      const svgRayI  = $('#refr-ray-i', container);
      const svgRayR  = $('#refr-ray-r', container);
      const svgRayT  = $('#refr-ray-t', container);
      const svgArcI  = $('#refr-arc-i', container);
      const svgArcR  = $('#refr-arc-r', container);
      const svgArcT  = $('#refr-arc-t', container);
      const svgLblI  = $('#refr-lbl-i', container);
      const svgLblR  = $('#refr-lbl-r', container);
      const svgLblT  = $('#refr-lbl-t', container);
      const svgTxtI  = $('#refr-txt-i', container);
      const svgTxtR  = $('#refr-txt-r', container);
      const svgTxtT  = $('#refr-txt-t', container);
      const svgTIR   = $('#refr-tir', container);
      const svgLbl1  = $('#refr-lbl1', container);
      const svgLbl2  = $('#refr-lbl2', container);
      const svgN1    = $('#refr-n1', container);
      const svgN2    = $('#refr-n2', container);
      const dotI     = $('#refr-dot-i', container);
      const dotR     = $('#refr-dot-r', container);
      const dotT     = $('#refr-dot-t', container);
      const valI     = $('#refr-val-i', container);
      const valR     = $('#refr-val-r', container);
      const valT     = $('#refr-val-t', container);
      const badgeT   = $('#refr-badge-t', container);
      const slider   = $('#refr-angle-slider', container);
      const angleBadge = $('#refr-angle-badge', container);

      let n1 = 1.00, n2 = 1.33, animId = null;

      // Estado da animação dos pontos de luz
      let tOffset = 0;

      function computeRays(thetaDeg) {
        const θi = thetaDeg * Math.PI / 180;
        const sinR = (n1 / n2) * Math.sin(θi);
        const tir = sinR > 1;
        const θt = tir ? 0 : Math.asin(sinR);
        const θr = θi;

        return {
          // incidente: vem de upper-LEFT → (CX, IY)
          i: { x1: CX - RAY_LEN * Math.sin(θi), y1: IY - RAY_LEN * Math.cos(θi), x2: CX, y2: IY },
          // refletido: sai de (CX, IY) → upper-RIGHT
          r: { x1: CX, y1: IY, x2: CX + RAY_LEN * Math.sin(θr), y2: IY - RAY_LEN * Math.cos(θr) },
          // refratado: sai de (CX, IY) → lower-RIGHT (ou nulo se TIR)
          t: tir ? null : { x1: CX, y1: IY, x2: CX + RAY_LEN * Math.sin(θt), y2: IY + RAY_LEN * Math.cos(θt) },
          θi, θr, θt, tir
        };
      }

      function arcPath(cx, cy, r, ax1, ay1, ax2, ay2, sweep) {
        return `M ${ax1.toFixed(1)},${ay1.toFixed(1)} A ${r},${r} 0 0,${sweep} ${ax2.toFixed(1)},${ay2.toFixed(1)}`;
      }

      function updateDiagram(thetaDeg) {
        const rays = computeRays(thetaDeg);
        angleBadge.textContent = thetaDeg + '°';

        // Raio incidente
        attrs(svgRayI, { x1: rays.i.x1.toFixed(1), y1: rays.i.y1.toFixed(1), x2: CX, y2: IY });
        // Raio refletido
        attrs(svgRayR, { x1: CX, y1: IY, x2: rays.r.x2.toFixed(1), y2: rays.r.y2.toFixed(1) });

        // Refratado / TIR
        if (rays.tir) {
          hide(svgRayT); hide(svgArcT); hide(svgLblT); hide(svgTxtT); hide(badgeT);
          show(svgTIR);
        } else {
          show(svgRayT); show(svgArcT); show(svgLblT); show(svgTxtT); show(badgeT);
          hide(svgTIR);
          attrs(svgRayT, { x1: CX, y1: IY, x2: rays.t.x2.toFixed(1), y2: rays.t.y2.toFixed(1) });
          // Arco θt (abaixo interface, de normal → refratado, sentido horário)
          svgArcT.setAttribute('d', arcPath(CX, IY, ARC_R,
            CX, IY + ARC_R,
            CX + ARC_R * Math.sin(rays.θt), IY + ARC_R * Math.cos(rays.θt),
            1));
          // Label θt
          const mid_t = rays.θt / 2;
          attrs(svgLblT, { x: (CX + (ARC_R + 14) * Math.sin(mid_t)).toFixed(1),
                           y: (IY + (ARC_R + 14) * Math.cos(mid_t)).toFixed(1) });
          // Label raio refratado
          attrs(svgTxtT, { x: (CX + 80 * Math.sin(rays.θt)).toFixed(1),
                           y: (IY + 100 * Math.cos(rays.θt)).toFixed(1) });
          const tDeg = Math.round(rays.θt * 180 / Math.PI);
          valT.textContent = tDeg;
        }

        // Arco θi (acima interface, de normal → incidente, sentido anti-horário)
        if (thetaDeg > 2) {
          svgArcI.setAttribute('d', arcPath(CX, IY, ARC_R,
            CX, IY - ARC_R,
            CX - ARC_R * Math.sin(rays.θi), IY - ARC_R * Math.cos(rays.θi),
            0));
          // Arco θr
          svgArcR.setAttribute('d', arcPath(CX, IY, ARC_R,
            CX, IY - ARC_R,
            CX + ARC_R * Math.sin(rays.θr), IY - ARC_R * Math.cos(rays.θr),
            1));
          show(svgArcI); show(svgArcR);

          // Labels de ângulo
          const mid_i = rays.θi / 2;
          attrs(svgLblI, { x: (CX - (ARC_R + 16) * Math.sin(mid_i)).toFixed(1),
                           y: (IY - (ARC_R + 16) * Math.cos(mid_i)).toFixed(1) });
          attrs(svgLblR, { x: (CX + (ARC_R + 16) * Math.sin(rays.θr / 2)).toFixed(1),
                           y: (IY - (ARC_R + 16) * Math.cos(rays.θr / 2)).toFixed(1) });
          show(svgLblI); show(svgLblR);
        } else {
          hide(svgArcI); hide(svgArcR); hide(svgLblI); hide(svgLblR);
        }

        // Labels dos raios
        attrs(svgTxtI, {
          x: (CX - 70 * Math.sin(rays.θi) - 60).toFixed(1),
          y: (IY - 100 * Math.cos(rays.θi)).toFixed(1)
        });
        attrs(svgTxtR, {
          x: (CX + 70 * Math.sin(rays.θr) + 10).toFixed(1),
          y: (IY - 100 * Math.cos(rays.θr)).toFixed(1)
        });

        valI.textContent = thetaDeg;
        valR.textContent = thetaDeg;
      }

      // Animação dos pontos de luz
      function animateDots(ts) {
        const theta = parseInt(slider.value);
        const rays = computeRays(theta);
        const t = (ts / 2000) % 1;   // período de 2s
        const tR = (ts / 2000 + 0.4) % 1;
        const tT = (ts / 2000 + 0.2) % 1;

        // Ponto no raio incidente (do início → ponto de incidência)
        attrs(dotI, {
          cx: (rays.i.x1 + (CX - rays.i.x1) * t).toFixed(1),
          cy: (rays.i.y1 + (IY - rays.i.y1) * t).toFixed(1)
        });
        // Ponto no raio refletido (CX,IY → extremidade)
        attrs(dotR, {
          cx: (CX + (rays.r.x2 - CX) * tR).toFixed(1),
          cy: (IY + (rays.r.y2 - IY) * tR).toFixed(1)
        });
        // Ponto no raio refratado
        if (rays.t && dotT.style.display !== 'none') {
          attrs(dotT, {
            cx: (CX + (rays.t.x2 - CX) * tT).toFixed(1),
            cy: (IY + (rays.t.y2 - IY) * tT).toFixed(1)
          });
        }

        animId = requestAnimationFrame(animateDots);
      }

      // Medium selector
      $a(container, '.medium-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          $a(container, '.medium-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          n1 = parseFloat(btn.dataset.n1);
          n2 = parseFloat(btn.dataset.n2);
          svgLbl1.textContent = btn.dataset.lbl1;
          svgLbl2.textContent = btn.dataset.lbl2;
          svgN1.textContent = `n₁ = ${n1.toFixed(2)}`;
          svgN2.textContent = `n₂ = ${n2.toFixed(2)}`;
          updateDiagram(parseInt(slider.value));
        });
      });

      slider.addEventListener('input', () => updateDiagram(parseInt(slider.value)));

      updateDiagram(30);
      animId = requestAnimationFrame(animateDots);
      return () => cancelAnimationFrame(animId);
    }
  };


  /* ════════════════════════════════════════════════════════════════════════
     COMPONENTE 4 — mistura-cores-rgb  (Aula 23 — Luz e Cores)
  ════════════════════════════════════════════════════════════════════════ */

  window.diagramComponents['mistura-cores-rgb'] = {

    render() {
      return `
<div class="diagrama-container rgb-container" data-componente="mistura-cores-rgb">
  <div class="diagrama-header">
    <div class="diagrama-header-info">
      <span class="diagrama-icon">🌈</span>
      <div>
        <h4 class="diagrama-titulo">Mistura de Cores da Luz (RGB)</h4>
        <p class="diagrama-subtitulo">Arraste os sliders para misturar as cores primárias da luz</p>
      </div>
    </div>
  </div>

  <div class="diagrama-svg-wrap rgb-svg-wrap">
    <svg id="rgb-svg" viewBox="0 0 800 400" class="diagrama-svg" role="img" aria-label="Misturador interativo de cores RGB">
      <!-- Fundo escuro para o efeito de adição funcionar corretamente -->
      <rect x="0" y="0" width="800" height="400" fill="#080818" rx="12"/>

      <!-- Três círculos com mix-blend-mode:screen (adição de luz) -->
      <!-- Vermelho -->
      <circle id="rgb-R" cx="280" cy="170" r="130" style="fill:rgb(255,0,0);mix-blend-mode:screen"/>
      <!-- Verde -->
      <circle id="rgb-G" cx="520" cy="170" r="130" style="fill:rgb(0,255,0);mix-blend-mode:screen"/>
      <!-- Azul -->
      <circle id="rgb-B" cx="400" cy="295" r="130" style="fill:rgb(0,0,255);mix-blend-mode:screen"/>

      <!-- Labels das cores puras -->
      <text x="168" y="172" text-anchor="middle" class="rgb-pure-label" style="fill:#ff8888">Vermelho</text>
      <text x="632" y="172" text-anchor="middle" class="rgb-pure-label" style="fill:#88ff88">Verde</text>
      <text x="400" y="380" text-anchor="middle" class="rgb-pure-label" style="fill:#8888ff">Azul</text>

      <!-- Labels das misturas -->
      <text x="400" y="148" text-anchor="middle" class="rgb-mix-label">Amarelo</text>
      <text x="310" y="258" text-anchor="middle" class="rgb-mix-label">Magenta</text>
      <text x="490" y="258" text-anchor="middle" class="rgb-mix-label">Ciano</text>
      <text x="400" y="222" text-anchor="middle" class="rgb-mix-label rgb-white-label">Branco</text>
    </svg>
  </div>

  <!-- Preview da cor misturada + hex -->
  <div class="rgb-result-bar">
    <div class="rgb-preview-swatch" id="rgb-swatch"></div>
    <div class="rgb-result-info">
      <span class="rgb-result-label">Cor misturada:</span>
      <code class="rgb-result-hex" id="rgb-hex">#ffffff</code>
      <span class="rgb-result-rgb" id="rgb-display">rgb(255, 255, 255)</span>
    </div>
  </div>

  <div class="diagrama-controls">
    <!-- Vermelho -->
    <div class="control-group control-group-full">
      <div class="control-label-row">
        <span class="control-name" style="color:#ff6666">🔴 Vermelho (R)</span>
        <span class="control-badge" id="rgb-badge-r" style="background:#cc2222">255</span>
      </div>
      <input type="range" class="diagrama-slider rgb-slider-r" id="rgb-slider-r" min="0" max="255" value="255">
    </div>

    <!-- Verde -->
    <div class="control-group control-group-full">
      <div class="control-label-row">
        <span class="control-name" style="color:#66ff66">🟢 Verde (G)</span>
        <span class="control-badge" id="rgb-badge-g" style="background:#116611">255</span>
      </div>
      <input type="range" class="diagrama-slider rgb-slider-g" id="rgb-slider-g" min="0" max="255" value="255">
    </div>

    <!-- Azul -->
    <div class="control-group control-group-full">
      <div class="control-label-row">
        <span class="control-name" style="color:#8888ff">🔵 Azul (B)</span>
        <span class="control-badge" id="rgb-badge-b" style="background:#222299">255</span>
      </div>
      <input type="range" class="diagrama-slider rgb-slider-b" id="rgb-slider-b" min="0" max="255" value="255">
    </div>
  </div>

  <div class="diagrama-legenda">
    <div class="legenda-pill">⬛ <strong>Luz = adição</strong>: R+G+B = Branco</div>
    <div class="legenda-pill">🎨 <strong>Tintas = subtração</strong>: ao contrário!</div>
    <div class="legenda-pill">📺 Telas OLED/LCD usam RGB</div>
  </div>
</div>`;
    },

    init(container) {
      const circleR  = $('#rgb-R', container);
      const circleG  = $('#rgb-G', container);
      const circleB  = $('#rgb-B', container);
      const sliderR  = $('#rgb-slider-r', container);
      const sliderG  = $('#rgb-slider-g', container);
      const sliderB  = $('#rgb-slider-b', container);
      const badgeR   = $('#rgb-badge-r', container);
      const badgeG   = $('#rgb-badge-g', container);
      const badgeB   = $('#rgb-badge-b', container);
      const swatch   = $('#rgb-swatch', container);
      const hexOut   = $('#rgb-hex', container);
      const rgbOut   = $('#rgb-display', container);

      function toHex(v) { return v.toString(16).padStart(2, '0'); }

      function update() {
        const r = parseInt(sliderR.value);
        const g = parseInt(sliderG.value);
        const b = parseInt(sliderB.value);

        circleR.style.fill = `rgb(${r},0,0)`;
        circleG.style.fill = `rgb(0,${g},0)`;
        circleB.style.fill = `rgb(0,0,${b})`;

        badgeR.textContent = r;
        badgeG.textContent = g;
        badgeB.textContent = b;

        const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
        swatch.style.background = `rgb(${r},${g},${b})`;
        hexOut.textContent = hex;
        rgbOut.textContent = `rgb(${r}, ${g}, ${b})`;
      }

      sliderR.addEventListener('input', update);
      sliderG.addEventListener('input', update);
      sliderB.addEventListener('input', update);

      update();
      return () => {};
    }
  };


  window.diagramComponents['reflexao-simples'] = {
    render() {
      return `
<div class="diagrama-container" data-componente="reflexao-simples">
  <div class="diagrama-header">
    <h3 class="diagrama-titulo">Lei da Reflexão</h3>
    <p class="diagrama-subtitulo">O ângulo de incidência é igual ao ângulo de reflexão (i = r).</p>
  </div>
  <div class="diagrama-svg-wrap">
    <svg viewBox="0 0 600 300" class="diagrama-svg">
      <defs>
        <pattern id="mirror-pattern" width="20" height="10" patternUnits="userSpaceOnUse">
          <path d="M0,0 L10,10 M10,0 L20,10" stroke="#475569" stroke-width="1.5" opacity="0.5"/>
        </pattern>
      </defs>
      <rect x="50" y="250" width="500" height="10" fill="#94a3b8"/>
      <rect x="50" y="260" width="500" height="10" fill="url(#mirror-pattern)"/>
      <line x1="300" y1="50" x2="300" y2="250" stroke="#94a3b8" stroke-width="2" stroke-dasharray="8,6"/>
      <text x="310" y="70" fill="#94a3b8" font-family="Inter" font-size="14">Normal</text>
      <line x1="100" y1="50" x2="300" y2="250" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
      <polygon points="190,140 210,150 195,165" fill="#fde047" transform="rotate(45, 200, 150)"/>
      <line x1="300" y1="250" x2="500" y2="50" stroke="#6ee7b7" stroke-width="4" stroke-linecap="round"/>
      <polygon points="390,140 410,150 395,165" fill="#6ee7b7" transform="rotate(-45, 400, 150)"/>
      <path d="M 260 210 A 56 56 0 0 1 300 194" fill="none" stroke="#fde047" stroke-width="2"/>
      <text x="265" y="185" fill="#fde047" font-family="Outfit" font-size="18" font-weight="bold">i</text>
      <path d="M 300 194 A 56 56 0 0 1 340 210" fill="none" stroke="#6ee7b7" stroke-width="2"/>
      <text x="325" y="185" fill="#6ee7b7" font-family="Outfit" font-size="18" font-weight="bold">r</text>
    </svg>
  </div>
</div>`;
    },
    init() { return () => {}; }
  };

  window.diagramComponents['tipos-lentes'] = {
    render() {
      return `
<div class="diagrama-container" data-componente="tipos-lentes">
  <div class="diagrama-header">
    <h3 class="diagrama-titulo">Lentes Convergentes vs Divergentes</h3>
    <p class="diagrama-subtitulo">Comportamento dos raios de luz ao atravessar diferentes formatos de lentes.</p>
  </div>
  <div class="diagrama-svg-wrap">
    <svg viewBox="0 0 800 300" class="diagrama-svg">
      <g transform="translate(100, 0)">
        <text x="150" y="30" fill="var(--text-color)" font-family="Outfit" font-size="16" font-weight="bold" text-anchor="middle">Lente Convergente</text>
        <path d="M 130,60 Q 170,150 130,240 Q 90,150 130,60" fill="rgba(147, 197, 253, 0.2)" stroke="#93c5fd" stroke-width="2"/>
        <line x1="20" y1="150" x2="280" y2="150" stroke="#475569" stroke-dasharray="5,5"/>
        <line x1="0" y1="80" x2="130" y2="80" stroke="#fde047" stroke-width="2"/>
        <line x1="130" y1="80" x2="240" y2="150" stroke="#fde047" stroke-width="2"/>
        <line x1="0" y1="115" x2="130" y2="115" stroke="#fde047" stroke-width="2"/>
        <line x1="130" y1="115" x2="240" y2="150" stroke="#fde047" stroke-width="2"/>
        <line x1="0" y1="185" x2="130" y2="185" stroke="#fde047" stroke-width="2"/>
        <line x1="130" y1="185" x2="240" y2="150" stroke="#fde047" stroke-width="2"/>
        <line x1="0" y1="220" x2="130" y2="220" stroke="#fde047" stroke-width="2"/>
        <line x1="130" y1="220" x2="240" y2="150" stroke="#fde047" stroke-width="2"/>
        <circle cx="240" cy="150" r="4" fill="#f97316"/>
        <text x="240" y="170" fill="#f97316" font-family="Inter" font-size="12" text-anchor="middle">Foco Real</text>
      </g>
      <line x1="400" y1="40" x2="400" y2="260" stroke="var(--border-color)" stroke-width="1"/>
      <g transform="translate(500, 0)">
        <text x="150" y="30" fill="var(--text-color)" font-family="Outfit" font-size="16" font-weight="bold" text-anchor="middle">Lente Divergente</text>
        <path d="M 110,60 L 150,60 Q 130,150 150,240 L 110,240 Q 130,150 110,60" fill="rgba(147, 197, 253, 0.2)" stroke="#93c5fd" stroke-width="2"/>
        <line x1="20" y1="150" x2="280" y2="150" stroke="#475569" stroke-dasharray="5,5"/>
        <line x1="0" y1="80" x2="130" y2="80" stroke="#fde047" stroke-width="2"/>
        <line x1="130" y1="80" x2="240" y2="30" stroke="#fde047" stroke-width="2"/>
        <line x1="130" y1="80" x2="60" y2="150" stroke="#fde047" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>
        <line x1="0" y1="115" x2="130" y2="115" stroke="#fde047" stroke-width="2"/>
        <line x1="130" y1="115" x2="240" y2="60" stroke="#fde047" stroke-width="2"/>
        <line x1="130" y1="115" x2="60" y2="150" stroke="#fde047" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>
        <line x1="0" y1="185" x2="130" y2="185" stroke="#fde047" stroke-width="2"/>
        <line x1="130" y1="185" x2="240" y2="240" stroke="#fde047" stroke-width="2"/>
        <line x1="130" y1="185" x2="60" y2="150" stroke="#fde047" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>
        <line x1="0" y1="220" x2="130" y2="220" stroke="#fde047" stroke-width="2"/>
        <line x1="130" y1="220" x2="240" y2="270" stroke="#fde047" stroke-width="2"/>
        <line x1="130" y1="220" x2="60" y2="150" stroke="#fde047" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>
        <circle cx="60" cy="150" r="4" fill="#f97316"/>
        <text x="60" y="170" fill="#f97316" font-family="Inter" font-size="12" text-anchor="middle">Foco Virtual</text>
      </g>
    </svg>
  </div>
</div>`;
    },
    init() { return () => {}; }
  };

  window.diagramComponents['espectro-eletromagnetico'] = {
    render() {
      return `
<div class="diagrama-container" data-componente="espectro-eletromagnetico">
  <div class="diagrama-header">
    <h3 class="diagrama-titulo">O Espectro Eletromagnético</h3>
    <p class="diagrama-subtitulo">Da menor energia (Rádio) para a maior energia (Gama).</p>
  </div>
  <div class="diagrama-svg-wrap">
    <svg viewBox="0 0 800 200" class="diagrama-svg">
      <defs>
        <linearGradient id="em-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#ef4444" />
          <stop offset="30%" stop-color="#f97316" />
          <stop offset="45%" stop-color="#eab308" />
          <stop offset="50%" stop-color="#22c55e" />
          <stop offset="55%" stop-color="#3b82f6" />
          <stop offset="70%" stop-color="#8b5cf6" />
          <stop offset="100%" stop-color="#d946ef" />
        </linearGradient>
      </defs>
      <rect x="50" y="80" width="700" height="40" fill="url(#em-grad)" rx="20"/>
      <path d="M 50 100 Q 60 70 70 100 T 90 100 T 110 100 T 130 100 T 145 100 T 160 100 T 175 100 T 190 100" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="2"/>
      <text x="50" y="60" fill="var(--text-color)" font-family="Outfit" font-size="14" font-weight="bold">Rádio</text>
      <text x="180" y="150" fill="var(--text-color)" font-family="Outfit" font-size="14" font-weight="bold">Micro-ondas</text>
      <text x="320" y="60" fill="var(--text-color)" font-family="Outfit" font-size="14" font-weight="bold">Infravermelho</text>
      <text x="400" y="150" fill="#22c55e" font-family="Outfit" font-size="14" font-weight="bold" text-anchor="middle">Luz Visível</text>
      <text x="480" y="60" fill="var(--text-color)" font-family="Outfit" font-size="14" font-weight="bold">UV</text>
      <text x="600" y="150" fill="var(--text-color)" font-family="Outfit" font-size="14" font-weight="bold">Raios-X</text>
      <text x="750" y="60" fill="var(--text-color)" font-family="Outfit" font-size="14" font-weight="bold" text-anchor="end">Gama</text>
      <line x1="50" y1="170" x2="750" y2="170" stroke="var(--text-muted)" stroke-width="2"/>
      <polygon points="750,165 760,170 750,175" fill="var(--text-muted)"/>
      <text x="400" y="190" fill="var(--text-muted)" font-family="Inter" font-size="12" text-anchor="middle">Aumento de Frequência e Energia</text>
    </svg>
  </div>
</div>`;
    },
    init() { return () => {}; }
  };

  window.diagramComponents['defeitos-visao'] = {
    render() {
      return `
<div class="diagrama-container" data-componente="defeitos-visao">
  <div class="diagrama-header">
    <h3 class="diagrama-titulo">Defeitos da Visão</h3>
    <p class="diagrama-subtitulo">Onde a imagem se forma no olho com miopia e hipermetropia.</p>
  </div>
  <div class="diagrama-svg-wrap">
    <svg viewBox="0 0 800 250" class="diagrama-svg">
      <g transform="translate(100, 20)">
        <text x="100" y="0" fill="var(--text-color)" font-family="Outfit" font-size="16" font-weight="bold" text-anchor="middle">Miopia (Olho Longo)</text>
        <circle cx="100" cy="100" r="80" fill="rgba(255,255,255,0.05)" stroke="var(--border-color)" stroke-width="2"/>
        <path d="M 30,70 Q 20,100 30,130" fill="none" stroke="#93c5fd" stroke-width="4"/>
        <line x1="-50" y1="70" x2="30" y2="70" stroke="#fde047" stroke-width="2"/>
        <line x1="-50" y1="130" x2="30" y2="130" stroke="#fde047" stroke-width="2"/>
        <line x1="30" y1="70" x2="130" y2="100" stroke="#fde047" stroke-width="2"/>
        <line x1="30" y1="130" x2="130" y2="100" stroke="#fde047" stroke-width="2"/>
        <line x1="130" y1="100" x2="180" y2="70" stroke="#fde047" stroke-width="2" opacity="0.4"/>
        <line x1="130" y1="100" x2="180" y2="130" stroke="#fde047" stroke-width="2" opacity="0.4"/>
        <circle cx="130" cy="100" r="5" fill="#ef4444"/>
        <text x="130" y="125" fill="#ef4444" font-family="Inter" font-size="12" text-anchor="middle">Foco (Antes)</text>
        <path d="M 180,100 L 220,100" stroke="var(--text-muted)" stroke-dasharray="2,2"/>
        <text x="225" y="104" fill="var(--text-muted)" font-family="Inter" font-size="12">Retina</text>
      </g>
      <g transform="translate(500, 20)">
        <text x="100" y="0" fill="var(--text-color)" font-family="Outfit" font-size="16" font-weight="bold" text-anchor="middle">Hipermetropia (Olho Curto)</text>
        <circle cx="100" cy="100" r="80" fill="rgba(255,255,255,0.05)" stroke="var(--border-color)" stroke-width="2"/>
        <path d="M 30,70 Q 20,100 30,130" fill="none" stroke="#93c5fd" stroke-width="4"/>
        <line x1="-50" y1="70" x2="30" y2="70" stroke="#fde047" stroke-width="2"/>
        <line x1="-50" y1="130" x2="30" y2="130" stroke="#fde047" stroke-width="2"/>
        <line x1="30" y1="70" x2="180" y2="85" stroke="#fde047" stroke-width="2"/>
        <line x1="30" y1="130" x2="180" y2="115" stroke="#fde047" stroke-width="2"/>
        <line x1="180" y1="85" x2="230" y2="100" stroke="#fde047" stroke-width="2" stroke-dasharray="4,4"/>
        <line x1="180" y1="115" x2="230" y2="100" stroke="#fde047" stroke-width="2" stroke-dasharray="4,4"/>
        <circle cx="230" cy="100" r="5" fill="#ef4444"/>
        <text x="230" y="125" fill="#ef4444" font-family="Inter" font-size="12" text-anchor="middle">Foco (Atrás)</text>
        <path d="M 180,100 L 140,100" stroke="var(--text-muted)" stroke-dasharray="2,2"/>
        <text x="135" y="104" fill="var(--text-muted)" font-family="Inter" font-size="12" text-anchor="end">Retina</text>
      </g>
    </svg>
  </div>
</div>`;
    },
    init() { return () => {}; }
  };

  window.diagramComponents['modelos-atomicos'] = {
    render() {
      return `
<div class="diagrama-container" data-componente="modelos-atomicos">
  <div class="diagrama-header">
    <h3 class="diagrama-titulo">Evolução dos Modelos Atômicos</h3>
    <p class="diagrama-subtitulo">As quatro principais teorias clássicas da estrutura da matéria.</p>
  </div>
  <div class="diagrama-svg-wrap">
    <svg viewBox="0 0 800 250" class="diagrama-svg">
      <g transform="translate(100, 100)">
        <circle cx="0" cy="0" r="40" fill="#94a3b8"/>
        <text x="0" y="70" fill="var(--text-color)" font-family="Outfit" font-size="14" font-weight="bold" text-anchor="middle">Dalton (1808)</text>
        <text x="0" y="90" fill="var(--text-muted)" font-family="Inter" font-size="11" text-anchor="middle">Bola de Bilhar</text>
      </g>
      <g transform="translate(300, 100)">
        <circle cx="0" cy="0" r="40" fill="#fca5a5"/>
        <circle cx="-15" cy="-15" r="5" fill="#1e293b"/>
        <circle cx="15" cy="-5" r="5" fill="#1e293b"/>
        <circle cx="-5" cy="15" r="5" fill="#1e293b"/>
        <circle cx="10" cy="20" r="5" fill="#1e293b"/>
        <circle cx="-20" cy="5" r="5" fill="#1e293b"/>
        <text x="0" y="70" fill="var(--text-color)" font-family="Outfit" font-size="14" font-weight="bold" text-anchor="middle">Thomson (1897)</text>
        <text x="0" y="90" fill="var(--text-muted)" font-family="Inter" font-size="11" text-anchor="middle">Pudim de Passas</text>
      </g>
      <g transform="translate(500, 100)">
        <ellipse cx="0" cy="0" rx="40" ry="15" fill="none" stroke="#93c5fd" stroke-width="2" transform="rotate(0)"/>
        <ellipse cx="0" cy="0" rx="40" ry="15" fill="none" stroke="#93c5fd" stroke-width="2" transform="rotate(60)"/>
        <ellipse cx="0" cy="0" rx="40" ry="15" fill="none" stroke="#93c5fd" stroke-width="2" transform="rotate(120)"/>
        <circle cx="0" cy="0" r="6" fill="#fde047"/>
        <circle cx="40" cy="0" r="4" fill="#60a5fa"/>
        <circle cx="-20" cy="34" r="4" fill="#60a5fa"/>
        <circle cx="-20" cy="-34" r="4" fill="#60a5fa"/>
        <text x="0" y="70" fill="var(--text-color)" font-family="Outfit" font-size="14" font-weight="bold" text-anchor="middle">Rutherford (1911)</text>
        <text x="0" y="90" fill="var(--text-muted)" font-family="Inter" font-size="11" text-anchor="middle">Sistema Planetário</text>
      </g>
      <g transform="translate(700, 100)">
        <circle cx="0" cy="0" r="15" fill="none" stroke="#94a3b8" stroke-dasharray="3,3"/>
        <circle cx="0" cy="0" r="30" fill="none" stroke="#94a3b8" stroke-dasharray="3,3"/>
        <circle cx="0" cy="0" r="45" fill="none" stroke="#94a3b8" stroke-dasharray="3,3"/>
        <circle cx="0" cy="0" r="6" fill="#fde047"/>
        <circle cx="15" cy="0" r="4" fill="#60a5fa"/>
        <circle cx="0" cy="-30" r="4" fill="#60a5fa"/>
        <circle cx="-31" cy="31" r="4" fill="#60a5fa"/>
        <text x="0" y="70" fill="var(--text-color)" font-family="Outfit" font-size="14" font-weight="bold" text-anchor="middle">Bohr (1913)</text>
        <text x="0" y="90" fill="var(--text-muted)" font-family="Inter" font-size="11" text-anchor="middle">Níveis de Energia</text>
      </g>
      <line x1="160" y1="100" x2="220" y2="100" stroke="var(--border-color)" stroke-width="2"/>
      <line x1="360" y1="100" x2="420" y2="100" stroke="var(--border-color)" stroke-width="2"/>
      <line x1="560" y1="100" x2="620" y2="100" stroke="var(--border-color)" stroke-width="2"/>
    </svg>
  </div>
</div>`;
    },
    init() { return () => {}; }
  };

  /* ════════════════════════════════════════════════════════════════════════
     COMPONENTE NOVO — quadro-punnett (Aula 42 — Primeira Lei de Mendel)
  ════════════════════════════════════════════════════════════════════════ */

  window.diagramComponents['quadro-punnett'] = {
    render() {
      return `
<div class="diagrama-container" data-componente="quadro-punnett">
  <div class="diagrama-header">
    <h3 class="diagrama-titulo">Simulador Genético: Quadro de Punnett</h3>
    <p class="diagrama-subtitulo">Experimente diferentes cruzamentos mendelianos e observe as probabilidades genéticas dos descendentes em tempo real.</p>
  </div>

  <div class="punnett-wrapper">
    <div class="punnett-controls">
      <div class="punnett-parent-box">
        <label for="punnett-p1">👨 Genótipo do Pai:</label>
        <select id="punnett-p1" class="punnett-select">
          <option value="Aa" selected>Aa (Heterozigoto)</option>
          <option value="AA">AA (Homozigoto Dominante)</option>
          <option value="aa">aa (Homozigoto Recessivo)</option>
        </select>
      </div>

      <div class="punnett-parent-box">
        <label for="punnett-p2">👩 Genótipo da Mãe:</label>
        <select id="punnett-p2" class="punnett-select">
          <option value="Aa" selected>Aa (Heterozigoto)</option>
          <option value="AA">AA (Homozigoto Dominante)</option>
          <option value="aa">aa (Homozigoto Recessivo)</option>
        </select>
      </div>
    </div>

    <div class="punnett-presets">
      <span class="punnett-presets-label">⚡ Cruzamentos Rápidos:</span>
      <button type="button" class="punnett-preset-btn" data-p1="Aa" data-p2="Aa">Aa × Aa (F2 de Mendel: 3:1)</button>
      <button type="button" class="punnett-preset-btn" data-p1="AA" data-p2="aa">AA × aa (F1 de Mendel: 100% Aa)</button>
      <button type="button" class="punnett-preset-btn" data-p1="Aa" data-p2="aa">Aa × aa (Retrocruzamento: 1:1)</button>
    </div>

    <div class="punnett-content-grid">
      <div class="punnett-table-card">
        <table class="punnett-table">
          <thead>
            <tr>
              <th class="punnett-corner">Gametas</th>
              <th id="p1-g1" class="punnett-gamete-header">A</th>
              <th id="p1-g2" class="punnett-gamete-header">a</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th id="p2-g1" class="punnett-gamete-side">A</th>
              <td id="cell-0-0" class="punnett-cell">
                <span class="punnett-alleles">AA</span>
                <span class="punnett-tag tag-dom">Dominante</span>
              </td>
              <td id="cell-0-1" class="punnett-cell">
                <span class="punnett-alleles">Aa</span>
                <span class="punnett-tag tag-dom">Dominante</span>
              </td>
            </tr>
            <tr>
              <th id="p2-g2" class="punnett-gamete-side">a</th>
              <td id="cell-1-0" class="punnett-cell">
                <span class="punnett-alleles">Aa</span>
                <span class="punnett-tag tag-dom">Dominante</span>
              </td>
              <td id="cell-1-1" class="punnett-cell">
                <span class="punnett-alleles">aa</span>
                <span class="punnett-tag tag-rec">Recessivo</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="punnett-stats-card">
        <h4 class="punnett-stats-title">📊 Probabilidades dos Descendentes</h4>
        
        <div class="punnett-stat-group">
          <div class="stat-group-label">Genótipos:</div>
          <div id="stat-genotipos" class="stat-pills-row"></div>
        </div>

        <div class="punnett-stat-group">
          <div class="stat-group-label">Fenótipos (Ex: Amarela vs Verde):</div>
          <div id="stat-fenotipos" class="stat-pills-row"></div>
        </div>

        <div id="punnett-explanation" class="punnett-summary-box"></div>
      </div>
    </div>
  </div>
</div>`;
    },

    init(container) {
      const p1Select = container.querySelector('#punnett-p1');
      const p2Select = container.querySelector('#punnett-p2');
      const presetBtns = container.querySelectorAll('.punnett-preset-btn');
      
      const p1g1 = container.querySelector('#p1-g1');
      const p1g2 = container.querySelector('#p1-g2');
      const p2g1 = container.querySelector('#p2-g1');
      const p2g2 = container.querySelector('#p2-g2');

      const cells = [
        [container.querySelector('#cell-0-0'), container.querySelector('#cell-0-1')],
        [container.querySelector('#cell-1-0'), container.querySelector('#cell-1-1')]
      ];

      const statGen = container.querySelector('#stat-genotipos');
      const statFen = container.querySelector('#stat-fenotipos');
      const explanation = container.querySelector('#punnett-explanation');

      function update() {
        const p1 = p1Select.value;
        const p2 = p2Select.value;

        const g1 = [p1[0], p1[1]];
        const g2 = [p2[0], p2[1]];

        p1g1.textContent = g1[0];
        p1g2.textContent = g1[1];
        p2g1.textContent = g2[0];
        p2g2.textContent = g2[1];

        const results = [];

        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < 2; c++) {
            const a1 = g2[r];
            const a2 = g1[c];
            let combo = (a1 === 'A' || a2 === 'A') 
              ? (a1 === 'A' && a2 !== 'A' ? a1 + a2 : (a2 === 'A' && a1 !== 'A' ? a2 + a1 : a1 + a2)) 
              : a1 + a2;
            results.push(combo);

            const isDom = combo.includes('A');
            const cell = cells[r][c];
            cell.querySelector('.punnett-alleles').textContent = combo;
            const tag = cell.querySelector('.punnett-tag');
            tag.textContent = isDom ? 'Dominante' : 'Recessivo';
            tag.className = 'punnett-tag ' + (isDom ? 'tag-dom' : 'tag-rec');
          }
        }

        const countAA = results.filter(x => x === 'AA').length;
        const countAa = results.filter(x => x === 'Aa').length;
        const countaa = results.filter(x => x === 'aa').length;

        const pctAA = (countAA / 4) * 100;
        const pctAa = (countAa / 4) * 100;
        const pctaa = (countaa / 4) * 100;

        const pctDom = ((countAA + countAa) / 4) * 100;
        const pctRec = (countaa / 4) * 100;

        statGen.innerHTML = `
          <span class="punnett-stat-pill pill-aa"><span class="pill-dot dot-dom"></span> AA: <strong>${pctAA}%</strong> (${countAA}/4)</span>
          <span class="punnett-stat-pill pill-het"><span class="pill-dot dot-het"></span> Aa: <strong>${pctAa}%</strong> (${countAa}/4)</span>
          <span class="punnett-stat-pill pill-rec"><span class="pill-dot dot-rec"></span> aa: <strong>${pctaa}%</strong> (${countaa}/4)</span>
        `;

        statFen.innerHTML = `
          <span class="punnett-stat-pill pill-dom-fen"><span class="pill-dot dot-dom"></span> Fenótipo Dominante (A_): <strong>${pctDom}%</strong> (${countAA + countAa}/4)</span>
          <span class="punnett-stat-pill pill-rec-fen"><span class="pill-dot dot-rec"></span> Fenótipo Recessivo (aa): <strong>${pctRec}%</strong> (${countaa}/4)</span>
        `;

        let summary = '';
        if (pctDom === 75 && pctRec === 25) {
          summary = '💡 <strong>Proporção clássica de Mendel (3:1)!</strong> Em heterozigotos (Aa × Aa), temos 25% AA, 50% Aa e 25% aa. No aspecto visível, 75% expressam o traço dominante e 25% o recessivo.';
        } else if (pctDom === 100 && pctAa === 100) {
          summary = '💡 <strong>100% Heterozigotos (Aa)!</strong> Cruzamento de linhagens puras opostas (AA × aa) gera 100% de descendentes com fenótipo dominante (Geração F1 de Mendel).';
        } else if (pctDom === 50 && pctRec === 50) {
          summary = '💡 <strong>Proporção de 1:1 (50% / 50%)!</strong> Cruzamento teste: metade dos descendentes expressa a característica dominante (Aa) e metade a recessiva (aa).';
        } else if (pctDom === 100) {
          summary = '💡 <strong>100% com Fenótipo Dominante!</strong> A presença do alelo dominante em dose dupla garante que todos os descendentes manifestem o traço dominante.';
        } else {
          summary = '💡 <strong>100% Homozigoto Recessivo (aa)!</strong> Ambos os genitores transmitem apenas alelos recessivos.';
        }
        explanation.innerHTML = summary;
      }

      p1Select.addEventListener('change', update);
      p2Select.addEventListener('change', update);

      presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          p1Select.value = btn.dataset.p1;
          p2Select.value = btn.dataset.p2;
          update();
        });
      });

      update();

      return () => {
        p1Select.removeEventListener('change', update);
        p2Select.removeEventListener('change', update);
      };
    }
  };

})();
