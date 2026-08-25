/**
 * PARTICLES & CONSTELLATION BACKGROUND
 * Aishi Kushwaha Portfolio
 * Subtle, smooth ambient canvas animation representing AI/ML neural connections.
 */

(function () {
  'use strict';

  try {
    const canvas = document.getElementById('particlesCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width, height;
    let particles = [];
    let mouse = { x: null, y: null, radius: 140 };

    // Theme color settings
    function getColors() {
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      return {
        particle: isDark ? 'rgba(99, 102, 241, 0.45)' : 'rgba(99, 102, 241, 0.35)',
        line: isDark ? 'rgba(99, 102, 241, ' : 'rgba(99, 102, 241, ',
        accent: isDark ? 'rgba(6, 182, 212, 0.5)' : 'rgba(6, 182, 212, 0.35)'
      };
    }

    let colors = getColors();

    window.updateParticlesTheme = function () {
      colors = getColors();
    };

    function resizeCanvas() {
      width = canvas.width = window.innerWidth || document.documentElement.clientWidth || 800;
      height = canvas.height = window.innerHeight || document.documentElement.clientHeight || 600;
      initParticles();
    }

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 1;
        this.baseX = this.x;
        this.baseY = this.y;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;
        this.isAccent = Math.random() > 0.7;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.isAccent ? colors.accent : colors.particle;
        ctx.fill();
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            const directionX = (dx / distance) * force * 1.5;
            const directionY = (dy / distance) * force * 1.5;
            this.x -= directionX;
            this.y -= directionY;
          }
        }

        this.draw();
      }
    }

    function initParticles() {
      particles = [];
      const count = Math.min(Math.floor((width * height) / 18000), 55);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    }

    function connectParticles() {
      const maxDistance = 110;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.16;
            ctx.strokeStyle = colors.line + opacity + ')';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    }

    let animationId;
    function animate() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
      }
      connectParticles();
      animationId = requestAnimationFrame(animate);
    }

    // Event Listeners
    window.addEventListener('resize', resizeCanvas, { passive: true });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(animationId);
      } else {
        animate();
      }
    });

    // Initialize safely
    resizeCanvas();
    animate();
  } catch (err) {
    // If canvas fails on unsupported browser, fail silently without affecting UI
    console.warn('Canvas particles disabled:', err);
  }
})();
