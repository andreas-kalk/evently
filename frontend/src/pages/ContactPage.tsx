import LocationOnIcon from '@mui/icons-material/LocationOn';
import MailIcon from '@mui/icons-material/Mail';
import PhoneIcon from '@mui/icons-material/Phone';
import SendIcon from '@mui/icons-material/Send';
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Container,
    TextField,
    Typography,
    useTheme,
} from '@mui/material';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getHeroImage } from '../assets/images/imageUtils';
import HeroSection from '../components/HeroSection';

interface FormData {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    phone?: string;
    subject?: string;
    message?: string;
}

const apiUrl = import.meta.env.VITE_API_URL;

export const ContactPage = () => {
    const theme = useTheme();
    const { t } = useTranslation();

    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = t('contactPage.form.errors.nameRequired');
        }

        if (!formData.email.trim()) {
            newErrors.email = t('contactPage.form.errors.emailRequired');
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = t('contactPage.form.errors.emailInvalid');
        }

        if (!formData.subject.trim()) {
            newErrors.subject = t('contactPage.form.errors.subjectRequired');
        }

        if (!formData.message.trim()) {
            newErrors.message = t('contactPage.form.errors.messageRequired');
        } else if (formData.message.trim().length < 10) {
            newErrors.message = t('contactPage.form.errors.shortMessage');
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (field: keyof FormData) => (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData(prev => ({
            ...prev,
            [field]: event.target.value,
        }));

        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({
                ...prev,
                [field]: undefined,
            }));
        }
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            const url = `${apiUrl}/requests/messages`;

            const request = {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                subject: formData.subject,
                message: formData.message
            }

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(request)
            });

            if (!response.ok) throw new Error('Network response was not ok');

            setSubmitStatus('success');
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
            });
        } catch (error) {
            console.error('Error submitting form:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Box>
            {/* Hero Section */}
            <HeroSection imageUrl={getHeroImage('contact')} title={t('contactPage.hero.title')} subtitle={t('contactPage.hero.subtitle')} />

            {/* Content Section */}
            <Box
                sx={{
                    py: { xs: 4, sm: 6, md: 8 },
                    backgroundColor: theme.palette.background.default,
                }}
            >
                <Container maxWidth="lg">
                    <Box sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        gap: 4,
                        mt: 2
                    }}>
                        {/* Contact Information */}
                        <Box sx={{ flex: { xs: '1', md: '0 0 33%' } }}>
                            <Card sx={{ height: 'fit-content' }}>
                                <CardContent>
                                    <Typography variant="h5" gutterBottom color="primary">
                                        {t('contactPage.info.title')}
                                    </Typography>

                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 3 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <PhoneIcon sx={{ color: theme.palette.primary.main }} />
                                            <Box>
                                                <Typography variant="subtitle2" color="text.secondary">
                                                    {t('contactPage.info.phoneLabel')}
                                                </Typography>
                                                <Typography variant="body1">
                                                    {t('contactPage.info.phone')}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <MailIcon sx={{ color: theme.palette.primary.main }} />
                                            <Box>
                                                <Typography variant="subtitle2" color="text.secondary">
                                                    {t('contactPage.info.emailLabel')}
                                                </Typography>
                                                <Typography variant="body1">
                                                    {t('contactPage.info.email')}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <LocationOnIcon sx={{ color: theme.palette.primary.main }} />
                                            <Box>
                                                <Typography variant="subtitle2" color="text.secondary">
                                                    {t('contactPage.info.locationLabel')}
                                                </Typography>
                                                <Typography variant="body1">
                                                    {t('contactPage.info.location')}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </Box>

                                    <Box sx={{ mt: 4, p: 2, backgroundColor: theme.palette.grey[50], borderRadius: 1 }}>
                                        <Typography variant="h6" gutterBottom>
                                            {t('contactPage.info.openingHoursLabel')}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {t('contactPage.info.openingHoursWeekday')}
                                            <br />
                                            {t('contactPage.info.openingHoursSaturday')}
                                            <br />
                                            {t('contactPage.info.openingHoursSunday')}
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Box>

                        {/* Contact Form */}
                        <Box sx={{ flex: { xs: '1', md: '0 0 67%' } }}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h5" gutterBottom color="primary">
                                        {t('contactPage.form.title')}
                                    </Typography>

                                    {submitStatus === 'success' && (
                                        <Alert severity="success" sx={{ mb: 3 }}>
                                            {t('contactPage.form.successMessage')}
                                        </Alert>
                                    )}

                                    {submitStatus === 'error' && (
                                        <Alert severity="error" sx={{ mb: 3 }}>
                                            {t('contactPage.form.errors.submitError')}
                                        </Alert>
                                    )}

                                    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }} noValidate>
                                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                                            <Box sx={{
                                                display: 'flex',
                                                flexDirection: { xs: 'column', sm: 'row' },
                                                gap: 3
                                            }}>
                                                <TextField
                                                    fullWidth
                                                    label={t('contactPage.form.fields.name')}
                                                    value={formData.name}
                                                    onChange={handleInputChange('name')}
                                                    error={!!errors.name}
                                                    helperText={errors.name}
                                                    disabled={isSubmitting}
                                                    required
                                                />

                                                <TextField
                                                    fullWidth
                                                    label={t('contactPage.form.fields.email')}
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange('email')}
                                                    error={!!errors.email}
                                                    helperText={errors.email}
                                                    disabled={isSubmitting}
                                                    required
                                                />
                                            </Box>

                                            <TextField
                                                fullWidth
                                                label={t('contactPage.form.fields.phone')}
                                                type="tel"
                                                value={formData.phone}
                                                onChange={handleInputChange('phone')}
                                                disabled={isSubmitting}
                                            />

                                            <TextField
                                                fullWidth
                                                label={t('contactPage.form.fields.subject')}
                                                value={formData.subject}
                                                onChange={handleInputChange('subject')}
                                                error={!!errors.subject}
                                                helperText={errors.subject}
                                                disabled={isSubmitting}
                                                required
                                            />

                                            <TextField
                                                fullWidth
                                                label={t('contactPage.form.fields.message')}
                                                multiline
                                                rows={6}
                                                value={formData.message}
                                                onChange={handleInputChange('message')}
                                                error={!!errors.message}
                                                helperText={errors.message}
                                                placeholder={t('contactPage.form.fields.messagePlaceholder')}
                                                disabled={isSubmitting}
                                                required
                                            />

                                            <Button
                                                type="submit"
                                                variant="contained"
                                                size="large"
                                                startIcon={<SendIcon />}
                                                disabled={isSubmitting}
                                                sx={{ minWidth: 200, alignSelf: 'flex-start' }}
                                            >
                                                {isSubmitting ? t('contactPage.form.submitting') : t('contactPage.form.submit')}
                                            </Button>
                                        </Box>
                                    </Box>

                                    <Box sx={{ mt: 4, p: 2, backgroundColor: theme.palette.grey[50], borderRadius: 1 }}>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>{t('contactPage.form.hint.title')}:</strong> {t('contactPage.form.hint.description')}
                                            <Typography component="span" sx={{ color: theme.palette.primary.main, ml: 0.5 }}>
                                                {t('contactPage.form.hint.impressum')}
                                            </Typography>.
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Box>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
};
