import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Check,
  ChevronDown,
  Dumbbell,
  Flame,
  Gauge,
  Play,
  Plus,
  QrCode,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  type MotionValue,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  type BillingMode,
  CLUB_IMAGES,
  CLUB_VIDEOS,
  CLUB_ZONES,
  type ClubZone,
  MEMBERSHIP_PLANS,
} from '../data/clubData';
import type { DockTheme } from './Header';
import { BlurReveal, CurtainFrame, RevealMask } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface HomePageProps {
  onNavigateSchedule: () => void;
  onOpenVisitModal: (planName?: string) => void;
  onDockThemeChange: (theme: DockTheme) => void;
}

const AMENITIES = [
  'ACERO MOLETEADO HASTA 60 KG',
  'RACKS Y DISCOS OLÍMPICOS',
  'ZONA METABÓLICA Y CARDIO',
  'COACHING Y BIOMECÁNICA',
  'VESTIDORES VIP Y TOALLA',
];

const SHOWCASE_CLASSES = [
  {
    id: 'fuerza-olimpica',
    title: 'FUERZA OLÍMPICA',
    kicker: 'LEVANTA MÁS FUERTE',
    badge: 'POWER',
    image: CLUB_IMAGES.olympicRacks,
    align: 'left' as const,
    icon: Dumbbell,
  },
  {
    id: 'legends-burn',
    title: 'LEGENDS BURN',
    kicker: 'QUEMA CADA EXCUSA',
    badge: 'HIIT',
    image: CLUB_IMAGES.cardioTreadmill,
    align: 'right' as const,
    icon: Flame,
  },
  {
    id: 'biomecanica',
    title: 'BIOMECÁNICA',
    kicker: 'DOMINA CADA MOVIMIENTO',
    badge: 'TECH',
    image: CLUB_IMAGES.biomechanicsBenches,
    align: 'left' as const,
    icon: Gauge,
  },
  {
    id: 'core-flow',
    title: 'CORE & FLOW',
    kicker: 'RECUPERA Y VUELVE MÁS FUERTE',
    badge: 'MOBILITY',
    image: CLUB_IMAGES.steelDetail,
    align: 'right' as const,
    icon: Activity,
  },
];

const CLASS_FILTERS = ['TODAS', 'POWER', 'HIIT', 'TECH', 'MOBILITY'] as const;
type ClassFilter = (typeof CLASS_FILTERS)[number];

const COMMUNITY_FILMSTRIP = [
  {
    id: 'fs-1',
    label: 'ATMOSFERA VIP',
    tag: '01 · ARQUITECTURA',
    image: CLUB_IMAGES.heroArchitecture,
    alt: 'Arquitectura e iluminación LED Legends Fit',
    aspectClass: 'aspect-[4/5]',
    offsetClass: 'md:mt-0',
    widthClass: 'w-[72vw] sm:w-[300px] lg:w-[330px]',
  },
  {
    id: 'fs-2',
    label: 'RACKS CALIBRADOS',
    tag: '02 · POTENCIA',
    image: CLUB_IMAGES.olympicRacks,
    alt: 'Racks olímpicos calibrados Legends Fit',
    aspectClass: 'aspect-[16/10]',
    offsetClass: 'md:mt-10',
    widthClass: 'w-[80vw] sm:w-[380px] lg:w-[440px]',
  },
  {
    id: 'fs-3',
    label: 'ACERO PURO',
    tag: '03 · PRECISIÓN',
    image: CLUB_IMAGES.precisionDumbbells,
    alt: 'Mancuernas de precisión Legends Fit',
    aspectClass: 'aspect-[4/5]',
    offsetClass: 'md:mt-2',
    widthClass: 'w-[72vw] sm:w-[300px] lg:w-[330px]',
  },
  {
    id: 'fs-4',
    label: 'POTENCIA METABÓLICA',
    tag: '04 · CARDIO',
    image: CLUB_IMAGES.cardioTreadmill,
    alt: 'Zona metabólica Legends Fit',
    aspectClass: 'aspect-[16/10]',
    offsetClass: 'md:mt-12',
    widthClass: 'w-[80vw] sm:w-[380px] lg:w-[440px]',
  },
  {
    id: 'fs-5',
    label: 'BIOMECÁNICA DE ÉLITE',
    tag: '05 · TÉCNICA',
    image: CLUB_IMAGES.biomechanicsBenches,
    alt: 'Bancos de biomecánica Legends Fit',
    aspectClass: 'aspect-[4/5]',
    offsetClass: 'md:mt-4',
    widthClass: 'w-[72vw] sm:w-[300px] lg:w-[330px]',
  },
  {
    id: 'fs-6',
    label: 'HIERRO LEGENDS',
    tag: '06 · LEGADO',
    image: CLUB_IMAGES.steelDetail,
    alt: 'Discos de hierro Legends Fit',
    aspectClass: 'aspect-[16/10]',
    offsetClass: 'md:mt-8',
    widthClass: 'w-[80vw] sm:w-[380px] lg:w-[440px]',
  },
] as const;

const MEMBERSHIP_FAQS = [
  {
    q: '¿Hay esperas en horas pico?',
    a: 'No. Limitamos el aforo total del club y duplicamos nuestras estaciones olímpicas y mancuernas calibradas hasta 60 kg para garantizar fluidez continua de 05:30 a 23:00 hrs.',
  },
  {
    q: '¿Qué incluye la evaluación biométrica InBody?',
    a: 'Un análisis mensual de composición corporal, masa muscular segmentaria y progreso metabólico junto con ajustes personalizados de tu coach certificado.',
  },
  {
    q: '¿Cómo funcionan las reservas de clases de máximo 12 atletas?',
    a: 'Puedes pre-reservar tu lugar por día y disciplina desde la sección de Horarios o mediante Legends App, asegurando corrección técnica personalizada en grupos reducidos.',
  },
  {
    q: '¿Puedo agendar una visita privada antes de unirme?',
    a: 'Sí. Al pulsar Agendar Visita puedes elegir tu plan de interés, franja horaria y confirmar directamente con nuestro Concierge VIP por WhatsApp sin compromiso.',
  },
] as const;

// Deterministic perimeter scatter offsets for the 6 CLUB_ZONES cards on desktop
const SCATTER_OFFSETS = [
  { x: -380, y: -155, rotate: -14, stackX: -18, stackY: -10, stackRot: -4 },
  { x: 0, y: -195, rotate: 8, stackX: 14, stackY: -14, stackRot: 3 },
  { x: 380, y: -145, rotate: 15, stackX: -10, stackY: 12, stackRot: -2 },
  { x: -370, y: 155, rotate: 11, stackX: 18, stackY: 10, stackRot: 4 },
  { x: 0, y: 195, rotate: -9, stackX: -8, stackY: -4, stackRot: -1 },
  { x: 370, y: 150, rotate: -13, stackX: 6, stackY: 4, stackRot: 2 },
] as const;

interface ConvergingZoneCardProps {
  zone: ClubZone;
  idx: number;
  isActive: boolean;
  progress: MotionValue<number>;
  onSelect: () => void;
}

function ConvergingZoneCard({
  zone,
  idx,
  isActive,
  progress,
  onSelect,
}: ConvergingZoneCardProps) {
  const offset = SCATTER_OFFSETS[idx % SCATTER_OFFSETS.length];
  const x = useTransform(progress, [0, 0.72], [offset.x, offset.stackX]);
  const y = useTransform(progress, [0, 0.72], [offset.y, offset.stackY]);
  const rotate = useTransform(
    progress,
    [0, 0.72],
    [offset.rotate, isActive ? 0 : offset.stackRot]
  );
  const scale = useTransform(
    progress,
    [0, 0.72],
    [0.74, isActive ? 1.04 : 0.96]
  );

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      style={{
        x,
        y,
        rotate,
        scale,
        zIndex: isActive ? 30 : 10 + idx,
      }}
      className={`group absolute w-[260px] lg:w-[340px] aspect-[16/10] overflow-hidden border bg-[#141414] text-left cursor-pointer shadow-2xl transition-colors duration-300 ${
        isActive
          ? 'border-[#ffffff] ring-2 ring-[#ffffff]/45'
          : 'border-[#2e2e32] hover:border-[#ffffff]'
      }`}
    >
      <SafeImage
        src={zone.image}
        alt={zone.alt}
        className={`w-full h-full ${
          zone.imageFitClass
            ? zone.imageFitClass
            : 'object-cover group-hover:scale-105 transition-transform duration-500'
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/25 to-transparent" />
      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
        <div>
          <span className="block text-[9px] font-mono uppercase tracking-widest text-[#d4d4d8]">
            0{idx + 1} · {zone.subtitle}
          </span>
          <span className="block font-display text-xl lg:text-2xl uppercase text-[#f4f4f5] leading-none mt-0.5">
            {zone.title}
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function BumperPlate25Kg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 260" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="plateRim" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#3f3f46" />
          <stop offset="55%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#09090b" />
        </radialGradient>
        <radialGradient id="steelHub" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#a1a1aa" />
          <stop offset="100%" stopColor="#3f3f46" />
        </radialGradient>
      </defs>
      <circle
        cx="130"
        cy="130"
        r="124"
        fill="url(#plateRim)"
        stroke="#3f3f46"
        strokeWidth="3"
      />
      <circle
        cx="130"
        cy="130"
        r="106"
        fill="none"
        stroke="#27272a"
        strokeWidth="4"
      />
      <circle
        cx="130"
        cy="130"
        r="88"
        fill="#141414"
        stroke="#ffffff"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <path
        d="M 48 130 A 82 82 0 0 1 65 78"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M 212 130 A 82 82 0 0 1 195 182"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle
        cx="130"
        cy="130"
        r="42"
        fill="url(#steelHub)"
        stroke="#0a0a0a"
        strokeWidth="3"
      />
      <circle cx="130" cy="130" r="20" fill="#d4d4d8" />
      <circle cx="130" cy="130" r="15" fill="#0a0a0a" />
      <text
        x="130"
        y="64"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="17"
        fontWeight="700"
        fontFamily="Antonio, sans-serif"
        letterSpacing="3"
      >
        LEGENDS
      </text>
      <text
        x="130"
        y="206"
        textAnchor="middle"
        fill="#d4d4d8"
        fontSize="16"
        fontWeight="700"
        fontFamily="Antonio, sans-serif"
        letterSpacing="2"
      >
        25 KG · CALIBRADO
      </text>
    </svg>
  );
}

const SPRING_SCROLL = { stiffness: 110, damping: 24, mass: 0.3 };

export function HomePage({
  onNavigateSchedule,
  onOpenVisitModal,
  onDockThemeChange,
}: HomePageProps) {
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);
  const [activeSplit, setActiveSplit] = useState<0 | 1>(1);
  const [classFilter, setClassFilter] = useState<ClassFilter>('TODAS');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [billingMode, setBillingMode] = useState<BillingMode>('monthly');
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches
      : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // 1. Hero scroll-scrubbed Logo Reveal choreography
  const heroRef = useRef<HTMLElement>(null);
  const logoVideoRef = useRef<HTMLVideoElement>(null);
  const targetTimeRef = useRef(0);
  const durationRef = useRef(0);

  const { scrollYProgress: heroRaw } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });
  const heroProgress = useSpring(heroRaw, SPRING_SCROLL);
  const heroVideoScale = useTransform(heroProgress, [0, 0.85, 1], [1.02, 1, 1.06]);
  const heroEyebrowOpacity = useTransform(heroProgress, [0, 0.18], [1, 0]);
  const heroPromptOpacity = useTransform(heroProgress, [0, 0.22], [1, 0]);
  const heroCtaOpacity = useTransform(heroProgress, [0.65, 0.92], [0, 1]);
  const heroCtaY = useTransform(heroProgress, [0.65, 0.92], [24, 0]);

  // 2. Section 1 — Clubs pinned collage choreography
  const clubTrackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: clubRaw } = useScroll({
    target: clubTrackRef,
    offset: ['start start', 'end end'],
  });
  const clubProgress = useSpring(clubRaw, SPRING_SCROLL);
  const clubBannerX = useTransform(clubProgress, [0, 1], ['15%', '-20%']);
  const clubCtaOpacity = useTransform(clubProgress, [0.45, 0.85], [0, 1]);
  const clubCtaY = useTransform(clubProgress, [0.45, 0.85], [28, 0]);

  // 3. Section 2 — Pinned Kinetic Motivational Typography + Rotating Plates + Expanding Reveal
  const typoTrackRef = useRef<HTMLElement>(null);
  const { scrollYProgress: typoRaw } = useScroll({
    target: typoTrackRef,
    offset: ['start start', 'end end'],
  });
  const typoProgress = useSpring(typoRaw, SPRING_SCROLL);

  // Beat 1 (0.00 - 0.32): NO PARES / ROMPE / TUS LÍMITES
  const beat1Opacity = useTransform(typoProgress, [0, 0.06, 0.24, 0.32], [1, 1, 1, 0]);
  const beat1TopX = useTransform(typoProgress, [0, 0.1, 0.24, 0.32], [-80, 0, 0, -60]);
  const beat1BottomX = useTransform(typoProgress, [0, 0.1, 0.24, 0.32], [80, 0, 0, 60]);

  // Beat 2 (0.33 - 0.62): DISCIPLINA / ENTRENA / SIN EXCUSAS
  const beat2Opacity = useTransform(typoProgress, [0.33, 0.4, 0.56, 0.62], [0, 1, 1, 0]);
  const beat2Scale = useTransform(typoProgress, [0.33, 0.4, 0.56, 0.62], [0.92, 1, 1, 0.94]);
  const beat2TopX = useTransform(typoProgress, [0.33, 0.42, 0.56, 0.62], [-70, 0, 0, 50]);
  const beat2BottomX = useTransform(typoProgress, [0.33, 0.42, 0.56, 0.62], [70, 0, 0, -50]);

  // Beat 3 (0.62 - 1.00): Saints & Stars rounded clip-path unclip + inner video un-zoom
  const portalOpacity = useTransform(typoProgress, [0.62, 0.78], [0, 1]);
  const portalClip = useTransform(
    typoProgress,
    [0.62, 0.92],
    ['inset(14% 12% 14% 12% round 2.75rem)', 'inset(0% 0% 0% 0% round 0rem)']
  );
  const portalVideoScale = useTransform(typoProgress, [0.62, 0.95], [1.18, 1]);

  // Rotating 25KG bumper plates
  const plate1Y = useTransform(typoProgress, [0, 1], [180, -220]);
  const plate1Rotate = useTransform(typoProgress, [0, 1], [-35, 145]);
  const plate2Y = useTransform(typoProgress, [0, 1], [-160, 200]);
  const plate2Rotate = useTransform(typoProgress, [0, 1], [45, -135]);

  // 4. Section 3 — Classes Showcase differential parallax
  const classesRef = useRef<HTMLElement>(null);
  const { scrollYProgress: classesRaw } = useScroll({
    target: classesRef,
    offset: ['start end', 'end start'],
  });
  const classesProgress = useSpring(classesRaw, SPRING_SCROLL);
  const leftCardsY = useTransform(classesProgress, [0, 1], [45, -45]);
  const rightCardsY = useTransform(classesProgress, [0, 1], [110, -80]);

  // 4B. Section 3B — Horizontal scrubbed monochrome filmstrip
  const filmstripRef = useRef<HTMLElement>(null);
  const { scrollYProgress: filmstripRaw } = useScroll({
    target: filmstripRef,
    offset: ['start end', 'end start'],
  });
  const filmstripProgress = useSpring(filmstripRaw, SPRING_SCROLL);
  const filmstripX = useTransform(filmstripProgress, [0, 1], ['4%', '-26%']);

  // 5. Section 4 — Legends App scroll tilt & cord counter-rotation
  const appRef = useRef<HTMLElement>(null);
  const { scrollYProgress: appRaw } = useScroll({
    target: appRef,
    offset: ['start end', 'end start'],
  });
  const appProgress = useSpring(appRaw, SPRING_SCROLL);
  const phoneY = useTransform(appProgress, [0, 1], [55, -35]);
  const phoneRotate = useTransform(appProgress, [0, 1], [-5, 3]);
  const cordRotate = useTransform(appProgress, [0, 1], [-16, -8]);

  // 6. Section 5 — Pre-footer pinned sequential word reveal
  const prefooterRef = useRef<HTMLElement>(null);
  const { scrollYProgress: prefooterRaw } = useScroll({
    target: prefooterRef,
    offset: ['start start', 'end end'],
  });
  const prefooterProgress = useSpring(prefooterRaw, SPRING_SCROLL);
  const prefooterScale = useTransform(prefooterProgress, [0, 0.22], [0.92, 1]);
  const pfEyebrowOpacity = useTransform(prefooterProgress, [0.04, 0.2], [0, 1]);
  const pfEyebrowY = useTransform(prefooterProgress, [0.04, 0.2], [18, 0]);
  const pfJoinOpacity = useTransform(prefooterProgress, [0.16, 0.36], [0, 1]);
  const pfJoinY = useTransform(prefooterProgress, [0.16, 0.36], [36, 0]);
  const pfLegendsOpacity = useTransform(prefooterProgress, [0.32, 0.56], [0, 1]);
  const pfLegendsScale = useTransform(prefooterProgress, [0.32, 0.56], [0.84, 1]);
  const pfLegendsY = useTransform(prefooterProgress, [0.32, 0.56], [44, 0]);
  const pfClubOpacity = useTransform(prefooterProgress, [0.5, 0.7], [0, 1]);
  const pfClubY = useTransform(prefooterProgress, [0.5, 0.7], [32, 0]);
  const pfFollowOpacity = useTransform(prefooterProgress, [0.66, 0.84], [0, 1]);
  const pfFollowScale = useTransform(prefooterProgress, [0.66, 0.84], [1.3, 1]);
  const pfFollowRotate = useTransform(prefooterProgress, [0.66, 0.84], [-14, -6]);
  const pfCtaOpacity = useTransform(prefooterProgress, [0.76, 0.94], [0, 1]);
  const pfCtaY = useTransform(prefooterProgress, [0.76, 0.94], [24, 0]);

  // Smooth scroll-scrubbing controller for the Hero Logo Reveal video
  useEffect(() => {
    const video = logoVideoRef.current;
    if (!video) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let smoothedTime = 0;

    const syncDurationAndInitialFrame = () => {
      const duration = video.duration || 0;
      durationRef.current = duration;
      video.pause();
      if (!duration) return;

      const maxTime = Math.max(0.001, duration - 0.05);
      if (prefersReducedMotion) {
        const staticTime = Math.min(duration * 0.85, maxTime);
        targetTimeRef.current = staticTime;
        smoothedTime = staticTime;
        if (video.readyState >= 2 && !video.seeking) {
          video.currentTime = staticTime;
        }
        return;
      }

      const initialTarget = Math.min(
        Math.max(0.001, heroRaw.get() * duration),
        maxTime
      );
      targetTimeRef.current = initialTarget;
      smoothedTime = initialTarget;
      if (video.readyState >= 2 && !video.seeking) {
        video.currentTime = initialTarget;
      }
    };

    video.addEventListener('loadedmetadata', syncDurationAndInitialFrame);
    video.addEventListener('loadeddata', syncDurationAndInitialFrame);
    if (video.readyState >= 1) {
      syncDurationAndInitialFrame();
    }

    const unsubscribe = heroRaw.on('change', (v) => {
      if (prefersReducedMotion) return;
      const duration = durationRef.current;
      if (!duration) return;
      targetTimeRef.current = v * Math.max(0, duration - 0.05);
    });

    const tick = () => {
      if (!prefersReducedMotion && durationRef.current > 0) {
        smoothedTime += (targetTimeRef.current - smoothedTime) * 0.18;
        const clamped = Math.min(
          Math.max(0.001, smoothedTime),
          Math.max(0.001, durationRef.current - 0.05)
        );
        if (
          video.readyState >= 2 &&
          !video.seeking &&
          Math.abs(video.currentTime - clamped) > 0.015
        ) {
          video.currentTime = clamped;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      video.removeEventListener('loadedmetadata', syncDurationAndInitialFrame);
      video.removeEventListener('loadeddata', syncDurationAndInitialFrame);
      unsubscribe();
      cancelAnimationFrame(rafId);
    };
  }, [heroRaw]);

  // Adaptive Floating Dock Theme based on which light/dark section is behind the bottom dock
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-dock-theme]')
    );
    if (!sections.length) return;

    const updateThemeFromScroll = () => {
      const dockSampleY = window.innerHeight - 40;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= dockSampleY && rect.bottom >= dockSampleY) {
          const theme = section.dataset.dockTheme as DockTheme | undefined;
          if (theme) onDockThemeChange(theme);
          return;
        }
      }
    };

    updateThemeFromScroll();
    window.addEventListener('scroll', updateThemeFromScroll, { passive: true });
    window.addEventListener('resize', updateThemeFromScroll);
    return () => {
      window.removeEventListener('scroll', updateThemeFromScroll);
      window.removeEventListener('resize', updateThemeFromScroll);
    };
  }, [onDockThemeChange]);

  const activeZone = CLUB_ZONES[activeZoneIdx] ?? CLUB_ZONES[0];

  return (
    <div className="w-full overflow-x-clip">
      {/* =====================================================================
          HERO SECTION: PINNED SCROLL-SCRUBBED LOGO REVEAL
          ===================================================================== */}
      <section
        id="inicio"
        ref={heroRef}
        data-dock-theme="light"
        className="relative h-[180vh] md:h-[240vh] w-full bg-[#0a0a0a]"
      >
        <div className="sticky top-0 h-[100dvh] md:h-screen w-full overflow-hidden bg-[#0a0a0a] flex items-center justify-center">
          <motion.div
            style={{ scale: heroVideoScale }}
            className="absolute inset-0 w-full h-full"
          >
            <video
              ref={logoVideoRef}
              src={CLUB_VIDEOS.logoReveal}
              muted
              playsInline
              preload="auto"
              aria-label="Revelación del logo Legends Fit"
              className="w-full h-full object-contain md:object-cover object-center"
            />
          </motion.div>

          {/* Subtle Gradient Scrim for Legible Overlays */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/45 via-transparent to-[#0a0a0a]/85 pointer-events-none z-10"
          />

          {/* Top Eyebrow & Saints-Style Proof Stats (Fade Out on Initial Scroll) */}
          <motion.div
            style={{ opacity: heroEyebrowOpacity }}
            className="absolute top-6 inset-x-4 sm:inset-x-8 z-20 flex flex-col sm:flex-row items-center justify-between gap-2 pointer-events-none"
          >
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.26em] text-[#d4d4d8] drop-shadow">
              DE 05:30 A 23:00 HRS · EL ESTÁNDAR VIP
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#a1a1aa] drop-shadow">
              6 ZONAS VIP · MÁX. 12 ATLETAS · CERO ESPERAS
            </span>
          </motion.div>

          {/* Initial Scroll Prompt (Fades Out as Logo Begins to Reveal) */}
          <motion.div
            style={{ opacity: heroPromptOpacity }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-center px-4 pointer-events-none"
          >
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.24em] text-[#f4f4f5]">
              DESLIZA PARA REVELAR LEGENDS
            </span>
            <ChevronDown
              className="w-5 h-5 text-[#ffffff] animate-bounce"
              aria-hidden="true"
            />
          </motion.div>

          {/* Revealed CTA Overlay (Fades/Rises In at End of Logo Reveal) */}
          <motion.div
            style={{ opacity: heroCtaOpacity, y: heroCtaY }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-center px-6 w-full max-w-2xl"
          >
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#f4f4f5]/95 drop-shadow">
              ENTRENA COMO LEYENDA · TU CUERPO AGUANTA MÁS DE LO QUE CREES
            </p>
            <button
              type="button"
              onClick={() => onOpenVisitModal('Black Legend')}
              className="mt-4 inline-flex items-center justify-center rounded-full border border-white/90 bg-[#0a0a0a]/60 backdrop-blur-sm px-9 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-white hover:bg-[#ffffff] hover:text-[#0a0a0a] hover:border-[#ffffff] hover:scale-[1.03] transition-all duration-200 cursor-pointer"
            >
              INSCRÍBETE
            </button>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 1: PINNED SCROLL-CONVERGING COLLAGE & 5-COL AMENITIES MATRIX
          ===================================================================== */}
      <section
        id="clubes"
        data-dock-theme="light"
        className="relative bg-[#0a0a0a] text-[#f4f4f5] pb-0"
      >
        {/* Rounded-Bottom Light Metallic Marquee Transition Pill */}
        <div className="relative bg-[#f4f4f5] text-[#0a0a0a] rounded-b-[48px] sm:rounded-b-[80px] py-3.5 overflow-hidden border-b border-[#2e2e32]">
          <div className="kinetic-marquee-track items-center gap-12">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.14em]"
              >
                EL ESTÁNDAR VIP · SIN EXCUSAS · ENTRENA MÁS FUERTE · FORJA TU LEGADO ·
              </span>
            ))}
          </div>
        </div>

        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 pt-14 sm:pt-20 pb-20">
          {/* Centered Light Subhead */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#d4d4d8] leading-relaxed"
          >
            LEGENDS FIT COMBINA ACERO MOLETEADO, RACKS OLÍMPICOS CALIBRADOS Y COACHING BIOMÉTRICO EN UN SANTUARIO PRIVADO SIN ESPERAS.
          </motion.p>

          {/* Tall Scroll Track (Always Mounted for useScroll) */}
          <div ref={clubTrackRef} className="relative md:h-[220vh] mt-10">
            {/* Desktop Sticky Stage */}
            <div className="hidden md:flex md:sticky md:top-0 md:h-screen flex-col items-center justify-center overflow-hidden py-10">
              {/* Giant Scroll-Driven Steel LEGENDS Banner Behind/Across */}
              <motion.div
                style={{ x: clubBannerX }}
                className="w-full whitespace-nowrap select-none pointer-events-none text-center"
              >
                <span className="phive-title-1 text-[#ffffff]/15">
                  LEGENDS · LEGENDS · LEGENDS
                </span>
              </motion.div>

              {/* Converging 6-Zone Photo Stage */}
              <div className="relative w-full h-[360px] flex items-center justify-center -mt-20">
                {CLUB_ZONES.map((zone, idx) => (
                  <ConvergingZoneCard
                    key={zone.id}
                    zone={zone}
                    idx={idx}
                    isActive={idx === activeZoneIdx}
                    progress={clubProgress}
                    onSelect={() => setActiveZoneIdx(idx)}
                  />
                ))}

                <span className="relative z-40 pointer-events-none phive-script text-4xl lg:text-5xl text-white -rotate-6 drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]">
                  FORJA TU LEGADO
                </span>
              </div>

              {/* Zone Caption & Dual Pill CTAs Fading In as Collage Converges */}
              <motion.div
                style={{ opacity: clubCtaOpacity, y: clubCtaY }}
                className="relative z-40 mt-6 text-center max-w-2xl px-4"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-[#ffffff] font-bold">
                  ZONA ACTIVA: {activeZone.title} · {activeZone.subtitle}
                </p>
                <p className="text-xs sm:text-sm uppercase tracking-wider text-[#a1a1aa] mt-1">
                  {activeZone.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="#membresias"
                    className="rounded-full bg-[#ffffff] text-[#0a0a0a] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#d4d4d8] transition-colors"
                  >
                    VER MEMBRESÍAS
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenVisitModal('Black Legend')}
                    className="rounded-full border border-[#ffffff] text-[#ffffff] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#ffffff] hover:text-[#0a0a0a] transition-colors cursor-pointer"
                  >
                    AGENDAR VISITA
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Mobile Fallback Grid (with whileInView motion) */}
            <div className="md:hidden py-6 space-y-8">
              <div className="grid grid-cols-2 gap-3">
                {CLUB_ZONES.map((zone, idx) => {
                  const isSelected = idx === activeZoneIdx;
                  return (
                    <motion.button
                      key={zone.id}
                      type="button"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      onClick={() => setActiveZoneIdx(idx)}
                      className={`group relative aspect-[4/5] overflow-hidden border text-left ${
                        isSelected
                          ? 'border-[#ffffff] ring-2 ring-[#ffffff]/40'
                          : 'border-[#2e2e32] opacity-80'
                      }`}
                    >
                      <SafeImage
                        src={zone.image}
                        alt={zone.alt}
                        className={`w-full h-full ${zone.imageFitClass ?? 'object-cover'}`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-2.5 right-2.5">
                        <span className="block text-[9px] font-mono uppercase tracking-widest text-[#d4d4d8]">
                          0{idx + 1}
                        </span>
                        <span className="block font-display text-sm uppercase text-[#f4f4f5] leading-tight">
                          {zone.mobileTitle}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="relative bg-[#141414] border border-[#ffffff]/60 p-3">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <SafeImage
                    src={activeZone.image}
                    alt={activeZone.alt}
                    className={`w-full h-full ${activeZone.imageFitClass ?? 'object-cover'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/25 to-transparent" />
                  <span className="absolute top-3 left-3 phive-script text-2xl text-white -rotate-3">
                    FORJA TU LEGADO
                  </span>
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4d4d8]">
                      {activeZone.subtitle}
                    </span>
                    <h3 className="font-display text-2xl uppercase text-[#f4f4f5] leading-none mt-0.5">
                      {activeZone.title}
                    </h3>
                  </div>
                </div>
                <p className="px-1 pt-3 pb-1 text-xs text-[#a1a1aa] uppercase tracking-wide">
                  {activeZone.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#membresias"
                  className="rounded-full bg-[#ffffff] text-[#0a0a0a] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em]"
                >
                  VER MEMBRESÍAS
                </a>
                <button
                  type="button"
                  onClick={() => onOpenVisitModal('Black Legend')}
                  className="rounded-full border border-[#ffffff] text-[#ffffff] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em]"
                >
                  AGENDAR VISITA
                </button>
              </div>
            </div>
          </div>

          {/* 5-Column Bordered Amenities Matrix (Staggered whileInView) */}
          <div className="mt-12 border border-[#2e2e32] bg-[#0a0a0a]">
            <div className="px-5 py-3.5 border-b border-[#2e2e32] text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#ffffff]">
                LO QUE ENCUENTRAS EN LEGENDS FIT
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#2e2e32]">
              {AMENITIES.map((item, idx) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.2) }}
                  className="px-5 py-6 flex flex-col justify-between gap-4 hover:bg-[#141414] transition-colors"
                >
                  <span className="text-[10px] font-mono text-[#a1a1aa]">
                    0{idx + 1}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#f4f4f5] leading-snug">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 1B: INTERACTIVE 2-COLUMN EXPANDING SPLIT (1fr 2fr <-> 2fr 1fr)
          ===================================================================== */}
      <section
        id="experiencia"
        data-dock-theme="light"
        className="bg-[#0a0a0a] text-[#f4f4f5] border-t border-[#2e2e32] py-16 sm:py-24"
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[#a1a1aa] mb-2">
                DOS FORMAS DE DOMINAR TU ENTRENAMIENTO
              </span>
              <RevealMask>
                <h2 className="phive-headline text-[#ffffff]">
                  ELIGE TU RITMO DIARIO
                </h2>
              </RevealMask>
            </div>
            <BlurReveal className="max-w-md">
              <p className="text-xs uppercase tracking-[0.14em] text-[#a1a1aa] leading-relaxed">
                PASA EL CURSOR O TOCA UN BLOQUE PARA EXPANDIRLO Y DESCUBRIR LA EXPERIENCIA LEGENDS FIT.
              </p>
            </BlurReveal>
          </div>

          <div
            style={
              isDesktop
                ? {
                    gridTemplateColumns:
                      activeSplit === 0 ? '2fr 1fr' : '1fr 2fr',
                  }
                : undefined
            }
            className="grid grid-cols-1 lg:h-[70vh] lg:min-h-[500px] gap-4 lg:transition-[grid-template-columns] lg:duration-500 lg:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          >
            {/* Panel 0: Clases Signature */}
            <div
              onMouseEnter={() => setActiveSplit(0)}
              onFocus={() => setActiveSplit(0)}
              onClick={() => setActiveSplit(0)}
              className={`group relative min-h-[340px] lg:min-h-0 overflow-hidden border bg-[#141414] cursor-pointer transition-colors duration-300 ${
                activeSplit === 0 ? 'border-[#ffffff]' : 'border-[#2e2e32]'
              }`}
            >
              <SafeImage
                src={CLUB_IMAGES.olympicRacks}
                alt="Clases Signature de fuerza olímpica Legends Fit"
                className="w-full h-full object-cover opacity-70 ss-luxury-glide group-hover:scale-[1.04] motion-reduce:transition-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/45 to-[#0a0a0a]/25" />

              <div className="absolute inset-x-6 sm:inset-x-8 bottom-7 z-10 flex flex-col items-start">
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#d4d4d8]">
                  01 · MÁX. 12 ATLETAS · COACHING EN VIVO
                </span>
                <h3 className="font-display text-4xl sm:text-5xl uppercase text-[#ffffff] mt-1 leading-none">
                  CLASES SIGNATURE
                </h3>
                <p
                  className={`text-xs uppercase tracking-wider text-[#d4d4d8]/90 mt-3 max-w-md transition-opacity duration-300 ${
                    activeSplit === 0 ? 'opacity-100' : 'lg:opacity-75'
                  }`}
                >
                  Fuerza olímpica, acondicionamiento metabólico e intervalos guiados por coaches certificados.
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigateSchedule();
                  }}
                  className="mt-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#ffffff] cursor-pointer"
                >
                  <span className="inline-block w-8 h-[1px] bg-[#ffffff] transition-all duration-300 group-hover:w-12" />
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span className="ss-link-underline">EXPLORAR HORARIOS</span>
                </button>
              </div>

              <div
                aria-hidden="true"
                className={`absolute bottom-0 left-0 h-[2px] bg-[#ffffff] transition-all duration-500 ${
                  activeSplit === 0 ? 'w-full' : 'w-1/4 opacity-40'
                }`}
              />
            </div>

            {/* Panel 1: Open Gym Calibrado */}
            <div
              onMouseEnter={() => setActiveSplit(1)}
              onFocus={() => setActiveSplit(1)}
              onClick={() => setActiveSplit(1)}
              className={`group relative min-h-[340px] lg:min-h-0 overflow-hidden border bg-[#141414] cursor-pointer transition-colors duration-300 ${
                activeSplit === 1 ? 'border-[#ffffff]' : 'border-[#2e2e32]'
              }`}
            >
              <SafeImage
                src={CLUB_IMAGES.heroArchitecture}
                alt="Open Gym Calibrado Legends Fit"
                className="w-full h-full object-cover opacity-75 ss-luxury-glide group-hover:scale-[1.04] motion-reduce:transition-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/45 to-[#0a0a0a]/25" />

              <div className="absolute inset-x-6 sm:inset-x-8 bottom-7 z-10 flex flex-col items-start">
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#d4d4d8]">
                  02 · ACERO MOLETEADO · CERO ESPERAS
                </span>
                <h3 className="font-display text-4xl sm:text-5xl uppercase text-[#ffffff] mt-1 leading-none">
                  OPEN GYM CALIBRADO
                </h3>
                <p
                  className={`text-xs uppercase tracking-wider text-[#d4d4d8]/90 mt-3 max-w-md transition-opacity duration-300 ${
                    activeSplit === 1 ? 'opacity-100' : 'lg:opacity-75'
                  }`}
                >
                  Estaciones duplicadas, mancuernas hasta 60 kg, iluminación arquitectónica y vestidores VIP.
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenVisitModal('Black Legend');
                  }}
                  className="mt-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#ffffff] cursor-pointer"
                >
                  <span className="inline-block w-8 h-[1px] bg-[#ffffff] transition-all duration-300 group-hover:w-12" />
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span className="ss-link-underline">AGENDAR VISITA</span>
                </button>
              </div>

              <div
                aria-hidden="true"
                className={`absolute bottom-0 left-0 h-[2px] bg-[#ffffff] transition-all duration-500 ${
                  activeSplit === 1 ? 'w-full' : 'w-1/4 opacity-40'
                }`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: PINNED KINETIC MOTIVATIONAL TYPOGRAPHY + PLATES + PORTAL
          ===================================================================== */}
      <section
        id="motivacion"
        ref={typoTrackRef}
        data-dock-theme="dark"
        className="relative bg-[#f4f4f5] text-[#0a0a0a] md:h-[260vh]"
      >
        {/* Desktop Sticky Stage */}
        <div className="hidden md:flex md:sticky md:top-0 md:h-screen flex-col items-center justify-center overflow-hidden px-4 sm:px-8">
          {/* Floating 3D-style 25KG Bumper Plate Right */}
          <motion.div
            style={{ y: plate1Y, rotate: plate1Rotate }}
            className="absolute top-12 right-8 lg:right-20 w-44 lg:w-64 z-20 pointer-events-none drop-shadow-2xl"
          >
            <BumperPlate25Kg className="w-full h-full" />
          </motion.div>

          {/* Floating 3D-style 25KG Bumper Plate Left */}
          <motion.div
            style={{ y: plate2Y, rotate: plate2Rotate }}
            className="absolute bottom-14 left-6 lg:left-16 w-40 lg:w-56 z-20 pointer-events-none drop-shadow-2xl"
          >
            <BumperPlate25Kg className="w-full h-full" />
          </motion.div>

          {/* Beat 1 (0.00 - 0.32): NO PARES / ROMPE TUS LÍMITES */}
          <motion.div
            style={{ opacity: beat1Opacity }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none z-10"
          >
            <motion.div style={{ x: beat1TopX }} className="relative inline-block">
              <span className="phive-script text-5xl lg:text-7xl text-[#71717a] absolute -top-8 left-4 -rotate-6 drop-shadow-[0_3px_10px_rgba(0,0,0,0.18)]">
                NO PARES
              </span>
              <h2 className="phive-title-1 text-[#0a0a0a] leading-[0.84]">
                ROMPE
              </h2>
            </motion.div>
            <motion.div style={{ x: beat1BottomX }} className="mt-2">
              <h2 className="phive-title-2 text-[#0a0a0a] leading-[0.84]">
                TUS LÍMITES
              </h2>
            </motion.div>
            <p className="mt-6 text-xs lg:text-sm font-bold uppercase tracking-[0.24em] text-[#0a0a0a]/85">
              CADA REPETICIÓN TE ACERCA A QUIEN QUIERES SER
            </p>
          </motion.div>

          {/* Beat 2 (0.33 - 0.62): DISCIPLINA / ENTRENA SIN EXCUSAS */}
          <motion.div
            style={{ opacity: beat2Opacity, scale: beat2Scale }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none z-10"
          >
            <motion.div style={{ x: beat2TopX }} className="relative inline-block">
              <span className="phive-script text-5xl lg:text-7xl text-[#71717a] absolute -top-8 right-2 rotate-3 drop-shadow-[0_3px_10px_rgba(0,0,0,0.18)]">
                DISCIPLINA
              </span>
              <h2 className="phive-title-1 text-[#0a0a0a] leading-[0.84]">
                ENTRENA
              </h2>
            </motion.div>
            <motion.div style={{ x: beat2BottomX }} className="mt-2">
              <h2 className="phive-title-2 text-[#0a0a0a] leading-[0.84]">
                SIN EXCUSAS
              </h2>
            </motion.div>
            <p className="mt-6 text-xs lg:text-sm font-bold uppercase tracking-[0.24em] text-[#0a0a0a]/85">
              EL DOLOR ES TEMPORAL · SER LEYENDA ES PARA SIEMPRE
            </p>
          </motion.div>

          {/* Beat 3 (0.62 - 1.00): Saints & Stars clip-path unclip + video un-zoom */}
          <motion.div
            style={{
              opacity: portalOpacity,
              clipPath: portalClip,
            }}
            className="relative z-30 w-full max-w-[1520px] h-[78vh] overflow-hidden border border-[#2e2e32] bg-[#0a0a0a] shadow-2xl will-change-transform"
          >
            <motion.div
              style={{ scale: portalVideoScale }}
              className="w-full h-full will-change-transform"
            >
              <video
                src={CLUB_VIDEOS.scrollShowcase}
                poster={CLUB_IMAGES.precisionDumbbells}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label="Video showcase de entrenamiento Legends Fit"
                className="w-full h-full object-cover object-center opacity-85"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/35 to-[#0a0a0a]/45" />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <div className="relative inline-block">
                <span className="phive-script text-5xl lg:text-7xl text-white absolute -top-9 -left-6 -rotate-6 drop-shadow">
                  SÉ
                </span>
                <h2 className="phive-title-1 text-[#ffffff] leading-[0.86]">
                  LEGENDS
                </h2>
              </div>
              <p className="mt-4 text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-[#d4d4d8]">
                DONDE SE FORJAN LAS LEYENDAS
              </p>
              <button
                type="button"
                onClick={onNavigateSchedule}
                className="mt-7 rounded-full bg-[#ffffff] text-[#0a0a0a] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#d4d4d8] transition-colors cursor-pointer"
              >
                VER HORARIOS
              </button>
            </div>
          </motion.div>
        </div>

        {/* Mobile Stacked Motivational Beats */}
        <div className="md:hidden px-4 py-16 space-y-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="text-center"
          >
            <span className="inline-block whitespace-nowrap phive-script text-3xl text-[#71717a] -rotate-3 mb-2">
              NO PARES
            </span>
            <h2 className="phive-title-1 text-[#0a0a0a] leading-[0.84]">
              ROMPE
            </h2>
            <h2 className="phive-title-2 text-[#0a0a0a] leading-[0.84] mt-1">
              TUS LÍMITES
            </h2>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em]">
              CADA REPETICIÓN TE ACERCA A QUIEN QUIERES SER
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="text-center"
          >
            <span className="inline-block whitespace-nowrap phive-script text-3xl text-[#71717a] rotate-2 mb-2">
              DISCIPLINA
            </span>
            <h2 className="phive-title-1 text-[#0a0a0a] leading-[0.84]">
              ENTRENA
            </h2>
            <h2 className="phive-title-2 text-[#0a0a0a] leading-[0.84] mt-1">
              SIN EXCUSAS
            </h2>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em]">
              EL DOLOR ES TEMPORAL · SER LEYENDA ES PARA SIEMPRE
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            className="relative h-[46vh] overflow-hidden border border-[#2e2e32] bg-[#0a0a0a]"
          >
            <video
              src={CLUB_VIDEOS.scrollShowcase}
              poster={CLUB_IMAGES.precisionDumbbells}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label="Video showcase de entrenamiento Legends Fit"
              className="w-full h-full object-cover object-center opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/30 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <span className="phive-script text-4xl text-white -rotate-6 mb-1">
                SÉ
              </span>
              <h2 className="phive-title-2 text-[#ffffff] leading-none">
                LEGENDS
              </h2>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#d4d4d8]">
                DONDE SE FORJAN LAS LEYENDAS
              </p>
              <button
                type="button"
                onClick={onNavigateSchedule}
                className="mt-5 rounded-full bg-[#ffffff] text-[#0a0a0a] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em]"
              >
                VER HORARIOS
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: CLASSES SHOWCASE (Pinned Title + Differential Parallax)
          ===================================================================== */}
      <section
        id="clases"
        ref={classesRef}
        data-dock-theme="light"
        className="relative bg-[#0a0a0a] text-[#f4f4f5] py-16 sm:py-28"
      >
        {/* Looping Background Video Layer */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-0"
        >
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            <video
              src={CLUB_VIDEOS.scrollShowcase}
              poster={CLUB_IMAGES.heroArchitecture}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover object-center opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/55 to-[#0a0a0a]" />
          </div>
        </div>

        <div className="max-w-[1500px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Center Sticky Title + Frosted Segmented Filter Pill */}
          <div className="lg:sticky lg:top-24 z-10 text-center max-w-2xl mx-auto mb-14 lg:mb-0 pointer-events-none">
            <RevealMask>
              <h2 className="phive-title-2 text-[#ffffff]">CLASES</h2>
            </RevealMask>
            <BlurReveal>
              <p className="mt-4 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#d4d4d8] leading-relaxed max-w-lg mx-auto">
                EL SUDOR DE HOY ES LA FUERZA DE MAÑANA. GRUPOS PRIVADOS DE MÁXIMO 12 ATLETAS.
              </p>
            </BlurReveal>

            {/* Frosted Glass Filter Pills (Saints & Stars Concept Bar) */}
            <div className="mt-6 pointer-events-auto inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 p-1.5">
              {CLASS_FILTERS.map((filter) => {
                const active = classFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setClassFilter(filter)}
                    className={`rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#ffffff] text-[#0a0a0a]'
                        : 'text-[#f4f4f5]/80 hover:text-[#ffffff]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pointer-events-auto">
              <button
                type="button"
                onClick={onNavigateSchedule}
                className="rounded-full border border-[#ffffff] text-[#ffffff] px-8 py-3 text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#ffffff] hover:text-[#0a0a0a] hover:scale-[1.03] transition-all duration-200 cursor-pointer"
              >
                EXPLORAR HORARIOS Y RESERVAR
              </button>
            </div>
          </div>

          {/* Tall Portrait Cards with Double-Inverse Curtain Reveal & 1200ms Hover Glide */}
          <div className="relative z-20 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-y-24 lg:mt-16">
            {(classFilter === 'TODAS'
              ? SHOWCASE_CLASSES
              : SHOWCASE_CLASSES.filter((c) => c.badge === classFilter)
            ).map((cls) => {
              const Icon = cls.icon;
              const parallaxY =
                cls.align === 'left' ? leftCardsY : rightCardsY;
              return (
                <motion.div
                  key={cls.id}
                  style={isDesktop ? { y: parallaxY } : undefined}
                  className={`flex justify-center ${
                    cls.align === 'left'
                      ? 'md:justify-start'
                      : 'md:justify-end md:mt-24'
                  }`}
                >
                  <button
                    type="button"
                    onClick={onNavigateSchedule}
                    className="group relative w-full max-w-[330px] aspect-[5/8] overflow-hidden border border-[#2e2e32] bg-[#141414] text-left cursor-pointer"
                  >
                    <CurtainFrame className="w-full h-full">
                      <SafeImage
                        src={cls.image}
                        alt={cls.title}
                        className="w-full h-full object-cover opacity-80 ss-luxury-glide group-hover:scale-[1.04] group-hover:opacity-95 motion-reduce:transition-none"
                      />
                    </CurtainFrame>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/25 to-transparent pointer-events-none" />

                    {/* Top Motivational Kicker */}
                    <span className="absolute top-4 left-4 right-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4d4d8]">
                      {cls.kicker}
                    </span>

                    {/* Bottom Left: Sport Icon + Condensed Title */}
                    <div className="absolute bottom-5 left-5 right-24 flex flex-col gap-2">
                      <Icon className="w-5 h-5 text-white" />
                      <span className="font-display text-3xl uppercase text-white leading-none">
                        {cls.title}
                      </span>
                    </div>

                    {/* Bottom Right: Dark-bordered Oval Badge */}
                    <span className="absolute bottom-5 right-5 rounded-full border border-[#f4f4f5]/70 bg-[#0a0a0a]/80 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#ffffff] group-hover:bg-[#ffffff] group-hover:text-[#0a0a0a] group-hover:border-[#ffffff] transition-colors">
                      {cls.badge}
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3B: HORIZONTAL SCROLL-SCRUBBED MONOCHROME FILMSTRIP (#comunidad)
          ===================================================================== */}
      <section
        id="comunidad"
        ref={filmstripRef}
        data-dock-theme="light"
        className="bg-[#0a0a0a] text-[#f4f4f5] border-t border-[#2e2e32] py-20 sm:py-28 overflow-x-clip"
      >
        <div className="max-w-[1500px] mx-auto px-4 sm:px-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[#a1a1aa] mb-2">
              COMUNIDAD & ARQUITECTURA
            </span>
            <RevealMask>
              <h2 className="phive-headline text-[#ffffff]">
                PERTENECE AL ESTÁNDAR LEGENDS
              </h2>
            </RevealMask>
          </div>
          <BlurReveal className="max-w-md">
            <p className="text-xs uppercase tracking-[0.14em] text-[#a1a1aa] leading-relaxed">
              ENTRENAMIENTO DE ÉLITE, RECUPERACIÓN Y UNA COMUNIDAD SIN DISTRACCIONES.
            </p>
          </BlurReveal>
        </div>

        {/* Desktop Scrubbed Horizontal Filmstrip */}
        <div className="hidden md:block overflow-hidden">
          <motion.div
            style={{ x: filmstripX }}
            className="flex items-start gap-6 px-8 w-max will-change-transform"
          >
            {COMMUNITY_FILMSTRIP.map((item, idx) => (
              <div
                key={item.id}
                className={`group shrink-0 ${item.widthClass} ${item.offsetClass}`}
              >
                <div
                  className={`relative ${item.aspectClass} overflow-hidden rounded-2xl border border-[#2e2e32] bg-[#141414]`}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 ss-luxury-glide group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="block text-[9px] font-mono uppercase tracking-[0.2em] text-[#d4d4d8]">
                      {item.tag}
                    </span>
                    <span className="block font-display text-2xl uppercase text-[#ffffff] leading-none mt-1">
                      {item.label}
                    </span>
                    {/* Segmented story progress bars */}
                    <div className="mt-3 grid grid-cols-3 gap-1.5">
                      {[0, 1, 2].map((seg) => (
                        <span
                          key={seg}
                          className={`h-[2px] ${
                            seg <= idx % 3 ? 'bg-[#ffffff]' : 'bg-[#ffffff]/25'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Mobile Horizontal Snap Carousel (Zero Page Horizontal Overflow) */}
        <div className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 pb-4 phive-scroll">
          {COMMUNITY_FILMSTRIP.map((item, idx) => (
            <div
              key={item.id}
              className="group shrink-0 w-[78vw] snap-center"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#2e2e32] bg-[#141414]">
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="block text-[9px] font-mono uppercase tracking-[0.2em] text-[#d4d4d8]">
                    {item.tag}
                  </span>
                  <span className="block font-display text-2xl uppercase text-[#ffffff] leading-none mt-1">
                    {item.label}
                  </span>
                  <div className="mt-3 grid grid-cols-3 gap-1.5">
                    {[0, 1, 2].map((seg) => (
                      <span
                        key={seg}
                        className={`h-[2px] ${
                          seg <= idx % 3 ? 'bg-[#ffffff]' : 'bg-[#ffffff]/25'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: LEGENDS APP & MEMBRESÍAS VIP (Scroll Tilt + Stagger Cards)
          ===================================================================== */}
      <section
        id="app-legends"
        ref={appRef}
        data-dock-theme="light"
        className="bg-[#0a0a0a] text-[#f4f4f5] border-t border-[#2e2e32]"
      >
        {/* Block A: LEGENDS APP Area Only (Infinite Looping Logo Reveal Background) */}
        <div className="relative overflow-hidden py-24 sm:py-32">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none z-0"
          >
            <video
              src={CLUB_VIDEOS.logoReveal}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover object-center opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/85 via-[#0a0a0a]/50 to-[#0a0a0a]" />
          </div>

          <div className="max-w-[1500px] mx-auto px-4 sm:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="inline-block text-[10px] font-bold uppercase tracking-[0.22em] text-[#a1a1aa]">
                ECOSISTEMA DIGITAL VIP
              </span>
              <RevealMask>
                <h2 className="phive-title-2 text-[#ffffff]">LEGENDS APP</h2>
              </RevealMask>
              <BlurReveal>
                <p className="text-sm sm:text-base uppercase tracking-[0.12em] text-[#f4f4f5]/80 leading-relaxed max-w-lg">
                  RESERVA TUS CLASES EN SEGUNDOS, ACCEDE A TU EVALUACIÓN BIOMÉTRICA INBODY, CONTROLA TUS PASES DE INVITADO VIP Y MUCHO MÁS.
                </p>
              </BlurReveal>

              {/* Light Metallic Store Badges */}
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenVisitModal('Black Legend')}
                  className="bg-[#f4f4f5] text-[#0a0a0a] px-6 py-3 flex items-center gap-3 hover:bg-[#d4d4d8] transition-colors cursor-pointer"
                >
                  <Smartphone className="w-5 h-5" />
                  <div className="text-left leading-tight">
                    <span className="block text-[9px] uppercase tracking-wider font-bold">
                      DISPONIBLE EN
                    </span>
                    <span className="font-display text-lg uppercase">
                      App Store
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenVisitModal('Black Legend')}
                  className="bg-[#f4f4f5] text-[#0a0a0a] px-6 py-3 flex items-center gap-3 hover:bg-[#d4d4d8] transition-colors cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <div className="text-left leading-tight">
                    <span className="block text-[9px] uppercase tracking-wider font-bold">
                      DISPONIBLE EN
                    </span>
                    <span className="font-display text-lg uppercase">
                      Google Play
                    </span>
                  </div>
                </button>
              </div>
            </motion.div>

            {/* Right Column: Scroll-Tilted Dark iPhone + Counter-Rotating Steel Cord */}
            <div className="lg:col-span-6 flex justify-center relative mt-6 lg:mt-0">
              <div className="relative w-full max-w-[360px] flex flex-col items-center">
                {/* Counter-rotating Taut Diagonal Steel Cord */}
                <motion.div
                  style={isDesktop ? { rotate: cordRotate } : { rotate: -10 }}
                  aria-hidden="true"
                  className="absolute inset-x-2 inset-y-6 border-t-2 border-b-2 border-[#d4d4d8]/75 pointer-events-none"
                />

                {/* iPhone Frame */}
                <motion.div
                  style={isDesktop ? { y: phoneY, rotate: phoneRotate } : undefined}
                  className="relative z-10 w-[265px] rounded-[36px] border-[6px] border-[#2e2e32] bg-[#050505] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
                >
                  <div className="w-20 h-4 bg-[#0a0a0a] rounded-full mx-auto mb-4 border border-[#2e2e32]" />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xl uppercase text-[#ffffff]">
                        LEGENDS
                      </span>
                      <span className="text-[9px] font-mono uppercase px-2 py-0.5 bg-[#ffffff] text-[#0a0a0a] font-bold">
                        BLACK VIP
                      </span>
                    </div>

                    <div className="bg-[#141414] border border-[#2e2e32] p-3 space-y-1">
                      <span className="text-[9px] uppercase tracking-widest text-[#a1a1aa]">
                        PRÓXIMA SESIÓN
                      </span>
                      <p className="font-display text-xl uppercase text-[#f4f4f5]">
                        FUERZA OLÍMPICA
                      </p>
                      <span className="block text-[10px] font-mono text-[#d4d4d8]">
                        HOY · 06:30 HRS · RACKS VIP
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-[#141414] border border-[#2e2e32] p-3">
                        <span className="text-[9px] uppercase text-[#a1a1aa] block">
                          INBODY SCORE
                        </span>
                        <span className="font-display text-2xl text-[#ffffff]">
                          94/100
                        </span>
                      </div>
                      <div className="bg-[#141414] border border-[#2e2e32] p-3 flex flex-col justify-between">
                        <span className="text-[9px] uppercase text-[#a1a1aa] block">
                          ACCESO QR
                        </span>
                        <QrCode className="w-6 h-6 text-[#f4f4f5]" />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onNavigateSchedule}
                      className="w-full rounded-full bg-[#ffffff] text-[#0a0a0a] py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] hover:bg-[#d4d4d8] transition-colors cursor-pointer"
                    >
                      RESERVAR CLASE
                    </button>
                  </div>
                </motion.div>

                {/* Chiseled Dark Stone Plinth */}
                <div className="w-[300px] h-10 bg-gradient-to-b from-[#2e2e32] to-[#141414] border border-[#2e2e32] -mt-3 shadow-2xl" />
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Block B: Membresías VIP Strip (Solid #0a0a0a, Separate from Video Background) */}
        <div
          id="membresias"
          className="bg-[#0a0a0a] border-t border-[#2e2e32] py-20 sm:py-24"
        >
          <div className="max-w-[1500px] mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#a1a1aa]">
                  ACCESO LIMITADO POR CAPACIDAD
                </span>
                <RevealMask>
                  <h3 className="phive-headline text-[#f4f4f5] mt-1">
                    MEMBRESÍAS VIP LEGENDS
                  </h3>
                </RevealMask>
              </div>

              {/* Billing Toggle */}
              <div className="inline-flex border border-[#2e2e32] bg-[#141414] p-1 self-start">
                <button
                  type="button"
                  onClick={() => setBillingMode('monthly')}
                  className={`px-5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    billingMode === 'monthly'
                      ? 'bg-[#ffffff] text-[#0a0a0a]'
                      : 'text-[#f4f4f5]/70 hover:text-[#ffffff]'
                  }`}
                >
                  MENSUAL
                </button>
                <button
                  type="button"
                  onClick={() => setBillingMode('annual')}
                  className={`px-5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    billingMode === 'annual'
                      ? 'bg-[#ffffff] text-[#0a0a0a]'
                      : 'text-[#f4f4f5]/70 hover:text-[#ffffff]'
                  }`}
                >
                  ANUAL (-17%)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {MEMBERSHIP_PLANS.map((plan, idx) => {
                const price =
                  billingMode === 'monthly'
                    ? plan.monthlyPrice
                    : plan.annualPrice;
                const isFeatured = Boolean(plan.featured);
                return (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.1 }}
                    className={`flex flex-col justify-between p-7 border transition-colors ${
                      isFeatured
                        ? 'bg-[#141414] border-[#ffffff]'
                        : 'bg-[#0a0a0a] border-[#2e2e32] hover:border-[#ffffff]/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <h4 className="font-display text-3xl uppercase text-[#ffffff]">
                          {plan.name}
                        </h4>
                        {plan.badge && (
                          <span className="px-3 py-1 bg-[#ffffff] text-[#0a0a0a] text-[10px] font-bold uppercase tracking-[0.16em]">
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs uppercase tracking-wider text-[#a1a1aa] mb-6">
                        {plan.tagline}
                      </p>

                      <div className="flex items-baseline gap-1.5 mb-6 pb-6 border-b border-[#2e2e32]">
                        <span className="font-display text-5xl text-[#f4f4f5]">
                          {price}
                        </span>
                        <span className="text-xs uppercase tracking-widest text-[#a1a1aa]">
                          / MES
                        </span>
                      </div>

                      <ul className="space-y-3 mb-8">
                        {plan.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-3 text-xs uppercase tracking-wide text-[#f4f4f5]/90"
                          >
                            <Check className="w-4 h-4 text-[#ffffff] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenVisitModal(plan.name)}
                      className={`w-full rounded-full py-3.5 text-xs font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                        isFeatured
                          ? 'bg-[#ffffff] text-[#0a0a0a] hover:bg-[#d4d4d8]'
                          : 'border border-[#ffffff] text-[#ffffff] hover:bg-[#ffffff] hover:text-[#0a0a0a]'
                      }`}
                    >
                      {plan.ctaLabel}
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* 2026 Membership FAQ Accordion (CSS Grid-Row Interpolation) */}
            <div className="mt-16 pt-12 border-t border-[#2e2e32]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#a1a1aa]">
                  2026 · DETALLES DE MEMBRESÍA
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#71717a]">
                  PREGUNTAS FRECUENTES
                </span>
              </div>

              <div className="divide-y divide-[#2e2e32] border-y border-[#2e2e32]">
                {MEMBERSHIP_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.q} className="py-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#f4f4f5] group-hover:text-[#ffffff]">
                          {faq.q}
                        </span>
                        <Plus
                          className={`w-4 h-4 text-[#ffffff] shrink-0 transition-transform duration-300 ${
                            isOpen ? 'rotate-45' : 'rotate-0'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        className={`ss-accordion-grid ${
                          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-5 pr-8 text-xs sm:text-sm text-[#a1a1aa] leading-relaxed">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: PRE-FOOTER CONVERSION ("#ÚNETE A LEGENDS" PINNED REVEAL)
          ===================================================================== */}
      <section
        ref={prefooterRef}
        data-dock-theme="dark"
        className="relative bg-[#f4f4f5] text-[#0a0a0a] md:h-[200vh]"
      >
        {/* Desktop Sticky Stage */}
        <div className="hidden md:flex md:sticky md:top-0 md:h-screen flex-col items-center justify-center overflow-hidden px-4 sm:px-8">
          <svg
            viewBox="0 0 1440 320"
            className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,120 C360,260 1080,0 1440,150"
              fill="none"
              stroke="#0a0a0a"
              strokeWidth="1.5"
            />
            <path
              d="M0,220 C480,60 960,300 1440,90"
              fill="none"
              stroke="#0a0a0a"
              strokeWidth="1.5"
            />
          </svg>

          <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
            {/* Stepped / Contoured #0a0a0a Dark Silhouette Card */}
            <motion.div
              style={{ scale: prefooterScale }}
              className="relative w-full bg-[#0a0a0a] text-[#ffffff] rounded-[36px] sm:rounded-[52px] px-6 sm:px-14 py-14 sm:py-20 text-center shadow-2xl border border-[#2e2e32]"
            >
              <motion.span
                style={{
                  opacity: pfFollowOpacity,
                  scale: pfFollowScale,
                  rotate: pfFollowRotate,
                }}
                className="phive-script text-3xl sm:text-5xl text-white absolute top-6 right-8 sm:right-14 inline-block"
              >
                SÍGUENOS
              </motion.span>

              <div className="flex flex-col items-center leading-[0.86]">
                <motion.span
                  style={{ opacity: pfEyebrowOpacity, y: pfEyebrowY }}
                  className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#a1a1aa] mb-4"
                >
                  TU MEJOR VERSIÓN EMPIEZA HOY
                </motion.span>
                <motion.span
                  style={{ opacity: pfJoinOpacity, y: pfJoinY }}
                  className="font-display text-3xl sm:text-5xl uppercase tracking-wider text-[#d4d4d8]"
                >
                  # ÚNETE A
                </motion.span>
                <motion.span
                  style={{
                    opacity: pfLegendsOpacity,
                    scale: pfLegendsScale,
                    y: pfLegendsY,
                  }}
                  className="phive-title-1 text-[#ffffff] my-1 inline-block"
                >
                  LEGENDS
                </motion.span>
                <motion.span
                  style={{ opacity: pfClubOpacity, y: pfClubY }}
                  className="font-display text-4xl sm:text-6xl uppercase tracking-wider text-[#d4d4d8]"
                >
                  CLUB VIP
                </motion.span>
              </div>
            </motion.div>

            {/* Centered Black-Bordered Oval Pill CTA */}
            <motion.button
              type="button"
              style={{ opacity: pfCtaOpacity, y: pfCtaY }}
              onClick={() => onOpenVisitModal('Black Legend')}
              className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#0a0a0a] px-10 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#ffffff] hover:scale-[1.03] transition-all duration-200 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              SABER MÁS & VISITA VIP
            </motion.button>
          </div>
        </div>

        {/* Mobile Stacked Fallback */}
        <div className="md:hidden relative overflow-hidden py-16 px-4">
          <svg
            viewBox="0 0 1440 320"
            className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,120 C360,260 1080,0 1440,150"
              fill="none"
              stroke="#0a0a0a"
              strokeWidth="1.5"
            />
            <path
              d="M0,220 C480,60 960,300 1440,90"
              fill="none"
              stroke="#0a0a0a"
              strokeWidth="1.5"
            />
          </svg>

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="relative w-full bg-[#0a0a0a] text-[#ffffff] rounded-[36px] px-6 py-10 text-center shadow-2xl border border-[#2e2e32]"
            >
              <div className="flex justify-end mb-3">
                <motion.span
                  initial={{ opacity: 0, scale: 1.15, rotate: -12 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.3 }}
                  className="phive-script text-2xl text-white inline-block"
                >
                  SÍGUENOS
                </motion.span>
              </div>

              <div className="flex flex-col items-center leading-[0.86]">
                <motion.span
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: 0.05 }}
                  className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#a1a1aa] mb-4"
                >
                  TU MEJOR VERSIÓN EMPIEZA HOY
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                  className="font-display text-3xl uppercase tracking-wider text-[#d4d4d8]"
                >
                  # ÚNETE A
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, scale: 0.88, y: 28 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: 0.25 }}
                  className="phive-title-1 text-[#ffffff] my-1 inline-block"
                >
                  LEGENDS
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: 0.35 }}
                  className="font-display text-4xl uppercase tracking-wider text-[#d4d4d8]"
                >
                  CLUB VIP
                </motion.span>
              </div>
            </motion.div>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: 0.45 }}
              onClick={() => onOpenVisitModal('Black Legend')}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#0a0a0a] px-9 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              SABER MÁS & VISITA VIP
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
}
