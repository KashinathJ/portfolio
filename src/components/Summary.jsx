import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { viewportConfig, scrollTransition, slideUpInitial, slideUpInView } from '../lib/scrollMotion';

const summaryText =
  'AI Engineer with hands-on experience in Azure Databricks, PySpark, and Generative AI. I build production-grade data pipelines, optimize ML workflows with MLflow, and deliver secure, scalable solutions—from GPU-accelerated compute to RAG-based decision support. Focused on healthcare AI, cloud-native architecture, and end-to-end ML lifecycle management.';

export default function Summary() {
  return (
    <section className="relative section-wrap compact">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={slideUpInitial}
          whileInView={slideUpInView}
          viewport={{ ...viewportConfig, margin: '-60px' }}
          transition={scrollTransition}
          className="glass rounded-2xl p-6 sm:p-8 border border-white/10"
        >
          <div className="flex items-start gap-4">
            <div className="shrink-0 p-2 rounded-xl bg-cyan-400/10 border border-cyan-400/20">
              <Quote className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white mb-3">Summary</h2>
              <p className="text-slate-300 leading-relaxed">
                {summaryText}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
