/**
 * GPU Heatmap theme – "Optimized Performance"
 * Dark background with pulsating amber (hot) and teal (cool) corner glows
 * like a thermal map of a processor. Subtle animated noise (film grain) overlay.
 */
import { motion } from 'framer-motion';

const AMBER = 'rgba(245, 158, 11,';
const TEAL = 'rgba(20, 184, 166,';

export default function GPUHeatmapBackground() {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none -z-10"
      aria-hidden
    >
      {/* Base dark layer */}
      <div className="absolute inset-0 bg-[#0a0e17]" />

      {/* Corner heat glows – thermal map style (pulsating) */}
      <motion.div
        className="absolute w-[85vmax] h-[85vmax] rounded-full blur-[120px] -bottom-[40%] -left-[35%]"
        style={{
          background: `radial-gradient(circle, ${AMBER}0.35) 0%, ${AMBER}0.18) 35%, ${AMBER}0.06) 55%, transparent 70%)`,
        }}
        animate={{
          opacity: [0.7, 1, 0.7],
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[75vmax] h-[75vmax] rounded-full blur-[100px] top-[5%] -right-[30%]"
        style={{
          background: `radial-gradient(circle, ${TEAL}0.32) 0%, ${TEAL}0.16) 40%, ${TEAL}0.05) 60%, transparent 72%)`,
        }}
        animate={{
          opacity: [0.75, 1, 0.75],
          scale: [1, 1.06, 1],
        }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[60vmax] h-[60vmax] rounded-full blur-[90px] -top-[25%] -left-[20%]"
        style={{
          background: `radial-gradient(circle, ${TEAL}0.2) 0%, ${TEAL}0.08) 45%, transparent 65%)`,
        }}
        animate={{
          opacity: [0.6, 0.9, 0.6],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[55vmax] h-[55vmax] rounded-full blur-[80px] bottom-[10%] -right-[15%]"
        style={{
          background: `radial-gradient(circle, ${AMBER}0.22) 0%, ${AMBER}0.1) 40%, transparent 62%)`,
        }}
        animate={{
          opacity: [0.65, 0.95, 0.65],
          scale: [1, 1.04, 1],
        }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle center blend (cool zone) */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 80% 70% at 50% 50%, ${TEAL}0.03) 0%, transparent 55%)`,
        }}
      />

      {/* Animated noise / film grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '180px 180px',
          animation: 'grain 8s steps(10) infinite',
        }}
      />
    </div>
  );
}
