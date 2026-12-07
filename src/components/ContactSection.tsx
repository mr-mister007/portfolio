import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('hello@aravindmv.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="w-full scroll-mt-24">
      <motion.div
        className="bento-card py-14 sm:py-16 px-6 sm:px-10 text-center flex flex-col items-center justify-center"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.45 }}
      >
        <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3">
          Ready to collaborate?
        </h2>

        <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto leading-relaxed mb-7">
          I specialize in scalable cloud infrastructure, distributed backends, and production AI workflows. Open to new challenges.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="mailto:hello@aravindmv.com"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#050505] px-5 py-2.5 text-xs sm:text-sm font-semibold hover:bg-zinc-200 transition-colors no-underline shadow-sm"
          >
            <span>Start a Conversation</span>
            <Mail className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#18181b] border border-white/[0.08] text-zinc-300 hover:text-white hover:border-white/20 px-4 py-2.5 text-xs font-mono transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#4ade80]" />
                <span className="text-[#4ade80]">Copied hello@aravindmv.com</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-zinc-400" />
                <span>hello@aravindmv.com</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
