import EuroIcon from '@mui/icons-material/Euro';
import InventoryIcon from '@mui/icons-material/Inventory';
import {
    Box,
    Button,
    Card,
    CardContent,
    CardMedia,
    Chip,
    Typography,
    useTheme
} from '@mui/material';
import { InfoIcon, ShoppingCartIcon } from 'lucide-react';
import React, { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import type { Product } from '../types';
import { ProductOptionsModal } from './ProductOptionsModal';

const apiUrl = import.meta.env.VITE_API_URL;

interface ProductCardProps {
    product: Product;
    onEdit?: (product: Product) => void;
    onDelete?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
    product
}) => {
    const { addToCart } = useCart();
    const [isOptionsModalOpen, setIsOptionsModalOpen] = useState(false);
    const navigate = useNavigate();
    const theme = useTheme();
    const { t } = useTranslation();

    const handleAddToCart = () => {
        if (product.options && product.options.length > 0) {
            setIsOptionsModalOpen(true);
        } else {
            addToCart(product, 1, []);
        }
    };

    const handleAddToCartWithOptions = (product: Product, quantity: number, selectedOptions: any[]) => {
        addToCart(product, quantity, selectedOptions);
    };

    return (
        <Fragment>
            <Card
                sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                }}
            >
                <CardMedia
                    component="img"
                    loading='lazy'
                    src={`${apiUrl}/products/media/${product.imageName}`}
                    alt={product.name}
                    onError={(e: any) => {
                        e.currentTarget.src = 'https://via.placeholder.com/300x200?text=Bild+nicht+verfügbar';
                    }}
                    sx={{
                        height: { xs: 160, sm: 180, md: 200 },
                        objectFit: 'contain',
                        objectPosition: 'center',
                        backgroundColor: 'white',
                    }}
                />
                <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: { xs: 2, sm: 3 } }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                        <Typography
                            variant="h6"
                            component="h3"
                            sx={{
                                fontSize: { xs: '1.1rem', sm: '1.25rem' },
                                fontWeight: 600,
                                color: theme.palette.secondary.main,
                                flex: 1,
                                mr: 1,
                            }}
                            dangerouslySetInnerHTML={{ __html: product.name }}
                        />
                    </Box>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            mb: 2,
                            lineHeight: 1.5,
                            fontSize: '0.9rem',
                        }}
                    >
                        {product.shortText}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <InventoryIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                            {product.category.name}
                        </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                            <EuroIcon sx={{ fontSize: 20, color: theme.palette.secondary.main }} />
                            <Typography
                                variant="h6"
                                sx={{
                                    fontSize: { xs: '1.25rem', sm: '1.5rem' },
                                    fontWeight: 'bold',
                                    color: theme.palette.secondary.main,
                                }}
                            >
                                {product.prices.filter(p => p.defaultPrice).map(p => p.price + " " + p.priceType.label)}
                            </Typography>
                        </Box>
                        {product.prices.filter(p => !p.defaultPrice).map(p => (
                            <Typography
                                key={p.id}
                                variant="body2"
                                color="text.secondary"
                                sx={{ fontSize: '0.9rem' }}
                            >
                                {p.price}€ {p.priceType.label}
                            </Typography>
                        ))}
                    </Box>

                    {product.features && product.features.length > 0 && (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                            {product.features.slice(0, 4).map((feature, index) => (
                                <Chip
                                    key={index}
                                    label={feature.name}
                                    size="small"
                                    sx={{
                                        backgroundColor: theme.palette.primary.main,
                                        color: theme.palette.text.primary,
                                        fontSize: '0.7rem',
                                        height: 20,
                                        '& .MuiChip-label': {
                                            px: 0.75,
                                            fontSize: '0.7rem',
                                        },
                                    }}
                                />
                            ))}
                            {product.features.length > 4 && (
                                <Chip
                                    label={`+${product.features.length - 4}`}
                                    size="small"
                                    sx={{
                                        backgroundColor: theme.palette.grey[300],
                                        color: theme.palette.text.secondary,
                                        fontSize: '0.7rem',
                                        height: 10,
                                        '& .MuiChip-label': {
                                            px: 0.75,
                                            fontSize: '0.7rem',
                                        },
                                    }}
                                />
                            )}
                        </Box>
                    )}

                    <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                        <>
                            <Button
                                variant="outlined"
                                onClick={() => navigate(`/products/${product.id}`)}
                                startIcon={<InfoIcon />}
                                sx={{
                                    textTransform: 'none',
                                    fontWeight: 500,
                                    flex: 1,
                                }}
                            >
                                {t('productCard.details')}
                            </Button>
                            <Button
                                variant="contained"
                                disabled={!product.available}
                                onClick={handleAddToCart}
                                startIcon={<ShoppingCartIcon />}
                                sx={{
                                    textTransform: 'none',
                                    fontWeight: 500,
                                    flex: 1,
                                }}
                            >
                                {product.available ? t('productCard.rent') : t('productCard.notAvailable')
                                }
                            </Button>
                        </>
                    </Box>

                    {!product.available && (
                        <Chip
                            label={t('productCard.currentlyUnavailable')}
                            color="warning"
                            size="small"
                            sx={{ mt: 1, alignSelf: 'center' }}
                        />
                    )}
                </CardContent>
            </Card>

            <ProductOptionsModal
                isOpen={isOptionsModalOpen}
                product={product}
                onClose={() => setIsOptionsModalOpen(false)}
                onAddToCart={handleAddToCartWithOptions}
            />
        </Fragment>
    );
};
