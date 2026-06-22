// evently Theme Utilities - Based on evently Styleguide
import { COLORS } from './constants';

// Verläufe definieren
const gradients = {
    pinkOrange: `linear-gradient(135deg, ${COLORS.accent.pinkOrangeGradient.start} 0%, ${COLORS.accent.pinkOrangeGradient.end} 100%)`,
    goldBlack: `linear-gradient(135deg, ${COLORS.accent.goldBlackGradient.start} 0%, ${COLORS.accent.goldBlackGradient.end} 100%)`,
    bordeauxToRose: `linear-gradient(135deg, ${COLORS.accent.bordeaux} 0%, ${COLORS.accent.rose} 100%)`,
    violettToRose: `linear-gradient(135deg, ${COLORS.accent.violett} 0%, ${COLORS.accent.rose} 100%)`,
};

export const eventlyTheme = {
    // evently Gestaltungselemente
    buttons: {
        // Button: Hintergrund Bordeaux, Text Weiß, Hover Rosé
        primary: {
            backgroundColor: COLORS.accent.bordeaux,
            color: COLORS.accent.white,
            '&:hover': {
                backgroundColor: COLORS.accent.rose,
                transform: 'translateY(-1px)',
                boxShadow: `0 4px 12px ${COLORS.accent.bordeaux}40`,
            },
        },

        // Call-to-Action: Pink-Orange-Verlauf mit weißem Text
        callToAction: {
            background: gradients.pinkOrange,
            color: COLORS.accent.white,
            '&:hover': {
                background: `linear-gradient(135deg, ${COLORS.accent.pinkOrangeGradient.start} 0%, ${COLORS.accent.pinkOrangeGradient.end})`,
                transform: 'translateY(-1px)',
                boxShadow: `0 4px 12px ${COLORS.accent.pinkOrangeGradient.start}40`,
            },
        },

        // Premium-Button: Gold-Schwarz-Verlauf
        premium: {
            background: gradients.goldBlack,
            color: COLORS.accent.white,
            '&:hover': {
                background: `linear-gradient(135deg, ${COLORS.accent.goldBlackGradient.start}E6 0%, ${COLORS.accent.goldBlackGradient.end}E6 100%)`,
                transform: 'translateY(-1px)',
                boxShadow: `0 4px 12px ${COLORS.accent.goldBlackGradient.start}40`,
            },
        },
    },

    // Header: Poppins Bold in Violett, Unterzeile in Rosé
    headers: {
        main: {
            color: COLORS.accent.violett,
            fontWeight: 700, // Poppins Bold
        },
        subtitle: {
            color: COLORS.accent.rose,
            fontWeight: 600, // Poppins SemiBold
        },
    },

    // Icons: Liniengrafiken in Bordeaux oder Violett
    icons: {
        primary: {
            color: COLORS.accent.bordeaux,
        },
        secondary: {
            color: COLORS.accent.violett,
        },
        onLight: {
            color: COLORS.accent.bordeaux,
        },
        onDark: {
            color: COLORS.accent.white,
        },
    },

    // Verläufe: Nur für digitale Medien
    gradients,

    // Logo-Verwendung
    logo: {
        primary: {
            color: COLORS.accent.logoBlue, // Blau-Weiß auf hellem Hintergrund
        },
        bordeaux: {
            color: COLORS.accent.bordeaux, // Bordeaux auf Weiß
        },
        violett: {
            color: COLORS.accent.violett, // Violett auf Rosé
        },
        gradient: {
            pinkOrange: gradients.pinkOrange,
            goldBlack: gradients.goldBlack,
        },
    },

    // Schutzzone und Größen
    logoSpacing: {
        protectionZone: '5px', // Mindestens 50% der Höhe des Logos rundherum
        minHeight: '40px', // Minimale Größe: 40px Höhe für digitale Anwendungen
    },

    // Zelt-Dach-Element: Optional als Rahmen über dem Logo
    tentRoof: {
        border: `2px solid ${COLORS.accent.bordeaux}`,
        borderTop: `8px solid ${COLORS.accent.bordeaux}`,
        borderRadius: '8px 8px 0 0',
        position: 'relative' as const,
        '&::before': {
            content: '""',
            position: 'absolute' as const,
            top: '-10px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '0',
            height: '0',
            borderLeft: '20px solid transparent',
            borderRight: '20px solid transparent',
            borderBottom: `10px solid ${COLORS.accent.bordeaux}`,
        },
    },

    // Kombinationen für verschiedene Bereiche
    combinations: {
        heroSection: {
            background: gradients.pinkOrange,
            title: {
                color: COLORS.accent.white,
                fontWeight: 700,
            },
            subtitle: {
                color: COLORS.accent.white,
                fontWeight: 500,
            },
        },
        card: {
            background: COLORS.background.paper,
            title: {
                color: COLORS.accent.bordeaux,
                fontWeight: 600,
            },
            text: {
                color: COLORS.text.primary,
                fontWeight: 400,
            },
            border: `1px solid ${COLORS.accent.rose}`,
        },
    },
} as const;

// Export for easier usage
export default eventlyTheme;
