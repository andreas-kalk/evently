import {
    Add as AddIcon,
    ArrowBack as ArrowBackIcon,
    Cancel as CancelIcon,
    Delete as DeleteIcon,
    Save as SaveIcon
} from '@mui/icons-material';
import {
    Alert,
    Box,
    Breadcrumbs,
    Button,
    Card,
    CircularProgress,
    Container,
    FormControl,
    FormControlLabel,
    Grid,
    IconButton,
    InputLabel,
    Link,
    MenuItem,
    Select,
    Snackbar,
    Stack,
    Switch,
    TextField,
    Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { GalleryUpload } from '../components/GalleryUpload';
import { ImageUpload } from '../components/ImageUpload';
import { RichTextEditor } from '../components/RichTextEditor';
import { PriceType, Product, ProductCategory, ProductFeature, ProductImage, ProductOption, ProductPrice } from '../types';

export const ProductEditPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [product, setProduct] = useState<Product | null>(null);
    const [categories, setCategories] = useState<ProductCategory[]>([]);
    const [priceTypes, setPriceTypes] = useState<PriceType[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        shortText: '',
        categoryId: '',
        available: true,
        imageName: '',
        imageDisplayName: ''
    });

    const [features, setFeatures] = useState<ProductFeature[]>([]);
    const [options, setOptions] = useState<ProductOption[]>([]);
    const [prices, setPrices] = useState<ProductPrice[]>([]);
    const [galleryImages, setGalleryImages] = useState<ProductImage[]>([]);

    useEffect(() => {
        fetchCategories();
        fetchPriceTypes();
        if (id && id !== 'new') {
            fetchProduct();
        } else {
            // For new products, set loading to false after categories and price types are loaded
            setLoading(false);
        }
    }, [id]);

    // Add default price when price types are loaded and no prices exist
    useEffect(() => {
        if (priceTypes.length > 0 && prices.length === 0 && !loading) {
            setPrices([{
                id: `temp-${Date.now()}`,
                price: 0,
                defaultPrice: true,
                priceType: priceTypes[0]
            }]);
        }
    }, [priceTypes, prices.length, loading]);

    const fetchCategories = async () => {
        try {
            const response = await fetch('http://localhost:8080/products/categories');
            if (!response.ok) throw new Error('Failed to fetch categories');
            const data = await response.json();
            setCategories(data);
        } catch (err) {
            console.error('Error fetching categories:', err);
        }
    };

    const fetchPriceTypes = async () => {
        try {
            const response = await fetch('http://localhost:8080/pricetypes');
            if (!response.ok) throw new Error('Failed to fetch price types');
            const data: PriceType[] = await response.json();
            setPriceTypes(data);
        } catch (err) {
            console.error('Error fetching price types:', err);
        }
    };

    const fetchProduct = async () => {
        if (!id) return;

        try {
            setLoading(true);
            const response = await fetch(`http://localhost:8080/products/${id}`);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: Product = await response.json();
            setProduct(data);

            // Populate form with product data
            setFormData({
                name: data.name,
                description: data.description,
                shortText: data.shortText,
                categoryId: data.category.id,
                available: data.available,
                imageName: data.imageName || '',
                imageDisplayName: data.imageDisplayName || ''
            });

            setFeatures(data.features || []);
            setOptions(data.options || []);
            setPrices(data.prices || []);
            setGalleryImages(data.galleryImages || []);

            // Add default price if none exist and price types are available
            if ((!data.prices || data.prices.length === 0) && priceTypes.length > 0) {
                setPrices([{
                    id: `temp-${Date.now()}`,
                    price: 0,
                    defaultPrice: true,
                    priceType: priceTypes[0]
                }]);
            }

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load product');
            console.error('Error fetching product:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        try {
            setSaving(true);

            const isNewProduct = !id || id === 'new';

            const productData = {
                ...formData,
                category: { id: formData.categoryId },
                features,
                options,
                prices,
                galleryImages
            };

            const url = isNewProduct
                ? 'http://localhost:8080/products'
                : `http://localhost:8080/products/${id}`;
            const method = isNewProduct ? 'POST' : 'PUT';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(productData),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();

            setSnackbar({
                open: true,
                message: isNewProduct ? 'Produkt erfolgreich erstellt!' : 'Produkt erfolgreich gespeichert!',
                severity: 'success'
            });

            // For new products, navigate to edit page with the new ID
            if (isNewProduct && result.id) {
                setTimeout(() => {
                    navigate(`/products/${result.id}`);
                }, 1500);
            } else {
                // For existing products, navigate back to overview
                setTimeout(() => {
                    navigate('/products');
                }, 1500);
            }

        } catch (err) {
            setSnackbar({
                open: true,
                message: 'Fehler beim Speichern des Produkts',
                severity: 'error'
            });
        } finally {
            setSaving(false);
        }
    };

    const handleInputChange = (field: string) => (event: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: event.target.value
        }));
    };

    const handleSnackbarClose = () => {
        setSnackbar(prev => ({ ...prev, open: false }));
    };

    // Price management functions
    const addPrice = () => {
        const newPrice: ProductPrice = {
            id: `temp-${Date.now()}`,
            price: 0,
            defaultPrice: prices.length === 0,
            priceType: priceTypes[0] || { id: '', name: '', label: '' }
        };
        setPrices(prev => [...prev, newPrice]);
    };

    const updatePrice = (index: number, field: keyof ProductPrice, value: any) => {
        setPrices(prev => prev.map((price, i) =>
            i === index ? { ...price, [field]: value } : price
        ));
    };

    const removePrice = (index: number) => {
        setPrices(prev => {
            const newPrices = prev.filter((_, i) => i !== index);
            // If we removed the default price, make the first remaining price default
            if (prev[index].defaultPrice && newPrices.length > 0) {
                newPrices[0].defaultPrice = true;
            }
            return newPrices;
        });
    };

    const setDefaultPrice = (index: number) => {
        setPrices(prev => prev.map((price, i) => ({
            ...price,
            defaultPrice: i === index
        })));
    };

    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
                <CircularProgress size={60} />
                <Typography variant="h6" sx={{ mt: 2 }}>
                    Produkt wird geladen...
                </Typography>
            </Container>
        );
    }

    if (error) {
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Alert severity="error">
                    Error loading product: {error}
                </Alert>
            </Container>
        );
    }

    return (
        <Box
            sx={{
                bgcolor: 'background.surface',
                py: { xs: 4, md: 8 },
                minHeight: '100vh'
            }}
        >
            <Container maxWidth="lg">
                {/* Header */}
                <Box sx={{ mb: 4 }}>
                    <Button
                        startIcon={<ArrowBackIcon />}
                        onClick={() => navigate('/products')}
                        sx={{ mb: 2 }}
                    >
                        Zurück zur Übersicht
                    </Button>

                    <Breadcrumbs sx={{ mb: 2 }}>
                        <Link color="inherit" href="/products">
                            Produkte
                        </Link>
                        <Typography color="text.primary">
                            {product?.name || (id === 'new' ? 'Neues Produkt' : 'Produkt bearbeiten')}
                        </Typography>
                    </Breadcrumbs>

                    <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
                        {id === 'new' ? 'Neues Produkt erstellen' : 'Produkt bearbeiten'}
                    </Typography>
                </Box>

                {/* Form */}
                <Card sx={{ p: 3 }}>
                    <Grid container spacing={3}>
                        {/* Basic Information */}
                        <Grid size={{ xs: 12 }}>
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                                Grundinformationen
                            </Typography>
                        </Grid>

                        <Grid size={{ xs: 12, md: 8 }}>
                            <TextField
                                fullWidth
                                label="Produktname"
                                value={formData.name}
                                onChange={handleInputChange('name')}
                                required
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormControl fullWidth>
                                <InputLabel>Kategorie</InputLabel>
                                <Select
                                    value={formData.categoryId}
                                    label="Kategorie"
                                    onChange={handleInputChange('categoryId')}
                                >
                                    {categories.map((category) => (
                                        <MenuItem key={category.id} value={category.id}>
                                            {category.name}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                label="Kurzbeschreibung"
                                value={formData.shortText}
                                onChange={handleInputChange('shortText')}
                                multiline
                                rows={2}
                            />
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                                Produktbild
                            </Typography>
                            <ImageUpload
                                value={formData.imageName}
                                displayName={formData.imageDisplayName}
                                onChange={(imageName) => setFormData(prev => ({ ...prev, imageName: imageName || '' }))}
                                onDisplayNameChange={(displayName) => setFormData(prev => ({ ...prev, imageDisplayName: displayName }))}
                            />
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                                Beschreibung
                            </Typography>
                            <RichTextEditor
                                value={formData.description}
                                onChange={(value) => setFormData(prev => ({ ...prev, description: value }))}
                                placeholder="Geben Sie eine detaillierte Produktbeschreibung ein..."
                                minHeight={250}
                            />
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                                Galerie-Bilder
                            </Typography>
                            <GalleryUpload
                                images={galleryImages}
                                onChange={setGalleryImages}
                                maxImages={10}
                            />
                        </Grid>

                        {/* Pricing */}
                        <Grid size={{ xs: 12 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, mt: 2 }}>
                                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                    Preise
                                </Typography>
                                <Button
                                    variant="outlined"
                                    startIcon={<AddIcon />}
                                    onClick={addPrice}
                                    size="small"
                                    disabled={priceTypes.length === 0}
                                >
                                    Preis hinzufügen
                                </Button>
                            </Box>
                        </Grid>

                        {/* Price List */}
                        {prices.map((price, index) => (
                            <Grid size={{ xs: 12 }} key={index}>
                                <Card variant="outlined" sx={{ p: 2, mb: 2 }}>
                                    <Grid container spacing={2} alignItems="center">
                                        <Grid size={{ xs: 12, md: 4 }}>
                                            <FormControl fullWidth size="small">
                                                <InputLabel>Preistyp</InputLabel>
                                                <Select
                                                    value={price.priceType.id}
                                                    label="Preistyp"
                                                    onChange={(e) => {
                                                        const selectedPriceType = priceTypes.find(pt => pt.id === e.target.value);
                                                        if (selectedPriceType) {
                                                            updatePrice(index, 'priceType', selectedPriceType);
                                                        }
                                                    }}
                                                >
                                                    {priceTypes.map((priceType) => (
                                                        <MenuItem key={priceType.id} value={priceType.id}>
                                                            {priceType.label}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>
                                        </Grid>

                                        <Grid size={{ xs: 12, md: 3 }}>
                                            <TextField
                                                fullWidth
                                                label="Preis (€)"
                                                type="number"
                                                size="small"
                                                value={price.price}
                                                onChange={(e) => updatePrice(index, 'price', parseFloat(e.target.value) || 0)}
                                                inputProps={{ min: 0, step: 0.01 }}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 12, md: 3 }}>
                                            <FormControlLabel
                                                control={
                                                    <Switch
                                                        checked={price.defaultPrice}
                                                        onChange={() => setDefaultPrice(index)}
                                                        size="small"
                                                    />
                                                }
                                                label="Standardpreis"
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 12, md: 2 }}>
                                            <IconButton
                                                color="error"
                                                onClick={() => removePrice(index)}
                                                disabled={prices.length === 1}
                                                title="Preis entfernen"
                                            >
                                                <DeleteIcon />
                                            </IconButton>
                                        </Grid>
                                    </Grid>
                                </Card>
                            </Grid>
                        ))}

                        {prices.length === 0 && (
                            <Grid size={{ xs: 12 }}>
                                <Box
                                    sx={{
                                        p: 3,
                                        textAlign: 'center',
                                        bgcolor: 'grey.50',
                                        borderRadius: 1,
                                        border: '1px dashed',
                                        borderColor: 'grey.300'
                                    }}
                                >
                                    <Typography variant="body2" color="text.secondary">
                                        Keine Preise definiert. Klicken Sie auf "Preis hinzufügen" um einen Preis zu erstellen.
                                    </Typography>
                                </Box>
                            </Grid>
                        )}                        {/* Availability */}
                        <Grid size={{ xs: 12 }}>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={formData.available}
                                        onChange={(e) => setFormData(prev => ({ ...prev, available: e.target.checked }))}
                                    />
                                }
                                label="Verfügbar"
                            />
                        </Grid>

                        {/* Action Buttons */}
                        <Grid size={{ xs: 12 }}>
                            <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                                <Button
                                    variant="contained"
                                    startIcon={<SaveIcon />}
                                    onClick={handleSave}
                                    disabled={saving || !formData.name.trim() || !formData.categoryId}
                                    size="large"
                                >
                                    {saving
                                        ? (id === 'new' ? 'Erstellen...' : 'Speichern...')
                                        : (id === 'new' ? 'Erstellen' : 'Speichern')
                                    }
                                </Button>

                                <Button
                                    variant="outlined"
                                    startIcon={<CancelIcon />}
                                    onClick={() => navigate('/products')}
                                    size="large"
                                >
                                    Abbrechen
                                </Button>
                            </Stack>
                        </Grid>
                    </Grid>
                </Card>
            </Container>

            {/* Snackbar for notifications */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleSnackbarClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert severity={snackbar.severity} onClose={handleSnackbarClose}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};
