import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
    Box,
    Button,
    Paper,
    Typography,
    useTheme
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export const EmptyCart = () => {
    const theme = useTheme();
    const { t } = useTranslation();

    return (
        <Paper sx={{ p: 6, textAlign: 'center' }}>
            <ShoppingCartIcon sx={{ fontSize: 120, color: 'grey.300', mb: 3 }} />
            <Typography variant="h4" sx={{ mb: 2, color: 'text.secondary' }}>
                {t('cartPage.emptyCart.title')}
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
                {t('cartPage.emptyCart.description')}
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                    component={Link}
                    to="/products"
                    variant="contained"
                    size="large"
                    sx={{
                        background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                        color: 'white',
                        px: 4,
                        py: 1.5,
                    }}
                >
                    {t('cartPage.emptyCart.ctaProducts')}
                </Button>
                <Button
                    component={Link}
                    to="/catering"
                    variant="outlined"
                    size="large"
                    sx={{ px: 4, py: 1.5 }}
                >
                    {t('cartPage.emptyCart.ctaCatering')}
                </Button>
            </Box>
        </Paper>
    )
}