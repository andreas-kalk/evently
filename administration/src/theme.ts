import { createTheme } from '@mui/material/styles';

// Color constants - Party Color Scheme (Optimized for Accessibility & UX)
const COLORS = {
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
        surface: '#F8F9FA', // Enhanced for subtle elevation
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
const FONTS = {
    primary: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    heading: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    body: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    monospace: '"SF Mono", "Monaco", "Inconsolata", "Roboto Mono", "Droid Sans Mono", "Source Code Pro", monospace',
} as const;

// Font sizes with responsive breakpoints and improved readability
const FONT_SIZES = {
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
        default: '1.75rem',
        tablet: '1.5rem',
        mobile: '1.375rem',
    },
    h4: {
        default: '1.375rem',
        tablet: '1.25rem',
        mobile: '1.125rem',
    },
    h5: {
        default: '1.125rem',
    },
    h6: {
        default: '1rem',
    },
    body1: '1rem', // 16px base for optimal readability
    body2: '0.875rem', // 14px
    caption: '0.75rem', // 12px
    button: {
        default: '1rem',
        tablet: '0.9375rem',
        mobile: '0.875rem',
    },
    // SEO-optimized line heights
    lineHeight: {
        tight: 1.25,
        normal: 1.5,
        relaxed: 1.625,
        loose: 1.75,
    },
} as const;

// Spacing constants - Optimized for touch targets and accessibility
const SPACING = {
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
const BREAKPOINTS = {
    tablet: '768px',
    mobile: '480px',
} as const;

export const theme = createTheme({
    palette: {
        primary: {
            main: COLORS.primary.main,
            light: COLORS.primary.light,
            dark: COLORS.primary.dark,
            contrastText: COLORS.text.contrast.onPrimary,
        },
        secondary: {
            main: COLORS.secondary.main,
            light: COLORS.secondary.light,
            dark: COLORS.secondary.dark,
            contrastText: COLORS.text.contrast.onSecondary,
        },
        success: {
            main: COLORS.success.main,
            light: COLORS.success.light,
            dark: COLORS.success.dark,
            contrastText: COLORS.success.contrastText,
        },
        warning: {
            main: COLORS.warning.main,
            light: COLORS.warning.light,
            dark: COLORS.warning.dark,
            contrastText: COLORS.warning.contrastText,
        },
        error: {
            main: COLORS.error.main,
            light: COLORS.error.light,
            dark: COLORS.error.dark,
            contrastText: COLORS.error.contrastText,
        },
        info: {
            main: COLORS.info.main,
            light: COLORS.info.light,
            dark: COLORS.info.dark,
            contrastText: COLORS.info.contrastText,
        },
        background: {
            default: COLORS.background.default,
            paper: COLORS.background.paper,
        },
        text: {
            primary: COLORS.text.primary,
            secondary: COLORS.text.secondary,
            disabled: COLORS.text.disabled,
        },
        grey: COLORS.grey,
        divider: COLORS.grey[300],
        action: {
            active: COLORS.text.primary,
            hover: `${COLORS.primary.main}08`,
            selected: `${COLORS.primary.main}12`,
            disabled: COLORS.text.disabled,
            disabledBackground: COLORS.grey[200],
            focus: `${COLORS.primary.main}12`,
        },
    },
    typography: {
        fontFamily: FONTS.primary,
        // Optimized for SEO and readability
        h1: {
            fontFamily: FONTS.heading,
            fontWeight: 700,
            fontSize: FONT_SIZES.h1.default,
            lineHeight: FONT_SIZES.lineHeight.tight,
            letterSpacing: '-0.025em',
            color: COLORS.text.primary,
            [`@media (max-width:${BREAKPOINTS.tablet})`]: {
                fontSize: FONT_SIZES.h1.tablet,
            },
            [`@media (max-width:${BREAKPOINTS.mobile})`]: {
                fontSize: FONT_SIZES.h1.mobile,
            },
        },
        h2: {
            fontFamily: FONTS.heading,
            fontWeight: 600,
            fontSize: FONT_SIZES.h2.default,
            lineHeight: FONT_SIZES.lineHeight.tight,
            letterSpacing: '-0.025em',
            color: COLORS.text.primary,
            [`@media (max-width:${BREAKPOINTS.tablet})`]: {
                fontSize: FONT_SIZES.h2.tablet,
            },
            [`@media (max-width:${BREAKPOINTS.mobile})`]: {
                fontSize: FONT_SIZES.h2.mobile,
            },
        },
        h3: {
            fontFamily: FONTS.heading,
            fontWeight: 600,
            fontSize: FONT_SIZES.h3.default,
            lineHeight: FONT_SIZES.lineHeight.normal,
            letterSpacing: '-0.015em',
            color: COLORS.text.primary,
            [`@media (max-width:${BREAKPOINTS.tablet})`]: {
                fontSize: FONT_SIZES.h3.tablet,
            },
            [`@media (max-width:${BREAKPOINTS.mobile})`]: {
                fontSize: FONT_SIZES.h3.mobile,
            },
        },
        h4: {
            fontFamily: FONTS.heading,
            fontWeight: 600,
            fontSize: FONT_SIZES.h4.default,
            lineHeight: FONT_SIZES.lineHeight.normal,
            color: COLORS.text.primary,
            [`@media (max-width:${BREAKPOINTS.tablet})`]: {
                fontSize: FONT_SIZES.h4.tablet,
            },
            [`@media (max-width:${BREAKPOINTS.mobile})`]: {
                fontSize: FONT_SIZES.h4.mobile,
            },
        },
        h5: {
            fontFamily: FONTS.heading,
            fontWeight: 600,
            fontSize: FONT_SIZES.h5.default,
            lineHeight: FONT_SIZES.lineHeight.normal,
            color: COLORS.text.primary,
        },
        h6: {
            fontFamily: FONTS.heading,
            fontWeight: 600,
            fontSize: FONT_SIZES.h6.default,
            lineHeight: FONT_SIZES.lineHeight.normal,
            color: COLORS.text.primary,
        },
        body1: {
            fontFamily: FONTS.body,
            fontSize: FONT_SIZES.body1,
            lineHeight: FONT_SIZES.lineHeight.relaxed,
            color: COLORS.text.primary,
        },
        body2: {
            fontFamily: FONTS.body,
            fontSize: FONT_SIZES.body2,
            lineHeight: FONT_SIZES.lineHeight.normal,
            color: COLORS.text.secondary,
        },
        caption: {
            fontFamily: FONTS.body,
            fontSize: FONT_SIZES.caption,
            lineHeight: FONT_SIZES.lineHeight.normal,
            color: COLORS.text.tertiary,
        },
        button: {
            fontFamily: FONTS.body,
            fontWeight: 500,
            fontSize: FONT_SIZES.button.default,
            lineHeight: 1,
            textTransform: 'none',
            letterSpacing: '0.025em',
        },
    },
    components: {
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: SPACING.borderRadius.medium,
                    boxShadow: `0 2px 8px ${COLORS.shadows.card}`,
                    transition: 'all 0.2s ease-in-out',
                    border: '1px solid transparent',
                    '&:hover': {
                        transform: 'translateY(-2px)', // Reduced for subtlety
                        boxShadow: `0 8px 24px ${COLORS.shadows.cardHover}`,
                        borderColor: COLORS.grey[200],
                    },
                    '&:focus-within': {
                        outline: `${SPACING.focusRing} solid ${COLORS.accessibility.focusRing}`,
                        outlineOffset: '2px',
                    },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: SPACING.borderRadius.pill,
                    fontWeight: 500,
                    fontSize: FONT_SIZES.body2,
                    '&:focus': {
                        outline: `${SPACING.focusRing} solid ${COLORS.accessibility.focusRing}`,
                        outlineOffset: '2px',
                    },
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: SPACING.borderRadius.small,
                        minHeight: SPACING.touchTarget.minimum, // Accessibility
                        fontSize: FONT_SIZES.body1, // Better readability
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: COLORS.primary.main,
                            borderWidth: '2px',
                        },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: COLORS.primary.main,
                            borderWidth: '2px',
                            boxShadow: `0 0 0 ${SPACING.focusRing} ${COLORS.shadows.focus}`,
                        },
                        '&.Mui-error .MuiOutlinedInput-notchedOutline': {
                            borderColor: COLORS.error.main,
                        },
                    },
                    '& .MuiInputLabel-root': {
                        fontSize: FONT_SIZES.body1,
                        '&.Mui-focused': {
                            color: COLORS.primary.main,
                        },
                    },
                    '& .MuiFormHelperText-root': {
                        fontSize: FONT_SIZES.body2,
                        marginTop: '6px',
                        '&.Mui-error': {
                            color: COLORS.error.main,
                        },
                    },
                },
            },
        },
        MuiLink: {
            styleOverrides: {
                root: {
                    color: COLORS.accessibility.linkColor,
                    textDecoration: 'underline',
                    textDecorationColor: 'transparent',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                        color: COLORS.accessibility.linkHover,
                        textDecorationColor: 'currentColor',
                    },
                    '&:focus': {
                        outline: `${SPACING.focusRing} solid ${COLORS.accessibility.focusRing}`,
                        outlineOffset: '2px',
                        borderRadius: '2px',
                    },
                },
            },
        },
        MuiAlert: {
            styleOverrides: {
                root: {
                    borderRadius: SPACING.borderRadius.small,
                    border: '1px solid',
                    fontSize: FONT_SIZES.body1,
                },
                standardSuccess: {
                    backgroundColor: `${COLORS.success.light}15`,
                    borderColor: COLORS.success.main,
                    color: COLORS.success.dark,
                },
                standardWarning: {
                    backgroundColor: `${COLORS.warning.light}15`,
                    borderColor: COLORS.warning.main,
                    color: COLORS.warning.dark,
                },
                standardError: {
                    backgroundColor: `${COLORS.error.light}15`,
                    borderColor: COLORS.error.main,
                    color: COLORS.error.dark,
                },
                standardInfo: {
                    backgroundColor: `${COLORS.info.light}15`,
                    borderColor: COLORS.info.main,
                    color: COLORS.info.dark,
                },
            },
        },
        MuiModal: {
            styleOverrides: {
                backdrop: {
                    backgroundColor: COLORS.shadows.modal,
                },
            },
        },
        // Skip link for accessibility
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: SPACING.borderRadius.small,
                    textTransform: 'none',
                    fontWeight: 500,
                    fontSize: FONT_SIZES.button.default,
                    padding: SPACING.button.default,
                    minHeight: SPACING.touchTarget.minimum, // Accessibility
                    transition: 'all 0.2s ease',
                    position: 'relative',
                    '&:focus': {
                        outline: `${SPACING.focusRing} solid ${COLORS.accessibility.focusRing}`,
                        outlineOffset: '2px',
                    },
                    [`@media (max-width:${BREAKPOINTS.tablet})`]: {
                        padding: SPACING.button.tablet,
                        fontSize: FONT_SIZES.button.tablet,
                        minHeight: SPACING.touchTarget.comfortable, // Larger on mobile
                    },
                    [`@media (max-width:${BREAKPOINTS.mobile})`]: {
                        padding: SPACING.button.mobile,
                        fontSize: FONT_SIZES.button.mobile,
                        minHeight: SPACING.touchTarget.comfortable,
                    },
                },
                containedPrimary: {
                    background: `linear-gradient(135deg, ${COLORS.primary.gradient.start} 0%, ${COLORS.primary.gradient.end} 100%)`,
                    color: COLORS.text.contrast.onPrimary,
                    '&:hover': {
                        background: `linear-gradient(135deg, ${COLORS.primary.hover.start} 0%, ${COLORS.primary.hover.end} 100%)`,
                        transform: 'translateY(-1px)',
                        boxShadow: `0 4px 12px ${COLORS.shadows.primary}`,
                    },
                    '&:focus': {
                        boxShadow: `0 0 0 3px ${COLORS.shadows.focus}`,
                    },
                },
                containedSecondary: {
                    background: `linear-gradient(135deg, ${COLORS.secondary.gradient.start} 0%, ${COLORS.secondary.gradient.end} 100%)`,
                    color: COLORS.text.contrast.onSecondary,
                    '&:hover': {
                        background: `linear-gradient(135deg, ${COLORS.secondary.hover.start} 0%, ${COLORS.secondary.hover.end} 100%)`,
                        transform: 'translateY(-1px)',
                        boxShadow: `0 4px 12px ${COLORS.shadows.secondary}`,
                    },
                    '&:focus': {
                        boxShadow: `0 0 0 3px ${COLORS.shadows.focus}`,
                    },
                },
                outlined: {
                    borderColor: COLORS.primary.main,
                    color: COLORS.primary.main,
                    borderWidth: '2px',
                    '&:hover': {
                        borderWidth: '2px',
                        backgroundColor: `${COLORS.primary.main}08`,
                        transform: 'translateY(-1px)',
                    },
                },
                text: {
                    color: COLORS.primary.main,
                    '&:hover': {
                        backgroundColor: `${COLORS.primary.main}08`,
                    },
                },
            },
        },
    },
    shape: {
        borderRadius: 3,
    },
    spacing: 8,
});
