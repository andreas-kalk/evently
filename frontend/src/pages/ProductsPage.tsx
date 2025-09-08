import FilterListIcon from '@mui/icons-material/FilterList';
import SearchIcon from '@mui/icons-material/Search';
import {
    Box,
    CircularProgress,
    Container,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    Typography,
    useTheme,
} from '@mui/material';
import { Fragment, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useTranslation } from 'react-i18next';
import { getHeroImage } from '../assets/images/imageUtils';
import HeroSection from '../components/HeroSection';
import { ProductCard } from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import { SeoConfig } from '../SeoConfig';
import type { Product } from '../types';

export const ProductsPage = ({ filter }: { filter?: string }) => {
    const { availableProducts, loading } = useProducts();
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [sortBy, setSortBy] = useState('name');

    const [categories, setCategories] = useState([] as string[]);
    const [filteredProducts, setFilteredProducts] = useState([] as Product[]);

    const theme = useTheme();
    const { t } = useTranslation();

    useEffect(() => {
        setCategoryFilter(filter || '');
    }, [filter])

    // Filter für Inventar (alles außer Gastronomie)
    useEffect(() => {
        if (!loading) {
            const inventarProducts = availableProducts.filter(product =>
                product.category.name !== 'Catering'
            );

            const filteredProducts = inventarProducts
                .filter(product => {
                    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
                    const matchesCategory = !categoryFilter || product.category.name === categoryFilter;
                    return matchesSearch && matchesCategory;
                })
                .sort((a, b) => {
                    switch (sortBy) {
                        case 'price-low':
                            return a.dailyRate - b.dailyRate;
                        case 'price-high':
                            return b.dailyRate - a.dailyRate;
                        case 'name':
                        default:
                            return a.name.localeCompare(b.name);
                    }
                });
            setFilteredProducts(filteredProducts);

            const categories = [...new Set(inventarProducts.map(product => product.category.name))];
            setCategories(categories);
        }
    }, [categoryFilter, loading])

    if (loading) {
        return (
            <LoadingComponent />
        );
    }

    return (
        <Fragment>
            <Metadata />
            <Box>
                <HeroComponent />

                {/* Content Section */}
                <Box
                    sx={{
                        py: { xs: 4, sm: 6, md: 8 },
                        backgroundColor: theme.palette.background.default,
                    }}
                >
                    <Container>
                        {/* Filter and Search Controls */}
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: '1fr',
                                    sm: '1fr 1fr',
                                    md: '2fr 1fr 1fr'
                                },
                                gap: 2,
                                mb: 4,
                                p: 3,
                                backgroundColor: 'white',
                                borderRadius: 2,
                                boxShadow: theme.shadows[2],
                            }}
                        >
                            <TextField
                                fullWidth
                                placeholder={t('productsPage.search.textPlaceholder')}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                slotProps={{
                                    input: {
                                        startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />,
                                    }
                                }}
                            />
                            <FormControl fullWidth>
                                <InputLabel>{t('productsPage.search.category')}</InputLabel>
                                <Select
                                    value={categoryFilter}
                                    label={t('productsPage.search.category')}
                                    onChange={(e) => setCategoryFilter(e.target.value)}
                                    startAdornment={<FilterListIcon sx={{ color: 'text.secondary', mr: 1 }} />}
                                >
                                    <MenuItem value="">{t('productsPage.search.allCategories')}</MenuItem>
                                    {categories.map((category) => (
                                        <MenuItem key={category} value={category}>
                                            {category}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                            <FormControl fullWidth>
                                <InputLabel>{t('productsPage.sort.label')}</InputLabel>
                                <Select
                                    value={sortBy}
                                    label={t('productsPage.sort.label')}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <MenuItem value="name">{t('productsPage.sort.name')}</MenuItem>
                                    <MenuItem value="price-low">{t('productsPage.sort.priceLow')}</MenuItem>
                                    <MenuItem value="price-high">{t('productsPage.sort.priceHigh')}</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>

                        {/* Products Grid */}
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: '1fr',
                                    sm: 'repeat(2, 1fr)',
                                    md: 'repeat(3, 1fr)',
                                    lg: 'repeat(4, 1fr)',
                                },
                                gap: 3,
                            }}
                        >
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </Box>

                        {filteredProducts.length === 0 && (
                            <Box
                                sx={{
                                    textAlign: 'center',
                                    py: 8,
                                }}
                            >
                                <Typography variant="h6" color="text.secondary" gutterBottom>
                                    {t('productsPage.noProducts')}
                                </Typography>
                                <Typography variant="body1" color="text.secondary">
                                    {t('productsPage.noProductsDescription')}
                                </Typography>
                            </Box>
                        )}
                    </Container>
                </Box>
            </Box>
        </Fragment>
    );
};

const LoadingComponent = () => {
    const { t } = useTranslation();
    return (
        <Box>
            <Metadata />
            <HeroComponent />
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: 200,
                    gap: 2
                }}
            >
                <CircularProgress />
                <Typography variant="h6" color="text.secondary">
                    {t('productsPage.loading')}
                </Typography>
            </Box>
        </Box>
    )
}

const Metadata = () => {
    return (
        <Helmet>
            <title>{SeoConfig.home.title}</title>
            <meta name="description" content={SeoConfig.products.description} />
            <meta name="url" content={SeoConfig.products.url} />
            <meta name="image" content={SeoConfig.products.image} />
            <meta name="keywords" content={SeoConfig.products.keywords} />

            <meta property="og:title" content={SeoConfig.products.title} />
            <meta property="og:description" content={SeoConfig.products.description} />
            <meta property="og:url" content={SeoConfig.products.url} />
            <meta property="og:image" content={SeoConfig.products.image} />
        </Helmet>
    )
}

const HeroComponent = () => {
    const { t } = useTranslation();
    return (
        <HeroSection imageUrl={getHeroImage('products')} title={t('productsPage.hero.title')} subtitle={t('productsPage.hero.subtitle')} />
    )
}