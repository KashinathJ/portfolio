import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';
import { Award, Briefcase } from 'lucide-react';
import { viewportConfig, scrollTransition, slideUpInitial, slideUpInView } from '../lib/scrollMotion';

function AnimatedNumber({ from = 0, to, duration = 1.5, decimals = 1 }) {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (v) => v.toFixed(decimals));
  useEffect(() => {
    const controls = animate(count, to, { duration });
    return controls.stop;
  }, [count, to, duration]);
  return <motion.span>{rounded}</motion.span>;
}

export default function StatsBar() {
  const yearsExp = 1.5; // July 2024 – Oct 2025

  return (
    <motion.section
      initial={slideUpInitial}
      whileInView={slideUpInView}
      viewport={viewportConfig}
      transition={scrollTransition}
      className="section-wrap compact"
    >
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="glass rounded-2xl border border-white/5 px-6 py-5 flex items-center gap-4">
          <Award className="w-8 h-8 text-cyan-400 shrink-0" />
          <div>
            <p className="text-slate-500 text-sm">CGPA</p>
            <p className="text-2xl font-bold text-white">
              <AnimatedNumber to={8.8} /> <span className="text-slate-400 text-lg">/ 10</span>
            </p>
          </div>
        </div>
        <div className="glass rounded-2xl border border-white/5 px-6 py-5 flex items-center gap-4">
          <Briefcase className="w-8 h-8 text-cyan-400 shrink-0" />
          <div>
            <p className="text-slate-500 text-sm">Years of Experience</p>
            <p className="text-2xl font-bold text-white">
              <AnimatedNumber to={yearsExp} decimals={1} />+
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
