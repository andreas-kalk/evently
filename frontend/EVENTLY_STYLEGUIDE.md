# 🎨 evently Styleguide Implementation

Dieser Styleguide wurde für das evently Frontend-Projekt implementiert und basiert auf den definierten Designrichtlinien.

## 📁 Implementierung

### 1. Theme-Dateien

- **`src/theme/theme.ts`** - Haupttheme mit Material-UI Integration
- **`src/theme/constants.ts`** - Farb- und Schriftartenkonstanten
- **`src/theme/eventlyTheme.ts`** - Spezielle evently Styleguide Utilities
- **`src/theme/index.ts`** - Zentrale Exporte

### 2. Typografie

```tsx
// Poppins Schriftarten sind bereits geladen
import './assets/fonts/local-fonts.css';

// Verwendung in Komponenten:
// Logo & Headlines: Poppins Bold (700) / SemiBold (600)
// Fließtext: Poppins Regular (400)
// Buttons & Labels: Poppins Medium (500)
```

### 3. Farben

```tsx
import { eventlyTheme } from '../theme';

// Bordeaux - Primärfarbe
eventlyTheme.accent.bordeaux; // #6A1B1A

// Violett - Sekundärfarbe
eventlyTheme.accent.violett; // #7E3F8F

// Rosé - Hintergrundflächen, Hover
eventlyTheme.accent.rose; // #E6A5B3

// Pink-Orange-Verlauf - Dynamische Elemente
eventlyTheme.gradients.pinkOrange;

// Gold-Schwarz-Verlauf - Premium-Elemente
eventlyTheme.gradients.goldBlack;

// Logo Blau
eventlyTheme.accent.logoBlue; // #0000FF

// Weiß
eventlyTheme.accent.white; // #FFFFFF
```

### 4. Button-Stile

```tsx
import { eventlyTheme } from '../theme';

// Standard Button: Bordeaux Hintergrund, Weiß Text, Rosé Hover
sx={eventlyTheme.buttons.primary}

// Call-to-Action: Pink-Orange-Verlauf mit weißem Text
sx={eventlyTheme.buttons.callToAction}

// Premium Button: Gold-Schwarz-Verlauf
sx={eventlyTheme.buttons.premium}
```

### 5. Header-Stile

```tsx
import { eventlyTheme } from '../theme';

// Header: Poppins Bold in Violett
sx={eventlyTheme.headers.main}

// Unterzeile in Rosé
sx={eventlyTheme.headers.subtitle}
```

### 6. Icon-Stile

```tsx
import { eventlyTheme } from '../theme';

// Liniengrafiken in Bordeaux
sx={eventlyTheme.icons.primary}

// Icons in Violett
sx={eventlyTheme.icons.secondary}

// Auf hellem Hintergrund
sx={eventlyTheme.icons.onLight}

// Auf dunklem Hintergrund (weiß)
sx={eventlyTheme.icons.onDark}
```

### 7. Logo-Verwendung

```tsx
import { eventlyTheme } from '../theme';

// Primärversion: Blau-Weiß auf hellem Hintergrund
sx={eventlyTheme.logo.primary}

// Bordeaux auf Weiß
sx={eventlyTheme.logo.bordeaux}

// Violett auf Rosé
sx={eventlyTheme.logo.violett}

// Verlaufsversionen für digitale Medien
background: eventlyTheme.logo.gradient.pinkOrange
background: eventlyTheme.logo.gradient.goldBlack

// Schutzzone und Größen
minHeight: eventlyTheme.logoSpacing.minHeight // 40px
padding: eventlyTheme.logoSpacing.protectionZone // 50%
```

### 8. Spezielle Kombinationen

```tsx
import { eventlyTheme } from '../theme';

// Hero Section
sx={eventlyTheme.combinations.heroSection}

// Cards
sx={eventlyTheme.combinations.card}
```

### 9. Zelt-Dach-Element

```tsx
import { eventlyTheme } from '../theme';

// Optional als Rahmen über dem Logo
sx={eventlyTheme.tentRoof}
```

## 🎨 Beispielhafte Anwendungen

### Button-Implementierung

```tsx
// Standard evently Button
<Button sx={eventlyTheme.buttons.primary}>
  Jetzt buchen
</Button>

// Call-to-Action Button
<Button sx={eventlyTheme.buttons.callToAction}>
  Angebot anfordern
</Button>
```

### Header-Implementierung

```tsx
<Typography sx={eventlyTheme.headers.main}>
  Hauptüberschrift
</Typography>
<Typography sx={eventlyTheme.headers.subtitle}>
  Untertitel
</Typography>
```

### Hero Section

```tsx
<HeroSection
  title='Willkommen bei evently'
  subtitle='Ihre Veranstaltung wird unvergesslich'
  action={{
    label: 'Jetzt entdecken',
    link: '/products',
  }}
/>
```

## 📦 Bereits implementierte Komponenten

- ✅ **Header.tsx** - Logo mit Bordeaux-Styling
- ✅ **CartButton.tsx** - Button mit evently-Stil
- ✅ **HeroSection.tsx** - Pink-Orange-Verlauf Hintergrund
- ✅ **Theme System** - Vollständige Farbpalette und Typografie

## 🚀 Nächste Schritte

1. Weitere Komponenten nach evently Styleguide aktualisieren
2. ProductCard.tsx anpassen
3. Footer.tsx stylen
4. FeatureCard.tsx überarbeiten

## 💡 Verwendung

```tsx
import { eventlyTheme } from '../theme';

// In Ihrer Komponente
const MyComponent = () => {
  return (
    <Box sx={eventlyTheme.combinations.card}>
      <Typography sx={eventlyTheme.headers.main}>Titel</Typography>
      <Button sx={eventlyTheme.buttons.callToAction}>Aktion</Button>
    </Box>
  );
};
```

Alle Styles sind konsistent mit dem evently Styleguide und berücksichtigen:

- Schutzzone für Logo (50%)
- Minimale Größe (40px)
- Poppins Schriftarten mit korrekten Gewichtungen
- Bordeaux, Violett, Rosé Farbschema
- Pink-Orange und Gold-Schwarz Verläufe
- Accessibility und responsive Design
