// evently Color Scheme - Based on evently Styleguide
export const COLORS = {
  primary: {
    main: '#6A1B1A', // Bordeaux - Primärfarbe für Headlines, Buttons, Akzente
    light: '#E6A5B3', // Rosé - Hintergrundflächen, Hover-Effekte
    dark: '#4A1312', // Darker Bordeaux for high contrast
    gradient: {
      start: '#FF5EAA', // Pink-Orange-Verlauf für dynamische Elemente
      end: '#FFB347',
    },
    hover: {
      start: '#E6A5B3', // Rosé für Hover-Effekte
      end: '#D4939F',
    },
  },
  secondary: {
    main: '#7E3F8F', // Violett - Sekundärfarbe für Highlights, Icons
    light: '#E6A5B3', // Rosé
    dark: '#5D2E6B', // Darker Violett
    gradient: {
      start: '#7E3F8F',
      end: '#5D2E6B',
    },
    hover: {
      start: '#9457A3',
      end: '#7E3F8F',
    },
  },
  background: {
    default: '#FAFAFA', // Neutral background for optimal readability
    paper: '#FFFFFF',
    surface: '#F5F5F5', // For subtle elevation
    overlay: 'rgba(18, 15, 82, 0.04)', // Subtle overlay
  },
  text: {
    primary: '#1A1A1A', // High contrast dark text (WCAG AAA)
    secondary: '#4A4A4A', // Medium contrast secondary text (WCAG AA)
    tertiary: '#757575', // Light secondary text for less important info
    disabled: '#BDBDBD', // Disabled state
    contrast: {
      primary: '#1A1A1A',
      secondary: '#FFFFFF', // Weiß - Text auf dunklem Hintergrund
      onPrimary: '#FFFFFF', // White text on Bordeaux
      onSecondary: '#FFFFFF', // White text on Violett
    },
  },
  accent: {
    bordeaux: '#6A1B1A', // Bordeaux
    violett: '#7E3F8F', // Violett
    rose: '#E6A5B3', // Rosé
    pinkOrangeGradient: {
      start: '#FF5EAA',
      end: '#FFB347',
    },
    goldBlackGradient: {
      start: '#FFD700',
      end: '#000000',
    },
    logoBlue: '#0000FF', // Bestehendes Logo-Element (geschätzt)
    white: '#FFFFFF', // Weiß
    frenchLime: '#7BC142', // Darkened for better contrast
    steelPink: '#B91CB9', // Darkened for better contrast
    bananaYellow: '#F7C52D', // Darkened for better contrast
  },
  success: {
    main: '#2E7D32', // High contrast green (WCAG AA)
    light: '#4CAF50',
    dark: '#1B5E20',
    contrastText: '#FFFFFF',
  },
  warning: {
    main: '#F57C00', // High contrast orange (WCAG AA)
    light: '#FF9800',
    dark: '#E65100',
    contrastText: '#FFFFFF',
  },
  error: {
    main: '#D32F2F', // High contrast red (WCAG AA)
    light: '#F44336',
    dark: '#B71C1C',
    contrastText: '#FFFFFF',
  },
  info: {
    main: '#1976D2', // High contrast blue (WCAG AA)
    light: '#2196F3',
    dark: '#0D47A1',
    contrastText: '#FFFFFF',
  },
  grey: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },
  shadows: {
    primary: 'rgba(106, 27, 26, 0.25)', // Bordeaux shadow
    secondary: 'rgba(126, 63, 143, 0.25)', // Violett shadow
    success: 'rgba(46, 125, 50, 0.25)',
    warning: 'rgba(245, 124, 0, 0.25)',
    error: 'rgba(211, 47, 47, 0.25)',
    card: 'rgba(0, 0, 0, 0.08)',
    cardHover: 'rgba(0, 0, 0, 0.12)',
    modal: 'rgba(0, 0, 0, 0.6)',
    focus: 'rgba(33, 150, 243, 0.25)', // Blue focus ring
  },
  // Accessibility-specific colors
  accessibility: {
    focusRing: '#2196F3', // Blue focus indicator
    linkColor: '#1976D2', // High contrast link color
    linkHover: '#0D47A1', // Darker on hover
    skipLink: '#000000', // Black for skip navigation
  },
} as const;

// evently Font constants - Based on evently Styleguide
export const FONTS = {
  primary: '"Poppins", sans-serif', // Primäre Schriftart: Poppins
  heading: '"Poppins", sans-serif', // Logo & Headlines: Poppins Bold / SemiBold
  body: '"Poppins", sans-serif', // Fließtext: Poppins Regular
  button: '"Poppins", sans-serif', // Buttons & Labels: Poppins Medium
  monospace:
    '"SF Mono", "Monaco", "Inconsolata", "Roboto Mono", "Droid Sans Mono", "Source Code Pro", monospace',
} as const;

// Font sizes with responsive breakpoints and improved readability
export const FONT_SIZES = {
  h1: {
    default: '2.75rem', // Increased for better hierarchy
    tablet: '2.25rem',
    mobile: '1.875rem',
  },
  h2: {
    default: '2.25rem',
    tablet: '1.875rem',
    mobile: '1.625rem',
  },
  h3: {
    default: '1.875rem',
    tablet: '1.625rem',
    mobile: '1.375rem',
  },
  h4: {
    default: '1.5rem',
    tablet: '1.375rem',
    mobile: '1.25rem',
  },
  h5: {
    default: '1.25rem',
    tablet: '1.125rem',
    mobile: '1.125rem',
  },
  h6: {
    default: '1.125rem',
    tablet: '1rem',
    mobile: '1rem',
  },
  body1: '1rem', // Base font size for body text
  body2: '0.875rem', // Smaller body text
  caption: '0.75rem', // Caption and meta text
  button: {
    default: '0.875rem',
    tablet: '0.8125rem',
    mobile: '0.875rem',
  },
  lineHeight: {
    tight: 1.2, // For headings
    normal: 1.4, // For UI elements
    relaxed: 1.6, // For body text - optimal for reading
  },
} as const;

// Spacing constants - Optimized for touch targets and accessibility
export const SPACING = {
  button: {
    default: '0.75rem 1.5rem', // 12px 24px - meets 44px touch target
    tablet: '0.625rem 1.25rem', // 10px 20px
    mobile: '0.75rem 1rem', // 12px 16px - maintains touch target
  },
  borderRadius: {
    small: '6px', // Slightly reduced for modern look
    medium: '8px',
    large: '12px',
    pill: '9999px',
  },
  // Accessibility-compliant touch targets
  touchTarget: {
    minimum: '44px', // WCAG minimum
    comfortable: '48px', // Recommended
  },
  // Focus indicators
  focusRing: '3px',
} as const;

// Breakpoints
export const BREAKPOINTS = {
  tablet: '768px',
  mobile: '480px',
} as const;
