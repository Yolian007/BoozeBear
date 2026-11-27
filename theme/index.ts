/**
 * BoozeBear Theme & Design Tokens
 *
 * Filosofía Anti-AI-Slop & Design Engineering (Emil Kowalski + Tasteskill):
 * - Paleta original BoozeBear conservada: Negro azulado profundo de bar (#08090E),
 *   ámbar cerveza encendido (#FFB800), rojo fuego neón (#FF2A55),
 *   púrpura club nocturno (#8B5CF6), verde absenta radioactivo (#00E676),
 *   azul verdad (#2563EB), rojo peligro (#EF4444) y verde éxito (#10B981).
 * - Sistema de diseño "sticker" (basado en la referencia de diseño adjunta):
 *   esquinas redondeadas de 12px, bordes sólidos de 2px en color o claro,
 *   rellenos planos SIN sombras ni gradientes, tipografía redondeada pesada,
 *   etiquetas uppercase de 15px con tracking 0.053em, peso 500 para cuerpo
 *   y 700-900 para titulares, escala de espaciado base 4px, densidad cómoda.
 * - Alto contraste optimizado para ambientes oscuros y situaciones de fiesta/borrachera.
 * - Textos de alta legibilidad legibles a 1-2 metros de distancia.
 * - Áreas táctiles mínimas de 44x44 dp.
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

/**
 * Escala de espaciado base 4px (densidad cómoda).
 * Alias compatibles con la escala previa + nombres de la referencia.
 */
export const spacing = {
  unit: 4,
  xs: 8,   // 8
  sm: 12,  // 12
  md: 16,  // 16
  lg: 24,  // 24
  xl: 32,  // 32
  xxl: 48, // 48
  xxxl: 64, // 64
  // Alias explícitos de la referencia
  s8: 8,
  s12: 12,
  s16: 16,
  s24: 24,
  s32: 32,
  s40: 40,
  s48: 48,
  s64: 64,
  s80: 80,
  s96: 96,
};

/**
 * Esquinas redondeadas de 12px para botones, tarjetas, pills y nav items.
 * No usar esquinas afiladas; `full` solo para elementos circulares.
 */
export const radii = {
  sm: 12,
  md: 12,
  lg: 12,
  xl: 12,
  full: 9999,
};

/** Grosor de bordes sticker. */
export const borderWidths = {
  hairline: 1,
  sticker: 2,
};

/**
 * Escala tipográfica. Peso 500 cuerpo + 700-900 titulares,
 * titulares con letter-spacing negativo, labels uppercase con tracking.
 */
export const typography = {
  display: {
    fontSize: 32,
    fontWeight: '900' as const,
    letterSpacing: -0.64, // -0.0200em
    color: colors.text,
  },
  h1: {
    fontSize: 24,
    fontWeight: '800' as const,
    letterSpacing: -0.48,
    color: colors.text,
  },
  h2: {
    fontSize: 20,
    fontWeight: '700' as const,
    letterSpacing: -0.2,
    color: colors.text,
  },
  h3: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: colors.text,
  },
  /** Titular de sección: color de acento de marca (como el verde de la referencia). */
  sectionHeadline: {
    fontSize: 22,
    fontWeight: '900' as const,
    letterSpacing: -0.44,
    color: colors.amber,
  },
  /** Etiqueta uppercase 15px con tracking 0.053em para nav, badges y pills. */
  navLabel: {
    fontSize: 15,
    fontWeight: '700' as const,
    letterSpacing: 0.8, // 0.0530em
    textTransform: 'uppercase' as const,
    color: colors.textSecondary,
  },
  partyStatement: {
    fontSize: 23,
    fontWeight: '800' as const,
    lineHeight: 32,
    color: colors.text,
  },
  body: {
    fontSize: 17,
    fontWeight: '500' as const,
    color: colors.textSecondary,
    lineHeight: 24, // ~1.41
  },
  bodyBold: {
    fontSize: 17,
    fontWeight: '700' as const,
    color: colors.text,
  },
  caption: {
    fontSize: 13,
    fontWeight: '500' as const,
    color: colors.textMuted,
  },
  badge: {
    fontSize: 12,
    fontWeight: '800' as const,
    letterSpacing: 0.6, // 0.0530em
    textTransform: 'uppercase' as const,
  },
};
