import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import InfoIcon from '@mui/icons-material/Info';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SecurityIcon from '@mui/icons-material/Security';
import SettingsIcon from '@mui/icons-material/Settings';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
    Box,
    Button,
    CircularProgress,
    Container,
    IconButton,
    Typography,
    useTheme
} from '@mui/material';
import { Fragment, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import FeatureCard from '../components/FeatureCard';
import { ImageCarousel } from '../components/ImageCarousel';
import { ProductOptionsModal } from '../components/ProductOptionsModal';
import { useCart } from '../contexts/CartContext';
import { useProduct } from '../hooks/useProducts';
import type { Product } from '../types';

export const ProductDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { product, loading } = useProduct({ search: id });
    const { addToCart } = useCart();
    const [isOptionsModalOpen, setIsOptionsModalOpen] = useState(false);
    const theme = useTheme();
    const { t } = useTranslation();

    const generalNotes = product?.notes.filter(n => n.type.toLocaleUpperCase() === 'GENERAL') || [];
    generalNotes.sort((a, b) => a.index - b.index);
    const rentalNotes = product?.notes.filter(n => n.type.toLocaleUpperCase() === 'HINT') || [];
    rentalNotes.sort((a, b) => a.index - b.index);
    const deliveryNotes = product?.notes.filter(n => n.type.toLocaleUpperCase() === 'DELIVERY') || [];
    deliveryNotes.sort((a, b) => a.index - b.index);
    const securityNotes = product?.notes.filter(n => n.type.toLocaleUpperCase() === 'SECURITY') || [];
    securityNotes.sort((a, b) => a.index - b.index);

    if (loading) {
        return (
            <Fragment>
                <Metadata product={{} as Product} />
                <Box>
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            height: 200,
                            gap: 2
                        }}
                    >
                        <CircularProgress />
                        <Typography variant="h6" color="text.secondary">
                            {t('productDetailPage.loading')}
                        </Typography>
                    </Box>
                </Box>
            </Fragment>
        );
    }

    if (!product) {
        return (
            <Fragment>
                <Metadata product={{} as Product} />
                <Container>
                    <Typography variant="h4" sx={{ mt: 4, textAlign: 'center' }}>
                        {t('productDetailPage.notFound')}
                    </Typography>
                    <Button
                        startIcon={<ArrowBackIcon />}
                        onClick={() => navigate('/')}
                        sx={{ mt: 2, display: 'block', mx: 'auto' }}
                    >
                        {t('productDetailPage.notFoundCta')}
                    </Button>
                </Container>
            </Fragment>
        );
    }

    const handleAddToCart = () => {
        if (product.options && product.options.length > 0) {
            setIsOptionsModalOpen(true);
        } else {
            addToCart(product, 1, []);
        }
    };

    const handleAddToCartWithOptions = (product: any, quantity: number, selectedOptions: any[]) => {
        addToCart(product, quantity, selectedOptions);
    };

    const cardStyles = {
        background: `linear-gradient(180deg, rgba(255,255,255,.02), transparent 50%), ${theme.palette.background.paper}`,
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 2,
    };

    const noteStyles = {
        display: 'grid',
        gridTemplateColumns: '28px 1fr',
        gap: 1.5,
        alignItems: 'start',
        ...cardStyles,
        borderStyle: 'dashed',
        p: 2.5,
        mt: 2.5,
    };

    const dotStyles = {
        width: 8,
        height: 8,
        borderRadius: '50%',
        backgroundColor: theme.palette.secondary.main,
        mt: 0.8,
        flexShrink: 0,
    };

    return (
        <Fragment>
            <Metadata product={product} />
            <Box>
                <Container sx={{ pt: { xs: 2, sm: 3 } }}>
                    {/* Back Button */}
                    <Box sx={{ mb: 2 }}>
                        <IconButton
                            onClick={() => navigate('/products')}
                            sx={{
                                color: theme.palette.primary.main,
                                '&:hover': {
                                    backgroundColor: theme.palette.primary.main + '10',
                                },
                            }}
                        >
                            <ArrowBackIcon />
                        </IconButton>
                    </Box>

                    {/* Hero Title */}
                    <Typography
                        variant="h1"
                        sx={{
                            fontSize: { xs: '1.8rem', sm: '2.5rem', md: '3rem' },
                            lineHeight: 1.1,
                            fontWeight: 700,
                            mb: 1.5,
                            maxWidth: '100%',
                        }}
                        dangerouslySetInnerHTML={{ __html: product.name }}
                    >
                    </Typography>

                    {/* Lead Text */}
                    <Typography
                        variant="body1"
                        sx={{
                            fontSize: '1.1rem',
                            color: theme.palette.text.secondary,
                            maxWidth: '60ch',
                            lineHeight: 1.6,
                            mb: 3,
                        }}
                    >
                        {product.shortText}
                    </Typography>

                    {/* CTA Buttons */}
                    <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 4 }}>
                        <Button
                            variant="contained"
                            size="large"
                            onClick={handleAddToCart}
                            disabled={!product.available}
                            startIcon={<ShoppingCartIcon />}
                            sx={{
                                background: theme.palette.secondary.main,
                                color: theme.palette.background.default,
                                fontWeight: 600,
                                px: 2.5,
                                py: 1.2,
                                borderRadius: '999px',
                                textTransform: 'none',
                                boxShadow: `0 10px 30px -12px ${theme.palette.secondary.main}40`,
                                '&:hover': {
                                    transform: 'translateY(-1px)',
                                    background: theme.palette.secondary.dark,
                                },
                            }}
                        >
                            {product.available ? t('productDetailPage.available.inStock') : t('productDetailPage.available.outOfStock')}
                        </Button>
                        <Button
                            variant="outlined"
                            size="large"
                            href="#preise"
                            sx={{
                                background: 'transparent',
                                borderColor: theme.palette.divider,
                                color: theme.palette.text.primary,
                                fontWeight: 600,
                                px: 2.5,
                                py: 1.2,
                                borderRadius: '999px',
                                textTransform: 'none',
                                '&:hover': {
                                    transform: 'translateY(-1px)',
                                },
                            }}
                        >
                            {t('productDetailPage.prices')}
                        </Button>
                    </Box>
                </Container>

                {/* Main Content */}
                <Container sx={{ pb: 6 }}>
                    {/* Hero Section with Image Carousel */}
                    <Box sx={{
                        display: 'grid',
                        gap: 4,
                        alignItems: 'start',
                        py: { xs: 2, md: 4 },
                    }}>
                        {/* Image Carousel */}
                        <Box>
                            <ImageCarousel
                                images={product.galleryImages && product.galleryImages.length > 0 ? product.galleryImages.map(img => img.imageName) : [product.imageName]}
                                productName={product.name}
                            />
                        </Box>
                    </Box>

                    {/* Features Grid */}
                    {generalNotes && generalNotes.length > 0 &&
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: '1fr',
                                    sm: 'repeat(2, 1fr)',
                                    md: 'repeat(3, 1fr)'
                                },
                                gap: { xs: 2, sm: 3 },
                            }}
                        >
                            {generalNotes.map((note) => (
                                <FeatureCard title={note.title} description={note.note} key={note.id} />
                            ))}
                        </Box>
                    }

                    {/* Detailed Description */}
                    {product.description && (
                        <Box sx={{ ...cardStyles, p: 3, mt: 4 }}>
                            <Box
                                sx={{
                                    '& h1, & h2, & h3, & h4, & h5, & h6': {
                                        color: theme.palette.text.primary,
                                        marginTop: theme.spacing(2),
                                        marginBottom: theme.spacing(1),
                                        fontWeight: 600,
                                    },
                                    '& p': {
                                        marginBottom: theme.spacing(1),
                                        lineHeight: 1.6,
                                    },
                                    '& ul, & ol': {
                                        marginLeft: theme.spacing(2),
                                        marginBottom: theme.spacing(1),
                                    },
                                    '& li': {
                                        marginBottom: theme.spacing(0.5),
                                    },
                                    '& strong': {
                                        fontWeight: 600,
                                    },
                                    '& em': {
                                        fontStyle: 'italic',
                                    },
                                }}
                                dangerouslySetInnerHTML={{ __html: product.description }}
                            />
                        </Box>
                    )}

                    {/* Pricing Section */}
                    <Box id="preise" sx={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        gap: 2,
                        mt: 4,
                    }}>
                        {product && product.prices.sort((a, b) => a.defaultPrice ? -1 : b.defaultPrice ? 1 : 0).map(price => (
                            <Box key={price.id} sx={{
                                ...cardStyles,
                                p: 2.5,
                            }}>
                                <Typography variant="h6" sx={{ mt: 0, mb: 1 }}>
                                    {price.priceType.name}
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                                    <Typography variant="h3" sx={{ fontWeight: 700 }}>
                                        {price.price} €
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                                        {price.priceType.label}
                                    </Typography>
                                </Box>
                            </Box>
                        )
                        )}

                        {product.options && product.options.length > 0 && (
                            <Box sx={{ ...cardStyles, p: 2.5 }}>
                                <Typography variant="h6" sx={{ mt: 0, mb: 1 }}>
                                    Optionen verfügbar
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {t('productDetailPage.options.label', { count: product.options.length })}
                                </Typography>
                            </Box>
                        )}
                    </Box>

                    {/* Additional Options */}
                    {product && product.options && product.options.length > 0 && (
                        <Box sx={noteStyles}>
                            <SettingsIcon sx={{ width: 22, height: 22, color: theme.palette.text.secondary }} />
                            <Box>
                                <Typography variant="h6" sx={{ mt: 0.1, mb: 0.25 }}>
                                    {t('productDetailPage.options.title')}
                                </Typography>
                                <Box component="ul" sx={{ m: 0.25, p: 0, listStyle: 'none' }}>
                                    {product.options.sort((a, b) => a.name.localeCompare(b.name)).map((option) => (
                                        <Box key={option.id} component="li" sx={{
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            gap: 1.25,
                                            py: 0.35
                                        }}>
                                            <Box sx={dotStyles} />
                                            <Box>
                                                <Typography component="strong" sx={{ fontWeight: 600 }}>
                                                    {option.name} (+{option.prices.filter(p => p.defaultPrice).map(p => p.price)}€)
                                                </Typography>
                                                {' – '}
                                                <Typography component="span">
                                                    {option.description}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    ))}
                                </Box>
                            </Box>
                        </Box>
                    )}

                    {/* Rental Notes */}
                    {rentalNotes && rentalNotes.length > 0 &&
                        <Box sx={noteStyles}>
                            <InfoIcon sx={{ width: 22, height: 22, color: theme.palette.text.secondary }} />
                            <Box>
                                <Typography variant="h6" sx={{ mt: 0.1, mb: 0.25 }}>
                                    {t('productDetailPage.rentalNotesTitle')}
                                </Typography>
                                <Box component="ul" sx={{ m: 0.25, p: 0, listStyle: 'none' }}>
                                    {rentalNotes.map((note) => (
                                        <Box key={note.id} id={note.id} component="li" sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25, py: 0.35 }}>
                                            <Box sx={dotStyles} />
                                            <Typography>{note.note}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            </Box>
                        </Box>
                    }

                    {/* Delivery & Pickup */}
                    {deliveryNotes && deliveryNotes.length > 0 &&
                        <Box sx={noteStyles}>
                            <LocalShippingIcon sx={{ width: 22, height: 22, color: theme.palette.text.secondary }} />
                            <Box>
                                <Typography variant="h6" sx={{ mt: 0.1, mb: 0.25 }}>
                                    {t('productDetailPage.deliveryNotesTitle')}
                                </Typography>
                                <Box component="ul" sx={{ m: 0.25, p: 0, listStyle: 'none' }}>
                                    {deliveryNotes.map((note) => (
                                        <Box key={note.id} id={note.id} component="li" sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25, py: 0.35 }}>
                                            <Box sx={dotStyles} />
                                            <Typography>{note.note}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            </Box>
                        </Box>
                    }

                    {/* Security Deposit */}
                    {securityNotes && securityNotes.length > 0 &&
                        <Box sx={noteStyles}>
                            <SecurityIcon sx={{ width: 22, height: 22, color: theme.palette.text.secondary }} />
                            <Box>
                                <Typography variant="h6" sx={{ mt: 0.1, mb: 0.25 }}>
                                    {t('productDetailPage.securityNotesTitle')}
                                </Typography>
                                <Box component="ul" sx={{ m: 0.25, p: 0, listStyle: 'none' }}>
                                    {securityNotes.map((note) => (
                                        <Box key={note.id} id={note.id} component="li" sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25, py: 0.35 }}>
                                            <Box sx={dotStyles} />
                                            <Typography>{note.note}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            </Box>
                        </Box>
                    }
                </Container>
            </Box>

            <ProductOptionsModal
                isOpen={isOptionsModalOpen}
                product={product}
                onClose={() => setIsOptionsModalOpen(false)}
                onAddToCart={handleAddToCartWithOptions}
            />
        </Fragment >
    );
};

const Metadata = ({ product }: { product: Product }) => {
    return (
        product.metadata &&
        <Helmet>
            <title>{product.metadata.title}</title>
            <meta name="description" content={product.metadata.description} />
            <meta name="url" content={product.metadata.url} />
            <meta name="image" content={product.metadata.imageUrl} />
            <meta name="keywords" content={product.metadata.keywords} />

            <meta property="og:title" content={product.metadata.title} />
            <meta property="og:description" content={product.metadata.description} />
            <meta property="og:url" content={product.metadata.url} />
            <meta property="og:image" content={product.metadata.imageUrl} />
        </Helmet>
    )
}