import LocationOnIcon from '@mui/icons-material/LocationOn';
import MailIcon from '@mui/icons-material/Mail';
import PhoneIcon from '@mui/icons-material/Phone';
import { Box, Container, Typography, useTheme } from '@mui/material';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { FooterLink } from './LinkComponent';

/**
 * Footer component for displaying the footer content.
 * @returns JSX.Element
 */
export const Footer = () => {
  const theme = useTheme();
  const { t } = useTranslation();

  /**
   * List of services offered by the company.
   */
  const services = [
    { to: '/products', label: t('footer.services.products') },
    { to: '/catering', label: t('footer.services.catering') },
    { to: '/contact', label: t('footer.services.contact') },
    { to: '/contact', label: t('footer.services.support') },
  ];

  /**
   * List of product categories offered by the company.
   */
  const categories = [
    { to: '/products/eventmoebel', label: t('footer.categories.events') },
    { to: '/products/tontechnik', label: t('footer.categories.sound') },
    { to: '/products/lichttechnik', label: t('footer.categories.light') },
    { to: '/products/gastronomie', label: t('footer.categories.gastronomy') },
  ];

  return (
    <Box
      component='footer'
      sx={{
        backgroundColor: theme.palette.text.primary,
        color: 'white',
        py: { xs: 3, sm: 4 },
        pb: 1,
        mt: 'auto',
      }}
    >
      <Container>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)',
            },
            gap: { xs: 2, sm: 3 },
            mb: 3,
          }}
        >
          {/* Company Info */}
          <ContentBlock header={t('footer.company.header')}>
            <TextContent text={t('footer.company.description')} />
          </ContentBlock>

          {/* Contact Info */}
          <ContentBlock header={t('footer.contact.header')}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <PhoneIcon
                sx={{ color: theme.palette.secondary.main, fontSize: 16 }}
              />
              <FooterLink
                key='phone'
                to='tel:+4917636304238'
                label={t('footer.contact.phone')}
              />
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <MailIcon
                sx={{ color: theme.palette.secondary.main, fontSize: 16 }}
              />
              <FooterLink
                key='email'
                to='mailto:info@event-ly.de'
                label={t('footer.contact.mail')}
              />
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <LocationOnIcon
                sx={{ color: theme.palette.secondary.main, fontSize: 16 }}
              />
              <TextContent text={t('footer.contact.country')} />
            </Box>
          </ContentBlock>

          {/* Services */}
          <ContentBlock header={t('footer.services.header')}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              {services.map(item => (
                <FooterLink key={item.label} to={item.to} label={item.label} />
              ))}
            </Box>
          </ContentBlock>

          {/* Product Categories */}
          <ContentBlock header={t('footer.categories.header')}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              {categories.map(item => (
                <FooterLink key={item.label} to={item.to} label={item.label} />
              ))}
            </Box>
          </ContentBlock>
        </Box>

        {/* Copyright */}
        <Box
          sx={{
            textAlign: 'center',
            pt: 3,
            borderTop: '1px solid #444',
            color: '#999',
            fontSize: '0.9rem',
          }}
        >
          {t('footer.copyright')}
          <FooterLink
            key='kontakt'
            to='/contact'
            label={t('footer.navigation.contact')}
          />
          {' | '}
          <FooterLink
            key='impressum'
            to='/impressum'
            label={t('footer.navigation.impressum')}
          />
        </Box>
      </Container>
    </Box>
  );
};

/**
 * ContentBlock component for displaying a block of content in the footer.
 * @param param0 - Props containing the header and children to display.
 * @returns JSX.Element
 */
const ContentBlock = ({
  header,
  children,
}: {
  header: string;
  children?: React.ReactNode;
}) => {
  const theme = useTheme();

  return (
    <Box>
      <Typography
        variant='h6'
        component='h3'
        sx={{
          color: theme.palette.primary.main,
          mb: 2,
          fontSize: '1.2rem',
        }}
      >
        {header}
      </Typography>
      {children}
    </Box>
  );
};

/**
 * TextContent component for displaying text content in the footer.
 * @param param0 - Props containing the text to display.
 * @returns JSX.Element
 */
const TextContent = ({ text }: { text: string }) => {
  return (
    <Typography
      variant='body2'
      sx={{
        color: '#b9b8b8ff',
        lineHeight: 1.6,
        mb: 1,
      }}
    >
      {text}
    </Typography>
  );
};
