import type { SxProps, Theme } from '@mui/material/styles';

/**
 * Utility-Funktionen für wiederverwendbare Theme-Styles
 */

// Vordefinierte Gradient-Kombinationen
export const gradients = {
    primary: (theme: Theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
    secondary: (theme: Theme) => `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${theme.palette.secondary.dark} 100%)`,
    sunset: (theme: Theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
    hero: () => 'linear-gradient(135deg, rgba(230, 126, 34, 0.8) 0%, rgba(193, 24, 92, 0.7) 100%)',
};

// Vordefinierte Shadow-Stile
export const shadows = {
    card: '0 2px 8px rgba(0, 0, 0, 0.08)',
    cardHover: '0 4px 16px rgba(0, 0, 0, 0.12)',
    button: (theme: Theme) => `0 4px 12px ${theme.palette.primary.main}40`,
    modal: 'rgba(0, 0, 0, 0.6)',
};

// Responsive Breakpoint Utilities
export const responsive = {
    mobile: '@media (max-width: 480px)',
    tablet: '@media (max-width: 768px)',
    desktop: '@media (min-width: 769px)',
};

// Häufig verwendete SX-Props
export const commonSx = {
    // Centered content
    centered: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    } as SxProps<Theme>,

    // Flex layouts
    flexColumn: {
        display: 'flex',
        flexDirection: 'column',
    } as SxProps<Theme>,

    flexRow: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    } as SxProps<Theme>,

    // Responsive containers
    responsiveContainer: {
        padding: { xs: 2, sm: 3, md: 4 },
        margin: '0 auto',
        maxWidth: 'lg',
    } as SxProps<Theme>,

    // Card styles
    elevatedCard: {
        borderRadius: 2,
        boxShadow: shadows.card,
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
            boxShadow: shadows.cardHover,
            transform: 'translateY(-2px)',
        },
    } as SxProps<Theme>,

    // Button styles
    gradientButton: (theme: Theme) => ({
        background: gradients.primary(theme),
        color: 'white',
        border: 'none',
        borderRadius: 1,
        padding: '12px 24px',
        transition: 'all 0.2s ease',
        '&:hover': {
            background: gradients.secondary(theme),
            transform: 'translateY(-1px)',
            boxShadow: shadows.button(theme),
        },
    } as SxProps<Theme>),

    // Loading overlay
    loadingOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: shadows.modal,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
    } as SxProps<Theme>,

    // Hero section
    heroSection: {
        minHeight: { xs: '50vh', md: '60vh' },
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: gradients.hero(),
            zIndex: 1,
        },
    } as SxProps<Theme>,

    // Text styles
    gradientText: (theme: Theme) => ({
        background: gradients.sunset(theme),
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        fontWeight: 'bold',
    } as SxProps<Theme>),

    // Form styles
    formField: {
        marginBottom: 2,
        '& .MuiOutlinedInput-root': {
            borderRadius: 1,
        },
    } as SxProps<Theme>,

    // Navigation styles
    navLink: (theme: Theme) => ({
        textDecoration: 'none',
        color: theme.palette.text.primary,
        fontWeight: 500,
        padding: '8px 16px',
        borderRadius: 1,
        transition: 'all 0.2s ease',
        '&:hover': {
            color: theme.palette.primary.main,
            backgroundColor: `${theme.palette.primary.main}08`,
        },
    } as SxProps<Theme>),
};

// Theme-basierte Utility-Funktionen
export const themeUtils = {
    // Responsive font size
    responsiveFont: (base: string, tablet?: string, mobile?: string) => ({
        fontSize: base,
        [responsive.tablet]: {
            fontSize: tablet || base,
        },
        [responsive.mobile]: {
            fontSize: mobile || tablet || base,
        },
    }),

    // Alpha transparency
    alpha: (color: string, opacity: number) => `${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`,

    // Spacing helpers
    spacing: (multiplier: number) => `${multiplier * 8}px`,

    // Generate theme-aware colors
    getContrastText: (theme: Theme, background: string) => {
        // Simplified contrast calculation
        return background.includes('#') && parseInt(background.slice(1), 16) > 0x888888
            ? theme.palette.text.primary
            : theme.palette.common.white;
    },
};

// Vordefinierte Component-Props für häufige Anwendungsfälle
export const componentProps = {
    button: {
        primary: {
            variant: 'contained' as const,
            color: 'primary' as const,
            size: 'large' as const,
        },
        secondary: {
            variant: 'outlined' as const,
            color: 'primary' as const,
            size: 'large' as const,
        },
        ghost: {
            variant: 'text' as const,
            color: 'primary' as const,
        },
    },
    textField: {
        standard: {
            variant: 'outlined' as const,
            fullWidth: true,
            margin: 'normal' as const,
        },
    },
    card: {
        elevated: {
            elevation: 3,
        },
        flat: {
            elevation: 0,
            variant: 'outlined' as const,
        },
    },
};

export default {
    gradients,
    shadows,
    responsive,
    commonSx,
    themeUtils,
    componentProps,
};
