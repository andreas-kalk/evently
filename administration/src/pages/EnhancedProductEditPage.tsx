import {
    Add as AddIcon,
    ArrowBack as ArrowBackIcon,
    Cancel as CancelIcon,
    Delete as DeleteIcon,
    Info as InfoIcon,
    Save as SaveIcon,
    Upload as UploadIcon
} from '@mui/icons-material';
import {
    Alert,
    Box,
    Breadcrumbs,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Container,
    Divider,
    FormControl,
    FormControlLabel,
    IconButton,
    InputAdornment,
    InputLabel,
    Link,
    MenuItem,
    Paper,
    Select,
    Snackbar,
    Stack,
    Switch,
    Tab,
    Tabs,
    TextField,
    Typography
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { GalleryUpload } from '../components/GalleryUpload';
import { ImageUpload } from '../components/ImageUpload';
import { RichTextEditor } from '../components/RichTextEditor';
import { PriceType, Product, ProductCategory, ProductFeature, ProductImage, ProductOption, ProductPrice } from '../types';

const TabPanel = ({ children, value, index, ...other }: any) => {
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
        </div>
    );
};

export const EnhancedProductEditPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [tabValue, setTabValue] = useState(0);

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
        imageDisplayName: '',
        weight: '',
        sku: '',
        tags: [] as string[],
        quantity: 1,
        color: '',
        collection: '',
        active: true,
        featured: false,
        customerVisible: true
    });

    const [features, setFeatures] = useState<ProductFeature[]>([]);
    const [options, setOptions] = useState<ProductOption[]>([]);
    const [prices, setPrices] = useState<ProductPrice[]>([]);
    const [galleryImages, setGalleryImages] = useState<ProductImage[]>([]);
    const [newTag, setNewTag] = useState('');

    useEffect(() => {
        fetchCategories();
        fetchPriceTypes();
        if (id && id !== 'new') {
            fetchProduct();
        } else {
            setLoading(false);
        }
    }, [id]);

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

            setFormData({
                name: data.name,
                description: data.description,
                shortText: data.shortText,
                categoryId: data.category.id,
                available: data.available,
                imageName: data.imageName || '',
                imageDisplayName: data.imageDisplayName || '',
                weight: '',
                sku: '',
                tags: [],
                quantity: 1,
                color: '',
                collection: '',
                active: true,
                featured: false,
                customerVisible: true
            });

            setFeatures(data.features || []);
            setOptions(data.options || []);
            setPrices(data.prices || []);
            setGalleryImages(data.galleryImages || []);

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

            if (isNewProduct && result.id) {
                setTimeout(() => {
                    navigate(`/products/${result.id}`);
                }, 1500);
            } else {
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

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue);
    };

    // Tag management
    const addTag = () => {
        if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
            setFormData(prev => ({
                ...prev,
                tags: [...prev.tags, newTag.trim()]
            }));
            setNewTag('');
        }
    };

    const removeTag = (tagToRemove: string) => {
        setFormData(prev => ({
            ...prev,
            tags: prev.tags.filter(tag => tag !== tagToRemove)
        }));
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
                bgcolor: '#f8fafc',
                minHeight: '100vh',
                py: 3
            }}
        >
            <Container maxWidth="xl">
                {/* Clean Header */}
                <Box sx={{ mb: 4 }}>
                    <Button
                        startIcon={<ArrowBackIcon />}
                        onClick={() => navigate('/products')}
                        variant="text"
                        sx={{
                            mb: 3,
                            color: 'text.secondary',
                            '&:hover': {
                                bgcolor: 'rgba(0,0,0,0.04)'
                            }
                        }}
                    >
                        Zurück zur Übersicht
                    </Button>

                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" component="h1" sx={{
                            fontWeight: 700,
                            color: '#1e293b',
                            mb: 1,
                            letterSpacing: '-0.025em'
                        }}>
                            {id === 'new' ? 'Neues Produkt erstellen' : 'Produkt bearbeiten'}
                        </Typography>

                        <Typography variant="body1" sx={{
                            color: '#64748b',
                            fontSize: '16px'
                        }}>
                            Verwalten Sie alle Produktinformationen, Preise und Medien
                        </Typography>
                    </Box>

                    <Breadcrumbs
                        separator="/"
                        sx={{
                            '& .MuiBreadcrumbs-separator': {
                                color: '#cbd5e1'
                            }
                        }}
                    >
                        <Link
                            color="inherit"
                            href="/products"
                            underline="hover"
                            sx={{
                                color: '#64748b',
                                fontSize: '14px',
                                '&:hover': {
                                    color: '#334155'
                                }
                            }}
                        >
                            Produkte
                        </Link>
                        <Typography sx={{ color: '#334155', fontSize: '14px', fontWeight: 500 }}>
                            {product?.name || (id === 'new' ? 'Neues Produkt' : 'Produkt bearbeiten')}
                        </Typography>
                    </Breadcrumbs>
                </Box>

                <Grid container spacing={2}>
                    {/* Main Content */}
                    <Grid size={{ xs: 12, lg: 8 }}>
                        <Card sx={{
                            border: '1px solid #e2e8f0',
                            borderRadius: '6px',
                            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                            bgcolor: 'white'
                        }}>
                            <CardContent sx={{ p: 0 }}>
                                {/* Clean Tabs */}
                                <Box sx={{ borderBottom: '1px solid #e2e8f0' }}>
                                    <Tabs
                                        value={tabValue}
                                        onChange={handleTabChange}
                                        sx={{
                                            px: 3,
                                            '& .MuiTab-root': {
                                                fontWeight: 600,
                                                fontSize: '14px',
                                                textTransform: 'none',
                                                color: '#64748b',
                                                minHeight: '64px',
                                                '&.Mui-selected': {
                                                    color: '#0f172a'
                                                }
                                            },
                                            '& .MuiTabs-indicator': {
                                                bgcolor: '#3b82f6',
                                                height: 2
                                            }
                                        }}
                                    >
                                        <Tab label="Produktinformationen" />
                                        <Tab label="Medien" />
                                        <Tab label="Preise & Verfügbarkeit" />
                                    </Tabs>
                                </Box>

                                {/* Tab Panel 1: Product Information */}
                                <TabPanel value={tabValue} index={0}>
                                    <Box sx={{ p: 3 }}>
                                        <Grid container spacing={3}>
                                            <Grid size={{ xs: 12 }}>
                                                <Box sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    mb: 3,
                                                    pb: 2,
                                                    borderBottom: '1px solid #e2e8f0'
                                                }}>
                                                    <InfoIcon sx={{ mr: 2, color: '#3b82f6', fontSize: 20 }} />
                                                    <Typography variant="h6" sx={{
                                                        fontWeight: 600,
                                                        color: '#0f172a',
                                                        fontSize: '18px'
                                                    }}>
                                                        Grundinformationen
                                                    </Typography>
                                                </Box>
                                            </Grid>

                                            <Grid size={{ xs: 12, md: 8 }}>
                                                <TextField
                                                    fullWidth
                                                    label="Produktname"
                                                    value={formData.name}
                                                    onChange={handleInputChange('name')}
                                                    required
                                                    variant="outlined"
                                                    sx={{
                                                        '& .MuiOutlinedInput-root': {
                                                            borderRadius: '4px',
                                                            '& fieldset': {
                                                                borderColor: '#e2e8f0'
                                                            },
                                                            // '&:hover fieldset': {
                                                            //     borderColor: '#cbd5e1'
                                                            // },
                                                            '&.Mui-focused fieldset': {
                                                                borderColor: '#3b82f6'
                                                            }
                                                        },
                                                        '& .MuiInputLabel-root': {
                                                            color: '#64748b',
                                                            fontSize: '14px',
                                                            fontWeight: 500,
                                                            '&.Mui-focused': {
                                                                color: '#3b82f6'
                                                            }
                                                        }
                                                    }}
                                                />
                                            </Grid>

                                            <Grid size={{ xs: 12, md: 4 }}>
                                                <TextField
                                                    fullWidth
                                                    label="Gewicht"
                                                    value={formData.weight}
                                                    onChange={handleInputChange('weight')}
                                                    InputProps={{
                                                        endAdornment: <InputAdornment position="end" sx={{ color: '#64748b' }}>kg</InputAdornment>,
                                                    }}
                                                    sx={{
                                                        '& .MuiOutlinedInput-root': {
                                                            borderRadius: '4px',
                                                            '& fieldset': {
                                                                borderColor: '#e2e8f0'
                                                            },
                                                            '&:hover fieldset': {
                                                                borderColor: '#cbd5e1'
                                                            },
                                                            '&.Mui-focused fieldset': {
                                                                borderColor: '#3b82f6'
                                                            }
                                                        },
                                                        '& .MuiInputLabel-root': {
                                                            color: '#64748b',
                                                            fontSize: '14px',
                                                            fontWeight: 500,
                                                            '&.Mui-focused': {
                                                                color: '#3b82f6'
                                                            }
                                                        }
                                                    }}
                                                />
                                            </Grid>

                                            <Grid size={{ xs: 12, md: 6 }}>
                                                <FormControl fullWidth>
                                                    <InputLabel sx={{
                                                        color: '#64748b',
                                                        fontSize: '14px',
                                                        fontWeight: 500,
                                                        '&.Mui-focused': {
                                                            color: '#3b82f6'
                                                        }
                                                    }}>
                                                        Kategorie
                                                    </InputLabel>
                                                    <Select
                                                        value={formData.categoryId}
                                                        label="Kategorie"
                                                        onChange={handleInputChange('categoryId')}
                                                        sx={{
                                                            borderRadius: '4px',
                                                            '& .MuiOutlinedInput-notchedOutline': {
                                                                borderColor: '#e2e8f0'
                                                            },
                                                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                                                borderColor: '#cbd5e1'
                                                            },
                                                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                                borderColor: '#3b82f6'
                                                            }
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

                                            <Grid size={{ xs: 12, md: 6 }}>
                                                <TextField
                                                    fullWidth
                                                    label="Farbe"
                                                    value={formData.color}
                                                    onChange={handleInputChange('color')}
                                                    sx={{
                                                        '& .MuiOutlinedInput-root': {
                                                            borderRadius: '4px',
                                                            '& fieldset': {
                                                                borderColor: '#e2e8f0'
                                                            },
                                                            '&:hover fieldset': {
                                                                borderColor: '#cbd5e1'
                                                            },
                                                            '&.Mui-focused fieldset': {
                                                                borderColor: '#3b82f6'
                                                            }
                                                        },
                                                        '& .MuiInputLabel-root': {
                                                            color: '#64748b',
                                                            fontSize: '14px',
                                                            fontWeight: 500,
                                                            '&.Mui-focused': {
                                                                color: '#3b82f6'
                                                            }
                                                        }
                                                    }}
                                                />
                                            </Grid>

                                            <Grid size={{ xs: 12, md: 6 }}>
                                                <TextField
                                                    fullWidth
                                                    label="Kollektion"
                                                    value={formData.collection}
                                                    onChange={handleInputChange('collection')}
                                                    sx={{
                                                        '& .MuiOutlinedInput-root': {
                                                            borderRadius: '4px',
                                                            '& fieldset': {
                                                                borderColor: '#e2e8f0'
                                                            },
                                                            '&:hover fieldset': {
                                                                borderColor: '#cbd5e1'
                                                            },
                                                            '&.Mui-focused fieldset': {
                                                                borderColor: '#3b82f6'
                                                            }
                                                        },
                                                        '& .MuiInputLabel-root': {
                                                            color: '#64748b',
                                                            fontSize: '14px',
                                                            fontWeight: 500,
                                                            '&.Mui-focused': {
                                                                color: '#3b82f6'
                                                            }
                                                        }
                                                    }}
                                                />
                                            </Grid>

                                            <Grid size={{ xs: 12, md: 6 }}>
                                                <TextField
                                                    fullWidth
                                                    label="Menge"
                                                    type="number"
                                                    value={formData.quantity}
                                                    onChange={handleInputChange('quantity')}
                                                    inputProps={{ min: 1 }}
                                                    sx={{
                                                        '& .MuiOutlinedInput-root': {
                                                            borderRadius: '4px',
                                                            '& fieldset': {
                                                                borderColor: '#e2e8f0'
                                                            },
                                                            '&:hover fieldset': {
                                                                borderColor: '#cbd5e1'
                                                            },
                                                            '&.Mui-focused fieldset': {
                                                                borderColor: '#3b82f6'
                                                            }
                                                        },
                                                        '& .MuiInputLabel-root': {
                                                            color: '#64748b',
                                                            fontSize: '14px',
                                                            fontWeight: 500,
                                                            '&.Mui-focused': {
                                                                color: '#3b82f6'
                                                            }
                                                        }
                                                    }}
                                                />
                                            </Grid>

                                            <Grid size={{ xs: 12 }}>
                                                <TextField
                                                    fullWidth
                                                    label="Kurzbeschreibung"
                                                    value={formData.shortText}
                                                    onChange={handleInputChange('shortText')}
                                                    multiline
                                                    rows={3}
                                                    sx={{
                                                        '& .MuiOutlinedInput-root': {
                                                            borderRadius: '4px',
                                                            '& fieldset': {
                                                                borderColor: '#e2e8f0'
                                                            },
                                                            '&:hover fieldset': {
                                                                borderColor: '#cbd5e1'
                                                            },
                                                            '&.Mui-focused fieldset': {
                                                                borderColor: '#3b82f6'
                                                            }
                                                        },
                                                        '& .MuiInputLabel-root': {
                                                            color: '#64748b',
                                                            fontSize: '14px',
                                                            fontWeight: 500,
                                                            '&.Mui-focused': {
                                                                color: '#3b82f6'
                                                            }
                                                        }
                                                    }}
                                                />
                                            </Grid>

                                            <Grid size={{ xs: 12 }}>
                                                <Typography variant="body2" sx={{
                                                    mb: 3,
                                                    fontWeight: 600,
                                                    color: '#0f172a',
                                                    fontSize: '14px'
                                                }}>
                                                    Ausführliche Beschreibung
                                                </Typography>
                                                <Paper sx={{
                                                    border: '1px solid #e2e8f0',
                                                    borderRadius: '4px',
                                                    bgcolor: 'white',
                                                    p: 3,
                                                    boxShadow: 'none'
                                                }}>
                                                    <RichTextEditor
                                                        value={formData.description}
                                                        onChange={(value) => setFormData(prev => ({ ...prev, description: value }))}
                                                        placeholder="Geben Sie eine detaillierte Produktbeschreibung ein..."
                                                        minHeight={250}
                                                    />
                                                </Paper>
                                            </Grid>

                                            {/* Tags Section */}
                                            <Grid size={{ xs: 12 }}>
                                                <Typography variant="body2" sx={{
                                                    mb: 3,
                                                    fontWeight: 600,
                                                    color: '#0f172a',
                                                    fontSize: '14px'
                                                }}>
                                                    Tags
                                                </Typography>
                                                <Box sx={{ mb: 3 }}>
                                                    <TextField
                                                        size="small"
                                                        placeholder="Tag hinzufügen"
                                                        value={newTag}
                                                        onChange={(e) => setNewTag(e.target.value)}
                                                        onKeyPress={(e) => {
                                                            if (e.key === 'Enter') {
                                                                e.preventDefault();
                                                                addTag();
                                                            }
                                                        }}
                                                        InputProps={{
                                                            endAdornment: (
                                                                <InputAdornment position="end">
                                                                    <IconButton onClick={addTag} size="small" sx={{ color: '#3b82f6' }}>
                                                                        <AddIcon />
                                                                    </IconButton>
                                                                </InputAdornment>
                                                            ),
                                                        }}
                                                        sx={{
                                                            '& .MuiOutlinedInput-root': {
                                                                borderRadius: '4px',
                                                                '& fieldset': {
                                                                    borderColor: '#e2e8f0'
                                                                },
                                                                '&:hover fieldset': {
                                                                    borderColor: '#cbd5e1'
                                                                },
                                                                '&.Mui-focused fieldset': {
                                                                    borderColor: '#3b82f6'
                                                                }
                                                            }
                                                        }}
                                                    />
                                                </Box>
                                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                                    {formData.tags.map((tag, index) => (
                                                        <Chip
                                                            key={index}
                                                            label={tag}
                                                            onDelete={() => removeTag(tag)}
                                                            variant="outlined"
                                                            size="small"
                                                            sx={{
                                                                borderColor: '#e2e8f0',
                                                                color: '#64748b',
                                                                backgroundColor: '#f8fafc',
                                                                '& .MuiChip-deleteIcon': {
                                                                    color: '#64748b',
                                                                    '&:hover': {
                                                                        color: '#0f172a'
                                                                    }
                                                                }
                                                            }}
                                                        />
                                                    ))}
                                                </Box>
                                            </Grid>

                                            {/* Product Settings */}
                                            <Grid size={{ xs: 12 }}>
                                                <Box sx={{
                                                    mt: 4,
                                                    pt: 4,
                                                    borderTop: '1px solid #e2e8f0'
                                                }}>
                                                    <Typography variant="body2" sx={{
                                                        mb: 3,
                                                        fontWeight: 600,
                                                        color: '#0f172a',
                                                        fontSize: '14px'
                                                    }}>
                                                        Produkteinstellungen
                                                    </Typography>
                                                    <Stack spacing={2}>
                                                        <FormControlLabel
                                                            control={
                                                                <Switch
                                                                    checked={formData.active}
                                                                    onChange={handleInputChange('active')}
                                                                    sx={{
                                                                        '& .MuiSwitch-switchBase.Mui-checked': {
                                                                            color: '#3b82f6',
                                                                            '&:hover': {
                                                                                backgroundColor: 'rgba(59, 130, 246, 0.08)',
                                                                            },
                                                                        },
                                                                        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                                                                            backgroundColor: '#3b82f6',
                                                                        },
                                                                    }}
                                                                />
                                                            }
                                                            label={
                                                                <Typography sx={{
                                                                    color: '#0f172a',
                                                                    fontWeight: 500,
                                                                    fontSize: '14px'
                                                                }}>
                                                                    Produkt ist aktiv
                                                                </Typography>
                                                            }
                                                        />

                                                        <FormControlLabel
                                                            control={
                                                                <Switch
                                                                    checked={formData.featured}
                                                                    onChange={handleInputChange('featured')}
                                                                    sx={{
                                                                        '& .MuiSwitch-switchBase.Mui-checked': {
                                                                            color: '#3b82f6',
                                                                            '&:hover': {
                                                                                backgroundColor: 'rgba(59, 130, 246, 0.08)',
                                                                            },
                                                                        },
                                                                        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                                                                            backgroundColor: '#3b82f6',
                                                                        },
                                                                    }}
                                                                />
                                                            }
                                                            label={
                                                                <Typography sx={{
                                                                    color: '#0f172a',
                                                                    fontWeight: 500,
                                                                    fontSize: '14px'
                                                                }}>
                                                                    Produkt hervorheben
                                                                </Typography>
                                                            }
                                                        />

                                                        <FormControlLabel
                                                            control={
                                                                <Switch
                                                                    checked={formData.customerVisible}
                                                                    onChange={handleInputChange('customerVisible')}
                                                                    sx={{
                                                                        '& .MuiSwitch-switchBase.Mui-checked': {
                                                                            color: '#3b82f6',
                                                                            '&:hover': {
                                                                                backgroundColor: 'rgba(59, 130, 246, 0.08)',
                                                                            },
                                                                        },
                                                                        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                                                                            backgroundColor: '#3b82f6',
                                                                        },
                                                                    }}
                                                                />
                                                            }
                                                            label={
                                                                <Typography sx={{
                                                                    color: '#0f172a',
                                                                    fontWeight: 500,
                                                                    fontSize: '14px'
                                                                }}>
                                                                    Für Kunden sichtbar
                                                                </Typography>
                                                            }
                                                        />
                                                    </Stack>
                                                </Box>
                                            </Grid>
                                        </Grid>
                                    </Box>
                                </TabPanel>

                                {/* Tab Panel 2: Media */}
                                <TabPanel value={tabValue} index={1}>
                                    <Box sx={{ p: 3 }}>
                                        <Grid container spacing={3}>
                                            <Grid size={{ xs: 12 }}>
                                                <Box sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    mb: 4
                                                }}>
                                                    <UploadIcon sx={{ mr: 2, color: '#3b82f6', fontSize: 20 }} />
                                                    <Typography variant="h6" sx={{
                                                        fontWeight: 600,
                                                        color: '#0f172a',
                                                        fontSize: '18px'
                                                    }}>
                                                        Produktbilder
                                                    </Typography>
                                                </Box>
                                            </Grid>

                                            <Grid size={{ xs: 12 }}>
                                                <Paper sx={{
                                                    border: '1px solid #e2e8f0',
                                                    borderRadius: '12px',
                                                    bgcolor: 'white',
                                                    p: 4
                                                }}>
                                                    <Typography variant="subtitle1" sx={{
                                                        mb: 3,
                                                        fontWeight: 600,
                                                        color: '#0f172a',
                                                        fontSize: '16px'
                                                    }}>
                                                        Hauptbild
                                                    </Typography>
                                                    <ImageUpload
                                                        value={formData.imageName}
                                                        displayName={formData.imageDisplayName}
                                                        onChange={(imageName) => setFormData(prev => ({ ...prev, imageName: imageName || '' }))}
                                                        onDisplayNameChange={(displayName) => setFormData(prev => ({ ...prev, imageDisplayName: displayName }))}
                                                    />
                                                </Paper>
                                            </Grid>

                                            <Grid size={{ xs: 12 }}>
                                                <Paper sx={{
                                                    border: '1px solid #e2e8f0',
                                                    borderRadius: '12px',
                                                    bgcolor: 'white',
                                                    p: 4
                                                }}>
                                                    <Typography variant="subtitle1" sx={{
                                                        mb: 3,
                                                        fontWeight: 600,
                                                        color: '#0f172a',
                                                        fontSize: '16px'
                                                    }}>
                                                        Produktgalerie
                                                    </Typography>
                                                    <GalleryUpload
                                                        images={galleryImages}
                                                        onChange={setGalleryImages}
                                                        maxImages={10}
                                                    />
                                                </Paper>
                                            </Grid>
                                        </Grid>
                                    </Box>
                                </TabPanel>

                                {/* Tab Panel 3: Pricing & Availability */}
                                <TabPanel value={tabValue} index={2}>
                                    <Box sx={{ p: 3 }}>
                                        <Grid container spacing={3}>
                                            <Grid size={{ xs: 12 }}>
                                                <Box sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    mb: 4
                                                }}>
                                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                        <Typography variant="h6" sx={{
                                                            fontWeight: 600,
                                                            color: '#0f172a',
                                                            fontSize: '18px'
                                                        }}>
                                                            Preise & Verfügbarkeit
                                                        </Typography>
                                                    </Box>
                                                    <Button
                                                        variant="contained"
                                                        startIcon={<AddIcon />}
                                                        onClick={addPrice}
                                                        disabled={priceTypes.length === 0}
                                                        sx={{
                                                            bgcolor: '#3b82f6',
                                                            borderRadius: '4px',
                                                            textTransform: 'none',
                                                            fontWeight: 600,
                                                            fontSize: '14px',
                                                            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                                                            '&:hover': {
                                                                bgcolor: '#2563eb',
                                                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                                            }
                                                        }}
                                                    >
                                                        Preis hinzufügen
                                                    </Button>
                                                </Box>
                                            </Grid>

                                            {/* Price List */}
                                            {prices.map((price, index) => (
                                                <Grid size={{ xs: 12 }} key={index}>
                                                    <Paper sx={{
                                                        border: '1px solid #e2e8f0',
                                                        borderRadius: '12px',
                                                        bgcolor: 'white',
                                                        p: 3
                                                    }}>
                                                        <Grid container spacing={3} alignItems="center">
                                                            <Grid size={{ xs: 12, md: 4 }}>
                                                                <FormControl fullWidth size="small">
                                                                    <InputLabel sx={{
                                                                        color: '#64748b',
                                                                        fontSize: '14px',
                                                                        fontWeight: 500
                                                                    }}>
                                                                        Preistyp
                                                                    </InputLabel>
                                                                    <Select
                                                                        value={price.priceType.id}
                                                                        label="Preistyp"
                                                                        onChange={(e) => {
                                                                            const selectedPriceType = priceTypes.find(pt => pt.id === e.target.value);
                                                                            if (selectedPriceType) {
                                                                                updatePrice(index, 'priceType', selectedPriceType);
                                                                            }
                                                                        }}
                                                                        sx={{
                                                                            borderRadius: '4px',
                                                                            '& .MuiOutlinedInput-notchedOutline': {
                                                                                borderColor: '#e2e8f0'
                                                                            },
                                                                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                                                                borderColor: '#cbd5e1'
                                                                            },
                                                                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                                                borderColor: '#3b82f6',
                                                                                borderWidth: 2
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
                                                                    label="Preis"
                                                                    type="number"
                                                                    size="small"
                                                                    value={price.price}
                                                                    onChange={(e) => updatePrice(index, 'price', parseFloat(e.target.value) || 0)}
                                                                    inputProps={{ min: 0, step: 0.01 }}
                                                                    InputProps={{
                                                                        startAdornment: <InputAdornment position="start" sx={{ color: '#64748b' }}>€</InputAdornment>,
                                                                    }}
                                                                    sx={{
                                                                        '& .MuiOutlinedInput-root': {
                                                                            borderRadius: '4px',
                                                                            '& fieldset': {
                                                                                borderColor: '#e2e8f0'
                                                                            },
                                                                            '&:hover fieldset': {
                                                                                borderColor: '#cbd5e1'
                                                                            },
                                                                            '&.Mui-focused fieldset': {
                                                                                borderColor: '#3b82f6',
                                                                                borderWidth: 2
                                                                            }
                                                                        },
                                                                        '& .MuiInputLabel-root': {
                                                                            color: '#64748b',
                                                                            fontSize: '14px',
                                                                            fontWeight: 500
                                                                        }
                                                                    }}
                                                                />
                                                            </Grid>

                                                            <Grid size={{ xs: 12, md: 3 }}>
                                                                <FormControlLabel
                                                                    control={
                                                                        <Switch
                                                                            checked={price.defaultPrice}
                                                                            onChange={() => setDefaultPrice(index)}
                                                                            size="small"
                                                                            sx={{
                                                                                '& .MuiSwitch-switchBase.Mui-checked': {
                                                                                    color: '#3b82f6'
                                                                                },
                                                                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                                                                                    backgroundColor: '#3b82f6'
                                                                                }
                                                                            }}
                                                                        />
                                                                    }
                                                                    label={
                                                                        <Typography sx={{
                                                                            fontSize: '14px',
                                                                            fontWeight: 500,
                                                                            color: '#334155'
                                                                        }}>
                                                                            Standardpreis
                                                                        </Typography>
                                                                    }
                                                                />
                                                            </Grid>

                                                            <Grid size={{ xs: 12, md: 2 }}>
                                                                <IconButton
                                                                    color="error"
                                                                    onClick={() => removePrice(index)}
                                                                    disabled={prices.length === 1}
                                                                    title="Preis entfernen"
                                                                    sx={{
                                                                        bgcolor: '#fef2f2',
                                                                        border: '1px solid #fecaca',
                                                                        color: '#dc2626',
                                                                        '&:hover': {
                                                                            bgcolor: '#fee2e2'
                                                                        },
                                                                        '&:disabled': {
                                                                            bgcolor: '#f8fafc',
                                                                            color: '#cbd5e1'
                                                                        }
                                                                    }}
                                                                >
                                                                    <DeleteIcon fontSize="small" />
                                                                </IconButton>
                                                            </Grid>
                                                        </Grid>
                                                    </Paper>
                                                </Grid>
                                            ))}

                                            {prices.length === 0 && (
                                                <Grid size={{ xs: 12 }}>
                                                    <Paper sx={{
                                                        p: 6,
                                                        textAlign: 'center',
                                                        bgcolor: '#f8fafc',
                                                        border: '2px dashed #cbd5e1',
                                                        borderRadius: '12px'
                                                    }}>
                                                        <Typography variant="body1" sx={{
                                                            fontWeight: 600,
                                                            color: '#475569',
                                                            mb: 1
                                                        }}>
                                                            Keine Preise definiert
                                                        </Typography>
                                                        <Typography variant="body2" sx={{ color: '#64748b' }}>
                                                            Klicken Sie auf "Preis hinzufügen" um einen Preis zu erstellen.
                                                        </Typography>
                                                    </Paper>
                                                </Grid>
                                            )}

                                            <Grid size={{ xs: 12 }}>
                                                <Divider sx={{ my: 3, borderColor: '#e2e8f0' }} />
                                                <Paper sx={{
                                                    border: '1px solid #e2e8f0',
                                                    borderRadius: '12px',
                                                    bgcolor: 'white',
                                                    p: 3
                                                }}>
                                                    <FormControlLabel
                                                        control={
                                                            <Switch
                                                                checked={formData.available}
                                                                onChange={(e) => setFormData(prev => ({ ...prev, available: e.target.checked }))}
                                                                size="medium"
                                                                sx={{
                                                                    '& .MuiSwitch-switchBase.Mui-checked': {
                                                                        color: '#3b82f6'
                                                                    },
                                                                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                                                                        backgroundColor: '#3b82f6'
                                                                    }
                                                                }}
                                                            />
                                                        }
                                                        label={
                                                            <Box>
                                                                <Typography variant="body1" sx={{
                                                                    fontWeight: 600,
                                                                    color: '#0f172a',
                                                                    fontSize: '16px'
                                                                }}>
                                                                    Produkt verfügbar
                                                                </Typography>
                                                                <Typography variant="body2" sx={{
                                                                    color: '#64748b',
                                                                    fontSize: '14px'
                                                                }}>
                                                                    Bestimmt, ob das Produkt im Shop sichtbar ist
                                                                </Typography>
                                                            </Box>
                                                        }
                                                    />
                                                </Paper>
                                            </Grid>
                                        </Grid>
                                    </Box>
                                </TabPanel>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Clean Sidebar */}
                    <Grid size={{ xs: 12, lg: 4 }}>
                        <Stack spacing={2}>
                            {/* Action Card */}
                            <Card sx={{
                                border: '1px solid #e2e8f0',
                                borderRadius: '6px',
                                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                                bgcolor: 'white'
                            }}>
                                <CardContent sx={{ p: 3 }}>
                                    <Typography variant="h6" sx={{
                                        mb: 3,
                                        fontWeight: 600,
                                        color: '#0f172a',
                                        fontSize: '18px'
                                    }}>
                                        Aktionen
                                    </Typography>
                                    <Stack spacing={2}>
                                        <Button
                                            variant="contained"
                                            startIcon={<SaveIcon />}
                                            onClick={handleSave}
                                            disabled={saving || !formData.name.trim() || !formData.categoryId}
                                            fullWidth
                                            sx={{
                                                bgcolor: '#3b82f6',
                                                borderRadius: '6px',
                                                textTransform: 'none',
                                                fontWeight: 600,
                                                fontSize: '14px',
                                                py: 1.5,
                                                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                                                '&:disabled': {
                                                    bgcolor: '#e2e8f0',
                                                    color: '#94a3b8'
                                                }
                                            }}
                                        >
                                            {saving
                                                ? (id === 'new' ? 'Erstellen...' : 'Speichern...')
                                                : (id === 'new' ? 'Produkt erstellen' : 'Änderungen speichern')
                                            }
                                        </Button>

                                        <Button
                                            variant="outlined"
                                            startIcon={<CancelIcon />}
                                            onClick={() => navigate('/products')}
                                            fullWidth
                                            sx={{
                                                borderColor: '#e2e8f0',
                                                color: '#64748b',
                                                borderRadius: '6px',
                                                textTransform: 'none',
                                                fontWeight: 600,
                                                fontSize: '14px',
                                                py: 1.5
                                            }}
                                        >
                                            Abbrechen
                                        </Button>
                                    </Stack>
                                </CardContent>
                            </Card>

                            {/* Product Preview Card */}
                            {formData.name && (
                                <Card sx={{
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '6px',
                                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                                    bgcolor: 'white'
                                }}>
                                    <CardContent sx={{ p: 3 }}>
                                        <Typography variant="h6" sx={{
                                            mb: 3,
                                            fontWeight: 600,
                                            color: '#0f172a',
                                            fontSize: '18px'
                                        }}>
                                            Vorschau
                                        </Typography>
                                        <Box sx={{ textAlign: 'center' }}>
                                            {formData.imageName ? (
                                                <Box
                                                    component="img"
                                                    src={`http://localhost:8080/uploads/${formData.imageName}`}
                                                    alt={formData.imageDisplayName || formData.name}
                                                    sx={{
                                                        width: '100%',
                                                        height: 200,
                                                        objectFit: 'cover',
                                                        borderRadius: '4px',
                                                        mb: 3,
                                                        border: '1px solid #e2e8f0'
                                                    }}
                                                />
                                            ) : (
                                                <Box
                                                    sx={{
                                                        width: '100%',
                                                        height: 200,
                                                        bgcolor: '#f8fafc',
                                                        borderRadius: '4px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        mb: 3,
                                                        border: '1px dashed #cbd5e1'
                                                    }}
                                                >
                                                    <Typography variant="body2" sx={{ color: '#64748b', fontSize: '14px' }}>
                                                        Kein Bild
                                                    </Typography>
                                                </Box>
                                            )}
                                            <Typography variant="h6" sx={{
                                                fontWeight: 600,
                                                mb: 2,
                                                color: '#0f172a',
                                                fontSize: '16px'
                                            }}>
                                                {formData.name}
                                            </Typography>
                                            <Typography variant="body2" sx={{
                                                color: '#64748b',
                                                mb: 3,
                                                fontSize: '14px',
                                                lineHeight: 1.5
                                            }}>
                                                {formData.shortText}
                                            </Typography>
                                            {prices.length > 0 && (
                                                <Typography variant="h5" sx={{
                                                    fontWeight: 700,
                                                    color: '#3b82f6',
                                                    fontSize: '20px'
                                                }}>
                                                    €{prices.find(p => p.defaultPrice)?.price.toFixed(2) || '0.00'}
                                                </Typography>
                                            )}
                                        </Box>
                                    </CardContent>
                                </Card>
                            )}
                        </Stack>
                    </Grid>
                </Grid>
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
