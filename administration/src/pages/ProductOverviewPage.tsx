import {
    ArrowDownward as ArrowDownIcon,
    ChevronRight as ChevronRightIcon,
    Edit,
    SortByAlpha as SortIcon
} from '@mui/icons-material';
import {
    Box,
    Breadcrumbs,
    Button,
    Card,
    CardContent,
    CardMedia,
    Chip,
    CircularProgress,
    Container,
    Grid,
    Link,
    Menu,
    MenuItem,
    Stack,
    Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product, ProductCategory } from '../types';

export const ProductOverviewPage = () => {
    const navigate = useNavigate();

    const [categories, setCategories] = useState<ProductCategory[]>([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [loadingProducts, setLoadingProducts] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [sortAnchorEl, setSortAnchorEl] = useState<null | HTMLElement>(null);

    const handleCategoryClick = (categoryId: string, event: React.MouseEvent) => {
        event.preventDefault();
        setSelectedCategoryId(categoryId);
        fetchProducts(categoryId);
    };

    const selectedCategory = categories.find(cat => cat.id === selectedCategoryId);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:8080/products/categories');

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: ProductCategory[] = await response.json();
            setCategories(data);

            // Automatically select first category and load its products
            if (data.length > 0 && !selectedCategoryId) {
                setSelectedCategoryId(data[0].id);
                fetchProducts(data[0].id);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load categories');
            console.error('Error fetching categories:', err);
        } finally {
            setLoading(false);
        }
    };

    const fetchProducts = async (categoryId: string) => {
        try {
            setLoadingProducts(true);
            const response = await fetch(`http://localhost:8080/products?category=${categoryId}`);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: Product[] = await response.json();
            setProducts(data);
        } catch (err) {
            console.error('Error fetching products:', err);
            setProducts([]);
        } finally {
            setLoadingProducts(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    return (
        <Container>
            {/* Product Filter Section */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                    Produkte nach Kategorie filtern
                </Typography>

                {/* Filter Categories Grid */}
                <Grid container spacing={2}>
                    {categories.map((category) => (
                        <Grid
                            size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                            key={`filter-${category.id}`}
                        >
                            <Card
                                onClick={(e) => handleCategoryClick(category.id, e)}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    p: 2,
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease-in-out',
                                    border: '1px solid',
                                    borderColor: selectedCategoryId === category.id ? 'primary.main' : 'grey.200',
                                    bgcolor: selectedCategoryId === category.id ? 'primary.light' : 'background.paper',
                                    '&:hover': {
                                        bgcolor: 'background.surface',
                                        transform: 'translateY(-1px)',
                                        boxShadow: 2,
                                    },
                                }}
                            >
                                {/* Category Name */}
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontSize: '0.875rem',
                                        fontWeight: 500,
                                        color: selectedCategoryId === category.id ? 'primary.main' : 'text.primary',
                                        textOverflow: 'ellipsis',
                                        overflow: 'hidden',
                                        whiteSpace: 'nowrap',
                                    }}
                                >
                                    {category.name}
                                </Typography>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Box>

            {/* Products Section */}
            {selectedCategory && (
                <Box sx={{ bgcolor: 'background.surface', py: { xs: 4, md: 6 }, px: { xs: 2, md: 4 }, borderRadius: 2 }}>
                    {/* Breadcrumb & Header */}
                    <Box sx={{ mb: { xs: 2, md: 4 } }}>
                        <Breadcrumbs
                            separator={<ChevronRightIcon fontSize="small" />}
                            sx={{ mb: 2 }}
                        >
                            <Link
                                color="inherit"
                                href="/"
                                sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}
                            >
                                Home
                            </Link>
                            <Link
                                color="inherit"
                                href="/categories"
                                sx={{ textDecoration: 'none' }}
                            >
                                Categories
                            </Link>
                            <Typography color="text.primary" sx={{ fontWeight: 500 }}>
                                {selectedCategory.name}
                            </Typography>
                        </Breadcrumbs>

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                            <Typography
                                variant="h4"
                                component="h2"
                                sx={{
                                    fontSize: { xs: '1.25rem', md: '1.5rem' },
                                    fontWeight: 600,
                                    color: 'text.primary'
                                }}
                            >
                                {selectedCategory.name}
                            </Typography>

                            <Button
                                variant="outlined"
                                startIcon={<SortIcon />}
                                endIcon={<ArrowDownIcon />}
                                onClick={(event) => setSortAnchorEl(event.currentTarget)}
                                sx={{ minWidth: 120 }}
                            >
                                Sort by
                            </Button>
                        </Box>

                        <Menu
                            anchorEl={sortAnchorEl}
                            open={Boolean(sortAnchorEl)}
                            onClose={() => setSortAnchorEl(null)}
                        >
                            <MenuItem onClick={() => setSortAnchorEl(null)}>Name (A-Z)</MenuItem>
                            <MenuItem onClick={() => setSortAnchorEl(null)}>Name (Z-A)</MenuItem>
                            <MenuItem onClick={() => setSortAnchorEl(null)}>Price (Low to High)</MenuItem>
                            <MenuItem onClick={() => setSortAnchorEl(null)}>Price (High to Low)</MenuItem>
                            <MenuItem onClick={() => setSortAnchorEl(null)}>Newest First</MenuItem>
                        </Menu>
                    </Box>

                    {/* Products Grid */}
                    {loadingProducts ? (
                        <Box sx={{ textAlign: 'center', py: 4 }}>
                            <CircularProgress />
                            <Typography variant="body1" sx={{ mt: 2 }}>
                                Loading products...
                            </Typography>
                        </Box>
                    ) : products.length > 0 ? (
                        <>
                            <Grid container spacing={3} sx={{ mb: 4 }}>
                                {products.map((product) => (
                                    <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={product.id}>
                                        <Card
                                            sx={{
                                                height: '100%',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                transition: 'all 0.2s ease-in-out',
                                                '&:hover': {
                                                    transform: 'translateY(-2px)',
                                                    boxShadow: 4,
                                                },
                                            }}
                                        >
                                            {/* Product Image */}
                                            <CardMedia
                                                component="img"
                                                height="200"
                                                image={`http://localhost:8080/products/media/${product.imageName}`}
                                                alt={product.name}
                                                sx={{
                                                    objectFit: 'cover',
                                                    bgcolor: 'grey.100',
                                                }}
                                            />

                                            <CardContent sx={{ flexGrow: 1, p: 2 }}>
                                                {/* Category Badge */}
                                                <Chip
                                                    label={selectedCategory.name}
                                                    size="small"
                                                    sx={{
                                                        mb: 1,
                                                        color: 'primary.main',
                                                        fontWeight: 500,
                                                        fontSize: '0.75rem'
                                                    }}
                                                />

                                                {/* Product Name */}
                                                <Typography
                                                    variant="h6"
                                                    component="h3"
                                                    sx={{
                                                        fontSize: '1rem',
                                                        fontWeight: 600,
                                                        lineHeight: 1.4,
                                                        mb: 2,
                                                        display: '-webkit-box',
                                                        WebkitLineClamp: 2,
                                                        WebkitBoxOrient: 'vertical',
                                                        overflow: 'hidden',
                                                        '&:hover': {
                                                            color: 'primary.main',
                                                            cursor: 'pointer',
                                                        },
                                                    }}
                                                >
                                                    {product.name}
                                                </Typography>

                                                {/* Price */}
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                                    <Typography
                                                        variant="h6"
                                                        component="span"
                                                        sx={{
                                                            fontWeight: 700,
                                                            color: 'primary.main',
                                                            fontSize: '1.1rem'
                                                        }}
                                                    >
                                                        €{product.prices?.[0]?.price?.toFixed(2) || product.dailyRate?.toFixed(2) || '0.00'}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        / day
                                                    </Typography>
                                                </Box>

                                                {/* Action Buttons */}
                                                <Stack direction="row" spacing={1} sx={{ mt: 'auto' }}>
                                                    <Button
                                                        variant="contained"
                                                        startIcon={<Edit />}
                                                        fullWidth
                                                        size="small"
                                                        sx={{ fontWeight: 600 }}
                                                        onClick={() => navigate(`/products/${product.id}`)}
                                                    >
                                                        Bearbeiten
                                                    </Button>
                                                </Stack>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                ))}
                            </Grid>
                        </>
                    ) : (
                        <Box sx={{ textAlign: 'center', py: 8 }}>
                            <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                                No products found in this category
                            </Typography>
                            <Chip
                                label="Coming Soon"
                                variant="outlined"
                                color="primary"
                                sx={{ fontSize: '0.875rem' }}
                            />
                        </Box>
                    )}
                </Box>
            )
            }
        </Container >
    );
};
