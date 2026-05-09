export const colors = {
  // Base Colors
  primary: '#5C33CF', // Vibrant purple accent from Figma
  primaryDark: '#4A28A6',
  secondary: '#FF3366', // Pinkish accent
  background: '#0F1014', // Deep dark background
  card: '#1A1B22',       // Slightly lighter card/surface color
  surface: '#24252E',    // Elevated surface

  // Text Colors
  text: '#FFFFFF',
  textSecondary: '#8F9098',
  textTertiary: '#71727A',

  // System Colors
  success: '#2ECA7F',
  error: '#FF3333',
  warning: '#FFCC00',
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  // Borders & Dividers
  border: '#2A2C36',
  divider: '#1E1F28',
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: colors.text,
    letterSpacing: 0.5,
  },
  h2: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: colors.text,
    letterSpacing: 0.5,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600' as const,
    color: colors.text,
    letterSpacing: 0.5,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: colors.text,
  },
  bodyLarge: {
    fontSize: 18,
    fontWeight: '400' as const,
    color: colors.textSecondary,
    lineHeight: 26,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    color: colors.text,
    lineHeight: 24,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as const,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.white,
    letterSpacing: 0.5,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500' as const,
    color: colors.textTertiary,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 9999,
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  glow: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  }
};
