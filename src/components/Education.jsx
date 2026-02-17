import { motion } from 'framer-motion';
import { Trophy, Languages } from 'lucide-react';
import { viewportConfig, scrollTransition, slideUpInitial, slideUpInView, staggerDelay } from '../lib/scrollMotion';

const education = [
  {
    degree: 'B.Tech in Artificial Intelligence',
    institution: 'Vidya Jyothi Institute of Technology',
    period: '2020 – 2024',
    grade: 'CGPA: 8.8/10',
    highlight: true,
    details: [
      'Relevant coursework: Machine Learning, Deep Learning, NLP, Computer Vision, Data Structures, Cloud Computing.',
      'Final-year project: Drone-based Hyperspectral Imaging for disease detection in rice crops (published in IRJMETS).',
      'Active in technical clubs and coding events; consistently ranked among top performers in core AI/ML courses.',
      'Strong academic record with distinction in practical labs and project-based assessments.',
    ],
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'Sri Chaitanya Junior College',
    period: '2018 – 2020',
    grade: '94%',
    highlight: false,
    details: [
      'Mathematics, Physics, Chemistry. State board with emphasis on problem-solving and analytical skills.',
      'Strong foundation in mathematics and sciences that paved the way for engineering and data science.',
      'Active participation in science exhibitions and competitive exams.',
      'Consistently high scores in mathematics and physics, demonstrating strong quantitative aptitude.',
    ],
  },
  {
    degree: 'Secondary School (ICSE)',
    institution: 'Sri Sai Public School',
    period: 'Until 2018',
    grade: '85%',
    highlight: false,
    details: [
      'ICSE board. Core subjects with focus on science and mathematics from an early stage.',
      'Developed a keen interest in logical reasoning and computational thinking during school years.',
      'Participated in inter-school quizzes and science fairs, building a foundation for technical pursuits.',
      'Balanced academics with extracurricular activities, building discipline and time management.',
    ],
  },
];

const honors = [
  'Student Partnership Program at IIT Roorkee',
  'Runner-Up in GDCS Ideathon',
  'Published research: Drone-based Hyperspectral Imaging (IRJMETS)',
  'Microsoft Certified: Azure AI Engineer Associate',
  'Oracle Cloud Infrastructure 2025 AI Foundations',
  'Participated in hackathons and technical workshops',
];

const languages = ['English', 'Telugu', 'Hindi'];

export default function Education() {
  return (
    <section id="education" className="relative section-wrap narrow">
      <motion.h2
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="section-title"
      >
        Education & <span className="text-cyan-400">Achievements</span>
      </motion.h2>
      <motion.p
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="section-subtitle"
      >
        Foundation and recognitions.
      </motion.p>

      <div className="space-y-5 mb-8">
        {education.map((edu, i) => (
          <motion.div
            key={edu.degree}
            initial={slideUpInitial}
            whileInView={slideUpInView}
            viewport={viewportConfig}
            transition={{ ...scrollTransition, delay: i * staggerDelay }}
            className={`glass rounded-2xl border p-5 sm:p-6 ${edu.highlight ? 'border-cyan-400/20' : 'border-white/5'}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div>
                <h3 className="text-lg font-semibold text-white">{edu.degree}</h3>
                <p className="text-slate-400 text-sm">{edu.institution}</p>
              </div>
              <div className="text-right shrink-0">
                {edu.period && <p className="text-slate-500 text-xs">{edu.period}</p>}
                <p className="text-cyan-400 font-medium">{edu.grade}</p>
              </div>
            </div>
            {edu.details && (
              <ul className="space-y-1.5 text-slate-400 text-sm border-t border-white/5 pt-3 mt-3">
                {edu.details.map((d, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="text-cyan-400/70 shrink-0">•</span>
                    {d}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="glass rounded-2xl border border-white/5 p-5 sm:p-6 mb-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="w-5 h-5 text-cyan-400" />
          <h3 className="font-semibold text-white">Honors & Recognitions</h3>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-400 text-sm">
          {honors.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="text-cyan-400/70 shrink-0">•</span>
              {h}
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="glass rounded-2xl border border-white/5 p-5 sm:p-6"
      >
        <div className="flex items-center gap-3 mb-3">
          <Languages className="w-5 h-5 text-cyan-400" />
          <h3 className="font-semibold text-white">Languages</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {languages.map((lang) => (
            <span key={lang} className="px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 text-sm">
              {lang}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
