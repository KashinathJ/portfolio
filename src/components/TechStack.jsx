import { motion } from 'framer-motion';
import {
  Cpu,
  Brain,
  Sparkles,
  Code2,
  Cloud,
  Database,
} from 'lucide-react';
import { viewportConfig, scrollTransition, slideUpInitial, slideUpInView, staggerDelay } from '../lib/scrollMotion';

const bento = [
  {
    title: 'Machine Learning',
    icon: Cpu,
    items: ['MLflow (tracking & registry)', 'Model deployment', 'CI/CD for production ML'],
  },
  {
    title: 'Deep Learning & NLP',
    icon: Brain,
    items: ['TensorFlow', 'Transformers', 'Hugging Face'],
  },
  {
    title: 'GenAI Frameworks',
    icon: Sparkles,
    items: ['LangChain (chains, retrievers, tools)', 'RAG-based inference workflows'],
  },
  {
    title: 'Programming',
    icon: Code2,
    items: ['Python', 'C', 'C++', 'Java'],
  },
  {
    title: 'Cloud Platforms',
    icon: Cloud,
    items: [
      'Azure: ADLS Gen2, Data Factory, Key Vault, IAM/RBAC, Functions',
      'AWS: SageMaker, Lambda, S3, Glue, EC2',
    ],
  },
  {
    title: 'Big Data / Compute',
    icon: Database,
    items: ['PySpark', 'SQL', 'CUDA', 'PyCUDA (GPU acceleration)'],
  },
];

function BentoCard({ item, index }) {
  const Icon = item.icon;
  return (
    <motion.div
      initial={slideUpInitial}
      whileInView={slideUpInView}
      viewport={{ ...viewportConfig, margin: '-50px' }}
      transition={{ ...scrollTransition, delay: index * staggerDelay }}
      className="glass rounded-2xl border border-white/5 p-5 sm:p-6 h-full min-h-[220px] flex flex-col hover:border-cyan-400/20 transition-colors"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-cyan-400/10 text-cyan-400 shrink-0">
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="font-semibold text-white">{item.title}</h3>
      </div>
      <ul className="space-y-2 text-slate-400 text-sm flex-1">
        {item.items.map((line, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="text-cyan-400/70 mt-0.5 shrink-0">•</span>
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function TechStack() {
  return (
    <section id="tech" className="relative section-wrap">
      <motion.h2
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="section-title"
      >
        Tech Stack <span className="text-cyan-400">Dashboard</span>
      </motion.h2>
      <motion.p
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="section-subtitle"
      >
        Tools and platforms I use to build production AI systems.
      </motion.p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-fr">
        {bento.map((item, i) => (
          <BentoCard key={item.title} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
