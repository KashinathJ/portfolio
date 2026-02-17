import { motion } from 'framer-motion';
import { ExternalLink, Github, FileText } from 'lucide-react';
import { viewportConfig, scrollTransition, slideUpInitial, slideUpInView, staggerDelay } from '../lib/scrollMotion';

const projects = [
  {
    title: 'Intelligent Invoice Automation Platform',
    description:
      'Azure Databricks & GenAI project automating invoice generation using Azure OpenAI and RAG pipelines; integrated MLflow and CI/CD.',
    period: 'Aug 2025 – Present',
    tags: ['Azure Databricks', 'GenAI', 'RAG', 'MLflow', 'CI/CD'],
    featured: true,
    liveUrl: null,
    sourceUrl: '#',
  },
  {
    title: 'Drone-based Hyperspectral Imaging',
    description:
      'Developed a system using DenseNet-201 for early disease detection in rice crops. Published in IRJMETS.',
    period: 'Mar 2023 – Apr 2024',
    tags: ['DenseNet-201', 'Hyperspectral', 'Computer Vision'],
    featured: true,
    irjmets: 'IRJMETS60100089134',
    liveUrl: null,
    sourceUrl: '#',
  },
  {
    title: 'Age and Gender Detection',
    description:
      'Computer vision model using OpenCV and TensorFlow for real-time demographic analysis.',
    period: 'May 2022 – Nov 2022',
    tags: ['OpenCV', 'TensorFlow', 'Computer Vision'],
    featured: false,
    liveUrl: null,
    sourceUrl: '#',
  },
];

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={slideUpInitial}
      whileInView={slideUpInView}
      viewport={{ ...viewportConfig, margin: '-40px' }}
      transition={{ ...scrollTransition, delay: index * staggerDelay }}
      className={`glass-bento rounded-2xl flex flex-col min-h-[320px] p-5 sm:p-6 ${
        project.featured ? 'border-cyan-400/10' : ''
      }`}
    >
      {/* Header: title + period in a proper row */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3 pb-3 border-b border-white/5">
        <h3 className="text-base font-semibold text-white leading-tight">{project.title}</h3>
        <span className="text-slate-500 text-xs sm:shrink-0">{project.period}</span>
      </div>
      {/* Body: description */}
      <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>
      {/* IRJMETS badge when present */}
      {project.irjmets && (
        <div className="flex items-center gap-2 mb-4 px-3 py-2 rounded-lg bg-cyan-400/10 border border-cyan-400/20">
          <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="text-cyan-400/90 text-xs">
            IRJMETS: <strong>{project.irjmets}</strong>
          </span>
        </div>
      )}
      {/* Tags row */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-md bg-white/5 text-slate-400 text-xs"
          >
            {tag}
          </span>
        ))}
      </div>
      {/* Actions row - aligned at bottom */}
      <div className="flex gap-3 mt-auto pt-2 border-t border-white/5">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg glass text-xs font-medium text-cyan-400 hover:border-cyan-400/40"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Live Demo
          </a>
        )}
        <a
          href={project.sourceUrl}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg glass text-xs font-medium text-slate-300 hover:border-cyan-400/40 hover:text-cyan-400"
        >
          <Github className="w-3.5 h-3.5" />
          Source Code
        </a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative section-wrap">
      <motion.h2
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="section-title"
      >
        Featured <span className="text-cyan-400">Projects</span>
      </motion.h2>
      <motion.p
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="section-subtitle"
      >
        Proper portfolio highlights with clear structure—Live Demo and Source Code for each project.
      </motion.p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
