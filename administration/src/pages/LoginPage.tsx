import {
    Login as LoginIcon,
    Security as SecurityIcon,
    Visibility,
    VisibilityOff
} from '@mui/icons-material';
import {
    Alert,
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Container,
    IconButton,
    InputAdornment,
    Paper,
    Stack,
    TextField,
    Typography
} from '@mui/material';
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export const LoginPage = () => {
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleInputChange = (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({
            ...prev,
            [field]: event.target.value
        }));
        // Clear error when user starts typing
        if (error) setError(null);
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (!formData.email || !formData.password) {
            setError('Bitte füllen Sie alle Felder aus');
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const success = await login(formData.email, formData.password);
            if (!success) {
                setError('Ungültige Anmeldedaten');
            }
        } catch (err) {
            setError('Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleTogglePasswordVisibility = () => {
        setShowPassword(prev => !prev);
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                bgcolor: '#f8fafc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    opacity: 0.1,
                    zIndex: 0
                }
            }}
        >
            <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
                <Card
                    sx={{
                        borderRadius: '16px',
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                        border: '1px solid #e2e8f0',
                        overflow: 'hidden'
                    }}
                >
                    {/* Header */}
                    <Box
                        sx={{
                            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                            p: 4,
                            textAlign: 'center',
                            color: 'white'
                        }}
                    >
                        <Avatar
                            sx={{
                                bgcolor: 'rgba(255, 255, 255, 0.2)',
                                width: 64,
                                height: 64,
                                mx: 'auto',
                                mb: 2
                            }}
                        >
                            <SecurityIcon sx={{ fontSize: 32 }} />
                        </Avatar>
                        <Typography
                            variant="h4"
                            component="h1"
                            sx={{
                                fontWeight: 700,
                                mb: 1,
                                letterSpacing: '-0.025em'
                            }}
                        >
                            Evently Administration
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{
                                opacity: 0.9,
                                fontSize: '16px'
                            }}
                        >
                            Melden Sie sich an, um fortzufahren
                        </Typography>
                    </Box>

                    <CardContent sx={{ p: 4 }}>
                        <form onSubmit={handleSubmit}>
                            <Stack spacing={3}>
                                {error && (
                                    <Alert
                                        severity="error"
                                        sx={{
                                            borderRadius: '8px',
                                            border: '1px solid #fecaca'
                                        }}
                                    >
                                        {error}
                                    </Alert>
                                )}

                                <TextField
                                    fullWidth
                                    label="E-Mail-Adresse"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleInputChange('email')}
                                    disabled={isLoading}
                                    autoComplete="email"
                                    autoFocus
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '8px',
                                            '& fieldset': {
                                                borderColor: '#e2e8f0'
                                            },
                                            '&.Mui-focused fieldset': {
                                                borderColor: '#3b82f6'
                                            }
                                        },
                                        '& .MuiInputLabel-root': {
                                            color: '#64748b',
                                            fontWeight: 500,
                                            '&.Mui-focused': {
                                                color: '#3b82f6'
                                            }
                                        }
                                    }}
                                />

                                <TextField
                                    fullWidth
                                    label="Passwort"
                                    type={showPassword ? 'text' : 'password'}
                                    value={formData.password}
                                    onChange={handleInputChange('password')}
                                    disabled={isLoading}
                                    autoComplete="current-password"
                                    InputProps={{
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    onClick={handleTogglePasswordVisibility}
                                                    edge="end"
                                                    disabled={isLoading}
                                                    sx={{ color: '#64748b' }}
                                                >
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    }}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '8px',
                                            '& fieldset': {
                                                borderColor: '#e2e8f0'
                                            },
                                            '&.Mui-focused fieldset': {
                                                borderColor: '#3b82f6'
                                            }
                                        },
                                        '& .MuiInputLabel-root': {
                                            color: '#64748b',
                                            fontWeight: 500,
                                            '&.Mui-focused': {
                                                color: '#3b82f6'
                                            }
                                        }
                                    }}
                                />

                                <Button
                                    type="submit"
                                    fullWidth
                                    variant="contained"
                                    size="large"
                                    disabled={isLoading || !formData.email || !formData.password}
                                    startIcon={<LoginIcon />}
                                    sx={{
                                        bgcolor: '#3b82f6',
                                        borderRadius: '8px',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        fontSize: '16px',
                                        py: 1.5,
                                        boxShadow: '0 4px 12px 0 rgba(59, 130, 246, 0.4)',
                                        '&:hover': {
                                            bgcolor: '#2563eb',
                                            boxShadow: '0 6px 16px 0 rgba(59, 130, 246, 0.4)'
                                        },
                                        '&:disabled': {
                                            bgcolor: '#e2e8f0',
                                            color: '#94a3b8',
                                            boxShadow: 'none'
                                        }
                                    }}
                                >
                                    {isLoading ? 'Anmeldung läuft...' : 'Anmelden'}
                                </Button>
                            </Stack>
                        </form>

                        {/* Demo Info */}
                        <Paper
                            sx={{
                                mt: 4,
                                p: 3,
                                bgcolor: '#f8fafc',
                                border: '1px solid #e2e8f0',
                                borderRadius: '8px'
                            }}
                        >
                            <Typography
                                variant="subtitle2"
                                sx={{
                                    fontWeight: 600,
                                    color: '#0f172a',
                                    mb: 1
                                }}
                            >
                                Demo-Zugang
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{
                                    color: '#64748b',
                                    mb: 2
                                }}
                            >
                                Sie können sich mit beliebigen Anmeldedaten anmelden:
                            </Typography>
                            <Stack spacing={1}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500 }}>
                                        E-Mail:
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#0f172a', fontFamily: 'monospace' }}>
                                        admin@example.com
                                    </Typography>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500 }}>
                                        Passwort:
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#0f172a', fontFamily: 'monospace' }}>
                                        password
                                    </Typography>
                                </Box>
                            </Stack>
                        </Paper>
                    </CardContent>
                </Card>

                {/* Footer */}
                <Box sx={{ textAlign: 'center', mt: 4 }}>
                    <Typography
                        variant="body2"
                        sx={{
                            color: '#64748b'
                        }}
                    >
                        © 2025 Evently Administration. Alle Rechte vorbehalten.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};
