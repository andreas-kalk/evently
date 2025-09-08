import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import CheckIcon from '@mui/icons-material/Check';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import PersonIcon from '@mui/icons-material/Person';
import SendIcon from '@mui/icons-material/Send';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
    Alert,
    Box,
    Button,
    Card,
    Chip,
    Container,
    Divider,
    Paper,
    Step,
    StepLabel,
    Stepper,
    TextField,
    Typography,
    useTheme
} from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { getHeroImage } from '../assets/images/imageUtils';
import { CartReview } from '../components/cartPage/CartReviewComponent';
import { EmptyCart } from '../components/cartPage/EmptyCartComponent';
import HeroSection from '../components/HeroSection';
import type { ContactData, DateRange } from '../contexts/CartContext';
import { useCart } from '../contexts/CartContext';

const apiUrl = import.meta.env.VITE_API_URL;

export const CartPage = () => {
    const { items, clearCart, getTotalItems } = useCart();
    const theme = useTheme();
    const { t } = useTranslation();

    const [activeStep, setActiveStep] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const steps = [t('cartPage.stepper.one'), t('cartPage.stepper.two'), t('cartPage.stepper.three')];

    const [dateRange, setDateRange] = useState<DateRange>({
        startDate: null,
        endDate: null
    });

    const [contactData, setContactData] = useState<ContactData>({
        firstName: '',
        lastName: '',
        email: '',
        phone: ''
    });

    const calculateItemTotal = (item: any) => {
        const basePrice = item.product.prices.find((p: any) => p.defaultPrice)?.price || 0;
        let total = basePrice * item.quantity;
        item.selectedOptions.forEach((option: any) => {
            const optionPrice = option.prices.find((p: any) => p.defaultPrice)?.price || 0;
            total += optionPrice;
        });
        return total;
    };

    const calculateGrandTotal = () => {
        return items.reduce((total, item) => total + calculateItemTotal(item), 0);
    };

    const formatDateForInput = (date: Date | null) => {
        if (!date) return '';
        return date.toISOString().split('T')[0];
    };

    const handleDateChange = (field: 'startDate' | 'endDate', value: string) => {
        const date = value ? new Date(value) : null;
        setDateRange(prev => ({ ...prev, [field]: date }));
    };

    const handleNext = () => {
        if (activeStep === 0 && items.length === 0) {
            alert(t('cartPage.errors.noProducts'));
            return;
        }
        if (activeStep === 1) {
            if (!dateRange.startDate || !dateRange.endDate) {
                alert(t('cartPage.errors.noDateRange'));
                return;
            }
            if (!contactData.firstName || !contactData.lastName || !contactData.email || !contactData.phone) {
                alert(t('cartPage.errors.noContact'));
                return;
            }
        }
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleSubmitRequest = async () => {
        setIsSubmitting(true);

        try {
            const url = `${apiUrl}/requests`;

            const request = {
                contact: contactData,
                rentalPeriod: dateRange,
                products: items.map(item => ({
                    productId: item.product.id,
                    quantity: item.quantity,
                    selectedOptions: item.selectedOptions.map(opt => opt.id)
                }))
            }

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(request)
            });

            if (!response.ok) throw new Error(t('common.errors.networkError'));

            setIsSubmitted(true);
            clearCart();
            setDateRange({ startDate: null, endDate: null });
            setContactData({ firstName: '', lastName: '', email: '', phone: '' });
        } catch (error) {
            alert(t('common.errors.requestError'));
        } finally {
            setIsSubmitting(false);
        }
    };

    // Success Page after submission
    if (isSubmitted) {
        return (
            <Box sx={{ backgroundColor: 'background.default', minHeight: '100vh', py: { xs: 4, md: 8 } }}>
                <Container maxWidth="md">
                    <Paper sx={{ p: 4, textAlign: 'center' }}>
                        <CheckIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
                        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
                            Anfrage erfolgreich gesendet!
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
                            {t('cartPage.success')}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                            <Button
                                component={Link}
                                to="/"
                                variant="contained"
                                size="large"
                            >
                                {t('cartPage.buttons.home')}
                            </Button>
                            <Button
                                component={Link}
                                to="/products"
                                variant="outlined"
                                size="large"
                            >
                                {t('cartPage.buttons.products')}
                            </Button>
                        </Box>
                    </Paper>
                </Container>
            </Box>
        );
    }

    return (
        <Box>
            {/* Hero Section */}
            <HeroSection imageUrl={getHeroImage('cart')} title={t('cartPage.hero.title')} subtitle={t('cartPage.hero.subtitle')} />

            {/* Content Section */}
            <Box sx={{ backgroundColor: 'background.default', py: { xs: 4, md: 8 } }}>
                <Container maxWidth="lg">
                    {/* Stepper */}
                    <Paper sx={{ p: 3, mb: 4 }}>
                        <Stepper activeStep={activeStep} alternativeLabel>
                            {steps.map((label, index) => (
                                <Step key={label}>
                                    <StepLabel
                                        icon={
                                            index === 0 ? <ShoppingCartIcon /> :
                                                index === 1 ? <PersonIcon /> :
                                                    <CheckIcon />
                                        }
                                    >
                                        {label}
                                    </StepLabel>
                                </Step>
                            ))}
                        </Stepper>
                    </Paper>

                    {items.length === 0 && activeStep === 0 ? (
                        // Empty Cart State
                        <EmptyCart />
                    ) : (
                        <Box>
                            {/* Step Content */}
                            {activeStep === 0 && (<CartReview />)}

                            {activeStep === 1 && (
                                // Step 2: Contact Data & Date Selection
                                <Paper sx={{ p: 3, mb: 3 }}>
                                    <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 4 }}>
                                        {t('contactForm.contactData')} & Mietdauer
                                    </Typography>

                                    {/* Date Selection */}
                                    <Box sx={{ mb: 4 }}>
                                        <Typography
                                            variant="h6"
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 1,
                                                mb: 2,
                                            }}
                                        >
                                            <CalendarTodayIcon />
                                            Mietdauer
                                        </Typography>
                                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
                                                    Von:
                                                </Typography>
                                                <TextField
                                                    type="date"
                                                    value={formatDateForInput(dateRange.startDate)}
                                                    onChange={(e) => handleDateChange('startDate', e.target.value)}
                                                    slotProps={{ htmlInput: { min: new Date().toISOString().split('T')[0] } }}
                                                    fullWidth
                                                    required
                                                />
                                            </Box>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
                                                    Bis:
                                                </Typography>
                                                <TextField
                                                    type="date"
                                                    value={formatDateForInput(dateRange.endDate)}
                                                    onChange={(e) => handleDateChange('endDate', e.target.value)}
                                                    slotProps={{ htmlInput: { min: dateRange.startDate ? formatDateForInput(dateRange.startDate) : new Date().toISOString().split('T')[0] } }}
                                                    fullWidth
                                                    required
                                                />
                                            </Box>
                                        </Box>
                                    </Box>

                                    <Divider sx={{ my: 4 }} />

                                    {/* Contact Information */}
                                    <Box>
                                        <Typography variant="h6" sx={{ mb: 2 }}>
                                            {t('contactForm.contactData')}
                                        </Typography>
                                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                                            <TextField
                                                label={t('contactForm.firstName')}
                                                value={contactData.firstName}
                                                onChange={(e) => setContactData(prev => ({ ...prev, firstName: e.target.value }))}
                                                placeholder={t('contactForm.firstNamePlaceholder')}
                                                required
                                                fullWidth
                                            />
                                            <TextField
                                                label={t('contactForm.lastName')}
                                                value={contactData.lastName}
                                                onChange={(e) => setContactData(prev => ({ ...prev, lastName: e.target.value }))}
                                                placeholder={t('contactForm.lastNamePlaceholder')}
                                                required
                                                fullWidth
                                            />
                                            <TextField
                                                label={t('contactForm.email')}
                                                type="email"
                                                value={contactData.email}
                                                onChange={(e) => setContactData(prev => ({ ...prev, email: e.target.value }))}
                                                placeholder={t('contactForm.emailPlaceholder')}
                                                required
                                                fullWidth
                                                sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}
                                            />
                                            <TextField
                                                label={t('contactForm.phone')}
                                                type="tel"
                                                value={contactData.phone}
                                                onChange={(e) => setContactData(prev => ({ ...prev, phone: e.target.value }))}
                                                placeholder={t('contactForm.phonePlaceholder')}
                                                required
                                                fullWidth
                                                sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}
                                            />
                                        </Box>
                                    </Box>
                                </Paper>
                            )}

                            {activeStep === 2 && (
                                // Step 3: Confirmation
                                <Paper sx={{ p: 3, mb: 3 }}>
                                    <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 4 }}>
                                        Anfrage bestätigen
                                    </Typography>

                                    <Alert severity="info" sx={{ mb: 3 }}>
                                        Bitte prüfen Sie Ihre Angaben vor dem Absenden der Anfrage.
                                    </Alert>

                                    {/* Detailed Product List */}
                                    <Box sx={{ mb: 4 }}>
                                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                                            Ihre Auswahl ({getTotalItems()} Artikel)
                                        </Typography>

                                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                            {items.map((item) => (
                                                <Card key={item.id} variant="outlined" sx={{ p: 2 }}>
                                                    <Box sx={{
                                                        display: 'flex',
                                                        gap: 2,
                                                        alignItems: 'flex-start'
                                                    }}>
                                                        {/* Product Image */}
                                                        <Box
                                                            component="img"
                                                            loading='lazy'
                                                            src={`${apiUrl}/products/media/${item.product.imageName}`}
                                                            alt={item.product.name}
                                                            sx={{
                                                                width: 60,
                                                                height: 60,
                                                                objectFit: 'cover',
                                                                borderRadius: 1,
                                                                flexShrink: 0
                                                            }}
                                                        />

                                                        {/* Product Details */}
                                                        <Box sx={{ flex: 1, minWidth: 0 }}>
                                                            <Typography variant="h6" sx={{ fontWeight: 'medium', mb: 1 }} dangerouslySetInnerHTML={{ __html: item.product.name }} />

                                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                                                Kategorie: {item.product.category.name}
                                                            </Typography>

                                                            <Typography variant="body2" sx={{ mb: 1 }}>
                                                                Menge: {item.quantity}x
                                                            </Typography>

                                                            {/* Selected Options */}
                                                            {item.selectedOptions.length > 0 && (
                                                                <Box sx={{ mt: 1 }}>
                                                                    <Typography variant="body2" sx={{ fontWeight: 'medium', mb: 0.5 }}>
                                                                        Ausgewählte Optionen:
                                                                    </Typography>
                                                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                                                        {item.selectedOptions.map((option: any) => {
                                                                            const optionPrice = option.prices.find((p: any) => p.defaultPrice)?.price || 0;
                                                                            return (
                                                                                <Chip
                                                                                    key={option.instanceId}
                                                                                    label={`${option.name} (+${optionPrice}€)`}
                                                                                    size="small"
                                                                                    variant="outlined"
                                                                                    sx={{ fontSize: '0.75rem' }}
                                                                                />
                                                                            );
                                                                        })}
                                                                    </Box>
                                                                </Box>
                                                            )}
                                                        </Box>

                                                        {/* Item Price */}
                                                        <Box sx={{ textAlign: 'right', flexShrink: 0 }}>
                                                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                                                {calculateItemTotal(item)}€
                                                            </Typography>
                                                        </Box>
                                                    </Box>
                                                </Card>
                                            ))}
                                        </Box>

                                        {/* Total */}
                                        <Divider sx={{ my: 2 }} />
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                                Gesamtsumme:
                                            </Typography>
                                            <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                                {calculateGrandTotal()}€
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {/* Date Summary */}
                                    <Box sx={{ mb: 3 }}>
                                        <Typography variant="h6" sx={{ mb: 2 }}>Mietdauer</Typography>
                                        <Typography variant="body1">
                                            {dateRange.startDate?.toLocaleDateString('de-DE')} - {dateRange.endDate?.toLocaleDateString('de-DE')}
                                        </Typography>
                                    </Box>

                                    {/* Contact Summary */}
                                    <Box sx={{ mb: 4 }}>
                                        <Typography variant="h6" sx={{ mb: 2 }}>{t('contactForm.contactData')}</Typography>
                                        <Typography variant="body1">
                                            {contactData.firstName} {contactData.lastName}<br />
                                            {contactData.email}<br />
                                            {contactData.phone}
                                        </Typography>
                                    </Box>

                                    <Button
                                        onClick={handleSubmitRequest}
                                        disabled={isSubmitting}
                                        variant="contained"
                                        size="large"
                                        startIcon={<SendIcon />}
                                        fullWidth
                                        sx={{
                                            background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                                            color: 'white',
                                            py: 2,
                                            fontSize: '1.1rem',
                                            '&:hover': {
                                                background: `linear-gradient(45deg, ${theme.palette.primary.dark}, ${theme.palette.secondary.dark})`,
                                            },
                                        }}
                                    >
                                        {isSubmitting ? t('cartPage.buttons.submitting') : t('cartPage.buttons.submit')}
                                    </Button>
                                </Paper>
                            )}

                            {/* Navigation Buttons */}
                            <Paper sx={{ p: 3 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Button
                                        onClick={handleBack}
                                        disabled={activeStep === 0}
                                        startIcon={<NavigateBeforeIcon />}
                                        variant="outlined"
                                    >
                                        Zurück
                                    </Button>

                                    {activeStep < steps.length - 1 && (
                                        <Button
                                            onClick={handleNext}
                                            endIcon={<NavigateNextIcon />}
                                            variant="contained"
                                        >
                                            Weiter
                                        </Button>
                                    )}
                                </Box>
                            </Paper>
                        </Box>
                    )}
                </Container>
            </Box>
        </Box>
    );
};

export default CartPage;
