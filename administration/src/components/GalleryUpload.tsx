import {
    Add as AddIcon,
    Delete as DeleteIcon,
    DragIndicator as DragIcon,
    Image as ImageIcon
} from '@mui/icons-material';
import {
    Box,
    Button,
    Card,
    CardMedia,
    CircularProgress,
    Grid,
    IconButton,
    Paper,
    Typography,
    styled
} from '@mui/material';
import { useCallback, useState } from 'react';
import { ProductImage } from '../types';

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
});

interface GalleryUploadProps {
    images: ProductImage[];
    onChange: (images: ProductImage[]) => void;
    uploadEndpoint?: string;
    maxImages?: number;
    maxSizeMB?: number;
    acceptedTypes?: string[];
}

export const GalleryUpload: React.FC<GalleryUploadProps> = ({
    images,
    onChange,
    uploadEndpoint = 'http://localhost:8080/products/media/upload',
    maxImages = 10,
    maxSizeMB = 5,
    acceptedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
}) => {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [dragActive, setDragActive] = useState(false);

    const validateFile = (file: File): string | null => {
        if (!acceptedTypes.includes(file.type)) {
            return `Dateityp nicht unterstützt. Erlaubt: ${acceptedTypes.join(', ')}`;
        }

        if (file.size > maxSizeMB * 1024 * 1024) {
            return `Datei zu groß. Maximum: ${maxSizeMB}MB`;
        }

        return null;
    };

    const uploadFile = async (file: File): Promise<string | null> => {
        const validationError = validateFile(file);
        if (validationError) {
            setError(validationError);
            return null;
        }

        setUploading(true);
        setError(null);

        try {
            const formData = new FormData();
            formData.append('image', file);

            const response = await fetch(uploadEndpoint, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error(`Upload failed: ${response.status}`);
            }

            const result = await response.json();
            const imageName = result.imageName || result.fileName || result.name;

            if (!imageName) {
                throw new Error('No image name returned from server');
            }

            return imageName;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Upload failed';
            setError(errorMessage);
            return null;
        } finally {
            setUploading(false);
        }
    };

    const handleFileSelect = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);

        if (images.length + files.length > maxImages) {
            setError(`Maximal ${maxImages} Bilder erlaubt`);
            return;
        }

        const uploadPromises = files.map(async (file) => {
            const imageName = await uploadFile(file);
            if (imageName) {
                return {
                    id: `temp-${Date.now()}-${Math.random()}`,
                    imageName,
                    position: images.length + files.indexOf(file)
                };
            }
            return null;
        });

        const uploadedImages = (await Promise.all(uploadPromises)).filter(Boolean) as ProductImage[];

        if (uploadedImages.length > 0) {
            onChange([...images, ...uploadedImages]);
        }

        // Reset input value to allow selecting the same file again
        e.target.value = '';
    }, [images, maxImages, onChange]);

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    }, []);

    const handleDrop = useCallback(async (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        const files = Array.from(e.dataTransfer.files);

        if (images.length + files.length > maxImages) {
            setError(`Maximal ${maxImages} Bilder erlaubt`);
            return;
        }

        const uploadPromises = files.map(async (file) => {
            const imageName = await uploadFile(file);
            if (imageName) {
                return {
                    id: `temp-${Date.now()}-${Math.random()}`,
                    imageName,
                    position: images.length + files.indexOf(file)
                };
            }
            return null;
        });

        const uploadedImages = (await Promise.all(uploadPromises)).filter(Boolean) as ProductImage[];

        if (uploadedImages.length > 0) {
            onChange([...images, ...uploadedImages]);
        }
    }, [images, maxImages, onChange]);

    const handleRemoveImage = (index: number) => {
        const newImages = images.filter((_, i) => i !== index);
        // Update positions
        const updatedImages = newImages.map((img, i) => ({
            ...img,
            position: i
        }));
        onChange(updatedImages);
    };

    const moveImage = (fromIndex: number, toIndex: number) => {
        const newImages = [...images];
        const [movedImage] = newImages.splice(fromIndex, 1);
        newImages.splice(toIndex, 0, movedImage);

        // Update positions
        const updatedImages = newImages.map((img, i) => ({
            ...img,
            position: i
        }));

        onChange(updatedImages);
    };

    const getImageUrl = (imageName: string) => {
        return `http://localhost:8080/images/${imageName}`;
    };

    return (
        <Box>
            {/* Current Images */}
            {images.length > 0 && (
                <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" sx={{ mb: 2, fontWeight: 500 }}>
                        Galerie-Bilder ({images.length}/{maxImages})
                    </Typography>
                    <Grid container spacing={2}>
                        {images.map((image, index) => (
                            <Grid key={image.id} size={{ xs: 12, sm: 6, md: 4 }}>
                                <Card sx={{ position: 'relative' }}>
                                    <CardMedia
                                        component="img"
                                        height="150"
                                        image={getImageUrl(image.imageName)}
                                        alt={`Gallery image ${index + 1}`}
                                        sx={{
                                            objectFit: 'cover',
                                            bgcolor: 'grey.100',
                                        }}
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.style.display = 'none';
                                        }}
                                    />

                                    {/* Action Buttons */}
                                    <Box
                                        sx={{
                                            position: 'absolute',
                                            top: 8,
                                            right: 8,
                                            display: 'flex',
                                            gap: 0.5,
                                        }}
                                    >
                                        {/* Move Left */}
                                        {index > 0 && (
                                            <IconButton
                                                size="small"
                                                onClick={() => moveImage(index, index - 1)}
                                                sx={{
                                                    bgcolor: 'rgba(0,0,0,0.7)',
                                                    color: 'white',
                                                    '&:hover': { bgcolor: 'rgba(0,0,0,0.8)' }
                                                }}
                                                title="Nach links verschieben"
                                            >
                                                <DragIcon fontSize="small" />
                                            </IconButton>
                                        )}

                                        {/* Move Right */}
                                        {index < images.length - 1 && (
                                            <IconButton
                                                size="small"
                                                onClick={() => moveImage(index, index + 1)}
                                                sx={{
                                                    bgcolor: 'rgba(0,0,0,0.7)',
                                                    color: 'white',
                                                    '&:hover': { bgcolor: 'rgba(0,0,0,0.8)' }
                                                }}
                                                title="Nach rechts verschieben"
                                            >
                                                <DragIcon fontSize="small" />
                                            </IconButton>
                                        )}

                                        {/* Delete */}
                                        <IconButton
                                            size="small"
                                            onClick={() => handleRemoveImage(index)}
                                            sx={{
                                                bgcolor: 'rgba(255,0,0,0.7)',
                                                color: 'white',
                                                '&:hover': { bgcolor: 'rgba(255,0,0,0.8)' }
                                            }}
                                            title="Bild entfernen"
                                        >
                                            <DeleteIcon fontSize="small" />
                                        </IconButton>
                                    </Box>

                                    {/* Image Info */}
                                    <Box sx={{ p: 1, bgcolor: 'grey.50' }}>
                                        <Typography variant="caption" color="text.secondary" noWrap>
                                            {image.imageName}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary" display="block">
                                            Position: {index + 1}
                                        </Typography>
                                    </Box>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            )}

            {/* Upload Area */}
            {images.length < maxImages && (
                <Paper
                    elevation={0}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    sx={{
                        border: '2px dashed',
                        borderColor: dragActive ? 'primary.main' : error ? 'error.main' : 'grey.300',
                        borderRadius: 2,
                        p: 3,
                        textAlign: 'center',
                        bgcolor: dragActive ? 'primary.light' : error ? 'error.light' : 'grey.50',
                        transition: 'all 0.2s ease',
                        cursor: uploading ? 'not-allowed' : 'pointer',
                        minHeight: 150,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: 2,
                        '&:hover': !uploading ? {
                            borderColor: 'primary.main',
                            bgcolor: 'primary.light'
                        } : {}
                    }}
                >
                    {uploading ? (
                        <>
                            <CircularProgress size={40} />
                            <Typography variant="body2" color="text.secondary">
                                Upload läuft...
                            </Typography>
                        </>
                    ) : (
                        <>
                            <ImageIcon sx={{ fontSize: 48, color: 'text.secondary' }} />
                            <Typography variant="h6" color="text.primary">
                                Galerie-Bilder hinzufügen
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Ziehen Sie Bilder hierher oder klicken Sie zum Auswählen
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {images.length}/{maxImages} Bilder • Max. {maxSizeMB}MB pro Bild
                            </Typography>
                            <Button
                                component="label"
                                variant="contained"
                                startIcon={<AddIcon />}
                                disabled={uploading}
                            >
                                Bilder auswählen
                                <VisuallyHiddenInput
                                    type="file"
                                    accept={acceptedTypes.join(',')}
                                    multiple
                                    onChange={handleFileSelect}
                                />
                            </Button>
                        </>
                    )}
                </Paper>
            )}

            {error && (
                <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                    {error}
                </Typography>
            )}
        </Box>
    );
};
