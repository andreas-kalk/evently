import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Box, IconButton, useTheme } from '@mui/material';
import React, { useState } from 'react';
import { getFallbackImage } from '../assets/images/imageUtils';

const apiUrl = import.meta.env.VITE_API_URL;

interface ImageCarouselProps {
    images: string[];
    productName: string;
}

/**
 * ImageCarousel component for displaying a carousel of product images.
 * @param param0 - Props containing the images and product name.
 * @returns JSX.Element
 */
export const ImageCarousel: React.FC<ImageCarouselProps> = ({ images, productName }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const theme = useTheme();

    if (!images || images.length === 0) {
        return (
            <Box
                sx={{
                    width: '100%',
                    height: { xs: 250, sm: 350, md: 400 },
                    backgroundColor: theme.palette.grey[100],
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: theme.palette.text.secondary,
                }}
            >
                Keine Bilder verfügbar
            </Box>
        );
    }

    const nextImage = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    }

    const prevImage = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    }

    return (
        <Box sx={{ position: 'relative', width: '100%' }}>
            {/* Main Image */}
            <Box
                sx={{
                    position: 'relative',
                    width: '100%',
                    height: { xs: 250, sm: 350, md: 400 },
                    borderRadius: 2,
                    overflow: 'hidden',
                    boxShadow: theme.shadows[1],
                    display: 'flex',
                    justifyContent: 'center'
                }}
            >
                <Box
                    component="img"
                    loading='lazy'
                    src={`${apiUrl}/products/media/${images[currentIndex]}`}
                    alt={`${productName} - Bild ${currentIndex + 1}`}
                    onError={(e: any) => {
                        e.currentTarget.src = getFallbackImage('noImage');
                    }}
                    sx={{
                        width: 'auto',
                        height: '100%',
                        objectFit: 'fill',
                        transition: 'opacity 0.3s ease',
                        backgroundColor: '#0f1234',
                    }}
                />

                {/* Navigation Arrows */}
                {images.length > 1 && (
                    <>
                        <IconButton
                            onClick={prevImage}
                            sx={{
                                position: 'absolute',
                                left: 8,
                                top: '50%',
                                transform: 'translateY(-50%)',
                                backgroundColor: 'rgba(0,0,0,0.5)',
                                color: 'white',
                                width: 40,
                                height: 40,
                                '&:hover': {
                                    backgroundColor: 'rgba(0,0,0,0.7)',
                                },
                                transition: 'all 0.2s ease',
                            }}
                        >
                            <ArrowBackIosIcon sx={{ fontSize: 18 }} />
                        </IconButton>

                        <IconButton
                            onClick={nextImage}
                            sx={{
                                position: 'absolute',
                                right: 8,
                                top: '50%',
                                transform: 'translateY(-50%)',
                                backgroundColor: 'rgba(0,0,0,0.5)',
                                color: 'white',
                                width: 40,
                                height: 40,
                                '&:hover': {
                                    backgroundColor: 'rgba(0,0,0,0.7)',
                                },
                                transition: 'all 0.2s ease',
                            }}
                        >
                            <ArrowForwardIosIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                    </>
                )}

                {/* Image Counter */}
                {images.length > 1 && (
                    <Box
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                            backgroundColor: 'rgba(0,0,0,0.6)',
                            color: 'white',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '999px',
                            fontSize: '0.8rem',
                            fontWeight: 500,
                        }}
                    >
                        {currentIndex + 1} / {images.length}
                    </Box>
                )}
            </Box>
        </Box>
    );
};
