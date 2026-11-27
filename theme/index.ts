/**
 * BoozeBear Theme & Design Tokens
 * Estilo casual, festivo y moderno (OLED dark night con acentos neón y cerveza).
 */

export const colors = {
  // Fondos y superficies
  background: '#0B0D14',
  surface: '#151926',
  surfaceElevated: '#1E2436',
  surfaceGlass: 'rgba(255, 255, 255, 0.06)',
  border: '#2A324B',
  borderLight: 'rgba(255, 255, 255, 0.12)',

  // Texto
  text: '#FFFFFF',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',

  // Colores principales de la marca BoozeBear
  amber: '#F59E0B',      // Cerveza / Oro
  amberLight: '#FBBF24',
  amberDark: '#B45309',

  // Colores por modo de juego
  vor: {
    primary: '#FF4757',   // Rojo / Coral fuego (Verdad o Reto)
    secondary: '#FF6B81',
    gradient: ['#FF4757', '#FF7F50'] as const,
    glow: 'rgba(255, 71, 87, 0.3)',
    truth: '#3B82F6',
    truthGradient: ['#3B82F6', '#60A5FA'] as const,
    dare: '#FF4757',
    dareGradient: ['#FF4757', '#F43F5E'] as const,
  },
  qem: {
    primary: '#8B5CF6',   // Púrpura eléctrico (Quién es más)
    secondary: '#A78BFA',
    gradient: ['#8B5CF6', '#6366F1'] as const,
    glow: 'rgba(139, 92, 246, 0.3)',
  },
  yoNunca: {
    primary: '#10B981',   // Verde menta / veneno (Yo nunca)
    secondary: '#34D399',
    gradient: ['#10B981', '#059669'] as const,
    glow: 'rgba(16, 185, 129, 0.3)',
  },

  // Utilidades
  success: '#10B981',
  danger: '#EF4444',
  cardShadow: 'rgba(0, 0, 0, 0.45)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: '800' as const,
    color: colors.text,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: colors.text,
    letterSpacing: -0.3,
  },
  h3: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: colors.text,
  },
  body: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  bodyBold: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.text,
  },
  caption: {
    fontSize: 13,
    color: colors.textMuted,
  },
  badge: {
    fontSize: 12,
    fontWeight: '700' as const,
    letterSpacing: 0.5,
  },
};

export const radii = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  full: 9999,
};
