import { useMemo } from 'react';
import { motion } from 'framer-motion';

const PARTICLE_COUNT = 100;
const NODE_COUNT = 28;

function Particle({ x, y, duration, delay, size = 4 }) {
  return (
    <motion.div
      className="absolute rounded-full bg-cyan-400/40"
      style={{
        width: size,
        height: size,
        left: `${x}%`,
        top: `${y}%`,
        boxShadow: '0 0 10px rgba(34, 211, 238, 0.5)',
      }}
      animate={{
        opacity: [0.2, 0.8, 0.2],
        scale: [1, 1.3, 1],
        x: [0, 12, -8, 0],
        y: [0, -15, 8, 0],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

/* 3D-style floating card/panel */
function FloatingCard({ x, y, rotateY, rotateX, delay, size = 80 }) {
  return (
    <motion.div
      className="absolute"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size * 0.6,
        perspective: '400px',
      }}
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0, 0.08, 0.06],
        rotateY: [0, rotateY, 0],
        rotateX: [0, rotateX, 0],
      }}
      transition={{ duration: 12, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div
        className="w-full h-full rounded-xl border border-cyan-400/20 bg-cyan-400/5 backdrop-blur-sm"
        style={{
          transform: 'rotateY(15deg) rotateX(-8deg)',
          boxShadow: 'inset 0 0 20px rgba(34,211,238,0.05), 0 10px 40px rgba(0,0,0,0.3)',
        }}
      />
    </motion.div>
  );
}

/* 3D-style sphere (gradient circle with highlight) */
function Sphere({ x, y, size, delay }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: 'radial-gradient(circle at 30% 30%, rgba(34,211,238,0.25), rgba(34,211,238,0.05) 40%, transparent 70%)',
        boxShadow: 'inset -5px -5px 15px rgba(0,0,0,0.3), 0 0 30px rgba(34,211,238,0.15)',
      }}
      animate={{
        opacity: [0.1, 0.2, 0.1],
        scale: [1, 1.1, 1],
      }}
      transition={{ duration: 6, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

/* Floating cube face (isometric look) */
function CubeFace({ x, y, delay }) {
  return (
    <motion.div
      className="absolute w-24 h-24 border border-cyan-400/15 rounded-lg bg-gradient-to-br from-cyan-400/10 to-transparent"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: 'rotateY(25deg) rotateX(10deg)',
        boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
      }}
      animate={{
        opacity: [0.06, 0.12, 0.06],
        rotateZ: [0, 5, 0],
      }}
      transition={{ duration: 10, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

function NeuralBackground() {
  const particlePositions = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: 4 + Math.random() * 4,
        delay: Math.random() * 2,
        size: 2 + Math.random() * 3,
      })),
    []
  );
  const nodes = useMemo(
    () =>
      Array.from({ length: NODE_COUNT }, (_, i) => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
      })),
    []
  );
  const floatingCards = useMemo(
    () => [
      { x: 5, y: 15, rotateY: 10, rotateX: -5, delay: 0, size: 100 },
      { x: 75, y: 20, rotateY: -12, rotateX: 8, delay: 2, size: 80 },
      { x: 85, y: 70, rotateY: 8, rotateX: -10, delay: 1, size: 90 },
      { x: 10, y: 75, rotateY: -8, rotateX: 6, delay: 3, size: 70 },
    ],
    []
  );
  const spheres = useMemo(
    () => [
      { x: 20, y: 25, size: 120, delay: 0 },
      { x: 80, y: 60, size: 100, delay: 1.5 },
      { x: 60, y: 85, size: 80, delay: 0.8 },
    ],
    []
  );
  const cubeFaces = useMemo(
    () => [
      { x: 15, y: 55, delay: 0 },
      { x: 70, y: 15, delay: 2 },
      { x: 50, y: 70, delay: 1 },
    ],
    []
  );

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Base gradient mesh */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 20% 20%, rgba(34,211,238,0.12) 0%, transparent 50%),
            radial-gradient(ellipse 60% 80% at 80% 70%, rgba(34,211,238,0.1) 0%, transparent 50%),
            radial-gradient(ellipse 50% 50% at 50% 50%, rgba(34,211,238,0.05) 0%, transparent 60%)
          `,
        }}
      />
      {/* Animated orbs */}
      <motion.div
        className="absolute w-[900px] h-[900px] rounded-full blur-3xl -top-1/2 -left-1/4"
        style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.25) 0%, transparent 55%)' }}
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -40, 30, 0],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-3xl top-1/2 -right-1/4"
        style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.2) 0%, transparent 55%)' }}
        animate={{
          x: [0, -40, 30, 0],
          y: [0, 30, -20, 0],
          opacity: [0.15, 0.28, 0.15],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* 3D elements: floating cards */}
      {floatingCards.map((c, i) => (
        <FloatingCard key={`card-${i}`} {...c} />
      ))}
      {/* 3D-style spheres */}
      {spheres.map((s, i) => (
        <Sphere key={`sphere-${i}`} {...s} />
      ))}
      {/* Cube-style faces */}
      {cubeFaces.map((c, i) => (
        <CubeFace key={`cube-${i}`} {...c} />
      ))}
      {/* Neural connection lines */}
      <svg className="absolute inset-0 w-full h-full opacity-35">
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(34,211,238,0)" />
            <stop offset="50%" stopColor="rgba(34,211,238,0.5)" />
            <stop offset="100%" stopColor="rgba(34,211,238,0)" />
          </linearGradient>
        </defs>
        {nodes.slice(0, 14).map((node, i) =>
          nodes.slice(i + 1, Math.min(i + 3, nodes.length)).map((target, j) => (
            <motion.line
              key={`${i}-${j}`}
              x1={`${node.x}%`}
              y1={`${node.y}%`}
              x2={`${target.x}%`}
              y2={`${target.y}%`}
              stroke="url(#lineGrad)"
              strokeWidth="0.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.4, 0.3] }}
              transition={{ duration: 2, delay: (i + j) * 0.05, repeat: Infinity, repeatType: 'reverse' }}
            />
          ))
        )}
      </svg>
      {/* Particles */}
      <div className="absolute inset-0">
        {particlePositions.map((p, id) => (
          <Particle key={id} {...p} />
        ))}
      </div>
      {/* Perspective grid */}
      <motion.div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(34,211,238,0.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,211,238,0.6) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
        animate={{ opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Vignette for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(0,0,0,0.15) 100%)',
        }}
      />
    </div>
  );
}

export default NeuralBackground;
