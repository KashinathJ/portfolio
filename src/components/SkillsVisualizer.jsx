import { motion } from 'framer-motion';
import {
  Database,
  Brain,
  Sparkles,
  Code2,
  Cloud,
  Cpu,
} from 'lucide-react';
import { viewportConfig, scrollTransition, slideUpInitial, slideUpInView, staggerDelay } from '../lib/scrollMotion';

/**
 * Skill Visualizer – 6 boxes, ML/AI focus, graphical colors.
 * No MLOps; Technical Skills renamed to Skill Visualizer.
 */
const SKILL_BOXES = [
  {
    title: 'Data & ML',
    icon: Database,
    accent: 'cyan',
    borderClass: 'border-l-4 border-l-cyan-400',
    titleClass: 'text-cyan-400',
    iconBg: 'bg-cyan-400/15',
    iconColor: 'text-cyan-400',
    items: [
      'Machine Learning: NumPy, Pandas, Scikit-learn, TensorFlow, Transformers.',
      'Databases: PostgreSQL, data warehousing concepts.',
      'ETL & pipelines: Azure Data Factory, PySpark workflows.',
    ],
  },
  {
    title: 'Deep Learning & NLP',
    icon: Brain,
    accent: 'violet',
    borderClass: 'border-l-4 border-l-violet-400',
    titleClass: 'text-violet-400',
    iconBg: 'bg-violet-400/15',
    iconColor: 'text-violet-400',
    items: [
      'Deep Learning: TensorFlow, PyTorch, CNNs, RNNs.',
      'NLP: Transformers, Hugging Face, tokenization, embeddings.',
      'Computer Vision: DenseNet, hyperspectral imaging.',
    ],
  },
  {
    title: 'GenAI & RAG',
    icon: Sparkles,
    accent: 'fuchsia',
    borderClass: 'border-l-4 border-l-fuchsia-400',
    titleClass: 'text-fuchsia-400',
    iconBg: 'bg-fuchsia-400/15',
    iconColor: 'text-fuchsia-400',
    items: [
      'LangChain: chains, retrievers, agents, tools.',
      'RAG: retrieval-augmented generation, vector stores.',
      'Azure OpenAI, embedding models, LLM inference.',
    ],
  },
  {
    title: 'Programming & Tools',
    icon: Code2,
    accent: 'emerald',
    borderClass: 'border-l-4 border-l-emerald-400',
    titleClass: 'text-emerald-400',
    iconBg: 'bg-emerald-400/15',
    iconColor: 'text-emerald-400',
    items: [
      'Languages: Python, SQL, C/C++, Java, HTML, CSS.',
      'IDEs & Tools: Jupyter, VS Code, Git, GitHub.',
      'Practices: version control, testing, clean code.',
    ],
  },
  {
    title: 'Cloud & Data Eng',
    icon: Cloud,
    accent: 'blue',
    borderClass: 'border-l-4 border-l-blue-400',
    titleClass: 'text-blue-400',
    iconBg: 'bg-blue-400/15',
    iconColor: 'text-blue-400',
    items: [
      'Azure: Databricks, ADLS Gen2, Key Vault, IAM, Functions.',
      'AWS: SageMaker, Lambda, S3, Glue, EC2, CloudWatch.',
      'Containers: Docker, Kubernetes basics.',
    ],
  },
  {
    title: 'Big Data & Compute',
    icon: Cpu,
    accent: 'amber',
    borderClass: 'border-l-4 border-l-amber-400',
    titleClass: 'text-amber-400',
    iconBg: 'bg-amber-400/15',
    iconColor: 'text-amber-400',
    items: [
      'PySpark: distributed processing, Spark SQL.',
      'GPU: CUDA, PyCUDA for compute-intensive workloads.',
      'SQL: complex queries, optimization.',
    ],
  },
];

function SkillCard({ box, index }) {
  const Icon = box.icon;
  return (
    <motion.div
      initial={slideUpInitial}
      whileInView={slideUpInView}
      viewport={{ ...viewportConfig, margin: '-40px' }}
      transition={{ ...scrollTransition, delay: index * staggerDelay }}
      className={`glass-bento rounded-2xl border border-white/5 ${box.borderClass} p-5 sm:p-6 h-full min-h-[220px] flex flex-col hover:shadow-lg hover:shadow-black/20 transition-all`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2.5 rounded-xl ${box.iconBg} ${box.iconColor} shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>
        <h3 className={`font-semibold ${box.titleClass}`}>{box.title}</h3>
      </div>
      <ul className="space-y-2 text-slate-400 text-sm flex-1">
        {box.items.map((line, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className={`${box.iconColor} mt-0.5 shrink-0 font-mono text-xs`}>&gt;&gt;</span>
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function SkillsVisualizer() {
  return (
    <section id="skills" className="relative section-wrap">
      <motion.div
        initial={slideUpInitial}
        whileInView={slideUpInView}
        viewport={viewportConfig}
        transition={scrollTransition}
        className="text-center mb-6"
      >
        <h2 className="section-title">
          Skill <span className="text-cyan-400">Visualizer</span>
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
        ML, AI, and engineering—tools and concepts I use daily.
      </motion.p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-fr">
        {SKILL_BOXES.map((box, i) => (
          <SkillCard key={box.title} box={box} index={i} />
        ))}
      </div>
    </section>
  );
}
