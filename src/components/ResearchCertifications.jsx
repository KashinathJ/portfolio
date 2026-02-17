import { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Award, BookOpen, ExternalLink } from 'lucide-react';
import { viewportConfig, scrollTransition, slideUpInitial, slideUpInView, slideLeftInitial, slideLeftInView, staggerDelay } from '../lib/scrollMotion';

const publication = {
  title: 'Drone-based Hyperspectral Imaging for Disease Detection in Rice Crops',
  index: 'IRJMETS: IRJMETS60100089134',
  paperUrl: 'https://www.irjmets.com/uploadedfiles/paper/issue_1_january_2024/48852/final/fin_irjmets1707121941.pdf',
};

const certifications = [
  'Microsoft Certified: Azure AI Engineer Associate',
  'Oracle Cloud Infrastructure 2025 AI Foundations',
  'Design and Analysis of Algorithms - IIT Bombay',
  'Machine Learning with Python - IBM',
  'C Programming Fundamentals - Cisco Networking Academy',
];

function ResearchCard3D() {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-8, 8]);
  const springConfig = { stiffness: 300, damping: 25 };
  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const relX = (e.clientX - centerX) / (rect.width / 2);
    const relY = (e.clientY - centerY) / (rect.height / 2);
    x.set(Math.max(-1, Math.min(1, relX)));
    y.set(Math.max(-1, Math.min(1, relY)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="perspective-[1000px] mb-8" style={{ transformStyle: 'preserve-3d' }}>
      <motion.div
        ref={cardRef}
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: rotateXSpring,
          rotateY: rotateYSpring,
          transformStyle: 'preserve-3d',
        }}
        className="glass-bento rounded-2xl border border-cyan-400/20 p-6 sm:p-8 overflow-hidden"
      >
      <div className="flex items-center gap-3 mb-4" style={{ transform: 'translateZ(12px)' }}>
        <div className="p-2.5 rounded-xl bg-cyan-400/20 border border-cyan-400/30">
          <BookOpen className="w-6 h-6 text-cyan-400" />
        </div>
        <span className="text-cyan-400 font-semibold uppercase tracking-wider text-sm">Research</span>
      </div>
      <h3 className="text-xl font-semibold text-white mb-3" style={{ transform: 'translateZ(8px)' }}>
        {publication.title}
      </h3>
      <p className="text-cyan-400 font-medium mb-4" style={{ transform: 'translateZ(8px)' }}>
        Indexed in <strong>{publication.index}</strong>
      </p>
      <a
        href={publication.paperUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass border border-cyan-400/30 text-cyan-400 text-sm font-medium hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all"
        style={{ transform: 'translateZ(16px)' }}
      >
        <ExternalLink className="w-4 h-4" />
        Read paper (PDF)
      </a>
      </motion.div>
    </div>
  );
}

export default function ResearchCertifications() {
  return (
    <section id="research" className="relative section-wrap narrow">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title"
      >
        Research & <span className="text-cyan-400">Certifications</span>
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-subtitle"
      >
        Publication and professional credentials.
      </motion.p>

      <ResearchCard3D />

      <motion.div
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="glass rounded-2xl border border-white/5 p-5 sm:p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Award className="w-6 h-6 text-cyan-400" />
          <h3 className="text-lg font-semibold text-white">Certifications</h3>
        </div>
        <ul className="space-y-3">
          {certifications.map((cert, i) => (
            <motion.li
              key={cert}
              initial={slideLeftInitial}
              whileInView={slideLeftInView}
              viewport={viewportConfig}
              transition={{ ...scrollTransition, delay: i * (staggerDelay * 0.6) }}
              className="flex items-center gap-3 text-slate-300"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
              {cert}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
