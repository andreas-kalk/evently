import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Badge, IconButton, useTheme } from '@mui/material';
import React from 'react';
import { useCart } from '../contexts/CartContext';

/**
 * CartButton component displays a shopping cart button with a badge showing the number of items in the cart.
 * @returns The rendered CartButton component.
 */
export const CartButton: React.FC = () => {
  const { getTotalItems, setCartOpen } = useCart();
  const itemCount = getTotalItems();
  const theme = useTheme();

  return (
    <IconButton
      onClick={() => setCartOpen(true)}
      title='Warenkorb anzeigen'
      aria-label='Warenkorb anzeigen'
      sx={{
        backgroundColor: theme.palette.secondary.main,
        color: 'white',
        padding: 1.5,
        borderRadius: 2,
        '&:hover': {
          backgroundColor: '#e76c7a',
          transform: 'translateY(-1px)',
        },
        transition: 'all 0.2s ease',
      }}
    >
      <Badge
        badgeContent={itemCount > 99 ? '99+' : itemCount}
        color="primary"
        sx={{
          '& .MuiBadge-badge': {
            backgroundColor: theme.palette.primary.main,
            color: theme.palette.text.primary,
            fontWeight: 'bold',
            border: '2px solid white',
          },
        }}
      >
        <ShoppingCartIcon sx={{ fontSize: 20 }} />
      </Badge>
    </IconButton>
  );
};
