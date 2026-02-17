import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin } from 'lucide-react';
import { viewportConfig, scrollTransition, slideUpInitial, slideUpInView } from '../lib/scrollMotion';

const contact = [
  { icon: Mail, label: 'Email', value: 'kashinathjada@gmail.com', href: 'mailto:kashinathjada@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 9182247438', href: 'tel:+919182247438' },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'in/kashinathj',
    href: 'https://www.linkedin.com/in/kashinathj/',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative section-wrap narrow">
      <div className="text-center">
        <motion.h2
          initial={slideUpInitial}
          whileInView={slideUpInView}
          viewport={viewportConfig}
          transition={scrollTransition}
          className="section-title"
        >
          Get in <span className="text-cyan-400">Touch</span>
        </motion.h2>
        <motion.p
          initial={slideUpInitial}
          whileInView={slideUpInView}
          viewport={viewportConfig}
          transition={scrollTransition}
          className="section-subtitle mx-auto"
        >
          Open to collaborations and opportunities.
        </motion.p>
        <motion.div
          initial={slideUpInitial}
          whileInView={slideUpInView}
          viewport={viewportConfig}
          transition={scrollTransition}
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto items-stretch"
        >
          {contact.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="glass rounded-2xl border border-white/5 p-6 hover:border-cyan-400/30 hover:shadow-[0_0_20px_rgba(34,211,238,0.1)] transition-all text-center flex flex-col items-center justify-center min-h-[140px]"
            >
              <Icon className="w-7 h-7 text-cyan-400 mx-auto mb-2" />
              <p className="text-slate-500 text-xs mb-1">{label}</p>
              <p className="text-white font-medium text-sm break-all">{value}</p>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
