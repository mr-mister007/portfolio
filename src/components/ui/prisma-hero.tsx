import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import React, { useRef, useState } from "react";

/* ---------------- WordsPullUp ---------------- */
export interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  style?: React.CSSProperties;
}

export const WordsPullUp = ({ text, className = "", showAsterisk = false, style }: WordsPullUpProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(" ");

  return (
    <div ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <motion.span
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block relative"
            style={{ marginRight: isLast ? 0 : "0.25em" }}
          >
            {word}
            {showAsterisk && isLast && (
              <span className="inline-block relative -top-[0.35em] ml-1 text-[0.42em] select-none leading-none font-mono text-[var(--accent)]">*</span>
            )}
          </motion.span>
        );
      })}
    </div>
  );
};

/* ---------------- WordsPullUpMultiStyle ---------------- */
export interface Segment {
  text: string;
  className?: string;
}

export interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  className?: string;
  style?: React.CSSProperties;
}

export const WordsPullUpMultiStyle = ({ segments, className = "", style }: WordsPullUpMultiStyleProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const words: { word: string; className?: string }[] = [];
  segments.forEach((seg) => {
    seg.text.split(" ").forEach((w) => {
      if (w) words.push({ word: w, className: seg.className });
    });
  });

  return (
    <div ref={ref} className={`inline-flex flex-wrap justify-center ${className}`} style={style}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={`inline-block ${w.className ?? ""}`}
          style={{ marginRight: "0.25em" }}
        >
          {w.word}
        </motion.span>
      ))}
    </div>
  );
};

/* ---------------- Hero ---------------- */
export interface NavItem {
  label: string;
  href: string;
}

export interface PrismaHeroProps {
  word?: string;
  subtitle?: string;
  videoSrc?: string;
  posterSrc?: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  navItems?: (string | NavItem)[];
  topBadge?: React.ReactNode;
  footnote?: string;
  className?: string;
}

const PrismaHero = ({
  word = "Systems",
  subtitle = "Backend architectures, applied AI engineering, and production cloud deployments — from first prototype to mission-critical scale.",
  videoSrc = "/hero-video.mp4",
  posterSrc = "/hero-poster.jpg",
  ctaText = "Tell me what you're building",
  ctaHref = "#contact",
  secondaryCtaText = "See selected work",
  secondaryCtaHref = "#work",
  topBadge,
  footnote = "* High-concurrency backends, LLM agents, and distributed infra.",
  className = "",
}: PrismaHeroProps) => {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <section
      className={`relative w-full h-[88vh] sm:h-[94vh] min-h-[600px] max-h-[960px] overflow-hidden bg-[#05080d] border-b border-[var(--border)] ${className}`}
    >
      {/* Full-bleed edge-to-edge background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={posterSrc}
        onCanPlay={() => setVideoReady(true)}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
          videoReady ? "opacity-100" : "opacity-90"
        }`}
        src={videoSrc}
      />

      {/* Balanced top & bottom scrims so center of video remains crisp and vivid */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/55 via-black/20 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#05080d]/90 via-[#05080d]/45 to-transparent" />

      {/* Hero content aligned cleanly with editorial max-w-6xl grid */}
      <div className="absolute bottom-0 left-0 right-0 pb-8 sm:pb-12 md:pb-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-12 items-end gap-6 lg:gap-10">
            {/* Monumental Left Title */}
            <div className="col-span-12 lg:col-span-7 xl:col-span-8">
              <h1
                className="font-medium leading-[0.86] tracking-[-0.05em] text-[clamp(3.25rem,14vw,5.25rem)] sm:text-[clamp(4.5rem,12vw,7.25rem)] lg:text-[clamp(5rem,9vw,8rem)] select-none"
                style={{ color: "#F5F4F0" }}
              >
                <WordsPullUp text={word} showAsterisk />
              </h1>
            </div>

            {/* Right Column: Badge, Subtitle, CTAs & Footnote */}
            <div className="col-span-12 lg:col-span-5 xl:col-span-4 flex flex-col gap-3.5 sm:gap-4 pb-1">
              {topBadge && (
                <motion.div
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#F5F4F0]/85 flex items-center gap-2"
                >
                  {topBadge}
                </motion.div>
              )}

              <motion.p
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm md:text-base text-white/85 font-sans max-w-xl lg:max-w-none leading-relaxed"
              >
                {subtitle}
              </motion.p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                <motion.a
                  href={ctaHref}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#F5F4F0] py-1 pl-5 pr-1 text-xs sm:text-sm font-semibold text-[#14171A] transition-all hover:gap-3 hover:bg-white no-underline shadow-lg cursor-pointer"
                >
                  <span>{ctaText}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14171A] transition-transform group-hover:scale-105">
                    <ArrowRight className="h-3.5 w-3.5 text-[#F5F4F0]" />
                  </span>
                </motion.a>

                {secondaryCtaText && secondaryCtaHref && (
                  <motion.a
                    href={secondaryCtaHref}
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/25 bg-black/35 backdrop-blur-sm text-xs sm:text-sm font-mono text-[#F5F4F0] hover:bg-white/15 transition-colors no-underline cursor-pointer"
                  >
                    {secondaryCtaText}
                  </motion.a>
                )}
              </div>

              {footnote && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.6 }}
                  className="text-[11px] font-mono text-white/60 tracking-tight pt-0.5"
                >
                  {footnote}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { PrismaHero };
export default PrismaHero;
