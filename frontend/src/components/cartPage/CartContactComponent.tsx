import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

import {
    Box,
    Divider,
    Paper,
    TextField,
    Typography
} from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { ContactData, DateRange } from '../../contexts/CartContext';

export const CartContactComponent = () => {
    const { t } = useTranslation();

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

    const formatDateForInput = (date: Date | null) => {
        if (!date) return '';
        return date.toISOString().split('T')[0];
    };

    const handleDateChange = (field: 'startDate' | 'endDate', value: string) => {
        const date = value ? new Date(value) : null;
        setDateRange(prev => ({ ...prev, [field]: date }));
    };

    return (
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
    )
}