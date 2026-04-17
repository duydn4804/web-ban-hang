// Theme constants cho ứng dụng quản lý bán hàng phục vụ bài tập lớn OOP

export const COLORS = {
  // Primary colors
  primary: '#007bff',
  primaryHover: '#0056b3',
  primaryLight: '#e7f3ff',
  
  // Success/Secondary
  success: '#28a745',
  successHover: '#218838',
  successLight: '#d4edda',
  
  // Danger/Error
  danger: '#dc3545',
  dangerHover: '#c82333',
  dangerLight: '#f8d7da',
  
  // Warning
  warning: '#ffc107',
  warningHover: '#e0a800',
  warningLight: '#fff3cd',
  
  // Info
  info: '#17a2b8',
  infoHover: '#138496',
  infoLight: '#d1ecf1',
  
  // Neutral colors (sáng)
  white: '#ffffff',
  lightGray: '#f8f9fa',
  gray: '#e9ecef',
  mediumGray: '#dee2e6',
  darkGray: '#6c757d',
  black: '#212529',
  
  // Text colors
  textPrimary: '#212529',
  textSecondary: '#6c757d',
  textMuted: '#adb5bd',
  
  // Border
  border: '#dee2e6',
  borderLight: '#e9ecef',
  
  // Background
  bgPrimary: '#ffffff',
  bgSecondary: '#f8f9fa',
  bgDark: '#343a40',
} as const;

export const SPACING = {
  xs: '0.25rem',    // 4px
  sm: '0.5rem',     // 8px
  md: '1rem',       // 16px
  lg: '1.5rem',     // 24px
  xl: '2rem',       // 32px
  '2xl': '3rem',    // 48px
  '3xl': '4rem',    // 64px
} as const;

export const BREAKPOINTS = {
  mobile: '320px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1280px',
} as const;

export const FONT_FAMILY = {
  primary: "'Roboto', 'Open Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  mono: "'Courier New', monospace",
} as const;

export const FONT_SIZE = {
  xs: '0.75rem',    // 12px
  sm: '0.875rem',   // 14px
  base: '1rem',     // 16px
  lg: '1.125rem',   // 18px
  xl: '1.25rem',    // 20px
  '2xl': '1.5rem',  // 24px
  '3xl': '1.875rem',// 30px
  '4xl': '2.25rem', // 36px
} as const;

export const BORDER_RADIUS = {
  none: '0',
  sm: '0.25rem',    // 4px
  base: '0.375rem', // 6px
  md: '0.5rem',     // 8px
  lg: '0.75rem',    // 12px
  xl: '1rem',       // 16px
  full: '9999px',
} as const;

export const SHADOW = {
  none: 'none',
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
} as const;

export const Z_INDEX = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const;

export const TRANSITION = {
  fast: '150ms ease-in-out',
  base: '200ms ease-in-out',
  slow: '300ms ease-in-out',
} as const;

// Responsive media queries
export const MEDIA_QUERIES = {
  mobile: `@media (min-width: ${BREAKPOINTS.mobile})`,
  tablet: `@media (min-width: ${BREAKPOINTS.tablet})`,
  desktop: `@media (min-width: ${BREAKPOINTS.desktop})`,
  wide: `@media (min-width: ${BREAKPOINTS.wide})`,
} as const;
