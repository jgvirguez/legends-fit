import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLUB_AUDIO, CLUB_ZONES } from '../data/clubData';
import { SafeImage } from './SafeImage';

export type PageView = 'home' | 'schedule';
export type DockTheme = 'dark' | 'light';

interface HeaderProps {
  activePage: PageView;
  dockTheme: DockTheme;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateSchedule: () => void;
  onOpenVisitModal: (planName?: string) => void;
}

export function Header({
  activePage,
  dockTheme,
  onNavigateHome,
  onNavigateSchedule,
  onOpenVisitModal,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submenu, setSubmenu] = useState<'main' | 'zones'>('main');
  const [soundOn, setSoundOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.55;
    }
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      const timer = setTimeout(() => setSubmenu('main'), 200);
      return () => clearTimeout(timer);
    }
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleSound = () => {
    const audio = audioRef.current;
    if (!soundOn) {
      setMenuOpen(false);
      if (audio) {
        audio.play().catch(() => {});
      }
      setSoundOn(true);
    } else {
      if (audio) {
        audio.pause();
      }
      setSoundOn(false);
    }
  };

  const stopSound = () => {
    audioRef.current?.pause();
    setSoundOn(false);
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const handleLink = (action: () => void) => {
    setMenuOpen(false);
    action();
  };

  const isDarkDock = dockTheme === 'dark' || menuOpen;

  return (
    <>
      {/* Dimmed Backdrop when Drawer Open */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/65 backdrop-blur-[2px]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Fixed Bottom-Center Floating Dock & Upward Drawer */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[326px] max-w-[calc(100vw-24px)] flex flex-col items-stretch">
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              aria-label="Menú principal Legends Fit"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mb-1.5 bg-[#0a0a0a] text-[#f4f4f5] border border-[#2e2e32] shadow-2xl overflow-hidden"
            >
              {submenu === 'main' ? (
                <div className="flex flex-col">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#2e2e32] text-[10px] font-bold tracking-[0.14em] uppercase">
                    <div className="flex items-center gap-3">
                      <span className="text-[#ffffff] underline underline-offset-4">
                        ESPAÑOL
                      </span>
                      <span className="text-[#f4f4f5]/45">VIP CLUB</span>
                    </div>
                    <span className="text-[#f4f4f5]/55 font-mono">05:30–23:00</span>
                  </div>

                  {/* Highlighted Join CTA */}
                  <button
                    type="button"
                    onClick={() => handleLink(() => onOpenVisitModal('Black Legend'))}
                    className="w-full px-4 py-3.5 bg-[#141414] hover:bg-[#ffffff] hover:text-[#0a0a0a] text-[#ffffff] border-b border-[#2e2e32] flex items-center justify-between text-xs font-bold tracking-[0.16em] uppercase transition-colors cursor-pointer"
                  >
                    <span>ÚNETE A LEGENDS</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {/* Primary Navigation Links */}
                  <button
                    type="button"
                    onClick={() => handleLink(() => onNavigateHome('inicio'))}
                    className={`w-full px-4 py-3.5 border-b border-[#2e2e32] text-left text-xs font-bold tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                      activePage === 'home'
                        ? 'text-[#f4f4f5]/45 hover:text-[#ffffff]'
                        : 'text-[#f4f4f5] hover:text-[#ffffff]'
                    }`}
                  >
                    INICIO
                  </button>

                  <div className="flex items-stretch border-b border-[#2e2e32]">
                    <button
                      type="button"
                      onClick={() => handleLink(() => onNavigateHome('clubes'))}
                      className="flex-1 px-4 py-3.5 text-left text-xs font-bold tracking-[0.16em] uppercase text-[#f4f4f5] hover:text-[#ffffff] transition-colors cursor-pointer"
                    >
                      ZONAS & CLUB
                    </button>
                    <button
                      type="button"
                      aria-label="Ver zonas del club"
                      onClick={() => setSubmenu('zones')}
                      className="w-12 bg-[#ffffff] text-[#0a0a0a] hover:bg-[#d4d4d8] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleLink(() => onNavigateHome('clases'))}
                    className="w-full px-4 py-3.5 border-b border-[#2e2e32] text-left text-xs font-bold tracking-[0.16em] uppercase text-[#f4f4f5] hover:text-[#ffffff] transition-colors cursor-pointer"
                  >
                    CLASES
                  </button>

                  <button
                    type="button"
                    onClick={() => handleLink(() => onNavigateHome('app-legends'))}
                    className="w-full px-4 py-3.5 border-b border-[#2e2e32] text-left text-xs font-bold tracking-[0.16em] uppercase text-[#f4f4f5] hover:text-[#ffffff] transition-colors cursor-pointer"
                  >
                    APP & MEMBRESÍAS
                  </button>

                  <button
                    type="button"
                    onClick={() => handleLink(onNavigateSchedule)}
                    className={`w-full px-4 py-3.5 text-left text-xs font-bold tracking-[0.16em] uppercase transition-colors cursor-pointer flex items-center justify-between ${
                      activePage === 'schedule'
                        ? 'text-[#ffffff] bg-[#141414]'
                        : 'text-[#f4f4f5] hover:text-[#ffffff]'
                    }`}
                  >
                    <span>HORARIOS</span>
                    <span className="text-[10px] font-mono text-[#d4d4d8]">RESERVAR</span>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col">
                  {/* Submenu Header */}
                  <div className="flex items-center gap-3 px-4 py-3 border-b border-[#2e2e32] bg-[#141414]">
                    <button
                      type="button"
                      onClick={() => setSubmenu('main')}
                      aria-label="Volver al menú principal"
                      className="w-7 h-7 bg-[#ffffff] text-[#0a0a0a] flex items-center justify-center cursor-pointer hover:bg-[#d4d4d8]"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#ffffff]">
                      ZONAS LEGENDS
                    </span>
                  </div>

                  {/* Scrollable Zones List */}
                  <div className="max-h-[260px] overflow-y-auto phive-scroll divide-y divide-[#2e2e32]">
                    {CLUB_ZONES.map((zone) => (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => handleLink(() => onNavigateHome('clubes'))}
                        className="w-full p-2.5 flex items-center gap-3 hover:bg-[#141414] transition-colors text-left cursor-pointer group"
                      >
                        <div className="w-16 h-11 shrink-0 overflow-hidden border border-[#2e2e32]">
                          <SafeImage
                            src={zone.image}
                            alt={zone.alt}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#f4f4f5] group-hover:text-[#ffffff]">
                            {zone.title}
                          </span>
                          <span className="text-[10px] tracking-wider uppercase text-[#a1a1aa]">
                            {zone.subtitle}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.nav>
          )}
        </AnimatePresence>

        <audio ref={audioRef} src={CLUB_AUDIO.themeSong} loop preload="auto" />

        {/* Sleek Monochrome Now Playing Bar: Warriors — Imagine Dragons */}
        {soundOn && !menuOpen && (
          <div className="mb-1.5 bg-[#0a0a0a] text-[#f4f4f5] border border-[#2e2e32] px-3.5 py-2 flex items-center justify-between gap-2 shadow-xl">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ffffff] animate-pulse shrink-0" />
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#f4f4f5] truncate">
                WARRIORS · IMAGINE DRAGONS
              </span>
            </div>
            <button
              type="button"
              onClick={stopSound}
              aria-label="Detener Warriors"
              className="w-6 h-6 flex items-center justify-center text-[#d4d4d8] hover:text-[#ffffff] hover:bg-[#2e2e32] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Bottom Floating Dock Bar (52px height, 0px radius) */}
        <div
          className={`h-[52px] px-4 flex items-center justify-between border transition-colors duration-300 shadow-xl ${
            isDarkDock
              ? 'bg-[#0a0a0a] text-[#ffffff] border-[#2e2e32]'
              : 'bg-[#ffffff] text-[#0a0a0a] border-[#0a0a0a]/20'
          }`}
        >
          {/* Left: Hamburger / Close */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            className="w-9 h-9 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
          >
            <span
              className={`block w-5 h-[2px] transition-transform duration-200 ${
                isDarkDock ? 'bg-[#ffffff]' : 'bg-[#0a0a0a]'
              } ${menuOpen ? 'translate-y-[4px] rotate-45' : ''}`}
            />
            <span
              className={`block w-5 h-[2px] transition-transform duration-200 ${
                isDarkDock ? 'bg-[#ffffff]' : 'bg-[#0a0a0a]'
              } ${menuOpen ? '-translate-y-[4px] -rotate-45' : ''}`}
            />
          </button>

          {/* Center: Bold LEGENDS Wordmark */}
          <button
            type="button"
            onClick={() => handleLink(() => onNavigateHome('inicio'))}
            className="font-display text-2xl font-bold tracking-[0.06em] uppercase leading-none cursor-pointer"
          >
            LEGENDS
          </button>

          {/* Right: Sound / Equalizer Button */}
          <button
            type="button"
            onClick={toggleSound}
            aria-label={
              soundOn
                ? 'Detener Warriors — Imagine Dragons'
                : 'Reproducir Warriors — Imagine Dragons'
            }
            className="w-9 h-9 flex items-center justify-center gap-[3px] cursor-pointer"
          >
            {[0.45, 0.9, 0.6, 0.8].map((h, idx) => (
              <span
                key={idx}
                className={`w-[2px] transition-all duration-300 ${
                  isDarkDock ? 'bg-[#ffffff]' : 'bg-[#0a0a0a]'
                } ${soundOn ? 'animate-pulse' : ''}`}
                style={{
                  height: soundOn ? `${Math.round(h * 18)}px` : '6px',
                  animationDelay: `${idx * 120}ms`,
                }}
              />
            ))}
          </button>
        </div>
      </div>
    </>
  );
}
