import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import RemoveIcon from '@mui/icons-material/Remove';
import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Paper,
    Typography
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';

const apiUrl = import.meta.env.VITE_API_URL;

export const CartProductsComponent: React.FC = () => {

    const { items, updateQuantity, removeFromCart, removeOptionFromItem, getTotalItems, getItemTotal } = useCart();
    const { t } = useTranslation();

    return (
        <Box sx={{
            flex: 1,
            width: '100%'
        }}>
            <Paper sx={{ p: 3, mb: { xs: 3, lg: 0 } }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                    {t('cartPage.review.title', { count: getTotalItems() })}
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {items.map((item) => (
                        <Card key={item.id} variant="outlined" sx={{ p: 2 }}>
                            <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
                                <Box sx={{
                                    display: 'flex',
                                    gap: 2,
                                    alignItems: 'center',
                                    flexWrap: { xs: 'wrap', md: 'nowrap' }
                                }}>
                                    <Box
                                        component={Link}
                                        to={`/products/${item.product.key}`}
                                        sx={{
                                            display: 'block',
                                            textDecoration: 'none',
                                            flexShrink: 0
                                        }}
                                    >
                                        <Box
                                            component="img"
                                            loading='lazy'
                                            src={`${apiUrl}/products/media/${item.product.imageName}`}
                                            alt={item.product.name}
                                            sx={{
                                                width: 80,
                                                height: 80,
                                                objectFit: 'cover',
                                                borderRadius: 1,
                                            }}
                                        />
                                    </Box>

                                    {/* Product Details */}
                                    <Box sx={{
                                        flex: 1,
                                        minWidth: 0,
                                        width: { xs: '100%', md: 'auto' }
                                    }}>
                                        <Typography
                                            component={Link}
                                            to={`/products/${item.product.key}`}
                                            variant="subtitle1"
                                            sx={{
                                                fontWeight: 'medium',
                                                mb: 1,
                                                textDecoration: 'none',
                                                color: 'text.primary',
                                                display: 'block',
                                                '&:hover': {
                                                    textDecoration: 'underline'
                                                }
                                            }}
                                            dangerouslySetInnerHTML={{ __html: item.product.name }}
                                        />

                                        {/* Category & Options */}
                                        <Box sx={{ mb: 2 }}>
                                            <Chip
                                                label={item.product.category.name}
                                                size="small"
                                                sx={{ mr: 1, mb: 1 }}
                                            />
                                            {item.selectedOptions.map((option: any) => {
                                                const optionPrice = option.prices.find((p: any) => p.defaultPrice)?.price || 0;
                                                return (
                                                    <Chip
                                                        key={option.instanceId}
                                                        label={`${option.name} (+${optionPrice}€)`}
                                                        size="small"
                                                        variant="outlined"
                                                        onDelete={() => removeOptionFromItem(item.id, option.instanceId)}
                                                        sx={{ mr: 1, mb: 1 }}
                                                    />
                                                );
                                            })}
                                        </Box>

                                        {/* Action Buttons */}
                                        <Box sx={{ display: 'flex', gap: 2 }}>
                                            <Button
                                                startIcon={<DeleteIcon />}
                                                size="small"
                                                color="error"
                                                sx={{
                                                    textTransform: 'none',
                                                    fontSize: '0.75rem'
                                                }}
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                {t('cartPage.review.buttons.remove')}
                                            </Button>
                                        </Box>
                                    </Box>

                                    {/* Quantity & Price Controls */}
                                    <Box sx={{
                                        display: 'flex',
                                        flexDirection: { xs: 'row', md: 'column' },
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        gap: 2,
                                        minWidth: { xs: '100%', md: 150 },
                                        flexBasis: { xs: '100%', md: 'auto' }
                                    }}>
                                        {/* Quantity Controls */}
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                size="small"
                                                disabled={item.quantity <= 1}
                                                sx={{
                                                    minWidth: 32,
                                                    width: 32,
                                                    height: 32,
                                                    border: 1,
                                                    borderColor: 'grey.300',
                                                    borderRadius: 1
                                                }}
                                            >
                                                <RemoveIcon sx={{ fontSize: 16 }} />
                                            </Button>
                                            <Typography
                                                sx={{
                                                    mx: 2,
                                                    minWidth: 20,
                                                    textAlign: 'center',
                                                    fontWeight: 'medium'
                                                }}
                                            >
                                                {item.quantity}
                                            </Typography>
                                            <Button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                size="small"
                                                sx={{
                                                    minWidth: 32,
                                                    width: 32,
                                                    height: 32,
                                                    border: 1,
                                                    borderColor: 'grey.300',
                                                    borderRadius: 1
                                                }}
                                            >
                                                <AddIcon sx={{ fontSize: 16 }} />
                                            </Button>
                                        </Box>

                                        {/* Item Total Price */}
                                        <Typography
                                            variant="h6"
                                            sx={{
                                                fontWeight: 'bold',
                                                textAlign: { xs: 'right', md: 'center' }
                                            }}
                                        >
                                            {getItemTotal(item)}€
                                        </Typography>
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    ))}
                </Box>
            </Paper>
        </Box>
    )
};
