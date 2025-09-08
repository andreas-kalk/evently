import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GroupsIcon from '@mui/icons-material/Groups';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PhoneIcon from '@mui/icons-material/Phone';
import ScheduleIcon from '@mui/icons-material/Schedule';
import SecurityIcon from '@mui/icons-material/Security';
import {
    Box,
    Button,
    Card,
    CardContent,
    Container,
    Link,
    Typography,
    useTheme,
} from '@mui/material';
import React, { Fragment } from 'react';
import { Helmet } from 'react-helmet';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import { getHeroImage } from '../assets/images/imageUtils';
import FeatureCard from '../components/FeatureCard';
import HeroSection from '../components/HeroSection';
import { SeoConfig } from '../SeoConfig';

export const LandingPage: React.FC = () => {
    const theme = useTheme();
    const { t } = useTranslation();

    return (
        <Fragment>
            <Helmet>
                <title>{SeoConfig.home.title}</title>
                <meta name="description" content={SeoConfig.home.description} />
                <meta name="url" content={SeoConfig.home.url} />
                <meta name="image" content={SeoConfig.home.image} />
                <meta name="keywords" content={SeoConfig.home.keywords} />

                <meta property="og:title" content={SeoConfig.home.title} />
                <meta property="og:description" content={SeoConfig.home.description} />
                <meta property="og:url" content={SeoConfig.home.url} />
                <meta property="og:image" content={SeoConfig.home.image} />
            </Helmet>
            <Box>
                {/* Hero Section */}
                <HeroSection
                    imageUrl={getHeroImage('landing')}
                    title={t('landingPage.hero.title')}
                    subtitle={t('landingPage.hero.subtitle')}
                    action={{ label: t('landingPage.hero.cta'), link: "/products" }}
                />

                {/* Features Section */}
                <Box
                    sx={{
                        py: { xs: 4, sm: 6, md: 8 },
                        backgroundColor: theme.palette.background.default,
                    }}
                >
                    <Container>
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: '1fr',
                                    sm: 'repeat(2, 1fr)',
                                    md: 'repeat(4, 1fr)'
                                },
                                gap: { xs: 2, sm: 3 },
                            }}
                        >
                            <FeatureCard
                                title={t('landingPage.features.flexibility.title')}
                                description={t('landingPage.features.flexibility.description')}
                                icon={{ element: <CheckCircleIcon /> }}
                            />

                            <FeatureCard
                                title={t('landingPage.features.allInclusive.title')}
                                description={t('landingPage.features.allInclusive.description')}
                                icon={{ element: <GroupsIcon /> }}
                            />

                            <FeatureCard
                                title={t('landingPage.features.highQuality.title')}
                                description={t('landingPage.features.highQuality.description')}
                                icon={{ element: <EmojiEventsIcon /> }}
                            />

                            <FeatureCard
                                title={t('landingPage.features.fairPrices.title')}
                                description={t('landingPage.features.fairPrices.description')}
                                icon={{ element: <CheckCircleIcon /> }}
                            />
                        </Box>
                    </Container>
                </Box>

                {/* Services Section */}
                <Box
                    sx={{
                        py: { xs: 4, sm: 6, md: 8 },
                        backgroundColor: 'white',
                    }}
                >
                    <Container>
                        <Typography
                            variant="h2"
                            component="h2"
                            sx={{
                                textAlign: 'center',
                                mb: { xs: 4, sm: 6 },
                                color: theme.palette.text.primary,
                            }}
                        >
                            {t('landingPage.services.title')}
                        </Typography>
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: '1fr',
                                    sm: 'repeat(2, 1fr)',
                                    lg: 'repeat(4, 1fr)'
                                },
                                gap: { xs: 2, sm: 3 },
                                mb: { xs: 4, sm: 6 },
                            }}
                        >
                            <Card sx={{ textAlign: 'center', p: 2 }}>
                                <CardContent>
                                    <GroupsIcon
                                        sx={{
                                            fontSize: 64,
                                            color: theme.palette.secondary.main,
                                            mb: 2
                                        }}
                                    />
                                    <Typography variant="h6" component="h3" sx={{ mb: 1, fontWeight: 600 }}>
                                        {t('landingPage.services.consultation.title')}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                                        {t('landingPage.services.consultation.description')}
                                    </Typography>
                                </CardContent>
                            </Card>

                            <Card sx={{ textAlign: 'center', p: 2 }}>
                                <CardContent>
                                    <CheckCircleIcon
                                        sx={{
                                            fontSize: 64,
                                            color: theme.palette.secondary.main,
                                            mb: 2
                                        }}
                                    />
                                    <Typography variant="h6" component="h3" sx={{ mb: 1, fontWeight: 600 }}>
                                        {t('landingPage.services.booking.title')}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                                        {t('landingPage.services.booking.description')}
                                    </Typography>
                                </CardContent>
                            </Card>

                            <Card sx={{ textAlign: 'center', p: 2 }}>
                                <CardContent>
                                    <LocalShippingIcon
                                        sx={{
                                            fontSize: 64,
                                            color: theme.palette.secondary.main,
                                            mb: 2
                                        }}
                                    />
                                    <Typography variant="h6" component="h3" sx={{ mb: 1, fontWeight: 600 }}>
                                        {t('landingPage.services.delivery.title')}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                                        {t('landingPage.services.delivery.description')}
                                    </Typography>
                                </CardContent>
                            </Card>

                            <Card sx={{ textAlign: 'center', p: 2 }}>
                                <CardContent>
                                    <ScheduleIcon
                                        sx={{
                                            fontSize: 64,
                                            color: theme.palette.secondary.main,
                                            mb: 2
                                        }}
                                    />
                                    <Typography variant="h6" component="h3" sx={{ mb: 1, fontWeight: 600 }}>
                                        {t('landingPage.services.pickup.title')}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                                        {t('landingPage.services.pickup.description')}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Box>

                        <Typography
                            variant="h2"
                            component="h2"
                            sx={{
                                textAlign: 'center',
                                mb: { xs: 4, sm: 6 },
                                mt: { xs: 4, sm: 6 },
                                color: theme.palette.text.primary,
                            }}
                        >
                            {t('landingPage.advantages.title')}
                        </Typography>
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: '1fr',
                                    sm: 'repeat(2, 1fr)',
                                    md: 'repeat(4, 1fr)'
                                },
                                gap: { xs: 2, sm: 3 },
                            }}
                        >
                            <Card sx={{ textAlign: 'center', p: 2 }}>
                                <CardContent>
                                    <EmojiEventsIcon
                                        sx={{
                                            fontSize: 48,
                                            color: theme.palette.primary.main,
                                            mb: 2
                                        }}
                                    />
                                    <Typography
                                        variant="h6"
                                        component="h4"
                                        sx={{
                                            fontWeight: 600,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px',
                                            mb: 1,
                                        }}
                                    >
                                        {t('landingPage.advantages.quality.title')}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                                        {t('landingPage.advantages.quality.description')}
                                    </Typography>
                                </CardContent>
                            </Card>

                            <Card sx={{ textAlign: 'center', p: 2 }}>
                                <CardContent>
                                    <LocalShippingIcon
                                        sx={{
                                            fontSize: 48,
                                            color: theme.palette.primary.main,
                                            mb: 2
                                        }}
                                    />
                                    <Typography
                                        variant="h6"
                                        component="h4"
                                        sx={{
                                            fontWeight: 600,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px',
                                            mb: 1,
                                        }}
                                    >
                                        {t('landingPage.advantages.fastDelivery.title')}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                                        {t('landingPage.advantages.fastDelivery.description')}
                                    </Typography>
                                </CardContent>
                            </Card>

                            <Card sx={{ textAlign: 'center', p: 2 }}>
                                <CardContent>
                                    <SecurityIcon
                                        sx={{
                                            fontSize: 48,
                                            color: theme.palette.primary.main,
                                            mb: 2
                                        }}
                                    />
                                    <Typography
                                        variant="h6"
                                        component="h4"
                                        sx={{
                                            fontWeight: 600,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px',
                                            mb: 1,
                                        }}
                                    >
                                        {t('landingPage.advantages.fullService.title')}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                                        {t('landingPage.advantages.fullService.description')}
                                    </Typography>
                                </CardContent>
                            </Card>

                            <Card sx={{ textAlign: 'center', p: 2 }}>
                                <CardContent>
                                    <CheckCircleIcon
                                        sx={{
                                            fontSize: 48,
                                            color: theme.palette.primary.main,
                                            mb: 2
                                        }}
                                    />
                                    <Typography
                                        variant="h6"
                                        component="h4"
                                        sx={{
                                            fontWeight: 600,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px',
                                            mb: 1,
                                        }}
                                    >
                                        {t('landingPage.advantages.flexibility.title')}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                                        {t('landingPage.advantages.flexibility.description')}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Box>
                    </Container>
                </Box>

                {/* Contact Section */}
                <Box
                    sx={{
                        py: { xs: 4, sm: 6, md: 8 },
                        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                        color: 'white',
                    }}
                >
                    <Container>
                        <Typography
                            variant="h2"
                            component="h2"
                            sx={{
                                textAlign: 'center',
                                mb: { xs: 2, sm: 3 },
                                color: 'white',
                            }}
                        >
                            {t('landingPage.contact.title')}
                        </Typography>
                        <Box sx={{ textAlign: 'center', mb: 3 }}>
                            <Link
                                href={`tel:${t('landingPage.contact.phone')}`}
                                sx={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 1,
                                    color: 'white',
                                    textDecoration: 'none',
                                    fontSize: '1.5rem',
                                    fontWeight: 600,
                                    '&:hover': {
                                        textDecoration: 'underline',
                                    }
                                }}
                            >
                                <PhoneIcon sx={{ fontSize: 24 }} />
                                {t('landingPage.contact.phone')}
                            </Link>
                        </Box>
                        <Typography
                            variant="body1"
                            sx={{
                                textAlign: 'center',
                                mb: { xs: 3, sm: 4 },
                                color: 'rgba(255, 255, 255, 0.9)',
                            }}
                        >
                            {t('landingPage.contact.description')}
                        </Typography>
                        <Box sx={{ textAlign: 'center' }}>
                            <Button
                                component={RouterLink}
                                to={"/contact"}
                                variant="contained"
                                size="large"
                                sx={{
                                    px: 4,
                                    py: 1.5,
                                    backgroundColor: 'white',
                                    color: '#FFF',
                                    '&:hover': {
                                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                    },
                                    fontWeight: 600,
                                    fontSize: '1.1rem',
                                }}
                            >
                                {t('landingPage.contact.cta')}
                            </Button>
                        </Box>
                    </Container>
                </Box>
            </Box>
        </Fragment>
    );
};
