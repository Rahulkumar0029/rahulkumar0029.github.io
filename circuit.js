/* ============================================================
   SCROLL-DRIVEN AI CIRCUIT SYSTEM
   Pure SVG + Canvas + Vanilla JS
   - Scroll-driven circuit traces (SVG, left + right rails)
   - Mouse spotlight (radial gradient, desktop only)
   - Magnetic button pull (primary buttons)
   - Click electric spark (canvas ripple)
   ============================================================ */

(function () {
  'use strict';

  /* ── Respect prefers-reduced-motion ── */
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => window.innerWidth <= 768 || 'ontouchstart' in window;

  /* ══════════════════════════════════════════════════════════
     1.  CIRCUIT TRACE SVG
     Two vertical rails (left ≈ 28px, right ≈ 28px from edge).
     Each rail is a polyline built from the section offsets so
     nodes appear exactly beside each section heading.
  ══════════════════════════════════════════════════════════ */

  function buildCircuitSVG() {
    const SVG_NS = 'http://www.w3.org/2000/svg';

    // ── Create full-page fixed SVG overlay ──
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.id = 'circuit-svg';
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = `
      position:fixed; top:0; left:0;
      width:100%; height:100%;
      pointer-events:none;
      z-index:0;
      overflow:visible;
    `;
    document.body.insertBefore(svg, document.body.firstChild);

    /* ── Defs: glow filters ── */
    const defs = document.createElementNS(SVG_NS, 'defs');

    // Cyan glow
    const fCyan = document.createElementNS(SVG_NS, 'filter');
    fCyan.id = 'glow-cyan';
    fCyan.innerHTML = `
      <feGaussianBlur stdDeviation="2.5" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>`;
    defs.appendChild(fCyan);

    // Green glow
    const fGreen = document.createElementNS(SVG_NS, 'filter');
    fGreen.id = 'glow-green';
    fGreen.innerHTML = `
      <feGaussianBlur stdDeviation="2" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>`;
    defs.appendChild(fGreen);

    svg.appendChild(defs);

    /* ── Sections to put nodes beside ── */
    const sectionIds = ['hero', 'about', 'education', 'skills', 'projects',
                        'experience', 'certifications', 'journey', 'hobbies', 'contact'];

    /* ── Build rails ── */
    function buildRail(side) {
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', `circuit-rail circuit-rail-${side}`);

      const isCyan = side === 'left';
      const color      = isCyan ? '#00d9ff' : '#00ff88';
      const colorDim   = isCyan ? 'rgba(0,217,255,0.08)' : 'rgba(0,255,136,0.08)';
      const filterId   = isCyan ? 'glow-cyan' : 'glow-green';
      const xOffset    = 28; // px from viewport edge

      /* Main vertical wire */
      const wire = document.createElementNS(SVG_NS, 'line');
      wire.setAttribute('x1', side === 'left' ? xOffset : `calc(100% - ${xOffset})`);
      wire.setAttribute('y1', '0');
      wire.setAttribute('x2', side === 'left' ? xOffset : `calc(100% - ${xOffset})`);
      wire.setAttribute('y2', '100%');
      // We'll use a path instead for dash animation — see below
      wire.style.display = 'none';
      g.appendChild(wire);

      /* Animated dash path — drawn via scroll */
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('class', `circuit-path-${side}`);
      path.setAttribute('stroke', color);
      path.setAttribute('stroke-width', '1.2');
      path.setAttribute('fill', 'none');
      path.setAttribute('opacity', '0.55');
      path.setAttribute('filter', `url(#${filterId})`);
      path.setAttribute('stroke-linecap', 'round');
      g.appendChild(path);

      /* Dim background track */
      const track = document.createElementNS(SVG_NS, 'path');
      track.setAttribute('class', `circuit-track-${side}`);
      track.setAttribute('stroke', colorDim);
      track.setAttribute('stroke-width', '1');
      track.setAttribute('fill', 'none');
      track.setAttribute('opacity', '1');
      g.appendChild(track);

      /* Node circles — one per section */
      const nodes = sectionIds.map((id, i) => {
        // Horizontal tick + circle
        const nodeG = document.createElementNS(SVG_NS, 'g');
        nodeG.setAttribute('class', `circuit-node node-${side}-${i}`);
        nodeG.setAttribute('opacity', '0');

        const tick = document.createElementNS(SVG_NS, 'line');
        const tickLen = 12;
        const dir = side === 'left' ? 1 : -1;
        tick.setAttribute('stroke', color);
        tick.setAttribute('stroke-width', '1');
        tick.setAttribute('opacity', '0.7');
        tick.setAttribute('x1', '0'); tick.setAttribute('y1', '0');
        tick.setAttribute('x2', String(dir * tickLen)); tick.setAttribute('y2', '0');

        const circle = document.createElementNS(SVG_NS, 'circle');
        circle.setAttribute('r', '3.5');
        circle.setAttribute('fill', color);
        circle.setAttribute('filter', `url(#${filterId})`);
        circle.setAttribute('cx', String(dir * (tickLen + 3.5)));
        circle.setAttribute('cy', '0');

        // Pulse ring
        const ring = document.createElementNS(SVG_NS, 'circle');
        ring.setAttribute('r', '3.5');
        ring.setAttribute('fill', 'none');
        ring.setAttribute('stroke', color);
        ring.setAttribute('stroke-width', '1');
        ring.setAttribute('opacity', '0.4');
        ring.setAttribute('cx', String(dir * (tickLen + 3.5)));
        ring.setAttribute('cy', '0');
        ring.setAttribute('class', 'node-ring');

        nodeG.appendChild(tick);
        nodeG.appendChild(circle);
        nodeG.appendChild(ring);
        g.appendChild(nodeG);
        return nodeG;
      });

      svg.appendChild(g);

      return { path, track, nodes };
    }

    const left  = buildRail('left');
    const right = buildRail('right');

    /* ── Scroll updater ── */
    let rafPending = false;
    let totalHeight = 1;
    let nodePositions = []; // {y, el} per section

    function recalc() {
      totalHeight = document.documentElement.scrollHeight - window.innerHeight;

      nodePositions = sectionIds.map(id => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY + 60 : 0;
      });

      const docH  = document.documentElement.scrollHeight;
      const leftX = 28;
      const rightX_pct = `calc(100% - 28px)`; // SVG doesn't support calc in coords well, we'll use window.innerWidth

      function buildPathD(xVal) {
        // Vertical zigzag: at each section Y, branch out 24px then back
        let d = `M ${xVal} 0 `;
        nodePositions.forEach((y, i) => {
          const dir  = (xVal < 100) ? 1 : -1; // left branches right, right branches left
          const prev = i === 0 ? 0 : nodePositions[i - 1] + 20;
          d += `L ${xVal} ${y - 10} `;
          d += `L ${xVal + dir * 24} ${y} `;
          d += `L ${xVal} ${y + 10} `;
        });
        d += `L ${xVal} ${docH}`;
        return d;
      }

      const rX = window.innerWidth - 28;
      const dLeft  = buildPathD(leftX);
      const dRight = buildPathD(rX);

      left.path.setAttribute('d', dLeft);
      left.track.setAttribute('d', dLeft);
      right.path.setAttribute('d', dRight);
      right.track.setAttribute('d', dRight);

      // Set dash for scroll animation
      [left.path, right.path].forEach(p => {
        const len = p.getTotalLength ? p.getTotalLength() : docH * 1.4;
        p._len = len;
        p.setAttribute('stroke-dasharray', len);
        p.setAttribute('stroke-dashoffset', len);
      });

      // Position node groups
      left.nodes.forEach((node, i) => {
        node.setAttribute('transform', `translate(${leftX}, ${nodePositions[i]})`);
      });
      right.nodes.forEach((node, i) => {
        node.setAttribute('transform', `translate(${rX}, ${nodePositions[i]})`);
      });

      updateScroll();
    }

    function updateScroll() {
      const scrollY   = window.scrollY;
      const progress  = Math.min(scrollY / Math.max(totalHeight, 1), 1);

      // Draw wire progress
      [left.path, right.path].forEach(p => {
        const len = p._len || 5000;
        p.setAttribute('stroke-dashoffset', len - len * progress);
      });

      // Light up nodes
      const viewBottom = scrollY + window.innerHeight;
      [...left.nodes, ...right.nodes].forEach((node, i) => {
        const idx = i % sectionIds.length;
        const y = nodePositions[idx];
        if (!y) return;
        const visible = y < viewBottom - 40;
        node.setAttribute('opacity', visible ? '1' : '0');
        node.style.transition = 'opacity 0.5s ease';

        // Pulse ring animation
        const ring = node.querySelector('.node-ring');
        if (ring) {
          if (visible && !ring._animating) {
            ring._animating = true;
            animateRing(ring);
          }
        }
      });
    }

    function animateRing(ring) {
      let r = 3.5, op = 0.4;
      const step = () => {
        r  += 0.3;
        op -= 0.012;
        if (op <= 0) { r = 3.5; op = 0.4; }
        ring.setAttribute('r', r.toFixed(2));
        ring.setAttribute('opacity', op.toFixed(3));
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    // Throttled scroll
    window.addEventListener('scroll', () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        updateScroll();
        rafPending = false;
      });
    }, { passive: true });

    // Recalc on resize
    let resizeT;
    window.addEventListener('resize', () => {
      clearTimeout(resizeT);
      resizeT = setTimeout(recalc, 150);
    });

    // Initial build after fonts/images settle
    window.addEventListener('load', recalc);
    setTimeout(recalc, 400);
  }

  /* ══════════════════════════════════════════════════════════
     2.  MOUSE SPOTLIGHT
     A radial gradient that follows the cursor, softly
     illuminating the area beneath the pointer.
  ══════════════════════════════════════════════════════════ */

  function initSpotlight() {
    if (isMobile()) return;

    const spot = document.createElement('div');
    spot.id = 'mouse-spotlight';
    spot.style.cssText = `
      position: fixed;
      top: 0; left: 0;
      width: 420px; height: 420px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 1;
      transform: translate(-50%, -50%);
      background: radial-gradient(
        circle at center,
        rgba(0, 217, 255, 0.055) 0%,
        rgba(0, 128, 255, 0.025) 40%,
        transparent 70%
      );
      opacity: 0;
      transition: opacity 0.4s ease;
      will-change: transform;
    `;
    document.body.appendChild(spot);

    let mx = 0, my = 0, cx = 0, cy = 0;
    let visible = false;

    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) { spot.style.opacity = '1'; visible = true; }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      spot.style.opacity = '0';
      visible = false;
    });

    function lerp(a, b, t) { return a + (b - a) * t; }

    (function loop() {
      cx = lerp(cx, mx, 0.1);
      cy = lerp(cy, my, 0.1);
      spot.style.transform = `translate(calc(${cx}px - 50%), calc(${cy}px - 50%))`;
      requestAnimationFrame(loop);
    })();
  }

  /* ══════════════════════════════════════════════════════════
     3.  MAGNETIC BUTTONS
     Primary buttons slightly attract toward the cursor.
  ══════════════════════════════════════════════════════════ */

  function initMagneticButtons() {
    if (isMobile()) return;

    const btns = document.querySelectorAll('.btn-primary');

    btns.forEach(btn => {
      btn.style.transition = 'transform 0.2s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.2s ease';

      btn.addEventListener('mousemove', e => {
        const r   = btn.getBoundingClientRect();
        const cx  = r.left + r.width  / 2;
        const cy  = r.top  + r.height / 2;
        const dx  = (e.clientX - cx) * 0.3;
        const dy  = (e.clientY - cy) * 0.3;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
        btn.style.boxShadow = `0 0 28px rgba(0,217,255,0.5), ${dx * 0.5}px ${dy * 0.5}px 20px rgba(0,217,255,0.2)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
        btn.style.boxShadow = '';
      });
    });
  }

  /* ══════════════════════════════════════════════════════════
     4.  CLICK ELECTRIC SPARK
     Canvas ripple fired at every click position.
  ══════════════════════════════════════════════════════════ */

  function initClickSpark() {
    const canvas = document.createElement('canvas');
    canvas.id = 'spark-canvas';
    canvas.style.cssText = `
      position:fixed; top:0; left:0;
      width:100%; height:100%;
      pointer-events:none;
      z-index:9999;
    `;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let W, H;

    function resize() {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const sparks = [];
    const COLORS = ['#00d9ff', '#00ff88', '#0080ff', '#7c3aed'];

    class Spark {
      constructor(x, y) {
        this.x  = x;
        this.y  = y;
        this.particles = [];
        const count = 10 + Math.random() * 8 | 0;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
          const speed = 2 + Math.random() * 4;
          this.particles.push({
            x, y,
            vx:  Math.cos(angle) * speed,
            vy:  Math.sin(angle) * speed,
            len: 6 + Math.random() * 14,
            life: 1,
            decay: 0.03 + Math.random() * 0.04,
            color: COLORS[Math.random() * COLORS.length | 0],
            width: 1 + Math.random() * 1.5,
          });
        }

        // Outer pulse ring
        this.ring = { r: 4, life: 1 };
      }

      update() {
        this.particles.forEach(p => {
          p.x   += p.vx;
          p.y   += p.vy;
          p.vx  *= 0.92;
          p.vy  *= 0.92;
          p.life -= p.decay;
        });
        this.particles = this.particles.filter(p => p.life > 0);
        this.ring.r    += 4;
        this.ring.life -= 0.05;
      }

      draw(ctx) {
        this.particles.forEach(p => {
          ctx.save();
          ctx.globalAlpha = p.life * 0.9;
          ctx.strokeStyle = p.color;
          ctx.lineWidth   = p.width;
          ctx.shadowBlur  = 8;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          const ang = Math.atan2(p.vy, p.vx);
          ctx.lineTo(p.x - Math.cos(ang) * p.len * p.life,
                     p.y - Math.sin(ang) * p.len * p.life);
          ctx.stroke();
          ctx.restore();
        });

        if (this.ring.life > 0) {
          ctx.save();
          ctx.globalAlpha = this.ring.life * 0.5;
          ctx.strokeStyle = '#00d9ff';
          ctx.lineWidth   = 1.5;
          ctx.shadowBlur  = 10;
          ctx.shadowColor = '#00d9ff';
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.ring.r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      done() {
        return this.particles.length === 0 && this.ring.life <= 0;
      }
    }

    document.addEventListener('click', e => {
      sparks.push(new Spark(e.clientX, e.clientY));
    });

    (function loop() {
      ctx.clearRect(0, 0, W, H);
      sparks.forEach(s => { s.update(); s.draw(ctx); });
      for (let i = sparks.length - 1; i >= 0; i--) {
        if (sparks[i].done()) sparks.splice(i, 1);
      }
      requestAnimationFrame(loop);
    })();
  }

  /* ══════════════════════════════════════════════════════════
     5.  BACKGROUND GRID  (subtle dot-matrix)
     Static CSS grid — just adds depth, no JS cost.
  ══════════════════════════════════════════════════════════ */

  function injectGridCSS() {
    const style = document.createElement('style');
    style.textContent = `
      /* Circuit rail base */
      #circuit-svg { opacity: 1; }

      /* Dot matrix background overlay */
      body::after {
        content: '';
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 0;
        background-image:
          radial-gradient(circle, rgba(0,217,255,0.07) 1px, transparent 1px);
        background-size: 44px 44px;
        opacity: 0.45;
        mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%);
        -webkit-mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%);
      }

      /* Spotlight hover on project cards */
      .project-card {
        position: relative;
        isolation: isolate;
      }
      .project-card::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: radial-gradient(
          circle 180px at var(--mx, 50%) var(--my, 50%),
          rgba(0,217,255,0.07) 0%,
          transparent 70%
        );
        opacity: 0;
        transition: opacity 0.3s ease;
        pointer-events: none;
        z-index: 0;
      }
      .project-card:hover::after { opacity: 1; }

      /* Node ring pulse — handled via JS animation above */
      .node-ring { will-change: r, opacity; }

      /* Reduced motion: kill all circuit animations */
      @media (prefers-reduced-motion: reduce) {
        #circuit-svg, #mouse-spotlight, #spark-canvas,
        .circuit-path-left, .circuit-path-right { display: none !important; }
        body::after { display: none; }
      }
    `;
    document.head.appendChild(style);
  }

  /* ── Project card mouse-position spotlight ── */
  function initCardSpotlight() {
    if (isMobile()) return;
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r  = card.getBoundingClientRect();
        const mx = ((e.clientX - r.left) / r.width  * 100).toFixed(1) + '%';
        const my = ((e.clientY - r.top)  / r.height * 100).toFixed(1) + '%';
        card.style.setProperty('--mx', mx);
        card.style.setProperty('--my', my);
      });
    });
  }

  /* ── Boot ── */
  function boot() {
    injectGridCSS();
    if (!reduced) {
      initSpotlight();
      initMagneticButtons();
      initClickSpark();
      initCardSpotlight();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})();
