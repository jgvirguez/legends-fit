export type PillarKey = 'fuerza' | 'cardio' | 'coaching';
export type DisciplineKey = 'all' | 'fuerza' | 'metabolico' | 'movilidad';
export type DayKey = 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado';
export type BillingMode = 'monthly' | 'annual';

export const WHATSAPP_NUMBER = '15550192834';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const BASE = import.meta.env.BASE_URL;

export const CLUB_IMAGES = {
  heroArchitecture: `${BASE}src/assets/images/hero_gym_architecture_1796669049718.jpg`,
  steelDetail: `${BASE}src/assets/images/club_steel_detail_legends.jpg`,
  precisionDumbbells: `${BASE}src/assets/images/zone_precision_dumbbells_legends.jpg`,
  olympicRacks: `${BASE}src/assets/images/zone_olympic_racks_1796669050364.jpg`,
  cardioTreadmill: `${BASE}src/assets/images/zone_cardio_treadmill_legends.jpg`,
  biomechanicsBenches: `${BASE}src/assets/images/zone_biomechanics_benches_1796669051309.jpg`,
} as const;

export const CLUB_VIDEOS = {
  logoReveal: `${BASE}videos/logo-reveal.mp4`,
  scrollShowcase: `${BASE}videos/legends-scroll.mp4`,
} as const;

export const CLUB_AUDIO = {
  themeSong: `${BASE}audio/warriors.mp3`,
} as const;

export interface PillarItem {
  key: PillarKey;
  title: string;
  description: string;
  previewImg: string;
  previewAlt: string;
  previewTag: string;
  previewTitle: string;
  icon: 'dumbbell' | 'gauge' | 'activity';
}

export const CLUB_PILLARS: PillarItem[] = [
  {
    key: 'fuerza',
    title: 'Equipamiento exclusivo Legends',
    description: 'Mancuernas de acero moleteado y bancos de alta estabilidad.',
    previewImg: CLUB_IMAGES.steelDetail,
    previewAlt: 'Detalle de placa metálica y mancuerna moleteada Legends Fit',
    previewTag: 'Zona Fuerza',
    previewTitle: 'Acero calibrado y agarre de competición',
    icon: 'dumbbell',
  },
  {
    key: 'cardio',
    title: 'Zona metabólica de alto impacto',
    description: 'Cintas de amortiguación dinámica y telemetría en tiempo real.',
    previewImg: CLUB_IMAGES.cardioTreadmill,
    previewAlt: 'Cinta de correr profesional con detalles en rojo en zona metabólica',
    previewTag: 'Zona Metabólica',
    previewTitle: 'Cintas de amortiguación dinámica y alto impacto',
    icon: 'gauge',
  },
  {
    key: 'coaching',
    title: 'Coaching y seguimiento biométrico',
    description: 'Planificación mensual personalizada con entrenadores certificados.',
    previewImg: CLUB_IMAGES.biomechanicsBenches,
    previewAlt: 'Bancos profesionales con placa Legends Fit en estudio VIP',
    previewTag: 'Coaching VIP',
    previewTitle: 'Biomecánica personalizada y seguimiento real',
    icon: 'activity',
  },
];

export interface ClubZone {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  mobileTitle: string;
  mobileDescription: string;
  image: string;
  alt: string;
  imageFitClass?: string;
  accentVariant: 'primary' | 'secondary';
  showOnMobileCarousel?: boolean;
}

export const CLUB_ZONES: ClubZone[] = [
  {
    id: 'mancuernas',
    title: 'Mancuernas de Precisión',
    subtitle: 'De 2.5 kg a 60 kg',
    description: 'Recubrimiento de uretano de alta densidad y agarre anatómico cromado.',
    mobileTitle: 'Mancuernas de Precisión',
    mobileDescription: 'Acero moleteado hasta 60 kg.',
    image: CLUB_IMAGES.precisionDumbbells,
    alt: 'Mancuernas Legends Fit con luz cálida',
    accentVariant: 'primary',
    showOnMobileCarousel: true,
  },
  {
    id: 'racks',
    title: 'Racks y Discos Olímpicos',
    subtitle: 'Estaciones de potencia',
    description: 'Placas de goma virgen sin rebote y estructuras de acero reforzado.',
    mobileTitle: 'Racks y Discos',
    mobileDescription: 'Estaciones olímpicas sin esperas.',
    image: CLUB_IMAGES.olympicRacks,
    alt: 'Discos olímpicos Legends Fit en rack',
    accentVariant: 'primary',
    showOnMobileCarousel: true,
  },
  {
    id: 'cardio',
    title: 'Cardio y Potencia',
    subtitle: 'Sistema de absorción',
    description: 'Cintas de alto rendimiento diseñadas para sprints e intervalos sin impacto articular.',
    mobileTitle: 'Cardio y Potencia',
    mobileDescription: 'Cintas de absorción dinámica.',
    image: CLUB_IMAGES.cardioTreadmill,
    alt: 'Cinta de correr profesional con detalles en rojo',
    imageFitClass: 'object-contain bg-[#0a0a0a]',
    accentVariant: 'secondary',
    showOnMobileCarousel: true,
  },
  {
    id: 'biomecanica',
    title: 'Biomecánica y Bancos',
    subtitle: 'Tapicería técnica',
    description: 'Ajustes milimétricos y base sólida para levantamientos pesados con total seguridad.',
    mobileTitle: 'Biomecánica VIP',
    mobileDescription: 'Bancos de ajuste milimétrico.',
    image: CLUB_IMAGES.biomechanicsBenches,
    alt: 'Bancos profesionales con placa Legends Fit',
    accentVariant: 'primary',
    showOnMobileCarousel: true,
  },
  {
    id: 'peso-libre',
    title: 'Zona de Peso Libre',
    subtitle: 'Acceso sin esperas',
    description: 'Múltiples estaciones duplicadas para garantizar fluidez en horas pico.',
    mobileTitle: 'Zona de Peso Libre',
    mobileDescription: 'Estaciones duplicadas sin esperas.',
    image: CLUB_IMAGES.steelDetail,
    alt: 'Detalle de placa Legends Fit en rack',
    accentVariant: 'primary',
    showOnMobileCarousel: false,
  },
  {
    id: 'arquitectura',
    title: 'Arquitectura e Iluminación',
    subtitle: 'Climatización inteligente',
    description: 'Iluminación LED lineal y ventilación renovada para una atmósfera inmersiva.',
    mobileTitle: 'Arquitectura LED',
    mobileDescription: 'Climatización e iluminación lineal.',
    image: CLUB_IMAGES.heroArchitecture,
    alt: 'Techo industrial con iluminación LED lineal Legends Fit',
    accentVariant: 'primary',
    showOnMobileCarousel: false,
  },
];

export interface MembershipPlan {
  id: 'Club Essential' | 'Black Legend' | 'Private Concierge';
  name: string;
  tagline: string;
  monthlyPrice: string;
  annualPrice: string;
  featured?: boolean;
  badge?: string;
  features: string[];
  ctaLabel: string;
  mobileSummary?: string;
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'Club Essential',
    name: 'Club Essential',
    tagline: 'Acceso completo en horario valle',
    monthlyPrice: '$50',
    annualPrice: '$42',
    features: [
      'Acceso de 05:30 a 16:00 hrs',
      'Todas las zonas de fuerza y cardio',
      'Vestidores VIP y toalla incluida',
    ],
    ctaLabel: 'Solicitar Essential',
    mobileSummary: 'Horario valle 05:30 – 16:00',
  },
  {
    id: 'Black Legend',
    name: 'Black Legend',
    tagline: 'La experiencia VIP completa',
    monthlyPrice: '$75',
    annualPrice: '$62',
    featured: true,
    badge: 'RECOMENDADA',
    features: [
      'Acceso ilimitado 05:30 a 23:00 hrs',
      '2 sesiones de coaching privado al mes',
      'Evaluación biométrica InBody mensual',
      '4 pases de invitado VIP al mes',
    ],
    ctaLabel: 'Unirme a Black Legend',
    mobileSummary: 'Horario completo, 2 sesiones privadas al mes, evaluación InBody y 4 pases de invitado.',
  },
  {
    id: 'Private Concierge',
    name: 'Private Concierge',
    tagline: 'Entrenamiento 100% dedicado',
    monthlyPrice: '$100',
    annualPrice: '$83',
    features: [
      'Todo lo incluido en Black Legend',
      '8 sesiones de entrenamiento personal',
      'Locker privado permanente y lavandería',
    ],
    ctaLabel: 'Consultar Concierge',
    mobileSummary: '8 sesiones personales al mes + locker permanente.',
  },
];

export interface ClassSession {
  id: string;
  day: DayKey;
  time: string;
  duration: string;
  category: Exclude<DisciplineKey, 'all'>;
  categoryLabel: string;
  title: string;
  location: string;
  coach: string;
  levelOrIntensity: string;
  initialSpots: number;
}

export const DAYS_OF_WEEK: DayKey[] = [
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
];

export const DISCIPLINE_FILTERS: { key: DisciplineKey; label: string }[] = [
  { key: 'all', label: 'Todas' },
  { key: 'fuerza', label: 'Fuerza' },
  { key: 'metabolico', label: 'Metabólico' },
  { key: 'movilidad', label: 'Movilidad' },
];

export const WEEKLY_SCHEDULE: ClassSession[] = [
  // Lunes (exact Stitch reference sessions)
  {
    id: 'lun-0630',
    day: 'Lunes',
    time: '06:30',
    duration: '60 min',
    category: 'fuerza',
    categoryLabel: 'Fuerza',
    title: 'Fuerza Olímpica & Potencia',
    location: 'Zona de Racks Calibrados',
    coach: 'Coach Diego Vargas',
    levelOrIntensity: 'Nivel: Todos',
    initialSpots: 4,
  },
  {
    id: 'lun-0800',
    day: 'Lunes',
    time: '08:00',
    duration: '45 min',
    category: 'metabolico',
    categoryLabel: 'Metabólico',
    title: 'Legends Burn HIIT',
    location: 'Zona de Cintas & Trineos',
    coach: 'Coach Valeria Soto',
    levelOrIntensity: 'Intensidad: Alta',
    initialSpots: 2,
  },
  {
    id: 'lun-1230',
    day: 'Lunes',
    time: '12:30',
    duration: '50 min',
    category: 'movilidad',
    categoryLabel: 'Movilidad',
    title: 'Core & Recuperación Activa',
    location: 'Estudio Privado',
    coach: 'Coach Andrés Nava',
    levelOrIntensity: 'Nivel: Todos',
    initialSpots: 6,
  },
  {
    id: 'lun-1830',
    day: 'Lunes',
    time: '18:30',
    duration: '60 min',
    category: 'fuerza',
    categoryLabel: 'Fuerza',
    title: 'Hipertrofia & Biomecánica',
    location: 'Zona de Peso Libre',
    coach: 'Coach Diego Vargas',
    levelOrIntensity: 'Nivel: Intermedio',
    initialSpots: 5,
  },
  {
    id: 'lun-2000',
    day: 'Lunes',
    time: '20:00',
    duration: '50 min',
    category: 'metabolico',
    categoryLabel: 'Metabólico',
    title: 'Night Conditioning Club',
    location: 'Planta Principal VIP',
    coach: 'Coach Valeria Soto',
    levelOrIntensity: 'Intensidad: Alta',
    initialSpots: 7,
  },

  // Martes
  {
    id: 'mar-0630',
    day: 'Martes',
    time: '06:30',
    duration: '45 min',
    category: 'metabolico',
    categoryLabel: 'Metabólico',
    title: 'Sprint & Sled Conditioning',
    location: 'Zona de Cintas & Trineos',
    coach: 'Coach Valeria Soto',
    levelOrIntensity: 'Intensidad: Alta',
    initialSpots: 3,
  },
  {
    id: 'mar-0900',
    day: 'Martes',
    time: '09:00',
    duration: '60 min',
    category: 'fuerza',
    categoryLabel: 'Fuerza',
    title: 'Tren Inferior & Cadena Posterior',
    location: 'Zona de Racks Calibrados',
    coach: 'Coach Diego Vargas',
    levelOrIntensity: 'Nivel: Todos',
    initialSpots: 5,
  },
  {
    id: 'mar-1300',
    day: 'Martes',
    time: '13:00',
    duration: '50 min',
    category: 'movilidad',
    categoryLabel: 'Movilidad',
    title: 'Descompresión Espinal & Cadera',
    location: 'Estudio Privado',
    coach: 'Coach Andrés Nava',
    levelOrIntensity: 'Nivel: Todos',
    initialSpots: 8,
  },
  {
    id: 'mar-1900',
    day: 'Martes',
    time: '19:00',
    duration: '60 min',
    category: 'fuerza',
    categoryLabel: 'Fuerza',
    title: 'Upper Body Precision Lab',
    location: 'Zona de Peso Libre',
    coach: 'Coach Diego Vargas',
    levelOrIntensity: 'Nivel: Intermedio',
    initialSpots: 4,
  },

  // Miércoles
  {
    id: 'mie-0630',
    day: 'Miércoles',
    time: '06:30',
    duration: '60 min',
    category: 'fuerza',
    categoryLabel: 'Fuerza',
    title: 'Halterofilia Técnica VIP',
    location: 'Zona de Racks Calibrados',
    coach: 'Coach Diego Vargas',
    levelOrIntensity: 'Nivel: Intermedio',
    initialSpots: 3,
  },
  {
    id: 'mie-0800',
    day: 'Miércoles',
    time: '08:00',
    duration: '50 min',
    category: 'movilidad',
    categoryLabel: 'Movilidad',
    title: 'Movilidad Articular & Control Motor',
    location: 'Estudio Privado',
    coach: 'Coach Andrés Nava',
    levelOrIntensity: 'Nivel: Todos',
    initialSpots: 6,
  },
  {
    id: 'mie-1800',
    day: 'Miércoles',
    time: '18:00',
    duration: '45 min',
    category: 'metabolico',
    categoryLabel: 'Metabólico',
    title: 'Threshold Engine 45',
    location: 'Zona de Cintas & Trineos',
    coach: 'Coach Valeria Soto',
    levelOrIntensity: 'Intensidad: Alta',
    initialSpots: 2,
  },
  {
    id: 'mie-1930',
    day: 'Miércoles',
    time: '19:30',
    duration: '60 min',
    category: 'fuerza',
    categoryLabel: 'Fuerza',
    title: 'Fuerza Estructural & Core',
    location: 'Zona de Peso Libre',
    coach: 'Coach Diego Vargas',
    levelOrIntensity: 'Nivel: Todos',
    initialSpots: 5,
  },

  // Jueves
  {
    id: 'jue-0700',
    day: 'Jueves',
    time: '07:00',
    duration: '45 min',
    category: 'metabolico',
    categoryLabel: 'Metabólico',
    title: 'Metabolic Burn Intervals',
    location: 'Zona de Cintas & Trineos',
    coach: 'Coach Valeria Soto',
    levelOrIntensity: 'Intensidad: Alta',
    initialSpots: 4,
  },
  {
    id: 'jue-1230',
    day: 'Jueves',
    time: '12:30',
    duration: '50 min',
    category: 'movilidad',
    categoryLabel: 'Movilidad',
    title: 'Respiración & Recuperación Neuromuscular',
    location: 'Estudio Privado',
    coach: 'Coach Andrés Nava',
    levelOrIntensity: 'Nivel: Todos',
    initialSpots: 7,
  },
  {
    id: 'jue-1830',
    day: 'Jueves',
    time: '18:30',
    duration: '60 min',
    category: 'fuerza',
    categoryLabel: 'Fuerza',
    title: 'Biomecánica de Empuje & Tracción',
    location: 'Zona de Peso Libre',
    coach: 'Coach Diego Vargas',
    levelOrIntensity: 'Nivel: Intermedio',
    initialSpots: 3,
  },
  {
    id: 'jue-2000',
    day: 'Jueves',
    time: '20:00',
    duration: '50 min',
    category: 'metabolico',
    categoryLabel: 'Metabólico',
    title: 'Night Conditioning Club',
    location: 'Planta Principal VIP',
    coach: 'Coach Valeria Soto',
    levelOrIntensity: 'Intensidad: Alta',
    initialSpots: 6,
  },

  // Viernes
  {
    id: 'vie-0630',
    day: 'Viernes',
    time: '06:30',
    duration: '60 min',
    category: 'fuerza',
    categoryLabel: 'Fuerza',
    title: 'Full Body Power Legends',
    location: 'Zona de Racks Calibrados',
    coach: 'Coach Diego Vargas',
    levelOrIntensity: 'Nivel: Todos',
    initialSpots: 4,
  },
  {
    id: 'vie-0800',
    day: 'Viernes',
    time: '08:00',
    duration: '45 min',
    category: 'metabolico',
    categoryLabel: 'Metabólico',
    title: 'Legends Burn HIIT',
    location: 'Zona de Cintas & Trineos',
    coach: 'Coach Valeria Soto',
    levelOrIntensity: 'Intensidad: Alta',
    initialSpots: 2,
  },
  {
    id: 'vie-1730',
    day: 'Viernes',
    time: '17:30',
    duration: '50 min',
    category: 'movilidad',
    categoryLabel: 'Movilidad',
    title: 'Reset Postural & Estabilidad',
    location: 'Estudio Privado',
    coach: 'Coach Andrés Nava',
    levelOrIntensity: 'Nivel: Todos',
    initialSpots: 6,
  },
  {
    id: 'vie-1900',
    day: 'Viernes',
    time: '19:00',
    duration: '60 min',
    category: 'fuerza',
    categoryLabel: 'Fuerza',
    title: 'Hipertrofia & Acero Calibrado',
    location: 'Zona de Peso Libre',
    coach: 'Coach Diego Vargas',
    levelOrIntensity: 'Nivel: Intermedio',
    initialSpots: 5,
  },

  // Sábado
  {
    id: 'sab-0830',
    day: 'Sábado',
    time: '08:30',
    duration: '60 min',
    category: 'fuerza',
    categoryLabel: 'Fuerza',
    title: 'Saturday Legends Strength Club',
    location: 'Zona de Racks Calibrados',
    coach: 'Coach Diego Vargas',
    levelOrIntensity: 'Nivel: Todos',
    initialSpots: 3,
  },
  {
    id: 'sab-1000',
    day: 'Sábado',
    time: '10:00',
    duration: '50 min',
    category: 'metabolico',
    categoryLabel: 'Metabólico',
    title: 'Weekend Engine Conditioning',
    location: 'Planta Principal VIP',
    coach: 'Coach Valeria Soto',
    levelOrIntensity: 'Intensidad: Alta',
    initialSpots: 4,
  },
  {
    id: 'sab-1130',
    day: 'Sábado',
    time: '11:30',
    duration: '55 min',
    category: 'movilidad',
    categoryLabel: 'Movilidad',
    title: 'Longevidad Atlética & Flow',
    location: 'Estudio Privado',
    coach: 'Coach Andrés Nava',
    levelOrIntensity: 'Nivel: Todos',
    initialSpots: 7,
  },
];

export interface DisciplineHighlight {
  id: string;
  title: string;
  kicker: string;
  description: string;
  image: string;
  alt: string;
  kickerTone: 'primary' | 'secondary';
}

export const KEY_DISCIPLINES: DisciplineHighlight[] = [
  {
    id: 'fuerza-potencia',
    title: 'Fuerza & Potencia',
    kicker: 'Progresión medible',
    description:
      'Entrenamiento estructurado con barras olímpicas y discos calibrados bajo supervisión técnica.',
    image: CLUB_IMAGES.olympicRacks,
    alt: 'Fuerza Olímpica Legends Fit',
    kickerTone: 'primary',
  },
  {
    id: 'metabolic-burn',
    title: 'Metabolic Burn',
    kicker: 'Alta capacidad aeróbica',
    description:
      'Intervalos de alta intensidad diseñados para maximizar el gasto energético sin sobrecarga articular.',
    image: CLUB_IMAGES.cardioTreadmill,
    alt: 'Acondicionamiento Metabólico Legends Fit',
    kickerTone: 'secondary',
  },
  {
    id: 'movilidad-core',
    title: 'Movilidad & Core',
    kicker: 'Longevidad atlética',
    description:
      'Estabilidad de columna, rango de movimiento articular y recuperación neuromuscular guiada.',
    image: CLUB_IMAGES.biomechanicsBenches,
    alt: 'Movilidad y Recuperación Legends Fit',
    kickerTone: 'primary',
  },
];
