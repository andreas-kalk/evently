import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  Box,
  Button,
  Card,
  Drawer,
  IconButton,
  Typography,
  useTheme,
} from '@mui/material';
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const apiUrl = import.meta.env.VITE_API_URL;

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Cart: React.FC<CartProps> = ({ isOpen, onClose }) => {
  const { items, updateQuantity, removeFromCart, getTotalItems } = useCart();
  const theme = useTheme();

  return (
    <Drawer
      anchor='right'
      open={isOpen}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: { xs: '100%', sm: 500 },
            display: 'flex',
            flexDirection: 'column',
          },
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: 2,
          borderBottom: `1px solid ${theme.palette.divider}`,
          backgroundColor: theme.palette.grey[50],
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography
          variant='h6'
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            color: theme.palette.text.primary,
          }}
        >
          <ShoppingCartIcon />
          Warenkorb ({getTotalItems()})
        </Typography>
        <IconButton
          onClick={onClose}
          sx={{
            '&:hover': {
              backgroundColor: theme.palette.primary.main,
              color: 'white',
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Content */}
      <Box
        sx={{
          flex: 1,
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          overflowY: 'auto',
        }}
      >
        {items.length === 0 ? (
          <Box
            sx={{
              textAlign: 'center',
              py: 6,
              color: theme.palette.text.secondary,
            }}
          >
            <ShoppingCartIcon sx={{ fontSize: 48, color: '#ccc', mb: 2 }} />
            <Typography variant='h6' sx={{ mb: 1 }}>
              Ihr Warenkorb ist leer
            </Typography>
            <Typography variant='body2'>
              Fügen Sie Produkte hinzu, um eine Anfrage zu erstellen.
            </Typography>
          </Box>
        ) : (
          <>
            {/* Cart Items */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {items.map(item => (
                <Card key={item.id} sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Box
                      component='img'
                      loading='lazy'
                      src={`${apiUrl}/products/media/${item.product.imageName}`}
                      alt={item.product.name}
                      onError={(e: any) => {
                        e.currentTarget.src = '/api/placeholder/80/80';
                      }}
                      sx={{
                        width: 80,
                        height: 80,
                        objectFit: 'cover',
                        borderRadius: 1,
                      }}
                    />
                    <Box sx={{ flex: 1 }}>
                      <Typography
                        variant='h6'
                        sx={{ mb: 0.5 }}
                        dangerouslySetInnerHTML={{ __html: item.product.name }}
                      />
                      <Typography
                        variant='body2'
                        sx={{
                          color: theme.palette.secondary.main,
                          fontWeight: 'bold',
                          mb: 0.5,
                        }}
                      >
                        {item.product.prices
                          .filter(p => p.defaultPrice)
                          .map(p => p.price)
                          .reduce((acc, price) => acc + price, 0)}
                        €{' '}
                        {item.product.prices
                          .filter(p => p.defaultPrice)
                          .map(p => p.priceType.label)}
                        {item.selectedOptions.length > 0 && (
                          <Typography
                            component='span'
                            variant='body2'
                            sx={{
                              fontSize: '0.9rem',
                              color: theme.palette.text.secondary,
                              ml: 1,
                            }}
                          >
                            +{' '}
                            {item.selectedOptions.reduce(
                              (sum, opt) =>
                                sum +
                                opt.prices
                                  .filter(p => p.defaultPrice)
                                  .map(p => p.price)
                                  .reduce((acc, price) => acc + price, 0),
                              0
                            )}
                            € Optionen
                          </Typography>
                        )}
                      </Typography>

                      {item.selectedOptions.length > 0 && (
                        <Box
                          sx={{
                            mt: 1,
                            fontSize: '0.8rem',
                            color: theme.palette.text.secondary,
                          }}
                        >
                          <Typography
                            variant='body2'
                            sx={{ fontWeight: 'bold', mb: 0.5 }}
                          >
                            Gewählte Optionen:
                          </Typography>
                          {item.selectedOptions.map(option => (
                            <Box
                              key={option.instanceId}
                              sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                mb: 0.25,
                              }}
                            >
                              <Typography variant='body2'>
                                {option.name}
                              </Typography>
                              <Typography variant='body2'>
                                +
                                {option.prices
                                  .filter(p => p.defaultPrice)
                                  .map(p => p.price)
                                  .reduce((acc, price) => acc + price, 0)}
                                €
                              </Typography>
                            </Box>
                          ))}
                        </Box>
                      )}

                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          mt: 1,
                        }}
                      >
                        <IconButton
                          size='small'
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          sx={{
                            backgroundColor: theme.palette.grey[100],
                            border: `1px solid ${theme.palette.divider}`,
                            '&:hover': {
                              backgroundColor: theme.palette.primary.main,
                              color: 'white',
                            },
                            '&:disabled': {
                              opacity: 0.5,
                            },
                          }}
                        >
                          <RemoveIcon fontSize='small' />
                        </IconButton>
                        <Typography
                          variant='body2'
                          sx={{
                            minWidth: 30,
                            textAlign: 'center',
                            fontWeight: 500,
                          }}
                        >
                          {item.quantity}
                        </Typography>
                        <IconButton
                          size='small'
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          sx={{
                            backgroundColor: theme.palette.grey[100],
                            border: `1px solid ${theme.palette.divider}`,
                            '&:hover': {
                              backgroundColor: theme.palette.primary.main,
                              color: 'white',
                            },
                          }}
                        >
                          <AddIcon fontSize='small' />
                        </IconButton>
                      </Box>
                    </Box>
                    <IconButton
                      onClick={() => removeFromCart(item.id)}
                      sx={{
                        color: theme.palette.secondary.main,
                        '&:hover': {
                          backgroundColor: '#ffe6e8',
                        },
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </Card>
              ))}
            </Box>

            {/* Submit Section */}
            <Box sx={{ mt: 'auto' }}>
              <Typography
                variant='body1'
                sx={{
                  textAlign: 'center',
                  mb: 2,
                  fontSize: '1.1rem',
                  color: theme.palette.text.primary,
                }}
              >
                Gesamt: {getTotalItems()} Artikel
              </Typography>
              <Button
                component={Link}
                to='/cart'
                onClick={() => onClose()}
                variant='contained'
                fullWidth
                size='large'
                startIcon={<ShoppingCartIcon />}
                sx={{
                  fontSize: '1.1rem',
                  py: 1.5,
                }}
              >
                Zum Warenkorb
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Drawer>
  );
};
