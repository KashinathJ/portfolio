import { motion } from 'framer-motion';
import { Github, Linkedin, FileDown, MapPin, Mail, Phone } from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export default function Hero() {
  return (
    <section id="hero" className="relative flex items-center px-6 pt-20 pb-10 lg:pt-24 lg:pb-12">
      <motion.div
        className="max-w-6xl mx-auto w-full relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-14"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Profile image - larger, proportional to content */}
        <motion.div variants={item} className="shrink-0 order-first lg:order-none">
          <div className="relative">
            <motion.div
              className="w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 lg:w-72 lg:h-72 rounded-full overflow-hidden border-2 border-cyan-400/40 shadow-[0_0_40px_rgba(34,211,238,0.25)]"
              whileHover={{ boxShadow: '0 0 50px rgba(34,211,238,0.35)', scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <img src="/profile.png" alt="Kashinath Jada" className="w-full h-full object-cover" />
            </motion.div>
            <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-cyan-400/80 border-2 border-[#0a0e17] shadow-[0_0_8px_rgba(34,211,238,0.6)]" aria-hidden />
          </div>
        </motion.div>

        {/* Greeting + intro + CTAs + contact strip */}
        <div className="text-center lg:text-left flex-1 min-w-0">
          <motion.p
            variants={item}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-cyan-400 mb-2 tracking-tight"
            style={{ textShadow: '0 0 40px rgba(34,211,238,0.4)' }}
          >
            Hello,
          </motion.p>
          <motion.p variants={item} className="text-slate-400 text-sm sm:text-base mb-1">
            I&apos;m
          </motion.p>
          <motion.p
            variants={item}
            className="text-cyan-400 font-medium text-sm sm:text-base uppercase tracking-widest mb-2"
          >
            AI Engineer
          </motion.p>
          <motion.h1
            variants={item}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2"
          >
            Kashinath <span className="text-cyan-400 text-glow">Jada</span>
          </motion.h1>
          <motion.div variants={item} className="flex items-center justify-center lg:justify-start gap-2 text-slate-400 text-sm sm:text-base mb-4">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>Hyderabad, TG</span>
          </motion.div>
          <motion.p
            variants={item}
            className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-5"
          >
            I build production-grade AI pipelines with <span className="text-cyan-400/90">Azure Databricks</span>,{' '}
            <span className="text-cyan-400/90">PySpark</span>, and <span className="text-cyan-400/90">MLflow</span>.
            Experienced in Generative AI, RAG, and healthcare AI.
          </motion.p>
          <motion.div variants={item} className="flex flex-wrap gap-3 justify-center lg:justify-start mb-5">
            <a
              href="https://github.com/KashinathJ"
              target="_blank"
              rel="noopener noreferrer"
              className="glass px-4 py-2 rounded-xl text-white text-sm font-medium inline-flex items-center gap-2 hover:border-cyan-400/50 transition-all"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/kashinathj/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass px-4 py-2 rounded-xl text-white text-sm font-medium inline-flex items-center gap-2 hover:border-cyan-400/50 transition-all"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href="https://drive.google.com/uc?export=download&id=1tC4IOMILgvi6jzKAQgFw2U3K6a2Vhyqs"
              target="_blank"
              rel="noopener noreferrer"
              download="Kashinath_Jada_Resume.pdf"
              className="bg-cyan-500/20 border border-cyan-400/50 px-4 py-2 rounded-xl text-cyan-400 text-sm font-medium inline-flex items-center gap-2 hover:bg-cyan-500/30 transition-all"
            >
              <FileDown className="w-4 h-4" />
              Download CV
            </a>
          </motion.div>
          {/* Contact info strip - part of self intro */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-slate-400 text-sm"
          >
            <a href="mailto:kashinathjada@gmail.com" className="inline-flex items-center gap-2 hover:text-cyan-400 transition-colors">
              <Mail className="w-4 h-4" />
              kashinathjada@gmail.com
            </a>
            <span className="hidden sm:inline text-slate-600">|</span>
            <a href="tel:+919182247438" className="inline-flex items-center gap-2 hover:text-cyan-400 transition-colors">
              <Phone className="w-4 h-4" />
              +91 9182247438
            </a>
            <span className="hidden sm:inline text-slate-600">|</span>
            <a
              href="https://www.linkedin.com/in/kashinathj/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-cyan-400 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
