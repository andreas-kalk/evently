// Zentraler Export für das Theme-System
export {
  BREAKPOINTS,
  COLORS, FONTS, FONT_SIZES, SPACING,
  theme,
  themeHelpers
} from './theme';
export {
  commonSx,
  componentProps,
  gradients,
  responsive,
  shadows,
  default as themeUtils
} from './themeUtils';

// evently Styleguide Theme
export { eventlyTheme } from './eventlyTheme';

// Re-export für Backward-Kompatibilität
// export { theme as default } from './theme';
