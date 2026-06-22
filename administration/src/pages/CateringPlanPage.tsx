import {
    CelebrationOutlined as CelebrationIcon,
    DeliveryDining as DeliveryIcon,
    Euro as EuroIcon,
    Event as EventIcon,
    Info as InfoIcon,
    LocalDining as LocalDiningIcon,
    LocationOn as LocationIcon,
    People as PeopleIcon,
    Restaurant as RestaurantIcon,
    Save as SaveIcon,
    Schedule as ScheduleIcon
} from '@mui/icons-material';
import {
    Alert,
    Box,
    Breadcrumbs,
    Button,
    Card,
    CardContent,
    Checkbox,
    Chip,
    Container,
    Divider,
    FormControl,
    FormControlLabel,
    FormGroup,
    InputAdornment,
    InputLabel,
    Link,
    MenuItem,
    Paper,
    Select,
    Snackbar,
    Switch,
    Tab,
    Tabs,
    TextField,
    Typography
} from '@mui/material';
import Grid from '@mui/material/Grid';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CateringRecipeSelector } from '../components/CateringRecipeSelector';
import {
    CateringFood,
    CateringGeneralInfo,
    CateringLogistics,
    CateringRecipeSelection,
    CateringType,
    DietaryRestriction
} from '../types';

const TabPanel = ({ children, value, index, ...other }: any) => {
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`catering-tabpanel-${index}`}
            aria-labelledby={`catering-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
        </div>
    );
};

export const CateringPlanPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [tabValue, setTabValue] = useState(0);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

    // Catering Plan State
    const [planName, setPlanName] = useState('');
    const [generalInfo, setGeneralInfo] = useState<CateringGeneralInfo>({
        event: {
            occasion: '',
            date: new Date(),
            location: '',
            duration: 4
        },
        personCount: {
            men: 0,
            women: 0,
            children: 0
        },
        hasBudget: false,
        budget: undefined
    });

    const [food, setFood] = useState<CateringFood>({
        cateringType: 'buffet',
        culinaryWishes: '',
        theme: '',
        dietaryRestrictions: [],
        beverages: {
            alcoholic: true,
            nonAlcoholic: true,
            coffee: true,
            water: true
        },
        receptionDrinks: false,
        midnightSnack: false
    });

    const [logistics, setLogistics] = useState<CateringLogistics>({
        setupResponsibility: 'catering',
        needsTableware: true,
        needsFurniture: false,
        hasKitchen: false,
        needsMobileKitchen: false,
        deliveryNotes: ''
    });

    const [selectedRecipes, setSelectedRecipes] = useState<CateringRecipeSelection[]>([]);

    useEffect(() => {
        if (id && id !== 'new') {
            loadCateringPlan();
        }
    }, [id]);

    const loadCateringPlan = async () => {
        setLoading(true);
        try {
            // Dummy implementation - would normally load from backend
            setSnackbar({ open: true, message: 'Demo: Lade Catering-Plan...', severity: 'success' });
        } catch (error) {
            console.error('Error loading catering plan:', error);
            setSnackbar({ open: true, message: 'Fehler beim Laden des Catering-Plans', severity: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!planName.trim()) {
            setSnackbar({ open: true, message: 'Bitte geben Sie einen Namen für den Plan ein', severity: 'error' });
            return;
        }

        setSaving(true);
        try {
            // Dummy implementation
            await new Promise(resolve => setTimeout(resolve, 1000));
            setSnackbar({
                open: true,
                message: id && id !== 'new' ? 'Plan aktualisiert' : 'Plan erstellt',
                severity: 'success'
            });
        } catch (error) {
            console.error('Error saving plan:', error);
            setSnackbar({ open: true, message: 'Fehler beim Speichern', severity: 'error' });
        } finally {
            setSaving(false);
        }
    };

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue);
    };

    const totalPersons = generalInfo.personCount.men + generalInfo.personCount.women + generalInfo.personCount.children;
    const totalCost = selectedRecipes.reduce((sum, recipe) => sum + recipe.totalCost, 0);
    const costPerPerson = totalPersons > 0 ? totalCost / totalPersons : 0;
    const budgetStatus = generalInfo.hasBudget && generalInfo.budget
        ? totalCost <= generalInfo.budget ? 'success' : 'error'
        : 'info';

    // Format date for input
    const formatDateForInput = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    };

    return (
        <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', py: 3 }}>
            <Container maxWidth="xl">
                {/* Header */}
                <Box sx={{ mb: 4 }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" component="h1" sx={{
                            fontWeight: 700,
                            color: '#1e293b',
                            mb: 1,
                            letterSpacing: '-0.025em'
                        }}>
                            {id && id !== 'new' ? 'Catering-Plan bearbeiten' : 'Neue Catering-Planung'}
                        </Typography>
                        <Typography variant="body1" sx={{ color: '#64748b', fontSize: '16px' }}>
                            Planen Sie Ihr Catering mit allen wichtigen Details
                        </Typography>
                    </Box>

                    <Breadcrumbs separator="/" sx={{ '& .MuiBreadcrumbs-separator': { color: '#cbd5e1' } }}>
                        <Link color="inherit" href="/" underline="hover" sx={{
                            color: '#64748b',
                            fontSize: '14px',
                            '&:hover': { color: '#334155' }
                        }}>
                            Dashboard
                        </Link>
                        <Link color="inherit" href="/catering" underline="hover" sx={{
                            color: '#64748b',
                            fontSize: '14px',
                            '&:hover': { color: '#334155' }
                        }}>
                            Catering
                        </Link>
                        <Typography sx={{ color: '#334155', fontSize: '14px', fontWeight: 500 }}>
                            {id && id !== 'new' ? 'Bearbeiten' : 'Neue Planung'}
                        </Typography>
                    </Breadcrumbs>
                </Box>

                {/* Summary Cards */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    <Grid size={{ xs: 12, md: 3 }}>
                        <Card sx={{ border: '1px solid #e2e8f0' }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                    <PeopleIcon sx={{ color: '#3b82f6', mr: 1 }} />
                                    <Typography variant="h6">{totalPersons}</Typography>
                                </Box>
                                <Typography variant="body2" color="text.secondary">
                                    Personen gesamt
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{ xs: 12, md: 3 }}>
                        <Card sx={{ border: '1px solid #e2e8f0' }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                    <EuroIcon sx={{ color: '#10b981', mr: 1 }} />
                                    <Typography variant="h6">€{totalCost.toFixed(2)}</Typography>
                                </Box>
                                <Typography variant="body2" color="text.secondary">
                                    Gesamtkosten
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{ xs: 12, md: 3 }}>
                        <Card sx={{ border: '1px solid #e2e8f0' }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                    <EuroIcon sx={{ color: '#f59e0b', mr: 1 }} />
                                    <Typography variant="h6">€{costPerPerson.toFixed(2)}</Typography>
                                </Box>
                                <Typography variant="body2" color="text.secondary">
                                    Pro Person
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{ xs: 12, md: 3 }}>
                        <Card sx={{ border: `1px solid ${budgetStatus === 'success' ? '#10b981' : budgetStatus === 'error' ? '#ef4444' : '#e2e8f0'}` }}>
                            <CardContent>
                                <Alert severity={budgetStatus} sx={{ p: 0, bgcolor: 'transparent' }}>
                                    <Typography variant="body2">
                                        {generalInfo.hasBudget && generalInfo.budget
                                            ? `Budget: €${generalInfo.budget.toFixed(2)}`
                                            : 'Kein Budget festgelegt'
                                        }
                                    </Typography>
                                </Alert>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                {/* Main Content */}
                <Card sx={{
                    border: '1px solid #e2e8f0',
                    borderRadius: '6px',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                    bgcolor: 'white'
                }}>
                    <CardContent sx={{ p: 0 }}>
                        {/* Plan Name */}
                        <Box sx={{ p: 3, borderBottom: '1px solid #e2e8f0' }}>
                            <TextField
                                fullWidth
                                label="Name der Catering-Planung"
                                value={planName}
                                onChange={(e) => setPlanName(e.target.value)}
                                variant="outlined"
                                placeholder="z.B. Firmenfeier 2025"
                            />
                        </Box>

                        {/* Tabs */}
                        <Box sx={{ borderBottom: '1px solid #e2e8f0' }}>
                            <Tabs
                                value={tabValue}
                                onChange={handleTabChange}
                                sx={{
                                    px: 3,
                                    '& .MuiTabs-indicator': {
                                        bgcolor: '#3b82f6',
                                        height: 2
                                    }
                                }}
                            >
                                <Tab icon={<InfoIcon />} iconPosition="start" label="Allgemeine Fragen" />
                                <Tab icon={<RestaurantIcon />} iconPosition="start" label="Speisen & Getränke" />
                                <Tab icon={<DeliveryIcon />} iconPosition="start" label="Logistik & Ausstattung" />
                                <Tab icon={<LocalDiningIcon />} iconPosition="start" label="Rezeptauswahl" />
                            </Tabs>
                        </Box>

                        {/* Tab Panels */}
                        <TabPanel value={tabValue} index={0}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" sx={{ fontWeight: 600, color: '#0f172a', fontSize: '18px', mb: 3 }}>
                                    Allgemeine Informationen
                                </Typography>

                                <Grid container spacing={3}>
                                    <Grid size={{ xs: 12 }}>
                                        <TextField
                                            fullWidth
                                            label="Anlass des Caterings"
                                            value={generalInfo.event.occasion}
                                            onChange={(e) => setGeneralInfo(prev => ({
                                                ...prev,
                                                event: { ...prev.event, occasion: e.target.value }
                                            }))}
                                            placeholder="z.B. Geburtstag, Hochzeit, Firmenfeier"
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <CelebrationIcon sx={{ color: '#64748b' }} />
                                                    </InputAdornment>
                                                ),
                                            }}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 6 }}>
                                        <TextField
                                            fullWidth
                                            label="Datum und Uhrzeit"
                                            type="datetime-local"
                                            value={formatDateForInput(generalInfo.event.date)}
                                            onChange={(e) => setGeneralInfo(prev => ({
                                                ...prev,
                                                event: { ...prev.event, date: new Date(e.target.value) }
                                            }))}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <EventIcon sx={{ color: '#64748b' }} />
                                                    </InputAdornment>
                                                ),
                                            }}
                                            InputLabelProps={{
                                                shrink: true,
                                            }}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 6 }}>
                                        <TextField
                                            fullWidth
                                            label="Dauer (Stunden)"
                                            type="number"
                                            value={generalInfo.event.duration}
                                            onChange={(e) => setGeneralInfo(prev => ({
                                                ...prev,
                                                event: { ...prev.event, duration: Number(e.target.value) }
                                            }))}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <ScheduleIcon sx={{ color: '#64748b' }} />
                                                    </InputAdornment>
                                                ),
                                            }}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12 }}>
                                        <TextField
                                            fullWidth
                                            label="Veranstaltungsort"
                                            value={generalInfo.event.location}
                                            onChange={(e) => setGeneralInfo(prev => ({
                                                ...prev,
                                                event: { ...prev.event, location: e.target.value }
                                            }))}
                                            placeholder="Adresse des Events"
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <LocationIcon sx={{ color: '#64748b' }} />
                                                    </InputAdornment>
                                                ),
                                            }}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12 }}>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                            Anzahl Personen
                                        </Typography>
                                        <Grid container spacing={2}>
                                            <Grid size={{ xs: 12, md: 4 }}>
                                                <TextField
                                                    fullWidth
                                                    label="Männer"
                                                    type="number"
                                                    value={generalInfo.personCount.men}
                                                    onChange={(e) => setGeneralInfo(prev => ({
                                                        ...prev,
                                                        personCount: { ...prev.personCount, men: Number(e.target.value) }
                                                    }))}
                                                    inputProps={{ min: 0 }}
                                                />
                                            </Grid>
                                            <Grid size={{ xs: 12, md: 4 }}>
                                                <TextField
                                                    fullWidth
                                                    label="Frauen"
                                                    type="number"
                                                    value={generalInfo.personCount.women}
                                                    onChange={(e) => setGeneralInfo(prev => ({
                                                        ...prev,
                                                        personCount: { ...prev.personCount, women: Number(e.target.value) }
                                                    }))}
                                                    inputProps={{ min: 0 }}
                                                />
                                            </Grid>
                                            <Grid size={{ xs: 12, md: 4 }}>
                                                <TextField
                                                    fullWidth
                                                    label="Kinder"
                                                    type="number"
                                                    value={generalInfo.personCount.children}
                                                    onChange={(e) => setGeneralInfo(prev => ({
                                                        ...prev,
                                                        personCount: { ...prev.personCount, children: Number(e.target.value) }
                                                    }))}
                                                    inputProps={{ min: 0 }}
                                                />
                                            </Grid>
                                        </Grid>
                                    </Grid>

                                    <Grid size={{ xs: 12 }}>
                                        <FormControlLabel
                                            control={
                                                <Switch
                                                    checked={generalInfo.hasBudget}
                                                    onChange={(e) => setGeneralInfo(prev => ({
                                                        ...prev,
                                                        hasBudget: e.target.checked,
                                                        budget: e.target.checked ? prev.budget || 0 : undefined
                                                    }))}
                                                />
                                            }
                                            label="Festes Budget vorhanden"
                                        />
                                        {generalInfo.hasBudget && (
                                            <TextField
                                                label="Budget (€)"
                                                type="number"
                                                value={generalInfo.budget || ''}
                                                onChange={(e) => setGeneralInfo(prev => ({
                                                    ...prev,
                                                    budget: Number(e.target.value)
                                                }))}
                                                sx={{ ml: 4, width: 200 }}
                                            />
                                        )}
                                    </Grid>
                                </Grid>
                            </Box>
                        </TabPanel>

                        <TabPanel value={tabValue} index={1}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" sx={{ fontWeight: 600, color: '#0f172a', fontSize: '18px', mb: 3 }}>
                                    Speisen & Getränke
                                </Typography>

                                <Grid container spacing={4}>
                                    {/* Catering Art */}
                                    <Grid size={{ xs: 12 }}>
                                        <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                                            <CardContent>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                                    Art des Caterings
                                                </Typography>
                                                <FormControl fullWidth>
                                                    <InputLabel>Catering-Art</InputLabel>
                                                    <Select
                                                        value={food.cateringType}
                                                        label="Catering-Art"
                                                        onChange={(e) => setFood(prev => ({
                                                            ...prev,
                                                            cateringType: e.target.value as CateringType
                                                        }))}
                                                    >
                                                        <MenuItem value="buffet">Buffet</MenuItem>
                                                        <MenuItem value="menu">Menü</MenuItem>
                                                        <MenuItem value="fingerfood">Fingerfood</MenuItem>
                                                        <MenuItem value="flying-buffet">Flying Buffet</MenuItem>
                                                        <MenuItem value="grill-buffet">Grillbuffet</MenuItem>
                                                        <MenuItem value="cold-buffet">Kaltes Buffet</MenuItem>
                                                        <MenuItem value="warm-buffet">Warmes Buffet</MenuItem>
                                                    </Select>
                                                </FormControl>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    {/* Kulinarische Wünsche */}
                                    <Grid size={{ xs: 12, md: 6 }}>
                                        <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                                            <CardContent>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                                    Kulinarische Wünsche
                                                </Typography>
                                                <TextField
                                                    fullWidth
                                                    label="Besondere Wünsche"
                                                    value={food.culinaryWishes}
                                                    onChange={(e) => setFood(prev => ({
                                                        ...prev,
                                                        culinaryWishes: e.target.value
                                                    }))}
                                                    placeholder="z.B. Mediterrane Küche, Regional, International"
                                                    multiline
                                                    rows={3}
                                                />
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    {/* Theme */}
                                    <Grid size={{ xs: 12, md: 6 }}>
                                        <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                                            <CardContent>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                                    Thema
                                                </Typography>
                                                <TextField
                                                    fullWidth
                                                    label="Event-Thema"
                                                    value={food.theme}
                                                    onChange={(e) => setFood(prev => ({
                                                        ...prev,
                                                        theme: e.target.value
                                                    }))}
                                                    placeholder="z.B. Oktoberfest, Italienische Nacht, BBQ"
                                                    multiline
                                                    rows={3}
                                                />
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    {/* Diätetische Einschränkungen */}
                                    <Grid size={{ xs: 12 }}>
                                        <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                                            <CardContent>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                                    Diätetische Einschränkungen
                                                </Typography>
                                                <FormGroup>
                                                    <Grid container spacing={2}>
                                                        {[
                                                            { value: 'vegetarian', label: 'Vegetarisch' },
                                                            { value: 'vegan', label: 'Vegan' },
                                                            { value: 'halal', label: 'Halal' },
                                                            { value: 'kosher', label: 'Koscher' },
                                                            { value: 'gluten-free', label: 'Glutenfrei' },
                                                            { value: 'lactose-free', label: 'Laktosefrei' },
                                                            { value: 'nut-free', label: 'Nussfrei' }
                                                        ].map((restriction) => (
                                                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={restriction.value}>
                                                                <FormControlLabel
                                                                    control={
                                                                        <Checkbox
                                                                            checked={food.dietaryRestrictions.includes(restriction.value as DietaryRestriction)}
                                                                            onChange={(e) => {
                                                                                const value = restriction.value as DietaryRestriction;
                                                                                if (e.target.checked) {
                                                                                    setFood(prev => ({
                                                                                        ...prev,
                                                                                        dietaryRestrictions: [...prev.dietaryRestrictions, value]
                                                                                    }));
                                                                                } else {
                                                                                    setFood(prev => ({
                                                                                        ...prev,
                                                                                        dietaryRestrictions: prev.dietaryRestrictions.filter(r => r !== value)
                                                                                    }));
                                                                                }
                                                                            }}
                                                                        />
                                                                    }
                                                                    label={restriction.label}
                                                                />
                                                            </Grid>
                                                        ))}
                                                    </Grid>
                                                </FormGroup>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    {/* Getränke */}
                                    <Grid size={{ xs: 12 }}>
                                        <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                                            <CardContent>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                                    Getränke
                                                </Typography>
                                                <Grid container spacing={3}>
                                                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                                        <FormControlLabel
                                                            control={
                                                                <Switch
                                                                    checked={food.beverages.alcoholic}
                                                                    onChange={(e) => setFood(prev => ({
                                                                        ...prev,
                                                                        beverages: {
                                                                            ...prev.beverages,
                                                                            alcoholic: e.target.checked
                                                                        }
                                                                    }))}
                                                                />
                                                            }
                                                            label="Alkoholische Getränke"
                                                        />
                                                    </Grid>
                                                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                                        <FormControlLabel
                                                            control={
                                                                <Switch
                                                                    checked={food.beverages.nonAlcoholic}
                                                                    onChange={(e) => setFood(prev => ({
                                                                        ...prev,
                                                                        beverages: {
                                                                            ...prev.beverages,
                                                                            nonAlcoholic: e.target.checked
                                                                        }
                                                                    }))}
                                                                />
                                                            }
                                                            label="Alkoholfreie Getränke"
                                                        />
                                                    </Grid>
                                                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                                        <FormControlLabel
                                                            control={
                                                                <Switch
                                                                    checked={food.beverages.coffee}
                                                                    onChange={(e) => setFood(prev => ({
                                                                        ...prev,
                                                                        beverages: {
                                                                            ...prev.beverages,
                                                                            coffee: e.target.checked
                                                                        }
                                                                    }))}
                                                                />
                                                            }
                                                            label="Kaffee & Tee"
                                                        />
                                                    </Grid>
                                                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                                        <FormControlLabel
                                                            control={
                                                                <Switch
                                                                    checked={food.beverages.water}
                                                                    onChange={(e) => setFood(prev => ({
                                                                        ...prev,
                                                                        beverages: {
                                                                            ...prev.beverages,
                                                                            water: e.target.checked
                                                                        }
                                                                    }))}
                                                                />
                                                            }
                                                            label="Wasser"
                                                        />
                                                    </Grid>
                                                </Grid>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    {/* Zusätzliche Services */}
                                    <Grid size={{ xs: 12 }}>
                                        <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                                            <CardContent>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                                    Zusätzliche Services
                                                </Typography>
                                                <Grid container spacing={3}>
                                                    <Grid size={{ xs: 12, md: 6 }}>
                                                        <FormControlLabel
                                                            control={
                                                                <Switch
                                                                    checked={food.receptionDrinks}
                                                                    onChange={(e) => setFood(prev => ({
                                                                        ...prev,
                                                                        receptionDrinks: e.target.checked
                                                                    }))}
                                                                />
                                                            }
                                                            label="Empfangsgetränke"
                                                        />
                                                        <Typography variant="body2" color="text.secondary" sx={{ ml: 4 }}>
                                                            Getränke zum Empfang der Gäste
                                                        </Typography>
                                                    </Grid>
                                                    <Grid size={{ xs: 12, md: 6 }}>
                                                        <FormControlLabel
                                                            control={
                                                                <Switch
                                                                    checked={food.midnightSnack}
                                                                    onChange={(e) => setFood(prev => ({
                                                                        ...prev,
                                                                        midnightSnack: e.target.checked
                                                                    }))}
                                                                />
                                                            }
                                                            label="Mitternachtsimbiss"
                                                        />
                                                        <Typography variant="body2" color="text.secondary" sx={{ ml: 4 }}>
                                                            Snacks für später am Abend
                                                        </Typography>
                                                    </Grid>
                                                </Grid>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    {/* Übersicht der ausgewählten Optionen */}
                                    <Grid size={{ xs: 12 }}>
                                        <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '8px', bgcolor: '#f8fafc' }}>
                                            <CardContent>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                                    Zusammenfassung
                                                </Typography>
                                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                                                    <Chip
                                                        label={`Catering: ${food.cateringType === 'buffet' ? 'Buffet' :
                                                            food.cateringType === 'menu' ? 'Menü' :
                                                                food.cateringType === 'fingerfood' ? 'Fingerfood' :
                                                                    food.cateringType === 'flying-buffet' ? 'Flying Buffet' :
                                                                        food.cateringType === 'grill-buffet' ? 'Grillbuffet' :
                                                                            food.cateringType === 'cold-buffet' ? 'Kaltes Buffet' :
                                                                                'Warmes Buffet'}`}
                                                        color="primary"
                                                        variant="outlined"
                                                    />
                                                    {food.dietaryRestrictions.map((restriction) => (
                                                        <Chip
                                                            key={restriction}
                                                            label={restriction === 'vegetarian' ? 'Vegetarisch' :
                                                                restriction === 'vegan' ? 'Vegan' :
                                                                    restriction === 'halal' ? 'Halal' :
                                                                        restriction === 'kosher' ? 'Koscher' :
                                                                            restriction === 'gluten-free' ? 'Glutenfrei' :
                                                                                restriction === 'lactose-free' ? 'Laktosefrei' :
                                                                                    'Nussfrei'}
                                                            color="secondary"
                                                            size="small"
                                                        />
                                                    ))}
                                                    {food.receptionDrinks && (
                                                        <Chip label="Empfangsgetränke" color="success" size="small" />
                                                    )}
                                                    {food.midnightSnack && (
                                                        <Chip label="Mitternachtsimbiss" color="success" size="small" />
                                                    )}
                                                </Box>
                                                {(food.culinaryWishes || food.theme) && (
                                                    <Box>
                                                        {food.culinaryWishes && (
                                                            <Typography variant="body2" sx={{ mb: 1 }}>
                                                                <strong>Kulinarische Wünsche:</strong> {food.culinaryWishes}
                                                            </Typography>
                                                        )}
                                                        {food.theme && (
                                                            <Typography variant="body2">
                                                                <strong>Thema:</strong> {food.theme}
                                                            </Typography>
                                                        )}
                                                    </Box>
                                                )}
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                </Grid>
                            </Box>
                        </TabPanel>

                        <TabPanel value={tabValue} index={2}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" sx={{ fontWeight: 600, color: '#0f172a', fontSize: '18px', mb: 3 }}>
                                    Logistik & Ausstattung
                                </Typography>

                                <Grid container spacing={4}>
                                    {/* Aufbau-Verantwortung */}
                                    <Grid size={{ xs: 12 }}>
                                        <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                                            <CardContent>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                                    Aufbau-Verantwortung
                                                </Typography>
                                                <FormControl fullWidth>
                                                    <InputLabel>Wer ist für den Aufbau verantwortlich?</InputLabel>
                                                    <Select
                                                        value={logistics.setupResponsibility}
                                                        label="Wer ist für den Aufbau verantwortlich?"
                                                        onChange={(e) => setLogistics(prev => ({
                                                            ...prev,
                                                            setupResponsibility: e.target.value as 'client' | 'catering' | 'shared'
                                                        }))}
                                                    >
                                                        <MenuItem value="client">Kunde übernimmt Aufbau</MenuItem>
                                                        <MenuItem value="catering">Catering übernimmt Aufbau</MenuItem>
                                                        <MenuItem value="shared">Gemeinsamer Aufbau</MenuItem>
                                                    </Select>
                                                </FormControl>
                                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                                    {logistics.setupResponsibility === 'client' && 'Der Kunde organisiert und führt den kompletten Aufbau durch.'}
                                                    {logistics.setupResponsibility === 'catering' && 'Das Catering-Team übernimmt den kompletten Auf- und Abbau.'}
                                                    {logistics.setupResponsibility === 'shared' && 'Aufbau wird gemeinsam zwischen Kunde und Catering durchgeführt.'}
                                                </Typography>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    {/* Ausstattung */}
                                    <Grid size={{ xs: 12, md: 6 }}>
                                        <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                                            <CardContent>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 3 }}>
                                                    Geschirr & Service
                                                </Typography>
                                                <FormControlLabel
                                                    control={
                                                        <Switch
                                                            checked={logistics.needsTableware}
                                                            onChange={(e) => setLogistics(prev => ({
                                                                ...prev,
                                                                needsTableware: e.target.checked
                                                            }))}
                                                        />
                                                    }
                                                    label="Geschirr & Besteck benötigt"
                                                    sx={{ mb: 2 }}
                                                />
                                                <Typography variant="body2" color="text.secondary" sx={{ ml: 4, mb: 2 }}>
                                                    Teller, Gläser, Besteck, Servietten
                                                </Typography>

                                                <FormControlLabel
                                                    control={
                                                        <Switch
                                                            checked={logistics.needsFurniture}
                                                            onChange={(e) => setLogistics(prev => ({
                                                                ...prev,
                                                                needsFurniture: e.target.checked
                                                            }))}
                                                        />
                                                    }
                                                    label="Mobiliar benötigt"
                                                />
                                                <Typography variant="body2" color="text.secondary" sx={{ ml: 4 }}>
                                                    Tische, Stühle, Stehtische, Buffet-Aufbauten
                                                </Typography>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    {/* Küche & Equipment */}
                                    <Grid size={{ xs: 12, md: 6 }}>
                                        <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                                            <CardContent>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 3 }}>
                                                    Küche & Equipment
                                                </Typography>
                                                <FormControlLabel
                                                    control={
                                                        <Switch
                                                            checked={logistics.hasKitchen}
                                                            onChange={(e) => setLogistics(prev => ({
                                                                ...prev,
                                                                hasKitchen: e.target.checked,
                                                                // Wenn Küche vorhanden, mobile Küche meist nicht nötig
                                                                needsMobileKitchen: e.target.checked ? false : prev.needsMobileKitchen
                                                            }))}
                                                        />
                                                    }
                                                    label="Küche vor Ort verfügbar"
                                                    sx={{ mb: 2 }}
                                                />
                                                <Typography variant="body2" color="text.secondary" sx={{ ml: 4, mb: 2 }}>
                                                    Funktionsfähige Küche mit Herd, Ofen, etc.
                                                </Typography>

                                                <FormControlLabel
                                                    control={
                                                        <Switch
                                                            checked={logistics.needsMobileKitchen}
                                                            onChange={(e) => setLogistics(prev => ({
                                                                ...prev,
                                                                needsMobileKitchen: e.target.checked,
                                                                // Wenn mobile Küche gewählt, normale Küche deaktivieren
                                                                hasKitchen: e.target.checked ? false : prev.hasKitchen
                                                            }))}
                                                            disabled={logistics.hasKitchen}
                                                        />
                                                    }
                                                    label="Mobile Küche benötigt"
                                                />
                                                <Typography variant="body2" color="text.secondary" sx={{ ml: 4 }}>
                                                    Temporäre Küche für die Veranstaltung
                                                </Typography>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    {/* Lieferung & Anmerkungen */}
                                    <Grid size={{ xs: 12 }}>
                                        <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                                            <CardContent>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                                    Lieferung & Besondere Hinweise
                                                </Typography>
                                                <TextField
                                                    fullWidth
                                                    label="Anlieferung & Logistik"
                                                    value={logistics.deliveryNotes}
                                                    onChange={(e) => setLogistics(prev => ({
                                                        ...prev,
                                                        deliveryNotes: e.target.value
                                                    }))}
                                                    placeholder="z.B. Anlieferung über Hintereingang, Parkplätze für LKW vorhanden, Aufzug bis 3. Stock, etc."
                                                    multiline
                                                    rows={4}
                                                />
                                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                                    Wichtige Informationen für Anlieferung, Aufbau und Logistik
                                                </Typography>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    {/* Logistik-Checkliste */}
                                    <Grid size={{ xs: 12 }}>
                                        <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '8px', bgcolor: '#f8fafc' }}>
                                            <CardContent>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                                                    Logistik-Übersicht
                                                </Typography>

                                                <Grid container spacing={3}>
                                                    <Grid size={{ xs: 12, md: 6 }}>
                                                        <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                                                            Verantwortlichkeiten:
                                                        </Typography>
                                                        <Chip
                                                            label={logistics.setupResponsibility === 'client' ? 'Kunde übernimmt Aufbau' :
                                                                logistics.setupResponsibility === 'catering' ? 'Catering übernimmt Aufbau' :
                                                                    'Gemeinsamer Aufbau'}
                                                            color={logistics.setupResponsibility === 'catering' ? 'success' :
                                                                logistics.setupResponsibility === 'shared' ? 'warning' : 'info'}
                                                            variant="outlined"
                                                        />
                                                    </Grid>

                                                    <Grid size={{ xs: 12, md: 6 }}>
                                                        <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                                                            Benötigte Ausstattung:
                                                        </Typography>
                                                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                                            {logistics.needsTableware && (
                                                                <Chip label="Geschirr & Service" color="primary" size="small" />
                                                            )}
                                                            {logistics.needsFurniture && (
                                                                <Chip label="Mobiliar" color="primary" size="small" />
                                                            )}
                                                            {logistics.hasKitchen && (
                                                                <Chip label="Küche vorhanden" color="success" size="small" />
                                                            )}
                                                            {logistics.needsMobileKitchen && (
                                                                <Chip label="Mobile Küche" color="warning" size="small" />
                                                            )}
                                                            {!logistics.needsTableware && !logistics.needsFurniture &&
                                                                !logistics.hasKitchen && !logistics.needsMobileKitchen && (
                                                                    <Chip label="Keine zusätzliche Ausstattung" color="default" size="small" />
                                                                )}
                                                        </Box>
                                                    </Grid>

                                                    {logistics.deliveryNotes && (
                                                        <Grid size={{ xs: 12 }}>
                                                            <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                                                                Lieferhinweise:
                                                            </Typography>
                                                            <Paper sx={{ p: 2, bgcolor: 'white', border: '1px solid #e2e8f0' }}>
                                                                <Typography variant="body2">
                                                                    {logistics.deliveryNotes}
                                                                </Typography>
                                                            </Paper>
                                                        </Grid>
                                                    )}
                                                </Grid>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                </Grid>
                            </Box>
                        </TabPanel>

                        <TabPanel value={tabValue} index={3}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" sx={{ fontWeight: 600, color: '#0f172a', fontSize: '18px', mb: 3 }}>
                                    Rezeptauswahl
                                </Typography>

                                <CateringRecipeSelector
                                    cateringType={food.cateringType}
                                    personCount={generalInfo.personCount}
                                    dietaryRestrictions={food.dietaryRestrictions}
                                    budget={generalInfo.hasBudget ? generalInfo.budget : undefined}
                                    selectedRecipes={selectedRecipes}
                                    onRecipesChange={setSelectedRecipes}
                                />
                            </Box>
                        </TabPanel>

                        {/* Action Buttons */}
                        <Divider />
                        <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Button
                                onClick={() => navigate('/catering')}
                                sx={{ color: '#64748b' }}
                            >
                                Abbrechen
                            </Button>
                            <Button
                                variant="contained"
                                onClick={handleSave}
                                disabled={saving}
                                startIcon={<SaveIcon />}
                                sx={{
                                    bgcolor: '#3b82f6',
                                    '&:hover': { bgcolor: '#2563eb' }
                                }}
                            >
                                {saving ? 'Speichern...' : 'Speichern'}
                            </Button>
                        </Box>
                    </CardContent>
                </Card>

                {/* Snackbar */}
                <Snackbar
                    open={snackbar.open}
                    autoHideDuration={6000}
                    onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
                >
                    <Alert
                        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
                        severity={snackbar.severity}
                    >
                        {snackbar.message}
                    </Alert>
                </Snackbar>
            </Container>
        </Box>
    );
};