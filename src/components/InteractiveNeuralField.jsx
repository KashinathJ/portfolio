/**
 * Interactive Neural Field – "Responsive AI Architecture"
 * Grid of dots that repel from the cursor and spring back, magnetic feel.
 * Background: Slate-950.
 */
import { useRef, useEffect, useState } from 'react';

const SLATE_950 = '#020617';
const DOT_COLOR = 'rgba(34, 211, 238, 0.5)';
const DOT_GLOW_COLOR = 'rgba(34, 211, 238, 0.85)';
const GRID_SPACING = 28;
const DOT_RADIUS = 1.2;
const REPEL_RADIUS = 120;
const REPEL_STRENGTH = 42;
const RETURN_SPEED = 0.82; // decay per frame (higher = snappier return)
const GLOW_RADIUS = 80; // within this, dots glow brighter

function buildGrid(width, height) {
  const cols = Math.ceil(width / GRID_SPACING) + 2;
  const rows = Math.ceil(height / GRID_SPACING) + 2;
  const dots = [];
  const offsetX = (width - (cols - 1) * GRID_SPACING) / 2;
  const offsetY = (height - (rows - 1) * GRID_SPACING) / 2;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      dots.push({
        baseX: offsetX + i * GRID_SPACING,
        baseY: offsetY + j * GRID_SPACING,
        dx: 0,
        dy: 0,
      });
    }
  }
  return dots;
}

export default function InteractiveNeuralField() {
  const canvasRef = useRef(null);
  const dotsRef = useRef([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dotsRef.current = buildGrid(w, h);
    };

    const handleMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const handleLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      ctx.fillStyle = SLATE_950;
      ctx.fillRect(0, 0, w, h);

      const dots = dotsRef.current;
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const bx = d.baseX;
        const by = d.baseY;

        // Repel from mouse
        const dist = Math.hypot(bx - mx, by - my);
        if (dist < REPEL_RADIUS && dist > 1) {
          const factor = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH;
          const nx = (bx - mx) / dist;
          const ny = (by - my) / dist;
          d.dx += nx * factor;
          d.dy += ny * factor;
        }

        // Spring back to base
        d.dx *= RETURN_SPEED;
        d.dy *= RETURN_SPEED;

        const cx = bx + d.dx;
        const cy = by + d.dy;
        const distToMouse = Math.hypot(cx - mx, cy - my);
        const inGlowZone = distToMouse < GLOW_RADIUS;

        if (inGlowZone) {
          const glow = 0.5 + 0.5 * (1 - distToMouse / GLOW_RADIUS);
          const r = DOT_RADIUS * (1 + glow * 0.8);
          const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 3);
          grd.addColorStop(0, DOT_GLOW_COLOR);
          grd.addColorStop(0.4, 'rgba(34, 211, 238, 0.35)');
          grd.addColorStop(1, 'rgba(34, 211, 238, 0)');
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(cx, cy, r * 3, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = inGlowZone ? DOT_GLOW_COLOR : DOT_COLOR;
        ctx.beginPath();
        ctx.arc(cx, cy, DOT_RADIUS, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseleave', handleLeave);
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(raf);
    };
  }, [mounted]);

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none -z-10"
      aria-hidden
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
        style={{ background: SLATE_950 }}
      />
      {/* Subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 90% 85% at 50% 50%, transparent 50%, rgba(2,6,23,0.5) 100%)',
        }}
      />
    </div>
  );
}
