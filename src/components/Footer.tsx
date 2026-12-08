import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { CLUB_IMAGES, buildWhatsAppUrl } from '../data/clubData';
import type { PageView } from './Header';
import { SafeImage } from './SafeImage';

interface FooterProps {
  activePage: PageView;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateSchedule: () => void;
  onOpenPrivacy: () => void;
}

const SOCIAL_CIRCLES = [
  {
    code: 'IG',
    label: 'Instagram',
    href: 'https://instagram.com',
    img: CLUB_IMAGES.precisionDumbbells,
    offsetClass: 'md:-translate-y-6',
  },
  {
    code: 'FB',
    label: 'Facebook',
    href: 'https://facebook.com',
    img: CLUB_IMAGES.olympicRacks,
    offsetClass: 'md:translate-y-8',
  },
  {
    code: 'YT',
    label: 'YouTube',
    href: 'https://youtube.com',
    img: CLUB_IMAGES.cardioTreadmill,
    offsetClass: 'md:-translate-y-4',
  },
  {
    code: 'TK',
    label: 'TikTok',
    href: 'https://tiktok.com',
    img: CLUB_IMAGES.biomechanicsBenches,
    offsetClass: 'md:translate-y-10',
  },
];

export function Footer({
  onNavigateHome,
  onNavigateSchedule,
  onOpenPrivacy,
}: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress: footerRaw } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const footerProgress = useSpring(footerRaw, {
    stiffness: 110,
    damping: 24,
    mass: 0.3,
  });
  const evenY = useTransform(footerProgress, [0, 1], [35, -25]);
  const oddY = useTransform(footerProgress, [0, 1], [-25, 35]);

  return (
    <footer
      ref={footerRef}
      data-dock-theme="dark"
      className="bg-[#f4f4f5] text-[#0a0a0a] pt-12 pb-28 overflow-hidden"
    >
      {/* Staggered Circular Social Grid with Scroll Parallax */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 py-8 md:py-16 items-center justify-items-center">
          {SOCIAL_CIRCLES.map((social, idx) => (
            <motion.a
              key={social.code}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Legends Fit en ${social.label}`}
              style={{ y: idx % 2 === 0 ? evenY : oddY }}
              className={`group relative w-40 h-40 sm:w-56 sm:h-56 xl:w-72 xl:h-72 rounded-full overflow-hidden border border-[#0a0a0a]/20 bg-[#0a0a0a] transition-transform duration-500 hover:scale-[1.03] ${social.offsetClass}`}
            >
              <SafeImage
                src={social.img}
                alt={`Legends Fit ${social.label}`}
                className="w-full h-full object-cover opacity-70 grayscale group-hover:grayscale-0 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-[#0a0a0a]/45 group-hover:bg-[#0a0a0a]/20 transition-colors" />
              <span className="absolute inset-0 flex items-center justify-center font-display text-6xl sm:text-7xl xl:text-8xl font-bold uppercase text-white/80 group-hover:text-white transition-colors select-none">
                {social.code}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Giant Statement Row */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mt-10 md:mt-16 mb-12 text-center"
        >
          <h2 className="phive-title-4 text-[#0a0a0a] tracking-tight text-balance">
            MANTENTE AL DÍA EN NUESTRAS REDES!
          </h2>
        </motion.div>

        {/* Bottom Legal & Navigation Bar (Center Cleared for Floating Dock) */}
        <div className="border-t border-[#0a0a0a]/20 pt-5 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] font-bold uppercase tracking-[0.16em]">
          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => onNavigateHome('clubes')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              EL CLUB
            </button>
            <button
              type="button"
              onClick={onNavigateSchedule}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              HORARIOS VIP
            </button>
            <a
              href={buildWhatsAppUrl('Hola Legends Fit, necesito información sobre privacidad y membresías.')}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-4"
            >
              CONCIERGE WHATSAPP
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[#0a0a0a]/75">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              PRIVACIDAD & REGLAMENTO
            </button>
            <span className="hidden sm:inline">·</span>
            <span>LEGENDS FIT © 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
