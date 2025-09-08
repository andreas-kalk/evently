import {
    Box
} from '@mui/material';
import { CartProductsComponent } from './CartProductsComponent';
import { CartSummaryComponent } from './CartSummaryComponent';

export const CartReview = () => {

    return (
        <Box sx={{
            display: { lg: 'flex' },
            gap: { lg: 4, xl: 6 },
            alignItems: 'flex-start'
        }}>
            {/* Product List - Left Side */}
            <CartProductsComponent />

            {/* Order Summary - Right Sidebar */}
            <CartSummaryComponent />
        </Box>
    )
}