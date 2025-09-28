import { DefaultTheme } from 'react-native-paper';

// Railway QR Management System - Theme Configuration
export const colors = {
  // Primary Railway Colors
  railwayOrange: '#FF6B35',
  railwayBlue: '#1E3C72',
  railwayDarkBlue: '#0F2147',
  railwayLightBlue: '#4A90E2',
  
  // Status Colors
  success: '#28A745',
  warning: '#FFC107',
  error: '#DC3545',
  info: '#17A2B8',
  
  // Neutral Colors
  white: '#FFFFFF',
  lightGray: '#F8F9FA',
  gray: '#E9ECEF',
  darkGray: '#6C757D',
  black: '#212529',
  
  // Text Colors
  textPrimary: '#212529',
  textSecondary: '#6C757D',
  textLight: '#FFFFFF',
  
  // Extended Colors
  lightBlue: '#E3F2FD',
  lightRed: '#FFEBEE',
  lightYellow: '#FFFDE7',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  small: 4,
  medium: 8,
  large: 12,
  xlarge: 16,
  round: 50,
};

export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 2.22,
    elevation: 1,
  },
  light: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5.46,
    elevation: 6,
  },
  heavy: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 10.32,
    elevation: 12,
  },
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 40,
  },
  h2: {
    fontSize: 28,
    fontWeight: 'bold',
    lineHeight: 36,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 32,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
  },
  h5: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
  },
  h6: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
  body1: {
    fontSize: 16,
    fontWeight: 'normal',
    lineHeight: 24,
  },
  body2: {
    fontSize: 14,
    fontWeight: 'normal',
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: 'normal',
    lineHeight: 16,
  },
  button: {
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
};

// React Native Paper Theme
export const railwayTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.railwayOrange,
    accent: colors.railwayBlue,
    background: colors.lightGray,
    surface: colors.white,
    text: colors.textPrimary,
    error: colors.error,
    disabled: colors.darkGray,
    placeholder: colors.darkGray,
    backdrop: 'rgba(0, 0, 0, 0.5)',
  },
  roundness: borderRadius.medium,
};

export const gradients = {
  primary: [colors.railwayBlue, colors.railwayDarkBlue],
  orange: [colors.railwayOrange, '#E55A2B'],
  success: [colors.success, '#218838'],
  background: [colors.lightGray, colors.gray],
};

export default {
  colors,
  spacing,
  borderRadius,
  shadows,
  typography,
  gradients,
  railwayTheme,
};