/**
 * Fluid Aurora + Interactive Particle Field
 * Deep midnight (#020617) with subtle, non-distracting movement.
 * Organic aurora blobs + sparse floating particles for premium feel.
 */
import { useRef, useEffect, useState, useCallback } from 'react';

const DEEP_MIDNIGHT = '#020617';
const ELECTRIC_INDIGO = 'rgba(99, 102, 241, 0.28)';
const INDIGO_SOFT = 'rgba(79, 70, 229, 0.15)';
const TEAL_BRIGHT = 'rgba(45, 212, 191, 0.22)';
const TEAL_SOFT = 'rgba(20, 184, 166, 0.12)';
const CYAN_GHOST = 'rgba(34, 211, 238, 0.08)';

const AURORAS = [
  { cx: 0.2, cy: 0.3, phaseX: 0, phaseY: 0.7, phaseS: 0.2, phaseO: 0.5, radius: 0.45, speed: 0.08, color: ELECTRIC_INDIGO },
  { cx: 0.7, cy: 0.5, phaseX: 1.3, phaseY: 0.2, phaseS: 0.8, phaseO: 0, radius: 0.5, speed: 0.06, color: TEAL_BRIGHT },
  { cx: 0.5, cy: 0.7, phaseX: 0.5, phaseY: 1.1, phaseS: 0.4, phaseO: 0.3, radius: 0.4, speed: 0.07, color: INDIGO_SOFT },
  { cx: 0.35, cy: 0.6, phaseX: 0.9, phaseY: 0.4, phaseS: 0.6, phaseO: 0.7, radius: 0.35, speed: 0.09, color: TEAL_SOFT },
  { cx: 0.8, cy: 0.25, phaseX: 0.3, phaseY: 0.9, phaseS: 0.1, phaseO: 0.2, radius: 0.38, speed: 0.055, color: CYAN_GHOST },
  { cx: 0.15, cy: 0.75, phaseX: 1.1, phaseY: 0.1, phaseS: 0.5, phaseO: 0.6, radius: 0.42, speed: 0.065, color: TEAL_SOFT },
];

function drawAurora(ctx, w, h, t, config) {
  const { cx, cy, phaseX, phaseY, phaseS, phaseO, radius, speed, color } = config;
  const x = w * (cx + 0.1 * Math.sin(t * speed + phaseX));
  const y = h * (cy + 0.06 * Math.cos(t * speed * 0.7 + phaseY));
  const s = 0.85 + 0.2 * Math.sin(t * speed * 0.5 + phaseS);
  const r = Math.max(w, h) * radius * s;
  const opacity = 0.4 + 0.2 * Math.sin(t * speed * 0.3 + phaseO);
  const o = Math.max(0, Math.min(1, opacity));
  const withAlpha = (alpha) => color.replace(/[\d.]+\)\s*$/, `${alpha})`);
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, withAlpha(o));
  gradient.addColorStop(0.45, withAlpha(o * 0.35));
  gradient.addColorStop(0.75, withAlpha(o * 0.08));
  gradient.addColorStop(1, 'transparent');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// Sparse particle field: few dots, very subtle drift
const PARTICLE_COUNT = 48;
function createParticles(w, h) {
  return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 0.5 + Math.random() * 1.2,
    phase: Math.random() * Math.PI * 2,
    speed: 0.02 + Math.random() * 0.03,
    opacity: 0.08 + Math.random() * 0.12,
  }));
}

function drawParticles(ctx, w, h, t, particles) {
  particles.forEach((p) => {
    const x = (p.x + w * 0.02 * Math.sin(t * p.speed + p.phase)) % (w + 20);
    const y = (p.y + h * 0.01 * Math.cos(t * p.speed * 0.8 + p.phase * 1.3)) % (h + 20);
    const ox = x < 0 ? x + w + 20 : x;
    const oy = y < 0 ? y + h + 20 : y;
    const pulse = 0.7 + 0.3 * Math.sin(t * 0.5 + p.phase);
    ctx.beginPath();
    ctx.arc(ox, oy, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(34, 211, 238, ${p.opacity * pulse})`;
    ctx.fill();
  });
}

export default function AuroraFlow() {
  const canvasRef = useRef(null);
  const particlesRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  const resizeParticles = useCallback((w, h) => {
    if (!particlesRef.current) particlesRef.current = createParticles(w, h);
  }, []);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let raf = 0;
    let start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particlesRef.current = createParticles(w, h);
    };

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const t = (performance.now() - start) * 0.001;

      ctx.fillStyle = DEEP_MIDNIGHT;
      ctx.fillRect(0, 0, w, h);

      AURORAS.forEach((config) => drawAurora(ctx, w, h, t, config));
      if (particlesRef.current) drawParticles(ctx, w, h, t, particlesRef.current);

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, [mounted]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
        style={{ background: DEEP_MIDNIGHT }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 85% 80% at 50% 50%, transparent 50%, rgba(2,6,23,0.35) 100%)',
        }}
      />
    </div>
  );
}
