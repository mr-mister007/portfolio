import React, { useEffect, useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Copy,
  Check,
  ExternalLink,
  Code2,
  Briefcase,
  Terminal,
  User,
  X,
} from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  category: string;
  title: string;
  sub?: string;
  icon: React.ElementType;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollTo = (id: string) => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('hello@aravindmv.com');
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      onClose();
    }, 1200);
  };

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: 'nav-about',
        category: 'Navigation',
        title: 'About & Stack',
        sub: 'Overview, social channels & core technologies',
        icon: User,
        action: () => scrollTo('about'),
      },
      {
        id: 'nav-experience',
        category: 'Navigation',
        title: 'Experience',
        sub: 'Quanhack & AWS credentials',
        icon: Briefcase,
        action: () => scrollTo('experience'),
      },
      {
        id: 'nav-work',
        category: 'Navigation',
        title: 'Selected Work',
        sub: 'AKS, Agentic AI, CI/CD & Observability',
        icon: Code2,
        action: () => scrollTo('work'),
      },
      {
        id: 'nav-contact',
        category: 'Navigation',
        title: 'Contact',
        sub: 'Start a conversation',
        icon: Terminal,
        action: () => scrollTo('contact'),
      },
      {
        id: 'copy-email',
        category: 'Direct Channels',
        title: copied ? 'Copied to Clipboard!' : 'Copy Email Address',
        sub: 'hello@aravindmv.com',
        icon: copied ? Check : Copy,
        action: copyEmail,
      },
      {
        id: 'ext-github',
        category: 'External',
        title: 'Open GitHub Profile',
        sub: '@mr-mister007',
        icon: ExternalLink,
        action: () => {
          window.open('https://github.com/mr-mister007', '_blank');
          onClose();
        },
      },
      {
        id: 'ext-linkedin',
        category: 'External',
        title: 'Open LinkedIn Profile',
        sub: 'in/aravindmv03',
        icon: ExternalLink,
        action: () => {
          window.open('https://linkedin.com/in/aravindmv03', '_blank');
          onClose();
        },
      },
    ],
    [copied]
  );

  const filtered = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        (c.sub && c.sub.toLowerCase().includes(q)) ||
        c.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          setQuery('');
          setSelectedIndex(0);
        }
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const handleNavKeys = (e: React.KeyboardEvent) => {
    if (filtered.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].action();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-28 px-3 sm:px-4">
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="relative w-full max-w-lg bg-[#111113] border border-white/15 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col text-white max-h-[82vh]"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onKeyDown={handleNavKeys}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08] bg-[#0a0a0b]">
              <Search className="w-4 h-4 text-zinc-500 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Jump to section or action..."
                className="w-full bg-transparent text-sm focus:outline-none placeholder:text-zinc-500 text-white"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-md text-zinc-500 hover:text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-zinc-500">
                  No commands match &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((cmd, idx) => {
                  const Icon = cmd.icon;
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      type="button"
                      key={cmd.id}
                      onClick={cmd.action}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-all text-xs cursor-pointer ${
                        isSelected
                          ? 'bg-[#22c55e] text-[#050505]'
                          : 'text-zinc-200 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-1.5 rounded-lg ${
                            isSelected
                              ? 'bg-black/15 text-[#050505]'
                              : 'bg-white/[0.05] border border-white/[0.08] text-zinc-300'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <div className="font-semibold">{cmd.title}</div>
                          {cmd.sub && (
                            <div
                              className={`text-[11px] font-mono ${
                                isSelected ? 'text-black/75' : 'text-zinc-500'
                              }`}
                            >
                              {cmd.sub}
                            </div>
                          )}
                        </div>
                      </div>
                      <span
                        className={`text-[10px] font-mono uppercase tracking-wider ${
                          isSelected ? 'text-black/75 font-semibold' : 'text-zinc-500'
                        }`}
                      >
                        {cmd.category}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 bg-[#0a0a0b] border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>ESC Close</span>
              </div>
              <span className="text-[#4ade80] font-semibold">⌘K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
