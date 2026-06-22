import {
    Add as AddIcon,
    Delete as DeleteIcon,
    Edit as EditIcon,
    FilterList as FilterIcon,
    Inventory as InventoryIcon,
    MoreVert as MoreVertIcon,
    AttachMoney as PriceIcon,
    Search as SearchIcon,
    Sort as SortIcon,
    Visibility as ViewIcon
} from '@mui/icons-material';
import {
    Alert,
    Badge,
    Box,
    Breadcrumbs,
    Button,
    Card,
    CardContent,
    CardMedia,
    Chip,
    CircularProgress,
    Container,
    Divider,
    FormControl,
    IconButton,
    InputAdornment,
    InputLabel,
    Link,
    Menu,
    MenuItem,
    Paper,
    Select,
    Stack,
    TextField,
    Typography
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product, ProductCategory } from '../types';

interface FilterState {
    category: string;
    priceRange: string;
    availability: string;
    featured: string;
}

export const EnhancedProductOverviewPage = () => {
    const navigate = useNavigate();

    // Data states
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<ProductCategory[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // UI states
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [filters, setFilters] = useState<FilterState>({
        category: '',
        priceRange: '',
        availability: '',
        featured: ''
    });

    // Menu states
    const [sortMenuAnchor, setSortMenuAnchor] = useState<null | HTMLElement>(null);
    const [filterMenuAnchor, setFilterMenuAnchor] = useState<null | HTMLElement>(null);
    const [productMenuAnchor, setProductMenuAnchor] = useState<null | HTMLElement>(null);
    const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [products, searchTerm, filters, sortBy, sortOrder]);

    const fetchData = async () => {
        setLoading(true);
        try {
            await Promise.all([
                fetchProducts(),
                fetchCategories()
            ]);
        } catch (err) {
            setError('Fehler beim Laden der Daten');
        } finally {
            setLoading(false);
        }
    };

    const fetchProducts = async () => {
        try {
            const response = await fetch('http://localhost:8080/products');
            if (!response.ok) throw new Error('Failed to fetch products');
            const data = await response.json();
            setProducts(data);
        } catch (err) {
            console.error('Error fetching products:', err);
        }
    };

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

    const applyFilters = () => {
        let filtered = [...products];

        // Apply search filter
        if (searchTerm) {
            filtered = filtered.filter(product =>
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Apply category filter
        if (filters.category) {
            filtered = filtered.filter(product => product.category.id === filters.category);
        }

        // Apply availability filter
        if (filters.availability) {
            filtered = filtered.filter(product =>
                filters.availability === 'available' ? product.available : !product.available
            );
        }

        // Apply price range filter
        if (filters.priceRange) {
            filtered = filtered.filter(product => {
                const price = product.prices?.[0]?.price || 0;
                switch (filters.priceRange) {
                    case 'low': return price < 50;
                    case 'medium': return price >= 50 && price < 200;
                    case 'high': return price >= 200;
                    default: return true;
                }
            });
        }

        // Apply sorting
        filtered.sort((a, b) => {
            let aVal, bVal;
            switch (sortBy) {
                case 'name':
                    aVal = a.name.toLowerCase();
                    bVal = b.name.toLowerCase();
                    break;
                case 'price':
                    aVal = a.prices?.[0]?.price || 0;
                    bVal = b.prices?.[0]?.price || 0;
                    break;
                case 'category':
                    aVal = a.category.name.toLowerCase();
                    bVal = b.category.name.toLowerCase();
                    break;
                default:
                    aVal = a.name.toLowerCase();
                    bVal = b.name.toLowerCase();
            }

            if (sortOrder === 'asc') {
                return aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
            } else {
                return aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
            }
        });

        setFilteredProducts(filtered);
    };

    const handleFilterChange = (key: keyof FilterState, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const clearFilters = () => {
        setFilters({
            category: '',
            priceRange: '',
            availability: '',
            featured: ''
        });
        setSearchTerm('');
    };

    const getActiveFiltersCount = () => {
        return Object.values(filters).filter(Boolean).length + (searchTerm ? 1 : 0);
    };

    const handleProductMenuOpen = (event: React.MouseEvent<HTMLElement>, productId: string) => {
        setProductMenuAnchor(event.currentTarget);
        setSelectedProductId(productId);
    };

    const handleProductMenuClose = () => {
        setProductMenuAnchor(null);
        setSelectedProductId(null);
    };

    const renderProductCard = (product: Product) => (
        <Card
            key={product.id}
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 12px 0 rgba(0, 0, 0, 0.15)'
                }
            }}
        >
            {/* Product Image */}
            <Box sx={{ position: 'relative' }}>
                {product.imageName ? (
                    <CardMedia
                        component="img"
                        height="200"
                        image={`http://localhost:8080/uploads/${product.imageName}`}
                        alt={product.name}
                        sx={{
                            objectFit: 'cover',
                            borderRadius: '8px 8px 0 0'
                        }}
                    />
                ) : (
                    <Box
                        sx={{
                            height: 200,
                            bgcolor: '#f8fafc',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '8px 8px 0 0'
                        }}
                    >
                        <InventoryIcon sx={{ fontSize: 48, color: '#94a3b8' }} />
                    </Box>
                )}

                {/* Status badges */}
                <Box sx={{ position: 'absolute', top: 12, left: 12 }}>
                    <Stack direction="row" spacing={1}>
                        {!product.available && (
                            <Chip
                                label="Nicht verfügbar"
                                size="small"
                                sx={{
                                    bgcolor: '#fee2e2',
                                    color: '#dc2626',
                                    fontWeight: 600,
                                    fontSize: '11px'
                                }}
                            />
                        )}
                    </Stack>
                </Box>

                {/* Action Menu */}
                <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
                    <IconButton
                        size="small"
                        onClick={(e) => handleProductMenuOpen(e, product.id)}
                        sx={{
                            bgcolor: 'rgba(255, 255, 255, 0.9)',
                            '&:hover': {
                                bgcolor: 'white'
                            }
                        }}
                    >
                        <MoreVertIcon fontSize="small" />
                    </IconButton>
                </Box>
            </Box>

            {/* Product Info */}
            <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Category */}
                <Chip
                    label={product.category.name}
                    size="small"
                    variant="outlined"
                    sx={{
                        alignSelf: 'flex-start',
                        mb: 2,
                        fontSize: '11px',
                        fontWeight: 600,
                        color: '#3b82f6',
                        borderColor: '#3b82f6'
                    }}
                />

                {/* Product Name */}
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 600,
                        color: '#0f172a',
                        fontSize: '16px',
                        mb: 1,
                        lineHeight: 1.4,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                    }}
                >
                    {product.name}
                </Typography>

                {/* Short Description */}
                {product.shortText && (
                    <Typography
                        variant="body2"
                        sx={{
                            color: '#64748b',
                            mb: 2,
                            lineHeight: 1.5,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                        }}
                    >
                        {product.shortText}
                    </Typography>
                )}

                {/* Price */}
                <Box sx={{ mt: 'auto' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <PriceIcon sx={{ fontSize: 16, color: '#64748b', mr: 0.5 }} />
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                color: '#059669',
                                fontSize: '18px'
                            }}
                        >
                            €{product.prices?.[0]?.price?.toFixed(2) || '0.00'}
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{ color: '#64748b', ml: 1 }}
                        >
                            {product.prices?.[0]?.priceType?.label || 'pro Tag'}
                        </Typography>
                    </Box>

                    {/* Action Buttons */}
                    <Stack direction="row" spacing={1}>
                        <Button
                            variant="outlined"
                            size="small"
                            startIcon={<ViewIcon />}
                            sx={{
                                flex: 1,
                                borderColor: '#e2e8f0',
                                color: '#64748b',
                                borderRadius: '6px',
                                textTransform: 'none',
                                fontWeight: 600,
                                fontSize: '12px'
                            }}
                        >
                            Ansehen
                        </Button>
                        <Button
                            variant="contained"
                            size="small"
                            startIcon={<EditIcon />}
                            onClick={() => navigate(`/products/${product.id}`)}
                            sx={{
                                flex: 1,
                                bgcolor: '#3b82f6',
                                borderRadius: '6px',
                                textTransform: 'none',
                                fontWeight: 600,
                                fontSize: '12px',
                                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                            }}
                        >
                            Bearbeiten
                        </Button>
                    </Stack>
                </Box>
            </CardContent>
        </Card>
    );

    if (loading) {
        return (
            <Container maxWidth="xl" sx={{ py: 8, textAlign: 'center' }}>
                <CircularProgress size={60} />
                <Typography variant="h6" sx={{ mt: 2, color: '#64748b' }}>
                    Produkte werden geladen...
                </Typography>
            </Container>
        );
    }

    if (error) {
        return (
            <Container maxWidth="xl" sx={{ py: 4 }}>
                <Alert severity="error">{error}</Alert>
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
                {/* Header */}
                <Box sx={{ mb: 4 }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" component="h1" sx={{
                            fontWeight: 700,
                            color: '#1e293b',
                            mb: 1,
                            letterSpacing: '-0.025em'
                        }}>
                            Produktübersicht
                        </Typography>

                        <Typography variant="body1" sx={{
                            color: '#64748b',
                            fontSize: '16px'
                        }}>
                            Verwalten Sie Ihre Produktkollektion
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
                            href="/"
                            underline="hover"
                            sx={{
                                color: '#64748b',
                                fontSize: '14px',
                                '&:hover': {
                                    color: '#334155'
                                }
                            }}
                        >
                            Dashboard
                        </Link>
                        <Typography sx={{ color: '#334155', fontSize: '14px', fontWeight: 500 }}>
                            Produkte
                        </Typography>
                    </Breadcrumbs>
                </Box>

                {/* Toolbar */}
                <Paper sx={{
                    p: 3,
                    mb: 3,
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center">
                        {/* Search */}
                        <TextField
                            placeholder="Produkte durchsuchen..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon sx={{ color: '#94a3b8' }} />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                flex: 1,
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '8px',
                                    '& fieldset': {
                                        borderColor: '#e2e8f0'
                                    },
                                    '&.Mui-focused fieldset': {
                                        borderColor: '#3b82f6'
                                    }
                                }
                            }}
                        />

                        {/* Filters */}
                        <Stack direction="row" spacing={2}>
                            <Button
                                variant="outlined"
                                startIcon={<FilterIcon />}
                                onClick={(e) => setFilterMenuAnchor(e.currentTarget)}
                                sx={{
                                    borderColor: '#e2e8f0',
                                    color: '#64748b',
                                    borderRadius: '8px',
                                    textTransform: 'none',
                                    fontWeight: 600,
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                <Badge badgeContent={getActiveFiltersCount()} color="primary">
                                    Filter
                                </Badge>
                            </Button>

                            <Button
                                variant="outlined"
                                startIcon={<SortIcon />}
                                onClick={(e) => setSortMenuAnchor(e.currentTarget)}
                                sx={{
                                    borderColor: '#e2e8f0',
                                    color: '#64748b',
                                    borderRadius: '8px',
                                    textTransform: 'none',
                                    fontWeight: 600,
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                Sortieren
                            </Button>

                            <Button
                                variant="contained"
                                startIcon={<AddIcon />}
                                onClick={() => navigate('/products/new')}
                                sx={{
                                    bgcolor: '#3b82f6',
                                    borderRadius: '8px',
                                    textTransform: 'none',
                                    fontWeight: 600,
                                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                Neues Produkt
                            </Button>
                        </Stack>
                    </Stack>
                </Paper>

                {/* Results Info */}
                <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body1" sx={{ color: '#64748b' }}>
                        {filteredProducts.length} von {products.length} Produkten
                    </Typography>

                    {getActiveFiltersCount() > 0 && (
                        <Button
                            variant="text"
                            onClick={clearFilters}
                            sx={{
                                color: '#64748b',
                                textTransform: 'none',
                                fontSize: '14px'
                            }}
                        >
                            Filter zurücksetzen
                        </Button>
                    )}
                </Box>

                {/* Product Grid */}
                {filteredProducts.length > 0 ? (
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: '1fr',
                                sm: 'repeat(2, 1fr)',
                                md: 'repeat(3, 1fr)',
                                lg: 'repeat(4, 1fr)',
                                xl: 'repeat(5, 1fr)'
                            },
                            gap: 3
                        }}
                    >
                        {filteredProducts.map(renderProductCard)}
                    </Box>
                ) : (
                    <Paper sx={{
                        textAlign: 'center',
                        py: 8,
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px'
                    }}>
                        <InventoryIcon sx={{ fontSize: 64, color: '#94a3b8', mb: 2 }} />
                        <Typography variant="h6" sx={{ color: '#64748b', mb: 1 }}>
                            Keine Produkte gefunden
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#94a3b8', mb: 3 }}>
                            Versuchen Sie es mit anderen Suchbegriffen oder Filtern
                        </Typography>
                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={() => navigate('/products/new')}
                            sx={{
                                bgcolor: '#3b82f6',
                                borderRadius: '8px',
                                textTransform: 'none',
                                fontWeight: 600
                            }}
                        >
                            Erstes Produkt erstellen
                        </Button>
                    </Paper>
                )}

                {/* Sort Menu */}
                <Menu
                    anchorEl={sortMenuAnchor}
                    open={Boolean(sortMenuAnchor)}
                    onClose={() => setSortMenuAnchor(null)}
                    PaperProps={{
                        sx: {
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            boxShadow: '0 4px 12px 0 rgba(0, 0, 0, 0.15)'
                        }
                    }}
                >
                    <MenuItem onClick={() => { setSortBy('name'); setSortOrder('asc'); setSortMenuAnchor(null); }}>
                        Name (A-Z)
                    </MenuItem>
                    <MenuItem onClick={() => { setSortBy('name'); setSortOrder('desc'); setSortMenuAnchor(null); }}>
                        Name (Z-A)
                    </MenuItem>
                    <MenuItem onClick={() => { setSortBy('price'); setSortOrder('asc'); setSortMenuAnchor(null); }}>
                        Preis (niedrig-hoch)
                    </MenuItem>
                    <MenuItem onClick={() => { setSortBy('price'); setSortOrder('desc'); setSortMenuAnchor(null); }}>
                        Preis (hoch-niedrig)
                    </MenuItem>
                    <MenuItem onClick={() => { setSortBy('category'); setSortOrder('asc'); setSortMenuAnchor(null); }}>
                        Kategorie
                    </MenuItem>
                </Menu>

                {/* Filter Menu */}
                <Menu
                    anchorEl={filterMenuAnchor}
                    open={Boolean(filterMenuAnchor)}
                    onClose={() => setFilterMenuAnchor(null)}
                    PaperProps={{
                        sx: {
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            boxShadow: '0 4px 12px 0 rgba(0, 0, 0, 0.15)',
                            minWidth: 250
                        }
                    }}
                >
                    <Box sx={{ p: 2 }}>
                        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                            Filter
                        </Typography>

                        <Stack spacing={2}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Kategorie</InputLabel>
                                <Select
                                    value={filters.category}
                                    label="Kategorie"
                                    onChange={(e) => handleFilterChange('category', e.target.value)}
                                >
                                    <MenuItem value="">Alle Kategorien</MenuItem>
                                    {categories.map((category) => (
                                        <MenuItem key={category.id} value={category.id}>
                                            {category.name}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>

                            <FormControl fullWidth size="small">
                                <InputLabel>Preisspanne</InputLabel>
                                <Select
                                    value={filters.priceRange}
                                    label="Preisspanne"
                                    onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                                >
                                    <MenuItem value="">Alle Preise</MenuItem>
                                    <MenuItem value="low">Unter €50</MenuItem>
                                    <MenuItem value="medium">€50 - €200</MenuItem>
                                    <MenuItem value="high">Über €200</MenuItem>
                                </Select>
                            </FormControl>

                            <FormControl fullWidth size="small">
                                <InputLabel>Verfügbarkeit</InputLabel>
                                <Select
                                    value={filters.availability}
                                    label="Verfügbarkeit"
                                    onChange={(e) => handleFilterChange('availability', e.target.value)}
                                >
                                    <MenuItem value="">Alle</MenuItem>
                                    <MenuItem value="available">Verfügbar</MenuItem>
                                    <MenuItem value="unavailable">Nicht verfügbar</MenuItem>
                                </Select>
                            </FormControl>
                        </Stack>

                        <Divider sx={{ my: 2 }} />

                        <Button
                            fullWidth
                            variant="outlined"
                            onClick={() => { clearFilters(); setFilterMenuAnchor(null); }}
                            sx={{
                                borderColor: '#e2e8f0',
                                color: '#64748b',
                                textTransform: 'none'
                            }}
                        >
                            Filter zurücksetzen
                        </Button>
                    </Box>
                </Menu>

                {/* Product Action Menu */}
                <Menu
                    anchorEl={productMenuAnchor}
                    open={Boolean(productMenuAnchor)}
                    onClose={handleProductMenuClose}
                    PaperProps={{
                        sx: {
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            boxShadow: '0 4px 12px 0 rgba(0, 0, 0, 0.15)'
                        }
                    }}
                >
                    <MenuItem onClick={() => { navigate(`/products/${selectedProductId}`); handleProductMenuClose(); }}>
                        <EditIcon sx={{ mr: 1, fontSize: 18 }} />
                        Bearbeiten
                    </MenuItem>
                    <MenuItem onClick={handleProductMenuClose}>
                        <ViewIcon sx={{ mr: 1, fontSize: 18 }} />
                        Ansehen
                    </MenuItem>
                    <Divider />
                    <MenuItem onClick={handleProductMenuClose} sx={{ color: '#ef4444' }}>
                        <DeleteIcon sx={{ mr: 1, fontSize: 18 }} />
                        Löschen
                    </MenuItem>
                </Menu>
            </Container>
        </Box>
    );
};
