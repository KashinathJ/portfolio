import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Briefcase, GraduationCap, FolderGit2, Code, Award, Mail, Menu, X } from 'lucide-react';

const navItems = [
  { id: 'hero', label: 'Intro', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'skills', label: 'Skills', icon: Code },
  { id: 'research', label: 'Research', icon: Award },
];

export default function NavSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed top-6 right-6 z-50 p-2 rounded-lg glass lg:hidden text-white"
        aria-label="Open menu"
      >
        <Menu className="w-6 h-6" />
      </button>
      <motion.aside
        initial={false}
        animate={{ x: open ? 0 : '-100%' }}
        className="fixed left-0 top-0 h-full w-20 lg:w-24 z-40 flex flex-col items-center py-8 glass-strong border-r border-white/5 lg:translate-x-0"
      >
        <button
          onClick={() => setOpen(false)}
          className="absolute top-6 right-4 p-2 rounded lg:hidden text-slate-400 hover:text-white"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
        <nav className="flex flex-col gap-6 mt-12">
          {navItems.map(({ id, label, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="p-3 rounded-xl text-slate-400 hover:text-cyan-400 hover:bg-white/5 transition-colors"
              title={label}
            >
              <Icon className="w-5 h-5 mx-auto" />
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="mt-auto p-3 rounded-xl text-slate-400 hover:text-cyan-400"
          title="Get in Touch"
        >
          <Mail className="w-5 h-5 mx-auto" />
        </a>
      </motion.aside>
    </>
  );
}
