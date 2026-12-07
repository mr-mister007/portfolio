import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, ArrowUpRight } from 'lucide-react';

const CORE_STACK = [
  { name: 'Python', highlight: true },
  { name: 'Kubernetes', highlight: true },
  { name: 'FastAPI', highlight: false },
  { name: 'Terraform', highlight: false },
  { name: 'Docker', highlight: false },
  { name: 'LangChain', highlight: false },
  { name: 'AWS · Azure', highlight: false },
];

export const HeroSection: React.FC = () => {
  return (
    <section id="about" className="w-full scroll-mt-24 pt-4 sm:pt-6">
      {/* Row 1: Main Intro Card + Monogram Role Card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
        {/* Left Main Card */}
        <motion.div
          className="md:col-span-8 bento-card p-7 sm:p-10 flex flex-col justify-between"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div>
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22c55e]/10 border border-[#22c55e]/25 text-[#4ade80] text-[11px] font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse" />
              <span>Available for projects</span>
            </div>

            {/* Bold 3-Line Uppercase Display Title */}
            <h1 className="text-4xl sm:text-5xl md:text-[3.4rem] font-extrabold tracking-tight leading-[0.98] uppercase mb-6 select-none">
              <span className="block text-white">SYSTEMS</span>
              <span className="block text-zinc-500">DRIVEN</span>
              <span className="block text-white">SOLUTIONS</span>
            </h1>
          </div>

          {/* Concise Bio */}
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-md">
            Hi, I&apos;m <span className="text-white font-semibold">Aravind MV</span>. I architect scalable cloud platforms, distributed backends, and production AI workflows across AWS, Azure, and GCP.
          </p>
        </motion.div>

        {/* Right Monogram / Role Card */}
        <motion.div
          className="md:col-span-4 bento-card p-7 sm:p-8 flex flex-col items-center justify-between text-center min-h-[250px] sm:min-h-[280px]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06 }}
        >
          <div className="flex-1 flex items-center justify-center py-2">
            <span className="text-[7rem] sm:text-[8.25rem] font-extrabold leading-none tracking-tighter bg-gradient-to-b from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent select-none">
              A
            </span>
          </div>

          <div className="pt-4 border-t border-white/[0.06] w-full">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 block mb-1">
              ROLE
            </span>
            <a
              href="#work"
              className="text-xs sm:text-sm font-semibold text-white hover:text-[#4ade80] transition-colors inline-flex items-center gap-1 no-underline"
            >
              <span>Systems &amp; AI Engineer</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#4ade80]" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Row 2: Social Links + Core Stack Pill Card */}
      <div className="grid grid-cols-2 md:grid-cols-12 gap-3.5 mt-3.5">
        {/* LinkedIn */}
        <motion.a
          href="https://linkedin.com/in/aravindmv03"
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-1 md:col-span-3 bento-card bento-card--interactive p-5 flex flex-col items-center justify-center gap-2 no-underline group min-h-[96px]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Linkedin className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
          <span className="text-xs font-medium text-zinc-200 group-hover:text-white transition-colors">
            LinkedIn
          </span>
        </motion.a>

        {/* GitHub */}
        <motion.a
          href="https://github.com/mr-mister007"
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-1 md:col-span-3 bento-card bento-card--interactive p-5 flex flex-col items-center justify-center gap-2 no-underline group min-h-[96px]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.14 }}
        >
          <Github className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
          <span className="text-xs font-medium text-zinc-200 group-hover:text-white transition-colors">
            GitHub
          </span>
        </motion.a>

        {/* Core Stack */}
        <motion.div
          className="col-span-2 md:col-span-6 bento-card p-5 flex flex-col items-center justify-center text-center min-h-[96px]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.18 }}
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 block mb-3">
            CORE STACK
          </span>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {CORE_STACK.map((item) => (
              <span
                key={item.name}
                className={
                  item.highlight
                    ? 'px-2.5 py-1 rounded-md bg-[#22c55e] text-[#050505] font-semibold text-[11px] leading-none'
                    : 'px-2.5 py-1 rounded-md bg-[#161618] border border-white/[0.08] text-zinc-300 font-medium text-[11px] leading-none'
                }
              >
                {item.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
