import {
    Delete as DeleteIcon,
    Image as ImageIcon,
    CloudUpload as UploadIcon
} from '@mui/icons-material';
import {
    Box,
    Button,
    Card,
    CardMedia,
    CircularProgress,
    IconButton,
    TextField,
    Typography,
    styled
} from '@mui/material';
import { useCallback, useEffect, useState } from 'react';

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

interface ImageUploadProps {
    value?: string;
    displayName?: string;
    onChange: (imageName: string | null) => void;
    onDisplayNameChange?: (displayName: string) => void;
    uploadEndpoint?: string;
    placeholder?: string;
    maxSizeMB?: number;
    acceptedTypes?: string[];
    showNameField?: boolean;
    nameFieldLabel?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
    value,
    displayName = '',
    onChange,
    onDisplayNameChange,
    uploadEndpoint = 'http://localhost:8080/products/media/upload',
    placeholder = 'Bild hochladen',
    maxSizeMB = 5,
    acceptedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    showNameField = true,
    nameFieldLabel = 'Bildname'
}) => {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const [localDisplayName, setLocalDisplayName] = useState<string>(displayName || '');

    // Update display name when value changes
    useEffect(() => {
        if (value && !displayName) {
            // Remove file extension and make it more readable
            const nameWithoutExt = value.replace(/\.[^/.]+$/, '');
            setLocalDisplayName(nameWithoutExt);
        } else if (displayName) {
            setLocalDisplayName(displayName);
        } else {
            setLocalDisplayName('');
        }
    }, [value, displayName]);

    const validateFile = (file: File): string | null => {
        if (!acceptedTypes.includes(file.type)) {
            return `Dateityp nicht unterstützt. Erlaubt: ${acceptedTypes.join(', ')}`;
        }

        if (file.size > maxSizeMB * 1024 * 1024) {
            return `Datei zu groß. Maximum: ${maxSizeMB}MB`;
        }

        return null;
    };

    const uploadFile = async (file: File) => {
        const validationError = validateFile(file);
        if (validationError) {
            setError(validationError);
            return;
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

            // Assuming the API returns { imageName: string }
            const imageName = result.imageName || result.fileName || result.name;

            if (imageName) {
                onChange(imageName);
                // Auto-generate display name from original filename
                const nameWithoutExt = file.name.replace(/\.[^/.]+$/, '');
                setLocalDisplayName(nameWithoutExt);
                onDisplayNameChange?.(nameWithoutExt);
            } else {
                throw new Error('No image name returned from server');
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Upload fehlgeschlagen';
            setError(errorMessage);
            console.error('Upload error:', err);
        } finally {
            setUploading(false);
        }
    };

    const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            uploadFile(file);
        }
        // Reset input value to allow selecting the same file again
        e.target.value = '';
    }, []);

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        const file = e.dataTransfer.files?.[0];
        if (file) {
            uploadFile(file);
        }
    }, []);

    const handleRemove = () => {
        onChange(null);
        setError(null);
        setLocalDisplayName('');
        onDisplayNameChange?.('');
    };

    const getImageUrl = (imageName: string) => {
        // Assuming images are served from a static endpoint
        return `http://localhost:8080/products/media/${imageName}`;
    };

    return (
        <Box>
            {value ? (
                <Box sx={{ mb: 2 }}>
                    {/* Image Preview */}
                    <Card sx={{ position: 'relative', maxWidth: 400, mb: 2 }}>
                        <CardMedia
                            component="img"
                            height="250"
                            image={getImageUrl(value)}
                            alt="Product image"
                            sx={{
                                objectFit: 'cover',
                                bgcolor: 'grey.100',
                            }}
                            onError={(e) => {
                                // Fallback if image fails to load
                                const target = e.target as HTMLImageElement;
                                target.style.display = 'none';
                            }}
                        />
                        <Box
                            sx={{
                                position: 'absolute',
                                top: 8,
                                right: 8,
                                bgcolor: 'rgba(0,0,0,0.7)',
                                borderRadius: 1,
                            }}
                        >
                            <IconButton
                                size="small"
                                onClick={handleRemove}
                                sx={{ color: 'white' }}
                                title="Bild entfernen"
                            >
                                <DeleteIcon fontSize="small" />
                            </IconButton>
                        </Box>
                        <Box sx={{ p: 1, bgcolor: 'grey.50' }}>
                            <Typography variant="caption" color="text.secondary">
                                Dateiname: {value}
                            </Typography>
                        </Box>
                    </Card>

                    {/* Name Field */}
                    {showNameField && (
                        <TextField
                            fullWidth
                            label={nameFieldLabel}
                            value={localDisplayName}
                            onChange={(e) => {
                                setLocalDisplayName(e.target.value);
                                onDisplayNameChange?.(e.target.value);
                            }}
                            placeholder="Geben Sie einen beschreibenden Namen für das Bild ein"
                            sx={{ mt: 1 }}
                        />
                    )}
                </Box>
            ) : (
                // Show upload area
                <Box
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
                        minHeight: 200,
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
                                {placeholder}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Ziehen Sie ein Bild hierher oder klicken Sie zum Auswählen
                            </Typography>
                            <Button
                                component="label"
                                variant="contained"
                                startIcon={<UploadIcon />}
                                disabled={uploading}
                            >
                                Datei auswählen
                                <VisuallyHiddenInput
                                    type="file"
                                    accept={acceptedTypes.join(',')}
                                    onChange={handleFileSelect}
                                />
                            </Button>
                            <Typography variant="caption" color="text.secondary">
                                Max. {maxSizeMB}MB • {acceptedTypes.map(type => type.split('/')[1]).join(', ')}
                            </Typography>
                        </>
                    )}
                </Box>
            )}

            {error && (
                <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                    {error}
                </Typography>
            )}
        </Box>
    );
};
