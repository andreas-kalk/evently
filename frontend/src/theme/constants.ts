// Color constants - Party Color Scheme (Optimized for Accessibility & UX)
export const COLORS = {
    primary: {
        main: '#E67E22', // Darker Deep Saffron for better contrast (WCAG AA compliant)
        light: '#F69835', // Original for decorative elements
        dark: '#CA6D1D', // Even darker for high contrast needs
        gradient: {
            start: '#E67E22',
            end: '#CA6D1D',
        },
        hover: {
            start: '#CA6D1D',
            end: '#B8611A',
        },
    },
    secondary: {
        main: '#C1185C', // Darker Cerise for better contrast
        light: '#DD355C', // Original for decorative elements
        dark: '#A01548', // High contrast variant
        gradient: {
            start: '#C1185C',
            end: '#A01548',
        },
        hover: {
            start: '#A01548',
            end: '#8E1240',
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
            secondary: '#FFFFFF',
            onPrimary: '#FFFFFF', // White text on primary colors
            onSecondary: '#FFFFFF', // White text on secondary colors
        },
    },
    accent: {
        deepSaffron: '#F69835', // Decorative use only
        cerise: '#DD355C', // Decorative use only
        cetaceanBlue: '#120F52',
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
        primary: 'rgba(230, 126, 34, 0.25)',
        secondary: 'rgba(193, 24, 92, 0.25)',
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

// Font constants - Optimized for readability and performance
export const FONTS = {
    primary: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    heading: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    body: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    monospace: '"SF Mono", "Monaco", "Inconsolata", "Roboto Mono", "Droid Sans Mono", "Source Code Pro", monospace',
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
