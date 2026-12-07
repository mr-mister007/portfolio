import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenPalette }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full pt-4 sm:pt-6 pb-2 px-4 sm:px-6 bg-gradient-to-b from-[#050505] via-[#050505]/90 to-transparent">
        <div className="max-w-[960px] mx-auto">
          <div className="rounded-full bg-[#111113]/90 backdrop-blur-md border border-white/[0.08] px-2.5 sm:px-3 py-1.5 flex items-center justify-between shadow-[0_8px_30px_rgba(0,0,0,0.45)]">
            {/* Left Monogram Badge */}
            <a
              href="#top"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#050505] font-extrabold text-xs sm:text-sm flex items-center justify-center shrink-0 hover:scale-105 transition-transform no-underline"
              aria-label="Aravind MV — Top"
            >
              A
            </a>

            {/* Center Nav Links */}
            <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs font-medium text-zinc-400 hover:text-white transition-colors no-underline"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={onOpenPalette}
                type="button"
                className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 hover:text-white transition-colors px-2 py-1 cursor-pointer"
                aria-label="Open quick command palette"
                title="Quick Command Palette (⌘K)"
              >
                <span>⌘K</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-white text-[#050505] px-3.5 sm:px-4 py-1.5 text-xs font-semibold hover:bg-zinc-200 transition-colors no-underline shrink-0"
              >
                Let&apos;s Talk
              </a>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileOpen((prev) => !prev)}
                type="button"
                className="md:hidden w-8 h-8 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                aria-label="Toggle Menu"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-30 md:hidden bg-[#050505]/95 backdrop-blur-lg pt-24 px-6 pb-8 flex flex-col justify-between"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 block mb-4">
                Navigation
              </span>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3.5 border-b border-white/[0.08] text-lg font-medium text-white no-underline hover:text-[#4ade80] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                type="button"
                className="w-full py-3 px-4 rounded-xl border border-white/10 bg-[#101012] text-xs font-mono text-zinc-300 flex items-center justify-between"
              >
                <span>Command Palette</span>
                <span className="px-2 py-0.5 rounded bg-white text-black font-bold">⌘K</span>
              </button>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3 rounded-full bg-white text-black text-sm font-semibold flex items-center justify-center no-underline"
              >
                Let&apos;s Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
