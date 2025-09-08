import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Dialog,
    DialogContent,
    DialogTitle,
    Divider,
    IconButton,
    Typography,
    useTheme,
} from '@mui/material';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Product, ProductOption } from '../types';

const apiUrl = import.meta.env.VITE_API_URL;

interface OptionWithQuantity {
    option: ProductOption;
    quantity: number;
}

interface ProductOptionsModalProps {
    isOpen: boolean;
    product: Product;
    onClose: () => void;
    onAddToCart: (product: Product, quantity: number, selectedOptions: ProductOption[]) => void;
}

export const ProductOptionsModal: React.FC<ProductOptionsModalProps> = ({
    isOpen,
    product,
    onClose,
    onAddToCart
}) => {
    const theme = useTheme();
    const { t } = useTranslation();
    const [selectedOptions, setSelectedOptions] = useState<OptionWithQuantity[]>([]);
    const [quantity, setQuantity] = useState(1);

    const handleOptionQuantityChange = (option: ProductOption, newQuantity: number) => {
        setSelectedOptions(prev => {
            const existingIndex = prev.findIndex(item => item.option.id === option.id);

            if (newQuantity <= 0) {
                // Remove option if quantity is 0 or less
                return prev.filter(item => item.option.id !== option.id);
            }

            if (existingIndex >= 0) {
                // Update existing option quantity
                return prev.map((item, index) =>
                    index === existingIndex ? { ...item, quantity: newQuantity } : item
                );
            } else {
                // Add new option with quantity
                return [...prev, { option, quantity: newQuantity }];
            }
        });
    };

    const getOptionQuantity = (option: ProductOption) => {
        const found = selectedOptions.find(item => item.option.id === option.id);
        return found ? found.quantity : 0;
    };

    const handleAddToCart = () => {
        // Überprüfe ob alle required Optionen ausgewählt sind
        const requiredOptions = product.options?.filter(option => option.required);
        const selectedRequiredOptions = selectedOptions.filter(item => item.option.required && item.quantity > 0);

        if (requiredOptions && requiredOptions.length !== selectedRequiredOptions.length) {
            alert(t('productOptionsModal.requiredOptionsAlert'));
            return;
        }

        // Erstelle flache Liste der ausgewählten Optionen basierend auf Mengen
        const flatSelectedOptions: ProductOption[] = [];
        selectedOptions.forEach(item => {
            for (let i = 0; i < item.quantity; i++) {
                flatSelectedOptions.push(item.option);
            }
        });

        onAddToCart(product, quantity, flatSelectedOptions);
        onClose();

        // Reset für nächste Verwendung
        setSelectedOptions([]);
        setQuantity(1);
    };

    const getOptionsTotal = () => {
        return selectedOptions.reduce((total, item) => total + (item.option.prices.filter(p => p.defaultPrice).map(p => p.price).reduce((acc, price) => acc + price, 0) * item.quantity), 0);
    };

    const getProductTotal = () => {
        return product.prices.filter(p => p.defaultPrice).map(p => p.price).reduce((acc, price) => acc + price, 0) * quantity
    }

    const getTotalPrice = () => {
        return getProductTotal() + getOptionsTotal();
    };

    return (
        <Dialog
            open={isOpen}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    maxHeight: '80vh',
                }
            }}
        >
            <DialogTitle sx={{ pb: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h6" component="h3">
                        {t('productOptionsModal.availableOptions')}
                    </Typography>
                    <IconButton onClick={onClose} sx={{ p: 1 }}>
                        <CloseIcon />
                    </IconButton>
                </Box>
            </DialogTitle>

            <DialogContent sx={{ pt: 0 }}>
                {/* Product Info */}
                <Box
                    sx={{
                        display: 'flex',
                        gap: 2,
                        mb: 3,
                        pb: 2,
                        borderBottom: `1px solid ${theme.palette.divider}`,
                    }}
                >
                    <Box
                        component="img"
                        loading='lazy'
                        src={`${apiUrl}/products/media/${product.imageName}`}
                        alt={product.name}
                        onError={(e: any) => {
                            e.currentTarget.src = '/api/placeholder/80/80';
                        }}
                        sx={{
                            width: 80,
                            height: 80,
                            objectFit: 'cover',
                            borderRadius: 2,
                        }}
                    />
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" component="h4" sx={{ mb: 0.5, fontSize: '1.1rem' }}
                            dangerouslySetInnerHTML={{ __html: product.name }}
                        />
                        <Typography
                            variant="body1"
                            sx={{
                                color: theme.palette.secondary.main,
                                fontWeight: 'bold',
                                fontSize: '1.1rem',
                            }}
                        >
                            {product.prices.filter(p => p.defaultPrice).map(p => p.price + " € " + p.priceType.label)}
                        </Typography>
                    </Box>
                </Box>

                {/* Options Section */}
                {product.options && product.options.length > 0 && (
                    <Box sx={{ mb: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <Typography variant="h6" component="h4" sx={{ mr: 1 }}>
                                {t('productOptionsModal.availableOptions')}
                            </Typography>
                            {product.options.some(o => o.required) && (
                                <Chip
                                    label={t('productOptionsModal.someOptionsRequired')}
                                    color="secondary"
                                    size="small"
                                />
                            )}
                        </Box>

                        {product.options.map(option => {
                            const optionQuantity = getOptionQuantity(option);
                            const isSelected = optionQuantity > 0;

                            return (
                                <Card
                                    key={option.id}
                                    sx={{
                                        mb: 1,
                                        border: `1px solid ${theme.palette.divider}`,
                                        borderColor: isSelected
                                            ? option.required
                                                ? theme.palette.secondary.main
                                                : theme.palette.primary.main
                                            : option.required
                                                ? theme.palette.secondary.light
                                                : theme.palette.divider,
                                        backgroundColor: isSelected
                                            ? option.required
                                                ? theme.palette.secondary.light
                                                : theme.palette.primary.light
                                            : option.required
                                                ? '#fff5f5'
                                                : 'white',
                                        transition: 'all 0.2s ease',
                                    }}
                                >
                                    <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <Box sx={{ flex: 1 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                                                    <Typography variant="subtitle2" sx={{ fontWeight: 500 }}>
                                                        {option.name}
                                                    </Typography>
                                                    {option.required && (
                                                        <Chip
                                                            label={t('productOptionsModal.required')}
                                                            color="secondary"
                                                            size="small"
                                                            sx={{ ml: 1, height: 20, fontSize: '0.7rem' }}
                                                        />
                                                    )}
                                                </Box>
                                                {option.description && (
                                                    <Typography
                                                        variant="body2"
                                                        sx={{
                                                            color: theme.palette.text.secondary,
                                                            mb: 0.5,
                                                            fontSize: '0.9rem',
                                                        }}
                                                    >
                                                        {option.description}
                                                    </Typography>
                                                )}
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        fontWeight: 'bold',
                                                        color: theme.palette.secondary.main,
                                                    }}
                                                >
                                                    +{option.prices.filter(p => p.defaultPrice).map(p => p.price).join(' + ')}€ {t('productOptionsModal.perDay')}
                                                </Typography>
                                            </Box>

                                            {/* Quantity Controls */}
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <IconButton
                                                    onClick={() => handleOptionQuantityChange(option, optionQuantity - 1)}
                                                    disabled={optionQuantity <= 0}
                                                    size="small"
                                                    sx={{
                                                        border: `1px solid ${theme.palette.divider}`,
                                                        backgroundColor: 'white',
                                                        '&:hover': {
                                                            backgroundColor: theme.palette.primary.main,
                                                            color: 'white',
                                                        },
                                                        '&:disabled': {
                                                            opacity: 0.5,
                                                        },
                                                    }}
                                                >
                                                    <RemoveIcon fontSize="small" />
                                                </IconButton>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        minWidth: 30,
                                                        textAlign: 'center',
                                                        fontWeight: 500,
                                                        fontSize: '1rem',
                                                        padding: '4px 8px',
                                                        backgroundColor: theme.palette.grey[100],
                                                        borderRadius: 1,
                                                    }}
                                                >
                                                    {optionQuantity}
                                                </Typography>
                                                <IconButton
                                                    onClick={() => handleOptionQuantityChange(option, optionQuantity + 1)}
                                                    size="small"
                                                    sx={{
                                                        border: `1px solid ${theme.palette.divider}`,
                                                        backgroundColor: 'white',
                                                        '&:hover': {
                                                            backgroundColor: theme.palette.primary.main,
                                                            color: 'white',
                                                        },
                                                    }}
                                                >
                                                    <AddIcon fontSize="small" />
                                                </IconButton>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </Box>
                )}

                {/* Quantity Section */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        mb: 3,
                        p: 2,
                        backgroundColor: theme.palette.action.hover,
                        borderRadius: 2,
                    }}
                >
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {t('productOptionsModal.quantity')}:
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <IconButton
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            disabled={quantity <= 1}
                            size="small"
                            sx={{
                                border: `1px solid ${theme.palette.divider}`,
                                backgroundColor: 'white',
                                '&:hover': {
                                    backgroundColor: theme.palette.primary.main,
                                    color: 'white',
                                },
                            }}
                        >
                            <RemoveIcon fontSize="small" />
                        </IconButton>
                        <Typography
                            variant="body1"
                            sx={{
                                minWidth: 40,
                                textAlign: 'center',
                                fontWeight: 500,
                                fontSize: '1.1rem',
                            }}
                        >
                            {quantity}
                        </Typography>
                        <IconButton
                            onClick={() => setQuantity(quantity + 1)}
                            size="small"
                            sx={{
                                border: `1px solid ${theme.palette.divider}`,
                                backgroundColor: 'white',
                                '&:hover': {
                                    backgroundColor: theme.palette.primary.main,
                                    color: 'white',
                                },
                            }}
                        >
                            <AddIcon fontSize="small" />
                        </IconButton>
                    </Box>
                </Box>

                {/* Total Section */}
                <Card
                    sx={{
                        backgroundColor: theme.palette.action.hover,
                        mb: 2,
                    }}
                >
                    <CardContent sx={{ p: 2 }}>
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                mb: 1,
                            }}
                        >
                            <Typography variant="body2">
                                Grundpreis ({quantity}x {product.prices.filter(p => p.defaultPrice).map(p => p.price).join(' + ')}€)
                            </Typography>
                            <Typography variant="body2">
                                {getProductTotal()}€
                            </Typography>
                        </Box>
                        {selectedOptions.length > 0 && (
                            <>
                                {selectedOptions.map((item, index) => (
                                    <Box
                                        key={index}
                                        sx={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            mb: 1,
                                        }}
                                    >
                                        <Typography variant="body2">
                                            {item.option.name} ({item.quantity}x {item.option.prices.filter(p => p.defaultPrice).map(p => p.price).join(' + ')}€)
                                        </Typography>
                                        <Typography variant="body2">
                                            {item.option.prices.filter(p => p.defaultPrice).map(p => p.price * item.quantity).join(' + ')}€
                                        </Typography>
                                    </Box>
                                ))}
                            </>
                        )}
                        <Divider sx={{ my: 1 }} />
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                            }}
                        >
                            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                Gesamtpreis / Tag
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
                                {getTotalPrice()}€
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                        variant="outlined"
                        onClick={onClose}
                        sx={{ flex: 1 }}
                    >
                        {t('productOptionsModal.cancel')}
                    </Button>
                    <Button
                        variant="contained"
                        onClick={handleAddToCart}
                        startIcon={<ShoppingCartIcon />}
                        sx={{ flex: 1 }}
                    >
                        {t('productOptionsModal.addToCart')}
                    </Button>
                </Box>
            </DialogContent>
        </Dialog>
    );
};
