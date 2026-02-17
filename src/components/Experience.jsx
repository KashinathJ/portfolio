import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Calendar } from 'lucide-react';
import { viewportConfig, scrollTransition, slideUpInitial, slideUpInView, slideLeftInitial, slideLeftInView, staggerDelay } from '../lib/scrollMotion';

const experiences = [
  {
    role: 'Healthcare AI Engineer - AI & Automation',
    company: 'Reventics',
    period: 'July 2024 – Oct 2025',
    location: 'Hyderabad',
    points: [
      'Designed production-grade data pipelines on Azure Databricks for BCBS member and policy datasets.',
      'Reduced end-to-end processing latency using PySpark and advanced SQL.',
      'Standardized complex healthcare attributes to enable real-time analytical reporting for prior authorization.',
      'Optimized compute-intensive workloads using GPU acceleration (CUDA/PyCUDA).',
      'Ensured HIPAA/HITECH compliance and secure FHIR-based data exchange.',
      'Collaborated on decision-support systems supporting LLM, embedding, and RAG workflows.',
    ],
    featured: true,
  },
  {
    role: 'Machine Learning Intern',
    company: 'Rinex Tech Solutions',
    period: 'Internship',
    location: null,
    points: [
      'Built end-to-end ML models using Python, Pandas, and scikit-learn for classification and regression tasks.',
      'Performed exploratory data analysis, data cleaning, and feature engineering to improve model accuracy.',
      'Created data visualizations and dashboards to communicate insights to stakeholders.',
    ],
    featured: false,
  },
  {
    role: 'Web Development Intern',
    company: 'Nuevera Infotech',
    period: 'Internship',
    location: null,
    points: [
      'Developed responsive, accessible webpages with HTML5 and CSS3 ensuring cross-browser and device compatibility.',
      'Collaborated with the design team to implement UI mockups and maintain consistent branding.',
      'Fixed bugs and improved page load performance for better user experience.',
    ],
    featured: false,
  },
];

const HIGHLIGHT_TERMS = ['Azure Databricks', 'GPU acceleration'];
function highlightReventics(text) {
  const parts = text.split(new RegExp(`(${HIGHLIGHT_TERMS.join('|')})`, 'gi'));
  return parts.map((part, i) =>
    HIGHLIGHT_TERMS.some((t) => t.toLowerCase() === part.toLowerCase()) ? (
      <span key={i} className="text-cyan-400 font-medium">{part}</span>
    ) : (
      part
    )
  );
}

export default function Experience() {
  const sectionRef = useRef(null);
  const reventicsRef = useRef(null);

  // When Reventics card is near center of viewport, apply magnetic "focus" (scale + glow)
  const reventicsProgress = useScroll({
    target: reventicsRef,
    offset: ['start 0.6', 'center 0.5', 'end 0.4'],
  }).scrollYProgress;

  const reventicsScale = useTransform(reventicsProgress, [0, 0.35, 0.65, 1], [0.98, 1.02, 1.02, 0.98]);
  const reventicsGlow = useTransform(
    reventicsProgress,
    [0, 0.3, 0.5, 0.7, 1],
    [0, 0.15, 0.35, 0.15, 0]
  );
  const reventicsBoxShadow = useTransform(
    reventicsGlow,
    (v) => `0 0 ${40 + v * 50}px rgba(34,211,238,${0.08 + v * 0.12})`
  );
  const reventicsBorderColor = useTransform(
    reventicsGlow,
    (v) => `rgba(34, 211, 238, ${0.2 + v * 0.25})`
  );

  return (
    <section id="experience" ref={sectionRef} className="relative section-wrap narrow">
      <motion.h2
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="section-title"
      >
        Professional <span className="text-cyan-400">Experience</span>
      </motion.h2>
      <motion.p
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="section-subtitle"
      >
        Timeline of roles and impact.
      </motion.p>

      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/50 via-cyan-400/30 to-transparent" />
        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role + exp.company}
              ref={exp.featured ? reventicsRef : null}
              initial={slideLeftInitial}
              whileInView={slideLeftInView}
              viewport={{ ...viewportConfig, margin: '-40px' }}
              transition={{ ...scrollTransition, delay: i * staggerDelay }}
              style={exp.featured ? { scale: reventicsScale, boxShadow: reventicsBoxShadow } : undefined}
              className="relative pl-16"
            >
              <div className="absolute left-2 top-2 w-4 h-4 rounded-full bg-cyan-400 border-4 border-[#020617] shadow-[0_0_12px_rgba(34,211,238,0.5)]" />
              <motion.div
                className={`glass rounded-2xl border p-5 sm:p-6 ${exp.featured ? '' : 'border-white/5'}`}
                style={exp.featured ? { borderColor: reventicsBorderColor } : undefined}
              >
                <div className="flex flex-wrap items-center gap-2 text-cyan-400 text-sm mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>{exp.period}</span>
                  {exp.location && (
                    <>
                      <span className="text-slate-500">|</span>
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </>
                  )}
                </div>
                <h3 className="text-xl font-semibold text-white mb-1">{exp.role}</h3>
                <p className="text-slate-400 font-medium mb-4">{exp.company}</p>
                <ul className="space-y-2 text-slate-400 text-sm">
                  {exp.points.map((point, j) => (
                    <li key={j} className="flex gap-2">
                      <span className="text-cyan-400/70 shrink-0">•</span>
                      {exp.featured ? highlightReventics(point) : point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
