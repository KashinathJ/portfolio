import { motion } from 'framer-motion';
import { Trophy, Link2, Star } from 'lucide-react';
import { viewportConfig, scrollTransition, slideUpInitial, slideUpInView, staggerDelay } from '../lib/scrollMotion';

const achievements = [
  {
    title: 'Student Partnership Program (SPP)',
    org: 'IIT Roorkee',
    date: 'Jan 2023',
    icon: Trophy,
    borderClass: 'border-l-4 border-l-cyan-400',
    iconClass: 'text-cyan-400',
    iconBg: 'bg-cyan-400/15',
  },
  {
    title: 'Runner-Up – GDCS Ideathon',
    org: 'VJIT',
    date: 'Jan 2022',
    icon: Link2,
    borderClass: 'border-l-4 border-l-violet-400',
    iconClass: 'text-violet-400',
    iconBg: 'bg-violet-400/15',
  },
  {
    title: 'Student Ambassador',
    org: 'Corizo',
    date: '2022',
    icon: Star,
    borderClass: 'border-l-4 border-l-emerald-400',
    iconClass: 'text-emerald-400',
    iconBg: 'bg-emerald-400/15',
  },
];

function AchievementCard({ item, index }) {
  const Icon = item.icon;
  return (
    <motion.div
      initial={slideUpInitial}
      whileInView={slideUpInView}
      viewport={{ ...viewportConfig, margin: '-40px' }}
      transition={{ ...scrollTransition, delay: index * staggerDelay }}
      className={`glass-bento rounded-2xl border border-white/5 ${item.borderClass} p-5 sm:p-6 h-full flex flex-col min-h-[160px] hover:shadow-lg hover:shadow-black/20 transition-all`}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className={`p-2.5 rounded-xl ${item.iconBg} ${item.iconClass} shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="font-semibold text-white leading-tight">{item.title}</h3>
      </div>
      <p className="text-slate-400 text-sm mt-auto">
        {item.org} <span className="text-slate-500">|</span> {item.date}
      </p>
    </motion.div>
  );
}

export default function AchievementsLeadership() {
  return (
    <section id="achievements" className="relative section-wrap">
      <motion.div
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="text-center mb-6"
      >
        <h2 className="section-title">
          Achievements & <span className="text-cyan-400">Leadership</span>
        </h2>
        <div className="section-title-underline mx-auto" />
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
        <AchievementCard item={achievements[0]} index={0} />
        <AchievementCard item={achievements[1]} index={1} />
        <motion.div
          initial={slideUpInitial}
          whileInView={slideUpInView}
          viewport={{ ...viewportConfig, margin: '-40px' }}
          transition={{ ...scrollTransition, delay: 2 * staggerDelay }}
          className="sm:col-span-2 flex justify-center sm:justify-start"
        >
          <div className="w-full sm:max-w-[calc(50%-0.625rem)]">
            <AchievementCard item={achievements[2]} index={2} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
