/**
 * Pink Matrix Rain & Morphing Dot-Matrix Particle Engine
 * Renders vertical pink/magenta binary + heart characters on a 60fps HTML5 canvas
 * and smoothly morphs a centered particle cloud through countdown & apology text.
 */
(function (global) {
  'use strict';

  const RAIN_CHARS = ['0', '1', '♥', '✦', '0', '1', '♡'];
  const PARTICLE_COLORS = ['#ff4d94', '#ff75ab', '#ff9ec7', '#ffd6e8', '#ffd97d', '#ffffff'];

  class MatrixParticleEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d', { alpha: false });
      this.offscreen = document.createElement('canvas');
      this.offCtx = this.offscreen.getContext('2d', { willReadFrequently: true });

      this.width = 0;
      this.height = 0;
      this.dpr = 1;

      // Matrix Rain columns
      this.fontSize = 15;
      this.columns = [];

      // Morphing particles
      this.particles = [];
      this.isRunning = false;
      this.isDissolving = false;
      this.rafId = null;
      this.timers = [];

      this.onResize = this.resize.bind(this);
    }

    resize() {
      if (!this.canvas) return;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;

      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.canvas.style.width = `${this.width}px`;
      this.canvas.style.height = `${this.height}px`;

      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

      // Fill initial midnight background
      this.ctx.fillStyle = '#0d0a1a';
      this.ctx.fillRect(0, 0, this.width, this.height);

      // Reinitialize matrix rain columns
      this.fontSize = this.width < 520 ? 13 : 16;
      const colCount = Math.ceil(this.width / this.fontSize);
      this.columns = Array.from({ length: colCount }, () => ({
        y: Math.random() * -(this.height / this.fontSize),
        speed: 0.42 + Math.random() * 0.55,
      }));
    }

    /**
     * Sample target (x, y) coordinates from rendered text on an offscreen canvas.
     */
    sampleTextPoints(text) {
      const w = Math.max(280, Math.floor(this.width));
      const h = Math.max(180, Math.floor(this.height * 0.48));
      this.offscreen.width = w;
      this.offscreen.height = h;
      this.offCtx.clearRect(0, 0, w, h);

      // Adaptive font size to fit viewport comfortably
      const isShort = text.length <= 2;
      let fontPx = isShort
        ? Math.min(w * 0.42, 210)
        : Math.min(w / Math.max(text.length * 0.62, 5.2), 104);
      fontPx = Math.max(32, Math.floor(fontPx));

      this.offCtx.font = `700 ${fontPx}px "Quicksand", "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
      this.offCtx.textAlign = 'center';
      this.offCtx.textBaseline = 'middle';
      this.offCtx.fillStyle = '#ffffff';
      this.offCtx.fillText(text, w / 2, h / 2);

      const imageData = this.offCtx.getImageData(0, 0, w, h).data;
      const gap = this.width < 540 ? 4 : 5;
      const points = [];

      const offsetY = (this.height - h) / 2;

      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          const alpha = imageData[(y * w + x) * 4 + 3];
          if (alpha > 115) {
            points.push({
              x: x,
              y: y + offsetY,
            });
          }
        }
      }

      // Cap particle count for locked 60fps on lower-end mobile devices
      const maxParticles = this.width < 540 ? 520 : 850;
      if (points.length > maxParticles) {
        const stride = Math.ceil(points.length / maxParticles);
        return points.filter((_, idx) => idx % stride === 0);
      }
      return points;
    }

    morphToText(text) {
      const targets = this.sampleTextPoints(text);
      const cx = this.width / 2;
      const cy = this.height / 2;

      // Shuffle targets slightly for organic swirl effect
      for (let i = targets.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = targets[i];
        targets[i] = targets[j];
        targets[j] = tmp;
      }

      // Expand particle pool if needed
      while (this.particles.length < targets.length) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 80 + Math.random() * 180;
        this.particles.push({
          x: cx + Math.cos(angle) * radius,
          y: cy + Math.sin(angle) * radius,
          tx: cx,
          ty: cy,
          vx: 0,
          vy: 0,
          size: 1.8 + Math.random() * 2.1,
          color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
          alpha: 0.9,
          active: true,
        });
      }

      // Assign targets
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        if (i < targets.length) {
          p.tx = targets[i].x;
          p.ty = targets[i].y;
          p.active = true;
          p.alpha = 0.95;
        } else {
          // Extra particles float gracefully around edges as stardust
          p.tx = Math.random() * this.width;
          p.ty = Math.random() * this.height;
          p.active = false;
        }
      }
    }

    dissolveToStardust() {
      this.isDissolving = true;
      const cx = this.width / 2;
      const cy = this.height / 2;

      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        const dx = p.x - cx;
        const dy = p.y - cy;
        const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.9;
        const speed = 1.4 + Math.random() * 3.6;
        p.vx = Math.cos(angle) * speed;
        p.vy = Math.sin(angle) * speed - 0.9;
      }
    }

    renderFrame() {
      if (!this.isRunning) return;

      const ctx = this.ctx;

      // Translucent midnight trail fade
      ctx.fillStyle = 'rgba(13, 10, 26, 0.22)';
      ctx.fillRect(0, 0, this.width, this.height);

      // 1. Draw Falling Pink Matrix Rain
      ctx.font = `600 ${this.fontSize}px "Courier Prime", monospace`;
      ctx.textAlign = 'center';

      for (let i = 0; i < this.columns.length; i++) {
        const col = this.columns[i];
        const char = RAIN_CHARS[Math.floor(Math.random() * RAIN_CHARS.length)];
        const x = i * this.fontSize + this.fontSize * 0.5;
        const y = col.y * this.fontSize;

        if (y > -this.fontSize && y < this.height + this.fontSize) {
          // Occasional bright sparkle glyph
          const isHighlight = Math.random() > 0.88;
          ctx.fillStyle = isHighlight
            ? 'rgba(255, 224, 240, 0.92)'
            : char === '♥' || char === '✦'
            ? 'rgba(255, 77, 148, 0.65)'
            : 'rgba(219, 64, 134, 0.42)';
          ctx.fillText(char, x, y);
        }

        col.y += col.speed;
        if (y > this.height && Math.random() > 0.965) {
          col.y = -Math.random() * 14;
        }
      }

      // 2. Draw Morphing Center Particles
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];

        if (this.isDissolving) {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.985;
          p.vy -= 0.025;
          p.alpha = Math.max(0, p.alpha - 0.014);
        } else {
          const ease = p.active ? 0.13 : 0.03;
          p.x += (p.tx - p.x) * ease;
          p.y += (p.ty - p.y) * ease;

          // Subtle organic micro-shimmer
          if (p.active) {
            p.x += (Math.random() - 0.5) * 0.45;
            p.y += (Math.random() - 0.5) * 0.45;
          } else {
            p.alpha = 0.25;
          }
        }

        if (p.alpha <= 0.01) continue;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.active ? '#ff4d94' : 'transparent';
        ctx.shadowBlur = p.active ? 8 : 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      this.rafId = requestAnimationFrame(() => this.renderFrame());
    }

    start(words, onStepChange, onComplete) {
      this.stop();
      this.resize();
      window.addEventListener('resize', this.onResize);

      this.isRunning = true;
      this.isDissolving = false;
      this.particles = [];

      this.rafId = requestAnimationFrame(() => this.renderFrame());

      const list = Array.isArray(words) && words.length > 0 ? words : ['3', '2', '1', 'SAYANG ❤️'];
      let elapsed = 200;

      list.forEach((word, idx) => {
        const duration = word.length <= 2 ? 1250 : 2100;
        const t = setTimeout(() => {
          if (!this.isRunning) return;
          this.morphToText(word);
          if (typeof onStepChange === 'function') {
            onStepChange(idx, list.length, word);
          }
        }, elapsed);
        this.timers.push(t);
        elapsed += duration;
      });

      // Dissolve into stardust after final word
      const dissolveTimer = setTimeout(() => {
        if (!this.isRunning) return;
        this.dissolveToStardust();
        if (typeof onStepChange === 'function') {
          onStepChange(list.length, list.length, '✨');
        }
      }, elapsed + 200);
      this.timers.push(dissolveTimer);

      // Trigger Stage 2 transition
      const doneTimer = setTimeout(() => {
        if (!this.isRunning) return;
        this.stop();
        if (typeof onComplete === 'function') {
          onComplete();
        }
      }, elapsed + 1650);
      this.timers.push(doneTimer);
    }

    stop() {
      this.isRunning = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.timers.forEach((t) => clearTimeout(t));
      this.timers = [];
      window.removeEventListener('resize', this.onResize);
    }
  }

  global.MatrixParticleEngine = MatrixParticleEngine;
})(window);
