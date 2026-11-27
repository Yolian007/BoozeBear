/**
 * BoozeBear Theme & Design Tokens
 * 
 * Filosofía Anti-AI-Slop & Design Engineering (Emil Kowalski + Tasteskill):
 * - Alto contraste optimizado para ambientes oscuros y situaciones de fiesta/borrachera.
 * - Textos de alta legibilidad legibles a 1-2 metros de distancia.
 * - Paleta deliberada: Negro azulado profundo de bar (#08090E), ámbar cerveza encendido (#FFB800),
 *   rojo fuego neón (#FF2A55), púrpura club nocturno (#8B5CF6) y verde absenta radioactivo (#00E676).
 * - Cero degradados lavados o clichés grisáceos de IA.
 */

export const colors = {
  // Fondos y superficies
  background: '#08090E',       // Noche de bar ultra profunda
  surface: '#121422',          // Tarjeta sólida con cuerpo
  surfaceElevated: '#1A1E30',  // Elemento elevado
  surfaceHighlight: '#242A42', // Superficie para inputs y chips
  border: '#272D45',           // Borde sutil
  borderFocus: '#FFB800',      // Borde activo
  borderLight: 'rgba(255, 255, 255, 0.1)',

  // Tipografía de alto contraste
  text: '#FFFFFF',
  textSecondary: '#CBD5E1',    // Gris claro súper legible en la penumbra
  textMuted: '#8492A6',        // Texto secundario

  // Oro Líquido / Cerveza (Color insignia de BoozeBear)
  amber: '#FFB800',
  amberLight: '#FDE68A',
  amberDark: '#D97706',
  amberGlow: 'rgba(255, 184, 0, 0.25)',

  // Verdad o Reto (Rojo Sangre / Pasión)
  vor: {
    primary: '#FF2A55',
    secondary: '#FF4E74',
    dark: '#C81E40',
    gradient: ['#FF2A55', '#FF4E74'] as const,
    truth: '#2563EB',
    truthDark: '#1D4ED8',
    dare: '#FF2A55',
    dareDark: '#DC2626',
    cardBg: '#18121E',
    border: '#FF2A55',
  },

  // Quién es Más (Púrpura Neón / Club)
  qem: {
    primary: '#8B5CF6',
    secondary: '#A855F7',
    dark: '#6D28D9',
    gradient: ['#8B5CF6', '#A855F7'] as const,
    cardBg: '#151326',
    border: '#8B5CF6',
  },

  // Yo Nunca Nunca (Verde Veneno / Absenta)
  yoNunca: {
    primary: '#00E676',
    secondary: '#00C853',
    dark: '#00B859',
    gradient: ['#00E676', '#00C853'] as const,
    cardBg: '#0F1A17',
    border: '#00E676',
  },

  // Estados
  danger: '#EF4444',
  success: '#10B981',
};

export const spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 22,
  xl: 30,
  xxl: 44,
};

export const radii = {
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
  full: 9999,
};

export const typography = {
  display: {
    fontSize: 28,
    fontWeight: '900' as const,
    letterSpacing: -0.5,
    color: colors.text,
  },
  h1: {
    fontSize: 24,
    fontWeight: '800' as const,
    letterSpacing: -0.3,
    color: colors.text,
  },
  h2: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: colors.text,
  },
  h3: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: colors.text,
  },
  partyStatement: {
    fontSize: 23,
    fontWeight: '800' as const,
    lineHeight: 32,
    color: colors.text,
  },
  body: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  bodyBold: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: colors.text,
  },
  caption: {
    fontSize: 13,
    color: colors.textMuted,
  },
  badge: {
    fontSize: 12,
    fontWeight: '800' as const,
    letterSpacing: 0.6,
  },
};
