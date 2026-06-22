import {
    Add as AddIcon,
    Delete as DeleteIcon,
    Edit as EditIcon,
    Euro as EuroIcon,
    Event as EventIcon,
    Group as GroupIcon,
    MoreVert as MoreVertIcon,
    Restaurant as RestaurantIcon,
    Search as SearchIcon
} from '@mui/icons-material';
import {
    Box,
    Breadcrumbs,
    Button,
    Card,
    CardContent,
    Chip,
    Container,
    IconButton,
    InputAdornment,
    Link,
    Menu,
    MenuItem,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CateringPlan, CateringType } from '../types';

const CATERING_TYPE_LABELS: Record<CateringType, string> = {
    'buffet': 'Buffet',
    'menu': 'Menü',
    'fingerfood': 'Fingerfood',
    'flying-buffet': 'Flying Buffet',
    'grill-buffet': 'Grillbuffet',
    'cold-buffet': 'Kaltes Buffet',
    'warm-buffet': 'Warmes Buffet'
};

export const CateringOverviewPage = () => {
    const navigate = useNavigate();
    const [plans, setPlans] = useState<CateringPlan[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);

    useEffect(() => {
        fetchPlans();
    }, []);

    const fetchPlans = async () => {
        try {
            // Dummy data for demonstration
            const dummyPlans: CateringPlan[] = [
                {
                    id: '1',
                    name: 'Firmenfeier 2025',
                    generalInfo: {
                        event: {
                            occasion: 'Firmenfeier',
                            date: new Date('2025-12-15T18:00:00'),
                            location: 'Konferenzzentrum München',
                            duration: 6
                        },
                        personCount: { men: 25, women: 30, children: 5 },
                        hasBudget: true,
                        budget: 2500
                    },
                    food: {
                        cateringType: 'buffet',
                        culinaryWishes: 'Internationale Küche',
                        theme: 'International',
                        dietaryRestrictions: ['vegetarian'],
                        beverages: { alcoholic: true, nonAlcoholic: true, coffee: true, water: true },
                        receptionDrinks: true,
                        midnightSnack: false
                    },
                    logistics: {
                        setupResponsibility: 'catering',
                        needsTableware: true,
                        needsFurniture: false,
                        hasKitchen: true,
                        needsMobileKitchen: false,
                        deliveryNotes: 'Anlieferung über Hintereingang'
                    },
                    selectedRecipes: [],
                    totalCost: 2350,
                    costPerPerson: 39.17,
                    budgetCompliance: {
                        withinBudget: true,
                        percentage: 94
                    },
                    createdAt: new Date('2025-01-15'),
                    updatedAt: new Date('2025-01-16')
                },
                {
                    id: '2',
                    name: 'Hochzeit Müller',
                    generalInfo: {
                        event: {
                            occasion: 'Hochzeit',
                            date: new Date('2025-08-22T15:00:00'),
                            location: 'Schloss Neuschwanstein',
                            duration: 8
                        },
                        personCount: { men: 40, women: 45, children: 15 },
                        hasBudget: true,
                        budget: 5000
                    },
                    food: {
                        cateringType: 'menu',
                        culinaryWishes: 'Gehobene bayerische Küche',
                        theme: 'Bayerisch',
                        dietaryRestrictions: ['vegetarian', 'gluten-free'],
                        beverages: { alcoholic: true, nonAlcoholic: true, coffee: true, water: true },
                        receptionDrinks: true,
                        midnightSnack: true
                    },
                    logistics: {
                        setupResponsibility: 'catering',
                        needsTableware: true,
                        needsFurniture: true,
                        hasKitchen: false,
                        needsMobileKitchen: true,
                        deliveryNotes: 'Aufbau ab 12:00 Uhr möglich'
                    },
                    selectedRecipes: [],
                    totalCost: 5200,
                    costPerPerson: 52,
                    budgetCompliance: {
                        withinBudget: false,
                        overBudgetBy: 200,
                        percentage: 104
                    },
                    createdAt: new Date('2025-01-10'),
                    updatedAt: new Date('2025-01-18')
                }
            ];

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));
            setPlans(dummyPlans);
        } catch (error) {
            console.error('Error fetching plans:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, planId: string) => {
        setMenuAnchorEl(event.currentTarget);
        setSelectedPlanId(planId);
    };

    const handleMenuClose = () => {
        setMenuAnchorEl(null);
        setSelectedPlanId(null);
    };

    const handleEdit = (planId: string) => {
        navigate(`/catering/plans/${planId}`);
        handleMenuClose();
    };

    const handleDelete = async (planId: string) => {
        if (window.confirm('Möchten Sie diesen Catering-Plan wirklich löschen?')) {
            // Dummy implementation
            setPlans(prev => prev.filter(plan => plan.id !== planId));
        }
        handleMenuClose();
    };

    const filteredPlans = plans.filter(plan =>
        plan.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plan.generalInfo.event.occasion.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const formatDate = (date: Date) => {
        return new Intl.DateTimeFormat('de-DE', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(date);
    };

    const getTotalPersons = (plan: CateringPlan) => {
        return plan.generalInfo.personCount.men +
            plan.generalInfo.personCount.women +
            plan.generalInfo.personCount.children;
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
                <Typography>Laden...</Typography>
            </Box>
        );
    }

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
                            Catering-Planungen
                        </Typography>
                        <Typography variant="body1" sx={{ color: '#64748b', fontSize: '16px' }}>
                            Verwalten Sie Ihre Catering-Planungen und Events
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
                        <Typography sx={{ color: '#334155', fontSize: '14px', fontWeight: 500 }}>
                            Catering
                        </Typography>
                    </Breadcrumbs>
                </Box>

                {/* Controls */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <TextField
                        placeholder="Catering-Planungen durchsuchen..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}
                        sx={{ minWidth: 300 }}
                    />

                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <Button
                            variant="outlined"
                            onClick={() => navigate('/catering/config')}
                            sx={{ borderColor: '#e2e8f0', color: '#64748b' }}
                        >
                            Konfiguration
                        </Button>
                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={() => navigate('/catering/plans/new')}
                            sx={{
                                bgcolor: '#3b82f6',
                                '&:hover': { bgcolor: '#2563eb' }
                            }}
                        >
                            Neue Planung
                        </Button>
                    </Box>
                </Box>

                {/* Plans Table */}
                <Card sx={{
                    border: '1px solid #e2e8f0',
                    borderRadius: '6px',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                    bgcolor: 'white'
                }}>
                    <CardContent sx={{ p: 0 }}>
                        {filteredPlans.length === 0 ? (
                            <Box sx={{ p: 6, textAlign: 'center' }}>
                                <RestaurantIcon sx={{ fontSize: 64, color: '#cbd5e1', mb: 2 }} />
                                <Typography variant="h6" sx={{ color: '#64748b', mb: 1 }}>
                                    {searchTerm ? 'Keine Planungen gefunden' : 'Noch keine Catering-Planungen'}
                                </Typography>
                                <Typography variant="body2" sx={{ color: '#94a3b8', mb: 3 }}>
                                    {searchTerm
                                        ? 'Versuchen Sie andere Suchbegriffe'
                                        : 'Erstellen Sie Ihre erste Catering-Planung'
                                    }
                                </Typography>
                                {!searchTerm && (
                                    <Button
                                        variant="contained"
                                        startIcon={<AddIcon />}
                                        onClick={() => navigate('/catering/plans/new')}
                                        sx={{
                                            bgcolor: '#3b82f6',
                                            '&:hover': { bgcolor: '#2563eb' }
                                        }}
                                    >
                                        Neue Planung erstellen
                                    </Button>
                                )}
                            </Box>
                        ) : (
                            <TableContainer>
                                <Table>
                                    <TableHead>
                                        <TableRow sx={{ bgcolor: '#f8fafc' }}>
                                            <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Event</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Datum</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Personen</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Art</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Kosten</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Budget</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Aktionen</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {filteredPlans.map((plan) => (
                                            <TableRow
                                                key={plan.id}
                                                sx={{
                                                    '&:hover': { bgcolor: '#f8fafc' },
                                                    cursor: 'pointer'
                                                }}
                                                onClick={() => handleEdit(plan.id)}
                                            >
                                                <TableCell>
                                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                        {plan.name}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                        <EventIcon sx={{ fontSize: 16, color: '#64748b' }} />
                                                        <Typography variant="body2">
                                                            {plan.generalInfo.event.occasion}
                                                        </Typography>
                                                    </Box>
                                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                                        {plan.generalInfo.event.location}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="body2">
                                                        {formatDate(plan.generalInfo.event.date)}
                                                    </Typography>
                                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                                        {plan.generalInfo.event.duration}h Dauer
                                                    </Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                        <GroupIcon sx={{ fontSize: 16, color: '#64748b' }} />
                                                        <Typography variant="body2">
                                                            {getTotalPersons(plan)}
                                                        </Typography>
                                                    </Box>
                                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                                        M: {plan.generalInfo.personCount.men},
                                                        F: {plan.generalInfo.personCount.women},
                                                        K: {plan.generalInfo.personCount.children}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Chip
                                                        label={CATERING_TYPE_LABELS[plan.food.cateringType]}
                                                        size="small"
                                                        variant="outlined"
                                                        sx={{ fontSize: '12px' }}
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                        <EuroIcon sx={{ fontSize: 16, color: '#64748b' }} />
                                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                            {plan.totalCost.toFixed(2)}
                                                        </Typography>
                                                    </Box>
                                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                                        €{plan.costPerPerson.toFixed(2)}/Person
                                                    </Typography>
                                                </TableCell>
                                                <TableCell>
                                                    {plan.generalInfo.hasBudget ? (
                                                        <Chip
                                                            label={plan.budgetCompliance.withinBudget ? 'Eingehalten' : 'Überschritten'}
                                                            size="small"
                                                            color={plan.budgetCompliance.withinBudget ? 'success' : 'error'}
                                                            variant="outlined"
                                                            sx={{ fontSize: '12px' }}
                                                        />
                                                    ) : (
                                                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                                            Kein Budget
                                                        </Typography>
                                                    )}
                                                </TableCell>
                                                <TableCell onClick={(e) => e.stopPropagation()}>
                                                    <IconButton
                                                        size="small"
                                                        onClick={(e) => handleMenuOpen(e, plan.id)}
                                                    >
                                                        <MoreVertIcon />
                                                    </IconButton>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        )}
                    </CardContent>
                </Card>

                {/* Context Menu */}
                <Menu
                    anchorEl={menuAnchorEl}
                    open={Boolean(menuAnchorEl)}
                    onClose={handleMenuClose}
                >
                    <MenuItem onClick={() => selectedPlanId && handleEdit(selectedPlanId)}>
                        <EditIcon sx={{ mr: 1, fontSize: 16 }} />
                        Bearbeiten
                    </MenuItem>
                    <MenuItem
                        onClick={() => selectedPlanId && handleDelete(selectedPlanId)}
                        sx={{ color: 'error.main' }}
                    >
                        <DeleteIcon sx={{ mr: 1, fontSize: 16 }} />
                        Löschen
                    </MenuItem>
                </Menu>
            </Container>
        </Box>
    );
};