import { Box, Container, Typography, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { getHeroImage } from '../assets/images/imageUtils';
import HeroSection from '../components/HeroSection';

export const ImpressumPage = () => {
    const theme = useTheme();
    const { t } = useTranslation();

    return (
        <Box>
            {/* Hero Section */}
            <HeroSection imageUrl={getHeroImage('impressum')} title={t('impressumPage.hero.title')} subtitle={t('impressumPage.hero.description')} />

            {/* Content Section */}
            <Box
                sx={{
                    py: { xs: 4, sm: 6, md: 8 },
                    backgroundColor: theme.palette.background.default,
                }}
            >
                <Container maxWidth="md">
                    <Typography variant="h3" component="h1" gutterBottom>
                        {t('impressumPage.title')}
                    </Typography>

                    <Box sx={{ mt: 4 }}>
                        <Typography variant="h5" gutterBottom>
                            {t('impressumPage.section.legal.title')}
                        </Typography>

                        <Typography variant="body1" component="p" props={{ paragraph: true }}>
                            <strong>{t('impressumPage.section.legal.company.labelOwner')}</strong><br />
                            {t('impressumPage.section.legal.company.owner')}<br />
                            {t('impressumPage.section.legal.address.street')}<br />
                            {t('impressumPage.section.legal.address.postalCode')} {t('impressumPage.section.legal.address.city')}<br />
                            {t('impressumPage.section.legal.address.country')}
                        </Typography>

                        <Typography variant="body1" props={{ paragraph: true }}>
                            <strong>{t('impressumPage.section.legal.company.labelRepresentative')}</strong><br />
                            {t('impressumPage.section.legal.company.owner')}
                        </Typography>

                        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
                            {t('impressumPage.section.contact.title')}
                        </Typography>

                        <Typography variant="body1" props={{ paragraph: true }}>
                            <strong>{t('impressumPage.section.contact.labelPhone')}</strong>{t('impressumPage.section.contact.phone')}<br />
                            <strong>{t('impressumPage.section.contact.labelEmail')}</strong> {t('impressumPage.section.contact.email')}<br />
                            <strong>{t('impressumPage.section.contact.labelWebsite')}</strong> {t('impressumPage.section.contact.website')}
                        </Typography>

                        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
                            {t('impressumPage.section.registration.title')}
                        </Typography>

                        <Typography variant="body1" props={{ paragraph: true }}>
                            <strong>{t('impressumPage.section.registration.courtLabel')}</strong>{t('impressumPage.section.registration.court')}<br />
                            <strong>{t('impressumPage.section.registration.numberLabel')}</strong>{t('impressumPage.section.registration.number')}
                        </Typography>

                        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
                            {t('impressumPage.section.tax.title')}
                        </Typography>

                        <Typography variant="body1" props={{ paragraph: true }}>
                            {t('impressumPage.section.tax.description')}<br />
                            {t('impressumPage.section.tax.id')}<br />
                        </Typography>

                        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
                            {t('impressumPage.section.disputeResolution.title')}
                        </Typography>

                        <Typography variant="body1" props={{ paragraph: true }}>
                            {t('impressumPage.section.disputeResolution.description')}<br />
                            <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">
                                {t('impressumPage.section.disputeResolution.link')}
                            </a><br />
                            {t('impressumPage.section.disputeResolution.email')}
                        </Typography>

                        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
                            {t('impressumPage.section.consumerDisputeResolution.title')}
                        </Typography>

                        <Typography variant="body1" props={{ paragraph: true }}>
                            {t('impressumPage.section.consumerDisputeResolution.description')}
                        </Typography>

                        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
                            {t('impressumPage.section.contentResponsibility.title')}
                        </Typography>

                        <Typography variant="body1" props={{ paragraph: true }}>
                            {t('impressumPage.section.contentResponsibility.description')}
                        </Typography>

                        <Typography variant="body1" props={{ paragraph: true }}>
                            {t('impressumPage.section.contentResponsibility.description2')}
                        </Typography>

                        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
                            {t('impressumPage.section.links.title')}
                        </Typography>

                        <Typography variant="body1" props={{ paragraph: true }}>
                            {t('impressumPage.section.links.description')}
                        </Typography>

                        <Typography variant="body1" props={{ paragraph: true }}>
                            {t('impressumPage.section.links.description2')}
                        </Typography>

                        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
                            {t('impressumPage.section.copyright.title')}
                        </Typography>

                        <Typography variant="body1" props={{ paragraph: true }}>
                            {t('impressumPage.section.copyright.description')}
                        </Typography>

                        <Typography variant="body1" props={{ paragraph: true }}>
                            {t('impressumPage.section.copyright.description2')}
                        </Typography>

                        <Typography variant="body2" sx={{ mt: 4, fontStyle: 'italic', color: 'text.secondary' }}>
                            Quelle: <a href="https://www.e-recht24.de" target="_blank" rel="noopener noreferrer">e-recht24.de</a>
                        </Typography>
                    </Box>
                </Container>
            </Box >
        </Box >
    );
};
