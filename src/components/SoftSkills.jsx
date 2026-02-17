import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { viewportConfig, scrollTransition, slideUpInitial, slideUpInView } from '../lib/scrollMotion';
import {
  Users,
  RefreshCw,
  Lightbulb,
  MessageCircle,
  Target,
  Clock,
  Brain,
  Zap,
} from 'lucide-react';

const skills = [
  { name: 'Teamwork', icon: Users, value: 95 },
  { name: 'Adaptability', icon: RefreshCw, value: 90 },
  { name: 'Problem Solving', icon: Lightbulb, value: 92 },
  { name: 'Communication', icon: MessageCircle, value: 88 },
  { name: 'Leadership', icon: Target, value: 85 },
  { name: 'Time Management', icon: Clock, value: 90 },
  { name: 'Critical Thinking', icon: Brain, value: 91 },
  { name: 'Quick Learning', icon: Zap, value: 93 },
];

function Bar({ label, value, icon: Icon, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div ref={ref} className="mb-5">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2 text-slate-300 text-sm">
          <Icon className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="font-medium">{label}</span>
        </div>
        <span className="text-cyan-400 text-xs font-medium">{value}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-cyan-400"
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>
    </motion.div>
  );
}

export default function SoftSkills() {
  return (
    <section className="relative section-wrap narrow">
      <motion.h2
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="section-title text-2xl sm:text-3xl"
      >
        Soft <span className="text-cyan-400">Skills</span>
      </motion.h2>
      <motion.p
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="section-subtitle"
      >
        Interpersonal strengths that drive collaboration and delivery.
      </motion.p>
      <motion.div
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="glass rounded-2xl border border-white/5 p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            {skills.slice(0, 4).map((s, i) => (
              <Bar key={s.name} label={s.name} value={s.value} icon={s.icon} index={i} />
            ))}
          </div>
          <div>
            {skills.slice(4, 8).map((s, i) => (
              <Bar key={s.name} label={s.name} value={s.value} icon={s.icon} index={i + 4} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
