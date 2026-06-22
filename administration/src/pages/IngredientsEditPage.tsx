import {
    Add as AddIcon,
    Delete as DeleteIcon,
    Edit as EditIcon,
    Euro as EuroIcon,
    Save as SaveIcon
} from '@mui/icons-material';
import {
    Alert,
    Autocomplete,
    Box,
    Breadcrumbs,
    Button,
    Card,
    CardContent,
    CardHeader,
    Checkbox,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormControlLabel,
    FormGroup,
    IconButton,
    InputAdornment,
    InputLabel,
    Link,
    MenuItem,
    Paper,
    Select,
    Snackbar,
    Switch,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { useEffect, useState } from 'react';
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';
import { Additive, Allergen, FoodCategory, Ingredient, IngredientPrice, NutritionalValues, Unit } from '../types';

interface PriceFormData {
    price: number | '';
    quantity: number | '';
    unitId: string;
    provider: string;
    date: string;
}

export const IngredientsEditPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

    // Form data
    const [formData, setFormData] = useState<Partial<Ingredient>>({
        name: '',
        bio: false,
        active: true,
        quantity: 1000,
        allergens: [],
        additives: [],
        prices: []
    });

    const [nutritionalValues, setNutritionalValues] = useState<Partial<NutritionalValues>>({
        energy: 0,
        protein: 0,
        carbohydrates: 0,
        fat: 0
    });

    // Price dialog
    const [priceDialog, setPriceDialog] = useState({ open: false, editing: false, index: -1 });
    const [priceFormData, setPriceFormData] = useState<PriceFormData>({
        price: '',
        quantity: '',
        unitId: '',
        provider: '',
        date: new Date().toISOString().split('T')[0]
    });

    // Static data
    const [categories, setCategories] = useState<FoodCategory[]>([]);
    const [units, setUnits] = useState<Unit[]>([]);
    const [allergens, setAllergens] = useState<Allergen[]>([]);
    const [additives, setAdditives] = useState<Additive[]>([]);

    useEffect(() => {
        loadStaticData();
        if (id && id !== 'new') {
            loadIngredient(id);
        }
    }, [id]);

    const loadStaticData = async () => {

        setLoading(true);
        try {
            const [categoriesResponse, unitsResponse, allergensResponse, additivesResponse] = await Promise.all([
                fetch(`http://localhost:8080/categories/ingredient`),
                fetch(`http://localhost:8080/units`),
                fetch(`http://localhost:8080/allergens`),
                fetch(`http://localhost:8080/additives`)
            ]);

            if (!categoriesResponse.ok) throw new Error('Failed to fetch categories');
            if (!unitsResponse.ok) throw new Error('Failed to fetch units');
            if (!allergensResponse.ok) throw new Error('Failed to fetch allergens');
            if (!additivesResponse.ok) throw new Error('Failed to fetch additives');

            const categories = await categoriesResponse.json();
            const units = await unitsResponse.json();
            const allergens = await allergensResponse.json();
            const additives = await additivesResponse.json();

            setCategories(categories);
            setUnits(units);
            setAllergens(allergens);
            setAdditives(additives);
        } catch (error) {
            console.error('Error loading ingredient:', error);
            setSnackbar({ open: true, message: 'Fehler beim Laden der Zutat', severity: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const loadIngredient = async (id: string) => {
        setLoading(true);
        try {
            const response = await fetch(`http://localhost:8080/ingredients/${id}`);
            if (!response.ok) throw new Error('Failed to fetch ingredient');
            const data = await response.json();

            // Convert date strings to Date objects
            if (data.prices) {
                data.prices = data.prices.map((price: any) => ({
                    ...price,
                    date: new Date(price.date)
                }));
            }
            if (data.createdAt) {
                data.createdAt = new Date(data.createdAt);
            }
            if (data.updatedAt) {
                data.updatedAt = new Date(data.updatedAt);
            }

            setFormData(data);
            if (data.nutritionalValues) {
                setNutritionalValues(data.nutritionalValues);
            }

        } catch (error) {
            console.error('Error loading ingredient:', error);
            setSnackbar({ open: true, message: 'Fehler beim Laden der Zutat', severity: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const calculatePricePerKilo = (price: number, quantity: number, unitId: string): number => {
        const unit = units.find(u => u.id === unitId);
        if (!unit) return 0;

        let quantityInGrams = quantity;

        // Convert to grams based on unit
        switch (unit.shortName.toLowerCase()) {
            case 'kg':
                quantityInGrams = quantity * 1000;
                break;
            case 'g':
                quantityInGrams = quantity;
                break;
            case 'ml':
                // Assume density of 1 (water equivalent)
                quantityInGrams = quantity;
                break;
            case 'l':
                quantityInGrams = quantity * 1000;
                break;
            case 'stk':
                // For pieces, assume 100g per piece (this should be configurable in real app)
                quantityInGrams = quantity * 100;
                break;
            default:
                quantityInGrams = quantity;
        }

        // Calculate price per 1000g (1kg)
        if (quantityInGrams === 0) return 0;
        return (price / quantityInGrams) * 1000;
    };

    const handlePriceDialogOpen = (editing = false, index = -1) => {
        if (editing && formData.prices && index >= 0) {
            const price = formData.prices[index];
            const dateValue = price.date instanceof Date
                ? price.date
                : new Date(price.date);

            setPriceFormData({
                price: price.price,
                quantity: price.quantity,
                unitId: price.unit.id,
                provider: price.provider,
                date: dateValue.toISOString().split('T')[0]
            });
        } else {
            setPriceFormData({
                price: '',
                quantity: '',
                unitId: formData.unit?.id || '',
                provider: '',
                date: new Date().toISOString().split('T')[0]
            });
        }
        setPriceDialog({ open: true, editing, index });
    };

    const handlePriceDialogSave = () => {
        const { price, quantity, unitId, provider, date } = priceFormData;

        if (!price || !quantity || !unitId || !provider || !date) {
            setSnackbar({ open: true, message: 'Bitte füllen Sie alle Felder aus', severity: 'error' });
            return;
        }

        const unit = units.find(u => u.id === unitId);
        if (!unit) return;

        const pricePerKilo = calculatePricePerKilo(Number(price), Number(quantity), unitId);

        const newPrice: IngredientPrice = {
            id: priceDialog.editing ? formData.prices![priceDialog.index].id : undefined, //Date.now().toString(),
            price: Number(price),
            quantity: Number(quantity),
            unit,
            pricePerKilo,
            date: new Date(date),
            provider
        };

        setFormData(prev => {
            const prices = [...(prev.prices || [])];
            if (priceDialog.editing) {
                prices[priceDialog.index] = newPrice;
            } else {
                prices.push(newPrice);
            }
            return { ...prev, prices };
        });

        setPriceDialog({ open: false, editing: false, index: -1 });
    };

    const handlePriceDelete = (index: number) => {
        setFormData(prev => ({
            ...prev,
            prices: prev.prices?.filter((_, i) => i !== index) || []
        }));
    };

    const handleSave = async () => {
        if (!formData.name?.trim()) {
            setSnackbar({ open: true, message: 'Bitte geben Sie einen Namen ein', severity: 'error' });
            return;
        }

        if (!formData.category) {
            setSnackbar({ open: true, message: 'Bitte wählen Sie eine Kategorie', severity: 'error' });
            return;
        }

        setError(false);
        setSaving(true);
        try {
            const ingredient: Ingredient = {
                ...formData as Ingredient,
                nutritionalValues: nutritionalValues.energy ? nutritionalValues as NutritionalValues : undefined,
                updatedAt: new Date()
            };

            const url = `http://localhost:8080/ingredients`

            const response = await fetch(url, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(ingredient),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            setSnackbar({
                open: true,
                message: id && id !== 'new' ? 'Zutat aktualisiert' : 'Zutat erstellt',
                severity: 'success'
            });

            if (id === 'new') {
                navigate('/ingredients');
            }
        } catch (error) {
            setError(true);
            console.error('Error saving ingredient:', error);
            setSnackbar({ open: true, message: 'Fehler beim Speichern', severity: 'error' });
        } finally {
            setSaving(false);
        }

        if (!error) {
            navigate('/ingredients');
        }
    };

    const getCurrentPricePerKilo = () => {
        const { price, quantity, unitId } = priceFormData;
        if (price && quantity && unitId) {
            return calculatePricePerKilo(Number(price), Number(quantity), unitId);
        }
        return 0;
    };

    return (
        <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', py: 3 }}>
            {/* Header */}
            <Box sx={{ mb: 4 }}>
                <Box sx={{ mb: 3 }}>
                    <Typography variant="h4" component="h1" sx={{
                        fontWeight: 700,
                        color: '#1e293b',
                        mb: 1,
                        letterSpacing: '-0.025em'
                    }}>
                        {id && id !== 'new' ? 'Zutat bearbeiten' : 'Neue Zutat'}
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#64748b', fontSize: '16px' }}>
                        Verwalten Sie alle Informationen zu Ihrer Zutat
                    </Typography>
                </Box>

                <Breadcrumbs separator="/" sx={{ '& .MuiBreadcrumbs-separator': { color: '#cbd5e1' } }}>
                    <Link color="inherit" component={RouterLink} to={"/"} underline="hover" sx={{
                        color: '#64748b',
                        fontSize: '14px',
                        '&:hover': { color: '#334155' }
                    }}>
                        Dashboard
                    </Link>
                    <Link color="inherit" component={RouterLink} to="/ingredients" underline="hover" sx={{
                        color: '#64748b',
                        fontSize: '14px',
                        '&:hover': { color: '#334155' }
                    }}>
                        Zutaten
                    </Link>
                    <Typography sx={{ color: '#334155', fontSize: '14px', fontWeight: 500 }}>
                        {id && id !== 'new' ? 'Bearbeiten' : 'Neue Zutat'}
                    </Typography>
                </Breadcrumbs>
            </Box>

            <Grid container spacing={3}>
                {/* Basic Information */}
                <Grid size={{ xs: 12, lg: 8 }}>
                    <Card sx={{ border: '1px solid #e2e8f0', mb: 3 }}>
                        <CardHeader title="Grundinformationen" />
                        <CardContent>
                            <Grid container spacing={3}>
                                <Grid size={{ xs: 12, md: 8 }}>
                                    <TextField
                                        fullWidth
                                        label="Name der Zutat"
                                        value={formData.name || ''}
                                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                        placeholder="z.B. Paprikapulver edelsüß"
                                        required
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormControl fullWidth required>
                                        <InputLabel>Kategorie</InputLabel>
                                        <Select
                                            value={formData.category?.id || ''}
                                            label="Kategorie"
                                            onChange={(e) => {
                                                const category = categories.find(c => c.id === e.target.value);
                                                setFormData(prev => ({ ...prev, category }));
                                            }}
                                        >
                                            {categories.map((category) => (
                                                <MenuItem key={category.id} value={category.id}>
                                                    {category.name}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormControl fullWidth>
                                        <InputLabel>Basis-Einheit</InputLabel>
                                        <Select
                                            value={formData.unit?.id || ''}
                                            label="Basis-Einheit"
                                            onChange={(e) => {
                                                const unit = units.find(u => u.id === e.target.value);
                                                setFormData(prev => ({ ...prev, unit }));
                                            }}
                                        >
                                            {units.map((unit) => (
                                                <MenuItem key={unit.id} value={unit.id}>
                                                    {unit.name} ({unit.shortName})
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormControl fullWidth>
                                        <TextField
                                            fullWidth
                                            label="Basis-Menge"
                                            value={formData.quantity || 1000}
                                            onChange={(e) => {
                                                const quantity = e.target.value;
                                                setFormData(prev => ({ ...prev, quantity: Number(quantity) }));
                                            }}
                                            placeholder="z.B. 1000"
                                            required
                                        />
                                    </FormControl>
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                        <FormControlLabel
                                            control={
                                                <Switch
                                                    checked={formData.bio || false}
                                                    onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.checked }))}
                                                />
                                            }
                                            label="Bio-Qualität"
                                        />
                                        <FormControlLabel
                                            control={
                                                <Switch
                                                    checked={formData.active !== false}
                                                    onChange={(e) => setFormData(prev => ({ ...prev, active: e.target.checked }))}
                                                />
                                            }
                                            label="Aktiv"
                                        />
                                    </Box>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>

                    {/* Nutritional Values */}
                    <Card sx={{ border: '1px solid #e2e8f0', mb: 3 }}>
                        <CardHeader title="Nährwerte (pro 100g)" />
                        <CardContent>
                            <Grid container spacing={3}>
                                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                                    <TextField
                                        fullWidth
                                        label="Energie (kcal)"
                                        type="number"
                                        value={nutritionalValues.energy || ''}
                                        onChange={(e) => setNutritionalValues(prev => ({ ...prev, energy: Number(e.target.value) }))}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                                    <TextField
                                        fullWidth
                                        label="Protein (g)"
                                        type="number"
                                        value={nutritionalValues.protein || ''}
                                        onChange={(e) => setNutritionalValues(prev => ({ ...prev, protein: Number(e.target.value) }))}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                                    <TextField
                                        fullWidth
                                        label="Kohlenhydrate (g)"
                                        type="number"
                                        value={nutritionalValues.carbohydrates || ''}
                                        onChange={(e) => setNutritionalValues(prev => ({ ...prev, carbohydrates: Number(e.target.value) }))}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                                    <TextField
                                        fullWidth
                                        label="Fett (g)"
                                        type="number"
                                        value={nutritionalValues.fat || ''}
                                        onChange={(e) => setNutritionalValues(prev => ({ ...prev, fat: Number(e.target.value) }))}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                                    <TextField
                                        fullWidth
                                        label="Ballaststoffe (g)"
                                        type="number"
                                        value={nutritionalValues.fiber || ''}
                                        onChange={(e) => setNutritionalValues(prev => ({ ...prev, fiber: Number(e.target.value) }))}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                                    <TextField
                                        fullWidth
                                        label="Zucker (g)"
                                        type="number"
                                        value={nutritionalValues.sugar || ''}
                                        onChange={(e) => setNutritionalValues(prev => ({ ...prev, sugar: Number(e.target.value) }))}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                                    <TextField
                                        fullWidth
                                        label="Salz (g)"
                                        type="number"
                                        value={nutritionalValues.salt || ''}
                                        onChange={(e) => setNutritionalValues(prev => ({ ...prev, salt: Number(e.target.value) }))}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                                    <TextField
                                        fullWidth
                                        label="Gesättigte Fettsäuren (g)"
                                        type="number"
                                        value={nutritionalValues.saturatedFat || ''}
                                        onChange={(e) => setNutritionalValues(prev => ({ ...prev, saturatedFat: Number(e.target.value) }))}
                                    />
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>

                    {/* Prices */}
                    <Card sx={{ border: '1px solid #e2e8f0' }}>
                        <CardHeader
                            title="Preisverlauf"
                            action={
                                <Button
                                    startIcon={<AddIcon />}
                                    onClick={() => handlePriceDialogOpen()}
                                    variant="outlined"
                                >
                                    Preis hinzufügen
                                </Button>
                            }
                        />
                        <CardContent>
                            {formData.prices && formData.prices.length > 0 ? (
                                <TableContainer component={Paper} sx={{ border: '1px solid #e2e8f0' }}>
                                    <Table size="small">
                                        <TableHead>
                                            <TableRow sx={{ bgcolor: '#f8fafc' }}>
                                                <TableCell>Datum</TableCell>
                                                <TableCell>Preis</TableCell>
                                                <TableCell>Menge</TableCell>
                                                <TableCell>Preis/kg</TableCell>
                                                <TableCell>Anbieter</TableCell>
                                                <TableCell align="center">Aktionen</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {formData.prices.map((price, index) => (
                                                <TableRow key={price.id}>
                                                    <TableCell>
                                                        {price.date instanceof Date
                                                            ? price.date.toLocaleDateString('de-DE')
                                                            : new Date(price.date).toLocaleDateString('de-DE')
                                                        }
                                                    </TableCell>
                                                    <TableCell>
                                                        {new Intl.NumberFormat('de-DE', {
                                                            style: 'currency',
                                                            currency: 'EUR'
                                                        }).format(price.price)}
                                                    </TableCell>
                                                    <TableCell>
                                                        {price.quantity} {price.unit.shortName}
                                                    </TableCell>
                                                    <TableCell sx={{ fontWeight: 500 }}>
                                                        {new Intl.NumberFormat('de-DE', {
                                                            style: 'currency',
                                                            currency: 'EUR'
                                                        }).format(price.pricePerKilo)}
                                                    </TableCell>
                                                    <TableCell>{price.provider}</TableCell>
                                                    <TableCell align="center">
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => handlePriceDialogOpen(true, index)}
                                                        >
                                                            <EditIcon />
                                                        </IconButton>
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => handlePriceDelete(index)}
                                                            color="error"
                                                        >
                                                            <DeleteIcon />
                                                        </IconButton>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            ) : (
                                <Paper sx={{ p: 3, textAlign: 'center', bgcolor: '#f8fafc', border: '2px dashed #cbd5e1' }}>
                                    <EuroIcon sx={{ fontSize: 48, color: '#cbd5e1', mb: 2 }} />
                                    <Typography variant="body1" sx={{ fontWeight: 600, color: '#475569', mb: 1 }}>
                                        Noch keine Preise erfasst
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#64748b' }}>
                                        Fügen Sie den ersten Preis hinzu
                                    </Typography>
                                </Paper>
                            )}
                        </CardContent>
                    </Card>
                </Grid>

                {/* Allergens and Additives */}
                <Grid size={{ xs: 12, lg: 4 }}>
                    <Card sx={{ border: '1px solid #e2e8f0', mb: 3 }}>
                        <CardHeader title="Allergene" />
                        <CardContent>
                            <FormGroup>
                                {allergens.map((allergen) => (
                                    <FormControlLabel
                                        key={allergen.id}
                                        control={
                                            <Checkbox
                                                checked={formData.allergens?.some(a => a.id === allergen.id) || false}
                                                onChange={(e) => {
                                                    if (e.target.checked) {
                                                        setFormData(prev => ({
                                                            ...prev,
                                                            allergens: [...(prev.allergens || []), allergen]
                                                        }));
                                                    } else {
                                                        setFormData(prev => ({
                                                            ...prev,
                                                            allergens: prev.allergens?.filter(a => a.id !== allergen.id) || []
                                                        }));
                                                    }
                                                }}
                                            />
                                        }
                                        label={
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                    {allergen.id} - {allergen.name}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {allergen.description}
                                                </Typography>
                                            </Box>
                                        }
                                        sx={{ alignItems: 'flex-start', mb: 1 }}
                                    />
                                ))}
                            </FormGroup>
                        </CardContent>
                    </Card>

                    <Card sx={{ border: '1px solid #e2e8f0' }}>
                        <CardHeader title="Zusatzstoffe" />
                        <CardContent>
                            <Autocomplete
                                multiple
                                options={additives}
                                getOptionLabel={(option) => `${option.id} - ${option.name}`}
                                value={formData.additives || []}
                                onChange={(_, newValue) => setFormData(prev => ({ ...prev, additives: newValue }))}
                                renderInput={(params) => (
                                    <TextField {...params} label="Zusatzstoffe auswählen" />
                                )}
                            />
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Action Buttons */}
            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between' }}>
                <Button
                    onClick={() => navigate('/ingredients')}
                    sx={{ color: '#64748b' }}
                >
                    Abbrechen
                </Button>
                <Button
                    variant="contained"
                    onClick={handleSave}
                    disabled={saving}
                    startIcon={<SaveIcon />}
                    sx={{
                        bgcolor: '#3b82f6',
                        '&:hover': { bgcolor: '#2563eb' }
                    }}
                >
                    {saving ? 'Speichern...' : 'Speichern'}
                </Button>
            </Box>

            {/* Price Dialog */}
            <Dialog open={priceDialog.open} onClose={() => setPriceDialog({ open: false, editing: false, index: -1 })} maxWidth="sm" fullWidth>
                <DialogTitle>
                    {priceDialog.editing ? 'Preis bearbeiten' : 'Neuen Preis hinzufügen'}
                </DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                label="Preis"
                                type="number"
                                value={priceFormData.price}
                                onChange={(e) => setPriceFormData(prev => ({ ...prev, price: Number(e.target.value) || '' }))}
                                InputProps={{
                                    startAdornment: <InputAdornment position="start">€</InputAdornment>,
                                }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                label="Menge"
                                type="number"
                                value={priceFormData.quantity}
                                onChange={(e) => setPriceFormData(prev => ({ ...prev, quantity: Number(e.target.value) || '' }))}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormControl fullWidth>
                                <InputLabel>Einheit</InputLabel>
                                <Select
                                    value={priceFormData.unitId}
                                    label="Einheit"
                                    onChange={(e) => setPriceFormData(prev => ({ ...prev, unitId: e.target.value }))}
                                >
                                    {units.map((unit) => (
                                        <MenuItem key={unit.id} value={unit.id}>
                                            {unit.name} ({unit.shortName})
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                label="Datum"
                                type="date"
                                value={priceFormData.date}
                                onChange={(e) => setPriceFormData(prev => ({ ...prev, date: e.target.value }))}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                label="Anbieter"
                                value={priceFormData.provider}
                                onChange={(e) => setPriceFormData(prev => ({ ...prev, provider: e.target.value }))}
                                placeholder="z.B. Großmarkt München"
                            />
                        </Grid>
                        {priceFormData.price && priceFormData.quantity && priceFormData.unitId && (
                            <Grid size={{ xs: 12 }}>
                                <Alert severity="info">
                                    <Typography variant="body2">
                                        <strong>Berechneter Preis pro kg:</strong>{' '}
                                        {new Intl.NumberFormat('de-DE', {
                                            style: 'currency',
                                            currency: 'EUR'
                                        }).format(getCurrentPricePerKilo())}
                                    </Typography>
                                </Alert>
                            </Grid>
                        )}
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setPriceDialog({ open: false, editing: false, index: -1 })}>
                        Abbrechen
                    </Button>
                    <Button onClick={handlePriceDialogSave} variant="contained">
                        Speichern
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
            >
                <Alert
                    onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
                    severity={snackbar.severity}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};