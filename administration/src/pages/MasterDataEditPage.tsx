import {
    ArrowBack as ArrowBackIcon,
    Save as SaveIcon
} from '@mui/icons-material';
import {
    Alert,
    Autocomplete,
    Box,
    Button,
    Card,
    CardContent,
    Checkbox,
    Chip,
    FormControlLabel,
    TextField,
    Typography
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { Fragment, useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { HeaderComponent } from '../components/HeaderComponent';
import {
    Additive,
    Allergen,
    CateringConfig,
    IngredientCategory,
    PriceType,
    ProductCategory,
    RecipeCategory,
    Unit
} from '../types';

// Generic entity type for all masterdata entities
type MasterDataEntity =
    | Unit
    | PriceType
    | Allergen
    | Additive
    | RecipeCategory
    | IngredientCategory
    | ProductCategory
    | CateringConfig;

// Entity configuration interface
interface EntityConfig {
    entityType: string;
    title: string;
    subtitle: string;
    apiEndpoint: string;
    fields: FieldConfig[];
    breadcrumbLabel: string;
}

// Field configuration interface  
interface FieldConfig {
    name: string;
    label: string;
    type: 'text' | 'textarea' | 'boolean' | 'select' | 'multiselect';
    required?: boolean;
    options?: { value: string; label: string }[];
    multiline?: boolean;
    rows?: number;
    placeholder?: string;
    readOnlyOnEdit?: boolean; // New property for fields that shouldn't be editable when editing
}

// Entity configurations
const entityConfigs: Record<string, EntityConfig> = {
    units: {
        entityType: 'Unit',
        title: 'Einheit',
        subtitle: 'Neue Einheit erstellen oder bearbeiten',
        apiEndpoint: 'units',
        breadcrumbLabel: 'Einheiten',
        fields: [
            { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'z.B. Kilogramm' },
            { name: 'shortName', label: 'Kurzname', type: 'text', required: true, placeholder: 'z.B. kg' }
        ]
    },
    priceTypes: {
        entityType: 'PriceType',
        title: 'Preistyp',
        subtitle: 'Neuen Preistyp erstellen oder bearbeiten',
        apiEndpoint: 'price-types',
        breadcrumbLabel: 'Preistypen',
        fields: [
            { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'z.B. Standard' },
            { name: 'label', label: 'Label', type: 'text', required: true, placeholder: 'z.B. Standardpreis' }
        ]
    },
    allergens: {
        entityType: 'Allergen',
        title: 'Allergen',
        subtitle: 'Neues Allergen erstellen oder bearbeiten',
        apiEndpoint: 'allergens',
        breadcrumbLabel: 'Allergene',
        fields: [
            { name: 'id', label: 'Code', type: 'text', required: true, placeholder: 'z.B. A', readOnlyOnEdit: true },
            { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'z.B. Glutenhaltiges Getreide' },
            { name: 'description', label: 'Beschreibung', type: 'textarea', multiline: true, rows: 3, placeholder: 'Detaillierte Beschreibung des Allergens' }
        ]
    },
    additives: {
        entityType: 'Additive',
        title: 'Zusatzstoff',
        subtitle: 'Neuen Zusatzstoff erstellen oder bearbeiten',
        apiEndpoint: 'additives',
        breadcrumbLabel: 'Zusatzstoffe',
        fields: [
            { name: 'id', label: 'Code', type: 'text', required: true, placeholder: 'z.B. E100', readOnlyOnEdit: true },
            { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'z.B. Kurkumin' },
            { name: 'description', label: 'Beschreibung', type: 'textarea', multiline: true, rows: 3, placeholder: 'Detaillierte Beschreibung des Zusatzstoffs' }
        ]
    },
    recipeCategories: {
        entityType: 'RecipeCategory',
        title: 'Rezeptkategorie',
        subtitle: 'Neue Rezeptkategorie erstellen oder bearbeiten',
        apiEndpoint: 'categories/recipe',
        breadcrumbLabel: 'Rezeptkategorien',
        fields: [
            { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'z.B. Hauptgericht' },
            { name: 'description', label: 'Beschreibung', type: 'textarea', multiline: true, rows: 3, placeholder: 'Beschreibung der Kategorie' }
        ]
    },
    ingredientCategories: {
        entityType: 'IngredientCategory',
        title: 'Zutatenkategorie',
        subtitle: 'Neue Zutatenkategorie erstellen oder bearbeiten',
        apiEndpoint: 'categories/ingredient',
        breadcrumbLabel: 'Zutatenkategorien',
        fields: [
            { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'z.B. Fleisch' },
            { name: 'description', label: 'Beschreibung', type: 'textarea', multiline: true, rows: 3, placeholder: 'Beschreibung der Kategorie' }
        ]
    },
    productCategories: {
        entityType: 'ProductCategory',
        title: 'Produktkategorie',
        subtitle: 'Neue Produktkategorie erstellen oder bearbeiten',
        apiEndpoint: 'categories/product',
        breadcrumbLabel: 'Produktkategorien',
        fields: [
            { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'z.B. Gastronomie' },
            { name: 'description', label: 'Beschreibung', type: 'textarea', multiline: true, rows: 3, placeholder: 'Beschreibung der Kategorie' }
        ]
    },
    cateringConfigs: {
        entityType: 'CateringConfig',
        title: 'Catering-Konfiguration',
        subtitle: 'Neue Catering-Konfiguration erstellen oder bearbeiten',
        apiEndpoint: 'categories/catering',
        breadcrumbLabel: 'Catering-Konfiguration',
        fields: [
            { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'z.B. Standard Buffet' },
            { name: 'description', label: 'Beschreibung', type: 'textarea', multiline: true, rows: 3, placeholder: 'Beschreibung der Konfiguration' },
            { name: 'isActive', label: 'Aktiv', type: 'boolean' },
            { name: 'allergens', label: 'Allergene', type: 'multiselect' },
            { name: 'additives', label: 'Zusatzstoffe', type: 'multiselect' }
        ]
    }
};

export const MasterDataEditPage = () => {
    const navigate = useNavigate();
    const { entityType } = useParams<{ entityType: string }>();
    const [searchParams] = useSearchParams();
    const entityId = searchParams.get('id');

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState<Record<string, any>>({});
    const [allergenOptions, setAllergenOptions] = useState<Allergen[]>([]);
    const [additiveOptions, setAdditiveOptions] = useState<Additive[]>([]);

    const config = entityType ? entityConfigs[entityType] : null;

    useEffect(() => {
        if (!config) {
            navigate('/master-data');
            return;
        }

        // Load allergens and additives for multiselect fields
        if (config.fields.some(field => field.name === 'allergens' || field.name === 'additives')) {
            loadSelectOptions();
        }

        // Initialize form data
        initializeFormData();

        // Load entity data if editing
        if (entityId) {
            loadEntityData(entityId);
        }
    }, [config, entityId]);

    const loadSelectOptions = async () => {
        try {
            const [allergensResponse, additivesResponse] = await Promise.all([
                fetch('http://localhost:8080/allergens'),
                fetch('http://localhost:8080/additives')
            ]);

            if (allergensResponse.ok) {
                const allergensData = await allergensResponse.json();
                setAllergenOptions(allergensData);
            }

            if (additivesResponse.ok) {
                const additivesData = await additivesResponse.json();
                setAdditiveOptions(additivesData);
            }
        } catch (error) {
            console.error('Error loading select options:', error);
        }
    };

    const initializeFormData = () => {
        if (!config) return;

        const initialData: Record<string, any> = {};

        config.fields.forEach(field => {
            switch (field.type) {
                case 'boolean':
                    initialData[field.name] = false;
                    break;
                case 'multiselect':
                    initialData[field.name] = [];
                    break;
                default:
                    initialData[field.name] = '';
            }
        });

        setFormData(initialData);
    };

    const loadEntityData = async (id: string) => {
        if (!config) return;

        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`http://localhost:8080/${config.apiEndpoint}/${id}`);
            if (!response.ok) {
                throw new Error(`Failed to load ${config.title.toLowerCase()}`);
            }

            const entityData = await response.json();
            setFormData(entityData);
        } catch (error) {
            console.error('Error loading entity:', error);
            setError(error instanceof Error ? error.message : 'Fehler beim Laden der Daten');
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (fieldName: string, value: any) => {
        setFormData(prev => ({
            ...prev,
            [fieldName]: value
        }));
    };

    const handleSave = async () => {
        if (!config) return;

        setSaving(true);
        setError(null);
        try {
            const response = await fetch(`http://localhost:8080/${config.apiEndpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                const errorData = await response.text();
                throw new Error(`Failed to save ${config.title.toLowerCase()}: ${errorData}`);
            }

            // Navigate back to master data page
            navigate('/master-data');
        } catch (error) {
            console.error('Error saving entity:', error);
            setError(error instanceof Error ? error.message : 'Fehler beim Speichern');
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        navigate('/master-data');
    };

    const isFormValid = () => {
        if (!config) return false;

        return config.fields
            .filter(field => field.required)
            .every(field => {
                const value = formData[field.name];
                return value !== undefined && value !== null && value !== '';
            });
    };

    const renderField = (field: FieldConfig) => {
        const value = formData[field.name] || (field.type === 'multiselect' ? [] : (field.type === 'boolean' ? false : ''));
        const isReadOnly = !!entityId && field.readOnlyOnEdit;

        switch (field.type) {
            case 'boolean':
                return (
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={value}
                                onChange={(e) => handleInputChange(field.name, e.target.checked)}
                                disabled={isReadOnly}
                            />
                        }
                        label={field.label}
                    />
                );

            case 'textarea':
                return (
                    <TextField
                        fullWidth
                        label={field.label}
                        multiline
                        rows={field.rows || 4}
                        value={value}
                        onChange={(e) => handleInputChange(field.name, e.target.value)}
                        required={field.required}
                        placeholder={field.placeholder}
                        disabled={isReadOnly}
                        InputProps={{
                            readOnly: isReadOnly
                        }}
                    />
                );

            case 'multiselect':
                const options = field.name === 'allergens' ? allergenOptions : additiveOptions;
                return (
                    <Autocomplete
                        multiple
                        options={options}
                        getOptionLabel={(option) => `${option.name} (${option.id})`}
                        value={options.filter(option => value.includes(option.id))}
                        onChange={(_, newValue) => {
                            handleInputChange(field.name, newValue.map(item => item.id));
                        }}
                        disabled={isReadOnly}
                        renderTags={(tagValue, getTagProps) =>
                            tagValue.map((option, index) => {
                                const { key, ...tagProps } = getTagProps({ index });
                                return (
                                    <Chip
                                        key={option.id}
                                        label={`${option.name} (${option.id})`}
                                        {...tagProps}
                                        size="small"
                                    />
                                );
                            })
                        }
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label={field.label}
                                placeholder={field.placeholder}
                            />
                        )}
                    />
                );

            default:
                return (
                    <TextField
                        fullWidth
                        label={field.label}
                        value={value}
                        onChange={(e) => handleInputChange(field.name, e.target.value)}
                        required={field.required}
                        placeholder={field.placeholder}
                        disabled={isReadOnly}
                        InputProps={{
                            readOnly: isReadOnly
                        }}
                    />
                );
        }
    };

    if (!config) {
        return <Typography>Ungültiger Entitätstyp</Typography>;
    }

    if (loading) {
        return (
            <Fragment>
                <HeaderComponent
                    title={config.title}
                    subtitle="Lädt..."
                    breadcrumbs={[
                        { label: 'Dashboard', to: '/' },
                        { label: 'Stammdaten', to: '/master-data' },
                        { label: config.breadcrumbLabel }
                    ]}
                />
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12 }}>
                        <Typography>Lädt...</Typography>
                    </Grid>
                </Grid>
            </Fragment>
        );
    }

    return (
        <Fragment>
            <HeaderComponent
                title={!!entityId ? `${config.title} bearbeiten` : `${config.title} erstellen`}
                subtitle={config.subtitle}
                breadcrumbs={[
                    { label: 'Dashboard', to: '/' },
                    { label: 'Stammdaten', to: '/master-data' },
                    { label: config.breadcrumbLabel }
                ]}
            />

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 8, lg: 6 }}>
                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}
                    <Card>
                        <CardContent>
                            <Grid container spacing={3}>
                                {config.fields.map((field) => (
                                    <Grid size={{ xs: 12 }} key={field.name}>
                                        {renderField(field)}
                                    </Grid>
                                ))}

                                <Grid size={{ xs: 12 }}>
                                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                                        <Button
                                            variant="outlined"
                                            startIcon={<ArrowBackIcon />}
                                            onClick={handleCancel}
                                        >
                                            Abbrechen
                                        </Button>
                                        <Button
                                            variant="contained"
                                            startIcon={<SaveIcon />}
                                            onClick={handleSave}
                                            disabled={!isFormValid() || saving}
                                        >
                                            {saving ? 'Speichert...' : 'Speichern'}
                                        </Button>
                                    </Box>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Fragment>
    );
};