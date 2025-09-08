# Evently Admin

Eine React-basierte Administrationsanwendung zur Verwaltung der Produktdaten für Evently.

## Features

- ✅ Produktverwaltung (CRUD-Operationen)
- ✅ Kategorienverwaltung
- ✅ Produktoptionen (Farben, Größen, Varianten)
- ✅ Preismodifikatoren
- ✅ Responsive Design mit Material-UI
- ✅ TypeScript-Unterstützung
- ✅ JSON-Export für Frontend-Integration

## Installation

```bash
# Dependencies installieren
yarn install

# Entwicklungsserver starten (Port 3001)
yarn dev

# Build für Produktion
yarn build
```

## Verwendung

1. **Produkt hinzufügen:** Klicken Sie auf "Neues Produkt" und füllen Sie das Formular aus
2. **Produkt bearbeiten:** Klicken Sie auf das Bearbeiten-Symbol bei einem Produkt
3. **Produkt löschen:** Klicken Sie auf das Löschen-Symbol (mit Bestätigungsdialog)
4. **Produktoptionen:** Fügen Sie Varianten, Farben oder Größen mit individuellen Preisen hinzu

## Datenstruktur

Produkte werden als JSON-Dateien im `../produkte/` Verzeichnis gespeichert:

```json
{
  "id": "unique-id",
  "name": "Produktname",
  "description": "Produktbeschreibung",
  "price": 29.99,
  "category": "Möbel",
  "image": "https://example.com/image.jpg",
  "available": true,
  "options": [
    {
      "id": "option-id",
      "name": "Farbe",
      "type": "color",
      "values": ["Rot", "Blau", "Grün"],
      "required": false,
      "priceModifier": 5.00
    }
  ]
}
```

## Kategorien

Verfügbare Produktkategorien:
- Möbel
- Dekoration  
- Catering
- Technik
- Sonstiges

## Entwicklung

Die Anwendung verwendet:
- React 19 mit TypeScript
- Material-UI v5 für UI-Components
- Vite als Build-Tool
- Context API für State Management
