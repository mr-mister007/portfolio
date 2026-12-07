import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full pt-8 pb-10 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-zinc-500">
      <span>&copy; {new Date().getFullYear()} Aravind MV</span>
      <span>Systems · AI · Cloud Architecture · Kochi, Kerala</span>
    </footer>
  );
};

export default Footer;
