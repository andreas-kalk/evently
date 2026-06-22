# Masterdata Edit System

Dieses System stellt eine dynamische und wiederverwendbare Lösung für das Erstellen und Bearbeiten von Masterdata-Entitäten in der Event Administration Anwendung dar.

## Funktionen

### Unterstützte Entitäten
- **Einheiten (Units)**: Name, Kurzname
- **Preistypen (PriceTypes)**: Name, Label
- **Allergene (Allergens)**: Code, Name, Beschreibung
- **Zusatzstoffe (Additives)**: Code, Name, Beschreibung  
- **Rezeptkategorien (Recipe Categories)**: Name, Beschreibung
- **Zutatenkategorien (Ingredient Categories)**: Name, Beschreibung
- **Catering-Konfigurationen (Catering Configs)**: Name, Beschreibung, Aktiv-Status, Allergene, Zusatzstoffe

### Feld-Typen
- **Text**: Einfache Texteingabe
- **Textarea**: Mehrzeilige Texteingabe
- **Boolean**: Checkbox für Ja/Nein-Werte
- **Multiselect**: Auswahl mehrerer Optionen (z.B. Allergene, Zusatzstoffe)

### Funktionalitäten
- **Erstellen**: Neue Entitäten anlegen
- **Bearbeiten**: Bestehende Entitäten bearbeiten
- **Validation**: Erforderliche Felder werden validiert
- **Read-Only-Felder**: Bestimmte Felder (wie ID/Code) sind beim Bearbeiten schreibgeschützt
- **Error-Handling**: Benutzerfreundliche Fehlermeldungen
- **Navigation**: Automatische Rücknavigation zur Stammdaten-Übersicht

## Routen

### Neue Entität erstellen
```
/master-data/{entityType}/new
```

### Bestehende Entität bearbeiten  
```
/master-data/{entityType}/edit?id={entityId}
```

### Unterstützte EntityTypes
- `units`
- `priceTypes` 
- `allergens`
- `additives`
- `recipeCategories`
- `ingredientCategories`
- `cateringConfigs`

## Beispiele

### Neue Einheit erstellen
```
/master-data/units/new
```

### Allergen bearbeiten
```
/master-data/allergens/edit?id=A
```

### Catering-Konfiguration bearbeiten
```
/master-data/cateringConfigs/edit?id=standard-buffet
```

## Integration

### In MasterDataPage.tsx
Die Add- und Edit-Handler in jeder Masterdata-Komponente navigieren zur entsprechenden Edit-Page:

```typescript
const handleAddUnit = () => {
    navigate('/master-data/units/new');
};

const handleEditUnit = (unit: Unit) => {
    navigate(`/master-data/units/edit?id=${unit.id}`);
};
```

### Neue Entitäts-Typen hinzufügen

Um einen neuen Entitäts-Typ zu unterstützen:

1. **Entitäts-Konfiguration hinzufügen** in `MasterDataEditPage.tsx`:
```typescript
myNewEntity: {
    entityType: 'MyNewEntity',
    title: 'Meine neue Entität',
    subtitle: 'Neue Entität erstellen oder bearbeiten',
    apiEndpoint: 'my-entities',
    breadcrumbLabel: 'Meine Entitäten',
    fields: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        // weitere Felder...
    ]
}
```

2. **Handler in MasterDataPage.tsx hinzufügen**:
```typescript
const handleAddMyEntity = () => {
    navigate('/master-data/myNewEntity/new');
};

const handleEditMyEntity = (entity: MyNewEntity) => {
    navigate(`/master-data/myNewEntity/edit?id=${entity.id}`);
};
```

3. **Neue Tab in MasterDataPage.tsx hinzufügen** (falls gewünscht):
```tsx
<Tab label="Meine Entitäten" />
// ...
<TabPanel value={tabValue} index={newIndex}>
    <MyNewEntityComponent
        entities={myEntities}
        onAdd={handleAddMyEntity}
        onEdit={handleEditMyEntity}
    />
</TabPanel>
```

## API-Integration

Das System erwartet folgende API-Endpunkte:

### Erstellen (POST)
```
POST /api/{apiEndpoint}
Content-Type: application/json

{
    "name": "Beispielname",
    "description": "Beispielbeschreibung",
    // weitere Felder...
}
```

### Bearbeiten (PUT)
```
PUT /api/{apiEndpoint}/{id}
Content-Type: application/json

{
    "id": "existing-id",
    "name": "Geänderter Name",
    // weitere Felder...
}
```

### Laden (GET)
```
GET /api/{apiEndpoint}/{id}
```

### Listen laden (GET) - für Multiselect-Optionen
```
GET /api/allergens
GET /api/additives
```

## Validierung

- **Erforderliche Felder**: Werden automatisch validiert
- **Read-Only-Felder**: ID/Code-Felder sind beim Bearbeiten schreibgeschützt
- **Formular-Validierung**: Speichern-Button ist nur aktiv, wenn alle erforderlichen Felder ausgefüllt sind

## Error-Handling

- **Laden-Fehler**: Werden in der Konsole protokolliert und als benutzerfreundliche Nachricht angezeigt
- **Speicher-Fehler**: Werden als Alert oberhalb des Formulars angezeigt
- **Netzwerk-Fehler**: Automatische Fehlerbehandlung mit Fallback-Nachrichten