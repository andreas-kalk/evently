import type { Components, Theme } from '@mui/material/styles';
import { BREAKPOINTS, COLORS, FONT_SIZES, SPACING } from './constants';

// Wiederverwendbare Stil-Mixins
export const commonStyles = {
    // Gradient Buttons
    gradientButton: (startColor: string, endColor: string, hoverStart: string, hoverEnd: string) => ({
        background: `linear-gradient(135deg, ${startColor} 0%, ${endColor} 100%)`,
        color: '#FFFFFF',
        '&:hover': {
            background: `linear-gradient(135deg, ${hoverStart} 0%, ${hoverEnd} 100%)`,
            transform: 'translateY(-1px)',
            boxShadow: `0 4px 12px ${startColor}40`,
        },
        '&:focus': {
            boxShadow: `0 0 0 3px ${COLORS.shadows.focus}`,
        },
    }),

    // Card Styles
    elevatedCard: {
        borderRadius: SPACING.borderRadius.medium,
        boxShadow: `0 2px 8px ${COLORS.shadows.card}`,
        transition: 'all 0.2s ease-in-out',
        border: '1px solid transparent',
        '&:hover': {
            boxShadow: `0 4px 16px ${COLORS.shadows.cardHover}`,
            transform: 'translateY(-2px)',
        },
    },

    // Icon Styles
    iconButton: {
        borderRadius: SPACING.borderRadius.small,
        padding: 1.5,
        transition: 'all 0.2s ease',
        '&:focus': {
            outline: `${SPACING.focusRing} solid ${COLORS.accessibility.focusRing}`,
            outlineOffset: '2px',
        },
    },

    // Text Styles
    gradientText: (startColor: string, endColor: string) => ({
        background: `linear-gradient(135deg, ${startColor} 0%, ${endColor} 100%)`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
    }),

    // Container Styles
    responsiveContainer: {
        padding: { xs: 2, sm: 3, md: 4 },
        margin: '0 auto',
    },

    // Loading States
    loadingOverlay: {
        position: 'absolute' as const,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: COLORS.shadows.modal,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
    },
};

// MUI Component Overrides
export const createComponents = (): Components<Theme> => ({
    MuiCard: {
        styleOverrides: {
            root: {
                ...commonStyles.elevatedCard,
            },
        },
    },
    MuiButton: {
        styleOverrides: {
            root: {
                borderRadius: SPACING.borderRadius.small,
                textTransform: 'none',
                fontWeight: 500,
                fontSize: FONT_SIZES.button.default,
                padding: SPACING.button.default,
                minHeight: SPACING.touchTarget.minimum,
                transition: 'all 0.2s ease',
                position: 'relative',
                '&:focus': {
                    outline: `${SPACING.focusRing} solid ${COLORS.accessibility.focusRing}`,
                    outlineOffset: '2px',
                },
                [`@media (max-width:${BREAKPOINTS.tablet})`]: {
                    padding: SPACING.button.tablet,
                    fontSize: FONT_SIZES.button.tablet,
                    minHeight: SPACING.touchTarget.comfortable,
                },
                [`@media (max-width:${BREAKPOINTS.mobile})`]: {
                    padding: SPACING.button.mobile,
                    fontSize: FONT_SIZES.button.mobile,
                    minHeight: SPACING.touchTarget.comfortable,
                },
            },
            containedPrimary: commonStyles.gradientButton(
                COLORS.primary.gradient.start,
                COLORS.primary.gradient.end,
                COLORS.primary.hover.start,
                COLORS.primary.hover.end
            ),
            containedSecondary: commonStyles.gradientButton(
                COLORS.secondary.gradient.start,
                COLORS.secondary.gradient.end,
                COLORS.secondary.hover.start,
                COLORS.secondary.hover.end
            ),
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
    MuiIconButton: {
        styleOverrides: {
            root: {
                ...commonStyles.iconButton,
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
                    minHeight: SPACING.touchTarget.minimum,
                    fontSize: FONT_SIZES.body1,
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
    MuiDrawer: {
        styleOverrides: {
            paper: {
                '&:focus': {
                    outline: 'none',
                },
            },
        },
    },
    MuiAppBar: {
        styleOverrides: {
            root: {
                backgroundColor: COLORS.background.paper,
                color: COLORS.text.primary,
                boxShadow: `0 1px 3px ${COLORS.shadows.card}`,
            },
        },
    },
});
