import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Badge, IconButton, useTheme } from '@mui/material';
import React from 'react';
import { useCart } from '../contexts/CartContext';
import { eventlyTheme } from '../theme';

/**
 * CartButton component displays a shopping cart button with a badge showing the number of items in the cart.
 * Uses evently Styleguide: Icons in Bordeaux or Violett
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
        ...eventlyTheme.buttons.primary, // evently Button Style: Bordeaux mit Hover Rosé
        padding: 1.5,
        borderRadius: 2,
        fontFamily: '"Poppins", sans-serif',
        transition: 'all 0.2s ease',
      }}
    >
      <Badge
        badgeContent={itemCount > 99 ? '99+' : itemCount}
        color='primary'
        sx={{
          '& .MuiBadge-badge': {
            backgroundColor: theme.palette.primary.main,
            color: eventlyTheme.icons.onDark.color, // Weiß auf dunklem Hintergrund
            fontFamily: '"Poppins", sans-serif',
            fontWeight: 500, // Poppins Medium
            border: '2px solid white',
          },
        }}
      >
        <ShoppingCartIcon
          sx={{
            fontSize: 20,
            color: 'inherit', // Erbt die Farbe vom Button (weiß)
          }}
        />
      </Badge>
    </IconButton>
  );
};
