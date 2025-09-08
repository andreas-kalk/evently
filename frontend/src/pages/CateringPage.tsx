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
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getHeroImage } from '../assets/images/imageUtils';
import HeroSection from '../components/HeroSection';
import { ProductCard } from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';

export const CateringPage: React.FC = () => {
    const { availableProducts, loading } = useProducts();
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const theme = useTheme();
    const { t } = useTranslation();

    // Filter für Catering
    const gastronomieProducts = availableProducts.filter(product =>
        product.category.name === 'Catering'
    );

    const categories = [...new Set(gastronomieProducts.map(product => product.category))];

    const filteredProducts = gastronomieProducts
        .filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(searchTerm.toLowerCase());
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

    if (loading) {
        return (
            <Box>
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
                        {t('cateringPage.loading')}
                    </Typography>
                </Box>
            </Box>
        );
    }

    return (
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
                            placeholder={t('cateringPage.search.textPlaceholder')}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            slotProps={{ input: { startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} /> } }}
                        />
                        <FormControl fullWidth>
                            <InputLabel>{t('cateringPage.search.category')}</InputLabel>
                            <Select
                                value={categoryFilter}
                                label={t('cateringPage.search.category')}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                                startAdornment={<FilterListIcon sx={{ color: 'text.secondary', mr: 1 }} />}
                            >
                                <MenuItem value="">{t('cateringPage.search.allCategories')}</MenuItem>
                                {categories.map((category) => (
                                    <MenuItem key={category.id} value={category.name}>
                                        {category.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <FormControl fullWidth>
                            <InputLabel>{t('cateringPage.sort.label')}</InputLabel>
                            <Select
                                value={sortBy}
                                label={t('cateringPage.sort.label')}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <MenuItem value="name">{t('cateringPage.sort.name')}</MenuItem>
                                <MenuItem value="price-low">{t('cateringPage.sort.priceLow')}</MenuItem>
                                <MenuItem value="price-high">{t('cateringPage.sort.priceHigh')}</MenuItem>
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
                                {t('cateringPage.noProducts')}
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                                {t('cateringPage.noProductsDescription')}
                            </Typography>
                        </Box>
                    )}
                </Container>
            </Box>
        </Box>
    );
};

const HeroComponent = () => {
    const { t } = useTranslation();

    return (
        <HeroSection imageUrl={getHeroImage('catering')} title={t('cateringPage.hero.title')} subtitle={t('cateringPage.hero.subtitle')} />
    )
}
