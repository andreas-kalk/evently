import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import {
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { eventlyTheme } from '../theme';
import { CartButton } from './CartButton';
import { LanguageSwitcher } from './LanguageSwitcher';

export const Header: React.FC = () => {
  const location = useLocation();
  const theme = useTheme();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    { to: '/', label: t('header.navigation.home') },
    { to: '/products', label: t('header.navigation.products') },
    { to: '/catering', label: t('header.navigation.catering') },
    { to: '/gallery', label: t('header.navigation.gallery') },
    { to: '/contact', label: t('header.navigation.contact') },
    { to: '/impressum', label: t('header.navigation.impressum') },
  ];

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <AppBar
        position='sticky'
        sx={{
          backgroundColor: 'white',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
          borderBottom: `3px solid ${theme.palette.primary.main}`, // Bordeaux border
        }}
      >
        <Toolbar
          sx={{
            justifyContent: 'space-between',
            py: 1,
            px: { xs: 1, sm: 2, md: 3 },
          }}
        >
          {/* Logo - evently Styleguide: Bordeaux auf Weiß */}
          <Typography
            component={Link}
            to='/'
            variant='h5'
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              textDecoration: 'none',
              ...eventlyTheme.logo.bordeaux, // Bordeaux auf Weiß
              fontFamily: '"Poppins", sans-serif',
              fontWeight: 700, // Poppins Bold für Logo
              fontSize: { xs: '1.5rem', sm: '1.8rem' },
              minHeight: eventlyTheme.logoSpacing.minHeight, // 40px minimale Höhe
              padding: eventlyTheme.logoSpacing.protectionZone, // Schutzzone
            }}
          >
            <img
              src='/logo.png'
              alt='event-ly Logo'
              loading='lazy'
              style={{
                height: 120,
                width: 'auto',
                marginRight: 4,
              }}
            />
            {/* event-ly */}
          </Typography>

          {/* Desktop Navigation */}
          {!isMobile && (
            <Box
              component='nav'
              sx={{
                display: 'flex',
                gap: 2,
              }}
            >
              {navigationItems.map(navItem => (
                <Button
                  key={navItem.label}
                  component={Link}
                  to={navItem.to}
                  sx={{
                    color: theme.palette.text.primary,
                    textTransform: 'none',
                    fontWeight: 500,
                    px: 2,
                    py: 1,
                    borderRadius: 1,
                    '&:hover': {
                      color: theme.palette.secondary.main,
                      backgroundColor: theme.palette.grey[100],
                    },
                    ...(location.pathname === navItem.to && {
                      color: theme.palette.secondary.main,
                      backgroundColor: theme.palette.grey[100],
                    }),
                  }}
                >
                  {navItem.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Right side actions */}
          <Box
            sx={{
              display: 'flex',
              gap: 1,
              alignItems: 'center',
            }}
          >
            <CartButton />
            <LanguageSwitcher size='small' />

            {/* Mobile Menu Button */}
            {isMobile && (
              <IconButton
                edge='start'
                color='inherit'
                aria-label='menu'
                onClick={handleMobileMenuToggle}
                sx={{
                  color: theme.palette.text.primary,
                  '&:hover': {
                    backgroundColor: theme.palette.grey[100],
                  },
                }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor='right'
        open={mobileMenuOpen}
        onClose={handleMobileMenuClose}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: 280,
            backgroundColor: 'white',
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          {/* Header with Close Button */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 2,
            }}
          >
            <Typography
              variant='h6'
              sx={{ fontWeight: 'bold', color: theme.palette.secondary.main }}
            >
              Navigation
            </Typography>
            <IconButton onClick={handleMobileMenuClose}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ mb: 2 }} />

          {/* Navigation Items */}
          <List sx={{ p: 0 }}>
            {navigationItems.map(navItem => (
              <ListItem key={navItem.label} sx={{ p: 0 }}>
                <ListItemButton
                  component={Link}
                  to={navItem.to}
                  onClick={handleMobileMenuClose}
                  sx={{
                    borderRadius: 1,
                    mb: 1,
                    ...(location.pathname === navItem.to && {
                      backgroundColor: theme.palette.grey[100],
                      color: theme.palette.secondary.main,
                    }),
                    '&:hover': {
                      backgroundColor: theme.palette.grey[100],
                      color: theme.palette.secondary.main,
                    },
                  }}
                >
                  <ListItemText
                    primary={navItem.label}
                    sx={{
                      '& .MuiListItemText-primary': {
                        fontWeight:
                          location.pathname === navItem.to ? 600 : 500,
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};
