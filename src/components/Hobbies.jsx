import { motion } from 'framer-motion';
import { Camera, BookOpen, FlaskConical, Music2 } from 'lucide-react';
import { viewportConfig, scrollTransition, slideUpInitial, slideUpInView, staggerDelay } from '../lib/scrollMotion';

const hobbies = [
  {
    title: 'Photography',
    description: 'Capturing landscapes and candid moments; exploring composition and light.',
    icon: Camera,
    borderClass: 'border-l-4 border-l-cyan-400',
    iconClass: 'text-cyan-400',
    iconBg: 'bg-cyan-400/15',
  },
  {
    title: 'Research & Reading',
    description: 'Deep dives into ML papers, AI trends, and technical blogs.',
    icon: BookOpen,
    borderClass: 'border-l-4 border-l-violet-400',
    iconClass: 'text-violet-400',
    iconBg: 'bg-violet-400/15',
  },
  {
    title: 'Side Projects & Tinkering',
    description: 'Building small tools, experimenting with new frameworks and APIs.',
    icon: FlaskConical,
    borderClass: 'border-l-4 border-l-emerald-400',
    iconClass: 'text-emerald-400',
    iconBg: 'bg-emerald-400/15',
  },
  {
    title: 'Music & Podcasts',
    description: 'Listening to focus music and tech podcasts while coding.',
    icon: Music2,
    borderClass: 'border-l-4 border-l-amber-400',
    iconClass: 'text-amber-400',
    iconBg: 'bg-amber-400/15',
  },
];

function HobbyCard({ item, index }) {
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
        <h3 className="font-semibold text-white">{item.title}</h3>
      </div>
      <p className="text-slate-400 text-sm leading-relaxed flex-1">{item.description}</p>
    </motion.div>
  );
}

export default function Hobbies() {
  return (
    <section id="hobbies" className="relative section-wrap">
      <motion.div
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="text-center mb-6"
      >
        <h2 className="section-title">
          <span className="text-cyan-400">Hobbies</span> & Interests
        </h2>
        <div className="section-title-underline mx-auto" />
      </motion.div>
      <motion.p
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="section-subtitle text-center mx-auto mb-8"
      >
        What I enjoy outside of building AI systems.
      </motion.p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {hobbies.map((item, i) => (
          <HobbyCard key={item.title} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
