import {
    ArrowBackIos as ArrowBackIcon,
    ArrowForwardIos as ArrowForwardIcon,
    Close as CloseIcon,
    ZoomIn as ZoomInIcon,
} from '@mui/icons-material';
import {
    Box,
    Card,
    CardMedia,
    Chip,
    Container,
    Fade,
    IconButton,
    Modal,
    Stack,
    Typography,
    useMediaQuery,
    useTheme,
} from '@mui/material';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getGalleryImages, getHeroImage } from '../assets/images/imageUtils';
import HeroSection from '../components/HeroSection';

// Beispiel-Galeriedaten (ersetzt durch lokale Bilder)
const galleryData = getGalleryImages();

const categories = ['Alle', ...Array.from(new Set(galleryData.map(item => item.category)))];

export const GalleryPage: React.FC = () => {
    const [selectedImage, setSelectedImage] = useState<number | null>(null);
    const [selectedCategory, setSelectedCategory] = useState('Alle');
    const theme = useTheme();
    const { t } = useTranslation();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const filteredImages = selectedCategory === 'Alle'
        ? galleryData
        : galleryData.filter(item => item.category === selectedCategory);

    const handleImageClick = (imageId: number) => {
        setSelectedImage(imageId);
    };

    const handleCloseModal = () => {
        setSelectedImage(null);
    };

    const handlePrevImage = () => {
        if (selectedImage === null) return;
        const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
        const prevIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1;
        setSelectedImage(filteredImages[prevIndex].id);
    };

    const handleNextImage = () => {
        if (selectedImage === null) return;
        const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
        const nextIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0;
        setSelectedImage(filteredImages[nextIndex].id);
    };

    const selectedImageData = selectedImage ? galleryData.find(img => img.id === selectedImage) : null;

    return (
        <Box>
            {/* Hero Section */}
            <HeroSection imageUrl={getHeroImage('gallery')} title={t('galleryPage.hero.title')} subtitle={t('galleryPage.hero.subtitle')} />

            {/* Content Section */}
            <Box
                sx={{
                    py: { xs: 4, sm: 6, md: 8 },
                    backgroundColor: theme.palette.background.default,
                }}
            >
                <Container maxWidth="xl">
                    {/* Filter Chips */}
                    <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center' }}>
                        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                            {categories.map((category) => (
                                <Chip
                                    key={category}
                                    label={category}
                                    onClick={() => setSelectedCategory(category)}
                                    variant={selectedCategory === category ? 'filled' : 'outlined'}
                                    color={selectedCategory === category ? 'primary' : 'default'}
                                    sx={{
                                        '&:hover': {
                                            transform: 'translateY(-2px)',
                                            boxShadow: theme.shadows[4],
                                        },
                                        transition: 'all 0.2s ease-in-out',
                                    }}
                                />
                            ))}
                        </Stack>
                    </Box>

                    {/* Gallery Grid */}
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: '1fr',
                                sm: 'repeat(2, 1fr)',
                                md: 'repeat(3, 1fr)',
                                lg: 'repeat(4, 1fr)',
                            },
                            gap: 3,
                        }}
                    >
                        {filteredImages.map((image) => (
                            <Card
                                key={image.id}
                                sx={{
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease-in-out',
                                    '&:hover': {
                                        transform: 'translateY(-8px)',
                                        boxShadow: theme.shadows[12],
                                        '& .image-overlay': {
                                            opacity: 1,
                                        },
                                        '& .card-media': {
                                            transform: 'scale(1.05)',
                                        },
                                    },
                                    overflow: 'hidden',
                                    position: 'relative',
                                }}
                                onClick={() => handleImageClick(image.id)}
                            >
                                <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                                    <CardMedia
                                        component="img"
                                        loading='lazy'
                                        height="250"
                                        image={image.src}
                                        alt={image.title}
                                        className="card-media"
                                        sx={{
                                            transition: 'transform 0.3s ease-in-out',
                                        }}
                                    />
                                    <Box
                                        className="image-overlay"
                                        sx={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            right: 0,
                                            bottom: 0,
                                            background: 'linear-gradient(45deg, rgba(230, 126, 34, 0.8), rgba(193, 24, 92, 0.8))',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            opacity: 0,
                                            transition: 'opacity 0.3s ease-in-out',
                                        }}
                                    >
                                        <ZoomInIcon sx={{ fontSize: 48, color: 'white' }} />
                                    </Box>
                                </Box>
                                <Box sx={{ p: 2 }}>
                                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                                        {image.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {image.description}
                                    </Typography>
                                    <Chip
                                        label={image.category}
                                        size="small"
                                        sx={{ mt: 1 }}
                                        color="primary"
                                        variant="outlined"
                                    />
                                </Box>
                            </Card>
                        ))}
                    </Box>

                    {/* Modal for full-size image */}
                    <Modal
                        open={selectedImage !== null}
                        onClose={handleCloseModal}
                        closeAfterTransition
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            p: 2,
                        }}
                    >
                        <Fade in={selectedImage !== null}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    maxWidth: '90vw',
                                    maxHeight: '90vh',
                                    outline: 'none',
                                }}
                            >
                                {selectedImageData && (
                                    <>
                                        <Box
                                            component="img"
                                            loading='lazy'
                                            src={selectedImageData.src}
                                            alt={selectedImageData.title}
                                            sx={{
                                                maxWidth: '100%',
                                                maxHeight: '80vh',
                                                objectFit: 'contain',
                                                borderRadius: 2,
                                                boxShadow: theme.shadows[24],
                                            }}
                                        />

                                        {/* Image Info */}
                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                bottom: 0,
                                                left: 0,
                                                right: 0,
                                                background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                                                p: 3,
                                                borderBottomLeftRadius: 8,
                                                borderBottomRightRadius: 8,
                                            }}
                                        >
                                            <Typography variant="h5" sx={{ color: 'white', fontWeight: 600, mb: 1 }}>
                                                {selectedImageData.title}
                                            </Typography>
                                            <Typography variant="body1" sx={{ color: 'white', opacity: 0.9 }}>
                                                {selectedImageData.description}
                                            </Typography>
                                        </Box>

                                        {/* Close Button */}
                                        <IconButton
                                            onClick={handleCloseModal}
                                            sx={{
                                                position: 'absolute',
                                                top: 16,
                                                right: 16,
                                                color: 'white',
                                                backgroundColor: 'rgba(0,0,0,0.5)',
                                                '&:hover': {
                                                    backgroundColor: 'rgba(0,0,0,0.7)',
                                                },
                                            }}
                                        >
                                            <CloseIcon />
                                        </IconButton>

                                        {/* Navigation Buttons */}
                                        {!isMobile && (
                                            <>
                                                <IconButton
                                                    onClick={handlePrevImage}
                                                    sx={{
                                                        position: 'absolute',
                                                        left: 16,
                                                        top: '50%',
                                                        transform: 'translateY(-50%)',
                                                        color: 'white',
                                                        backgroundColor: 'rgba(0,0,0,0.5)',
                                                        '&:hover': {
                                                            backgroundColor: 'rgba(0,0,0,0.7)',
                                                        },
                                                    }}
                                                >
                                                    <ArrowBackIcon />
                                                </IconButton>
                                                <IconButton
                                                    onClick={handleNextImage}
                                                    sx={{
                                                        position: 'absolute',
                                                        right: 16,
                                                        top: '50%',
                                                        transform: 'translateY(-50%)',
                                                        color: 'white',
                                                        backgroundColor: 'rgba(0,0,0,0.5)',
                                                        '&:hover': {
                                                            backgroundColor: 'rgba(0,0,0,0.7)',
                                                        },
                                                    }}
                                                >
                                                    <ArrowForwardIcon />
                                                </IconButton>
                                            </>
                                        )}
                                    </>
                                )}
                            </Box>
                        </Fade>
                    </Modal>
                </Container>
            </Box>
        </Box>
    );
};
