import { Box, Button, Container, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { eventlyTheme } from '../theme';

interface HeroSectionProps {
  imageUrl: string;
  title: string;
  subtitle?: string;
  action?: {
    label: string;
    link: string;
  };
}

/**
 * HeroSection component for displaying a hero section with an image, title, subtitle, and action button.
 * Uses evently Styleguide: Pink-Orange-Verlauf background with white text
 * @param param0 - Props containing the hero section information.
 * @returns JSX.Element
 */
const HeroSection = ({
  imageUrl,
  title,
  subtitle,
  action,
}: HeroSectionProps) => {
  return (
    <Box
      sx={{
        position: 'relative',
        backgroundImage: `url(${imageUrl})`,
        fetchPriority: 'high',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        py: { xs: 6, sm: 8, md: 12 },
        textAlign: 'center',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            'linear-gradient(135deg, rgba(193, 24, 92, 0.7) 0%, rgba(230, 126, 34, 0.8) 100%)',
          zIndex: 1,
        },
      }}
    >
      <Container sx={{ position: 'relative', zIndex: 2 }}>
        <Typography
          variant='h1'
          component='h1'
          sx={{
            ...eventlyTheme.combinations.heroSection.title, // evently Hero Title Style
            fontFamily: '"Poppins", sans-serif',
            mb: 3,
            fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' },
            lineHeight: 1.2,
          }}
        >
          {title}
        </Typography>

        {subtitle && (
          <Typography
            variant='h2'
            sx={{
              ...eventlyTheme.combinations.heroSection.subtitle, // evently Hero Subtitle Style
              fontFamily: '"Poppins", sans-serif',
              opacity: 0.95,
              mb: 4,
              maxWidth: 600,
              mx: 'auto',
              fontSize: { xs: '1.1rem', sm: '1.2rem', md: '1.4rem' },
            }}
          >
            {subtitle}
          </Typography>
        )}
        {action && (
          <Button
            variant='contained'
            component={Link}
            to={action.link}
            size='large'
            sx={{
              ...eventlyTheme.buttons.callToAction, // evently Call-to-Action Button
              fontFamily: '"Poppins", sans-serif',
              fontSize: { xs: '1rem', sm: '1.2rem' },
              py: { xs: 1, sm: 1.5 },
              px: { xs: 2, sm: 3 },
            }}
          >
            {action.label}
          </Button>
        )}
      </Container>
    </Box>
  );
};

export default HeroSection;
