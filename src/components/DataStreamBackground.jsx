/**
 * Neural Data Stream (Matrix 2.0) – "High-Throughput Engineering"
 * Thin glowing horizontal/vertical lines (data in motion) + blurred particles
 * like data packets through fiber-optic cable. Occasional glitch for AI feel.
 */
import { useRef, useEffect, useState } from 'react';

const CYAN = 'rgba(34, 211, 238,';
const TEAL = 'rgba(20, 184, 166,';
const STREAM_COUNT = 32;
const PARTICLE_COUNT = 55;
const GLITCH_INTERVAL_MIN = 3500;
const GLITCH_INTERVAL_MAX = 7000;
const GLITCH_DURATION = 220;

function createStreams() {
  return Array.from({ length: STREAM_COUNT }, () => ({
    y: Math.random(),
    speed: 0.4 + Math.random() * 1.6,
    phase: Math.random(),
    width: 0.6 + Math.random() * 1.2,
    opacity: 0.2 + Math.random() * 0.45,
    direction: Math.random() > 0.12 ? 1 : -1,
    isVertical: Math.random() > 0.72,
    hue: Math.random() > 0.6 ? 'cyan' : 'teal',
  }));
}

function createParticles() {
  return Array.from({ length: PARTICLE_COUNT }, () => ({
    x: Math.random(),
    y: Math.random(),
    streamIndex: Math.floor(Math.random() * STREAM_COUNT),
    size: 2 + Math.random() * 4,
    speed: 0.5 + Math.random() * 1.8,
    phase: Math.random() * Math.PI * 2,
  }));
}

export default function DataStreamBackground() {
  const canvasRef = useRef(null);
  const streamsRef = useRef(createStreams());
  const particlesRef = useRef(createParticles());
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    let t1;
    const scheduleGlitch = () => {
      const delay =
        GLITCH_INTERVAL_MIN +
        Math.random() * (GLITCH_INTERVAL_MAX - GLITCH_INTERVAL_MIN);
      t1 = setTimeout(() => {
        setGlitch(true);
        setTimeout(() => {
          setGlitch(false);
          scheduleGlitch();
        }, GLITCH_DURATION);
      }, delay);
    };
    scheduleGlitch();
    return () => clearTimeout(t1);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let raf = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      time += 0.016;

      // Base: dark with very subtle gradient (depth)
      const bgGrad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * 0.8);
      bgGrad.addColorStop(0, '#0a0e17');
      bgGrad.addColorStop(0.6, '#080c12');
      bgGrad.addColorStop(1, '#060910');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      const streams = streamsRef.current;
      const particles = particlesRef.current;

      const color = (hue, a) => (hue === 'teal' ? `${TEAL}${a})` : `${CYAN}${a})`);

      // Horizontal and vertical streams – thin glowing lines (data-in-motion)
      streams.forEach((s) => {
        const phase = (s.phase + time * s.speed * s.direction * 0.5) % 1;
        const y0 = s.y * H;

        if (s.isVertical) {
          const vx = (s.y * (W + 300) + phase * (H + 400)) % (W + 400) - 100;
          ctx.beginPath();
          ctx.moveTo(vx, -50);
          ctx.lineTo(vx, H + 50);
          const grad = ctx.createLinearGradient(vx - 25, 0, vx + 25, 0);
          grad.addColorStop(0, color(s.hue, 0));
          grad.addColorStop(0.25, color(s.hue, s.opacity * 0.5));
          grad.addColorStop(0.5, color(s.hue, s.opacity));
          grad.addColorStop(0.75, color(s.hue, s.opacity * 0.5));
          grad.addColorStop(1, color(s.hue, 0));
          ctx.strokeStyle = grad;
          ctx.lineWidth = s.width;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.strokeStyle = color(s.hue, s.opacity * 0.15);
          ctx.lineWidth = s.width * 6;
          ctx.stroke();
        } else {
          const x0 = phase * (W + 400) - 150;
          const x1 = x0 - (W + 500);
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y0);
          const grad = ctx.createLinearGradient(x1, 0, x0 + 300, 0);
          grad.addColorStop(0, color(s.hue, 0));
          grad.addColorStop(0.2, color(s.hue, s.opacity * 0.5));
          grad.addColorStop(0.5, color(s.hue, s.opacity));
          grad.addColorStop(0.8, color(s.hue, s.opacity * 0.5));
          grad.addColorStop(1, color(s.hue, 0));
          ctx.strokeStyle = grad;
          ctx.lineWidth = s.width;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.strokeStyle = color(s.hue, s.opacity * 0.15);
          ctx.lineWidth = s.width * 6;
          ctx.stroke();
        }
      });

      // Blurred glowing particles along streams (data packets)
      particles.forEach((p) => {
        const str = streams[p.streamIndex % streams.length];
        const move = (str.phase + time * str.speed * str.direction * 0.5 + p.phase) % 1;
        let px, py;
        if (str.isVertical) {
          const vx = (str.y * (W + 300) + move * (H + 400)) % (W + 400) - 100;
          px = vx;
          py = move * (H + 100) - 50;
        } else {
          px = (move * (W + 500) - 150) % (W + 500) - 150;
          py = str.y * H;
        }
        const r = p.size * 3;
        const grd = ctx.createRadialGradient(px, py, 0, px, py, r);
        grd.addColorStop(0, color(str.hue, 0.85));
        grd.addColorStop(0.3, color(str.hue, 0.4));
        grd.addColorStop(0.6, color(str.hue, 0.12));
        grd.addColorStop(1, color(str.hue, 0));
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    draw();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none -z-10 transition-[transform,filter,opacity] duration-75"
      style={{
        transform: glitch ? 'translate(-4px, 2px)' : 'translate(0)',
        filter: glitch
          ? 'drop-shadow(4px 0 0 rgba(255,0,128,0.4)) drop-shadow(-4px 0 0 rgba(34,211,238,0.45))'
          : 'none',
      }}
      aria-hidden
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
        style={{ background: 'transparent' }}
      />
      {/* Subtle vignette so content stays readable */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 85% 80% at 50% 50%, transparent 45%, rgba(10,14,23,0.4) 100%)',
        }}
      />
      {/* Optional: very light film grain for consistency with site */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '180px 180px',
          animation: 'grain 8s steps(10) infinite',
        }}
      />
      {glitch && (
        <div
          className="absolute inset-0 pointer-events-none bg-transparent"
          style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)',
            animation: 'glitch-scan 0.18s linear',
          }}
        />
      )}
    </div>
  );
}
