import DeleteIcon from '@mui/icons-material/Delete';
import {
    Alert,
    Box,
    Button,
    Divider,
    Paper,
    Typography
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../contexts/CartContext';

export const CartSummaryComponent = () => {

    const { items, clearCart, getTotalItems, getItemTotal } = useCart();
    const { t } = useTranslation();

    const calculateGrandTotal = () => {
        return items.reduce((total, item) => total + getItemTotal(item), 0);
    };

    return (
        <Box sx={{
            width: { lg: '100%' },
            maxWidth: { lg: '400px' },
            flexShrink: 0
        }}>
            <Box sx={{ position: { lg: 'sticky' }, top: { lg: 20 } }}>
                <Paper sx={{ p: 3, mb: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                        {t('cartPage.summary.title')}
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography variant="body2" color="text.secondary">
                                {t('cartPage.summary.subTotal', { count: getTotalItems() })}
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                {calculateGrandTotal()}€
                            </Typography>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                {t('cartPage.summary.grandTotal')}
                            </Typography>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                {calculateGrandTotal()}€
                            </Typography>
                        </Box>
                    </Box>

                    <Alert severity="info" sx={{ mb: 3, fontSize: '0.875rem' }}>
                        {t('cartPage.summary.finalPriceInfo')}
                    </Alert>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <Button
                            onClick={clearCart}
                            startIcon={<DeleteIcon />}
                            color="error"
                            variant="outlined"
                            fullWidth
                            size="small"
                        >
                            {t('cartPage.summary.ctaClear')}
                        </Button>
                    </Box>
                </Paper>
            </Box>
        </Box>
    )
}