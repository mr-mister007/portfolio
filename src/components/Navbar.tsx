import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import Monogram from './Monogram';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { num: '01', label: 'Work', href: '#work' },
  { num: '02', label: 'Capabilities', href: '#services' },
  { num: '03', label: 'About', href: '#about' },
  { num: '04', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenPalette }) => {
  const { theme, toggleTheme, accent, cycleAccent } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const accentColorMap: Record<string, string> = {
    blue: theme === 'light' ? '#0284C7' : '#00e5ff',
    lime: theme === 'light' ? '#059669' : '#10b981',
    orange: theme === 'light' ? '#D94E28' : '#ff6b4a',
  };

  // When over the full-bleed dark video at the top of the page, keep navbar text light for contrast
  const overHero = !scrolled;

  return (
    <>
      <header
        style={
          scrolled
            ? { backgroundColor: 'var(--header-bg)' }
            : undefined
        }
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-md border-b border-[var(--border)] py-3 shadow-sm'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand with Monogram */}
          <a
            href="/"
            className={`flex items-center gap-3 group no-underline select-none transition-colors ${
              overHero ? 'text-[#F5F4F0]' : 'text-[var(--ink)]'
            }`}
            aria-label="Aravind — Home"
          >
            <div className="w-8 h-6 flex items-center justify-center transition-transform group-hover:scale-105">
              <Monogram className="w-full h-full" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-sans font-semibold text-sm tracking-tight leading-none">
                Aravind MV
              </span>
              <span
                className={`font-mono text-[10px] tracking-wider uppercase hidden sm:inline mt-0.5 ${
                  overHero ? 'text-white/70' : 'text-[var(--ink-muted)]'
                }`}
              >
                / Software &amp; DevOps
              </span>
            </div>
          </a>

          {/* Desktop Numbered Nav Links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`group flex items-center gap-1.5 text-xs transition-colors no-underline font-medium ${
                  overHero
                    ? 'text-white/80 hover:text-white'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                <span
                  className={`font-mono text-[10px] transition-colors ${
                    overHero
                      ? 'text-white/50 group-hover:text-[var(--accent)]'
                      : 'text-[var(--ink-muted)] group-hover:text-[var(--accent)]'
                  }`}
                >
                  {item.num}
                </span>
                <span className="font-sans tracking-tight">{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Toolbar Tools */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full border transition-colors cursor-pointer ${
                overHero
                  ? 'border-white/25 bg-black/25 backdrop-blur-sm text-[#F5F4F0] hover:border-white/50'
                  : 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink)] hover:border-[var(--control-line)]'
              }`}
              aria-label="Toggle theme"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            {/* Accent Swatch Cycler */}
            <button
              onClick={cycleAccent}
              className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full border transition-colors cursor-pointer ${
                overHero
                  ? 'border-white/25 bg-black/25 backdrop-blur-sm hover:border-white/50'
                  : 'border-[var(--border)] bg-[var(--surface-subtle)] hover:border-[var(--control-line)]'
              }`}
              aria-label="Change accent colour"
              title={`Cycle Accent color (Current: ${accent})`}
            >
              <span
                className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full transition-all"
                style={{ backgroundColor: accentColorMap[accent] || '#00e5ff' }}
              />
            </button>

            {/* Command Palette KBD Tool */}
            <button
              onClick={onOpenPalette}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 h-8 sm:h-9 rounded-full border text-xs font-mono transition-colors cursor-pointer ${
                overHero
                  ? 'border-white/25 bg-black/25 backdrop-blur-sm text-white/90 hover:text-white hover:border-white/50'
                  : 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--control-line)]'
              }`}
              aria-label="Open command palette"
              title="Command Palette (⌘K)"
            >
              <span className="text-[10px] font-bold">⌘K</span>
            </button>

            {/* Header CTA Button */}
            <a
              href="#contact"
              className={`hidden lg:inline-flex group items-center gap-2 rounded-full py-1 pl-4 pr-1 text-xs font-semibold transition-all hover:opacity-90 no-underline shadow-sm ${
                overHero
                  ? 'bg-[#F5F4F0] text-[#14171A]'
                  : 'bg-[var(--ink)] text-[var(--bg)]'
              }`}
            >
              <span>Let&apos;s talk</span>
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform group-hover:scale-105 ${
                  overHero ? 'bg-[#14171A] text-[#F5F4F0]' : 'bg-[var(--bg)] text-[var(--ink)]'
                }`}
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`md:hidden w-8 h-8 flex items-center justify-center rounded-full border transition-colors ${
                overHero
                  ? 'border-white/25 bg-black/25 backdrop-blur-sm text-[#F5F4F0]'
                  : 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink)]'
              }`}
              aria-label="Open Menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            style={{ backgroundColor: 'var(--bg)' }}
            className="fixed inset-0 z-30 md:hidden pt-24 px-6 flex flex-col justify-between pb-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="space-y-6">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)] block mb-4">
                [ Navigation ]
              </span>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3 border-b border-[var(--border)] text-lg font-sans font-medium text-[var(--ink)] no-underline"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[var(--accent)]">{item.num}</span>
                </a>
              ))}
              <div className="pt-4">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPalette();
                  }}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] text-sm font-mono text-[var(--ink)]"
                >
                  <span>Open Command Palette</span>
                  <span className="text-xs px-2 py-0.5 rounded bg-[var(--ink)] text-[var(--bg)] font-bold">⌘K</span>
                </button>
              </div>
            </div>

            <div className="pt-8">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="w-full group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ink)] py-3 text-sm font-semibold text-[var(--bg)] transition-all hover:opacity-90 no-underline shadow-lg"
              >
                <span>Let&apos;s talk</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--bg)]">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink)]" />
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
