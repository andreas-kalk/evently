import {
    Add as AddIcon,
    Delete as DeleteIcon,
    Edit as EditIcon,
    Visibility as VisibilityIcon
} from '@mui/icons-material';
import {
    Alert,
    Box,
    Button,
    Card,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    IconButton,
    Paper,
    Snackbar,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    Tooltip,
    Typography
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { Fragment, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DropDownFilterComponent } from '../components/filter/DropDownFilterComponent';
import { FilterActionButton } from '../components/filter/FilterActionButton';
import { SearchFilterComponent } from '../components/filter/TextFilterComponent';
import { HeaderComponent } from '../components/HeaderComponent';
import { StatisticCardComponent } from '../components/StatisticCardComponent';
import { Ingredient, IngredientCategory } from '../types';

export const IngredientsOverviewPage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [ingredients, setIngredients] = useState<Ingredient[]>([]);
    const [categories, setCategories] = useState<IngredientCategory[]>([]);
    const [filteredIngredients, setFilteredIngredients] = useState<Ingredient[]>([]);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

    // Filters and search
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [bioFilter, setBioFilter] = useState('');
    const [activeFilter, setActiveFilter] = useState('active');

    // Pagination
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(25);

    // Delete dialog
    const [deleteDialog, setDeleteDialog] = useState({ open: false, ingredient: null as Ingredient | null });

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [ingredients, searchTerm, categoryFilter, bioFilter, activeFilter]);

    const loadData = async () => {
        setLoading(true);
        try {
            await Promise.all([
                fetchIngredients(),
                fetchCategories()
            ]);
            setSnackbar({ open: true, message: 'Zutaten geladen', severity: 'success' });
        } catch (error) {
            console.error('Error loading ingredients:', error);
            setSnackbar({ open: true, message: 'Fehler beim Laden der Zutaten', severity: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const fetchIngredients = async () => {
        try {
            const response = await fetch('http://localhost:8080/ingredients');
            if (!response.ok) throw new Error('Failed to fetch ingredients');
            const data = await response.json();
            setIngredients(data);
        } catch (err) {
            console.error('Error fetching ingredients:', err);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await fetch('http://localhost:8080/categories/ingredient');
            if (!response.ok) throw new Error('Failed to fetch categories');
            const data = await response.json();
            setCategories(data);
        } catch (err) {
            console.error('Error fetching categories:', err);
        }
    };

    const applyFilters = () => {
        let filtered = ingredients;

        // Search filter
        if (searchTerm) {
            filtered = filtered.filter(ingredient =>
                ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                ingredient.category.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Category filter
        if (categoryFilter) {
            filtered = filtered.filter(ingredient => ingredient.category.id === categoryFilter);
        }

        // Bio filter
        if (bioFilter) {
            const isBio = bioFilter === 'true';
            filtered = filtered.filter(ingredient => ingredient.bio === isBio);
        }

        // Active filter
        if (activeFilter === 'active') {
            filtered = filtered.filter(ingredient => ingredient.active);
        } else if (activeFilter === 'inactive') {
            filtered = filtered.filter(ingredient => !ingredient.active);
        }

        setFilteredIngredients(filtered);
        setPage(0); // Reset pagination
    };

    const handleDeleteClick = (ingredient: Ingredient) => {
        setDeleteDialog({ open: true, ingredient });
    };

    const handleDeleteConfirm = async () => {
        if (!deleteDialog.ingredient) return;

        const url = `http://localhost:8080/ingredients/${deleteDialog.ingredient.id}`
        try {
            const response = await fetch(url, {
                method: "DELETE",
            });

            // Mock delete
            setIngredients(prev => prev.filter(i => i.id !== deleteDialog.ingredient!.id));
            setSnackbar({ open: true, message: 'Zutat gelöscht', severity: 'success' });
        } catch (error) {
            console.error('Error deleting ingredient:', error);
            setSnackbar({ open: true, message: 'Fehler beim Löschen', severity: 'error' });
        } finally {
            setDeleteDialog({ open: false, ingredient: null });
        }
    };

    const getCurrentPrice = (ingredient: Ingredient) => {
        if (ingredient.prices.length === 0) return null;
        return ingredient.prices.reduce((latest, price) =>
            new Date(price.date) > new Date(latest.date) ? price : latest
        );
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR',
            minimumFractionDigits: 2
        }).format(price);
    };

    const paginatedIngredients = filteredIngredients.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );

    return (
        <Fragment>
            {/* Header */}
            <HeaderComponent title="Zutaten & Lebensmittel" subtitle="Verwalten Sie alle Zutaten für Ihre Rezepte"
                breadcrumbs={[
                    { label: 'Dashboard', to: '/' },
                    { label: 'Zutaten' }
                ]} />

            {/* Filters and Actions */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                    <SearchFilterComponent searchTerm={searchTerm} setSearchTerm={setSearchTerm} placeholder='Zutaten suchen...' />
                </Grid>
                <Grid size={{ xs: 12, md: 6, lg: 2 }}>
                    <DropDownFilterComponent label='Kategorie' elements={categories.map(c => ({ id: c.id, label: c.name }))} selectedValue={categoryFilter} onChange={setCategoryFilter} />
                </Grid>
                <Grid size={{ xs: 12, md: 6, lg: 2 }}>
                    <DropDownFilterComponent label='Bio' elements={[
                        { id: 'true', label: 'Bio' },
                        { id: 'false', label: 'Konventionell' }
                    ]} selectedValue={bioFilter} onChange={setBioFilter} />
                </Grid>
                <Grid size={{ xs: 12, md: 6, lg: 2 }}>
                    <DropDownFilterComponent label='Status' elements={[
                        { id: 'active', label: 'Aktiv' },
                        { id: 'inactive', label: 'Inaktiv' }
                    ]} selectedValue={activeFilter} onChange={setActiveFilter} />
                </Grid>
                <Grid size={{ xs: 12, md: 12, lg: 3 }}>
                    <FilterActionButton onClick={() => { navigate('/ingredients/new') }} label="Neue Zutat" startIcon={<AddIcon />} />
                </Grid>
            </Grid>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatisticCardComponent title={ingredients.length} subtitle="Zutaten gesamt" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatisticCardComponent title={ingredients.filter(i => i.bio).length} titleColor='#10b981' subtitle="Aktive Zutaten" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatisticCardComponent title={categories.length} titleColor='#f59e0b' subtitle="Kategorien" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatisticCardComponent title={filteredIngredients.length} titleColor='#6366f1' subtitle="Gefilterte Ergebnisse" />
                </Grid>
            </Grid>

            {/* Ingredients Table */}
            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '6px' }}>
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ bgcolor: '#f8fafc' }}>
                                <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Kategorie</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Bio</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Aktueller Preis</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Preis/kg</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Anbieter</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                                <TableCell sx={{ fontWeight: 600 }} align="center">Aktionen</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {paginatedIngredients.map((ingredient) => {
                                const currentPrice = getCurrentPrice(ingredient);
                                return (
                                    <TableRow key={ingredient.id} hover>
                                        <TableCell>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                    {ingredient.name}
                                                </Typography>
                                                {ingredient.allergens.length > 0 && (
                                                    <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5 }}>
                                                        {ingredient.allergens.slice(0, 2).map((allergen) => (
                                                            <Chip
                                                                key={allergen.id}
                                                                label={allergen.id}
                                                                size="small"
                                                                color="warning"
                                                                sx={{ fontSize: '0.7rem', height: '16px' }}
                                                            />
                                                        ))}
                                                        {ingredient.allergens.length > 2 && (
                                                            <Chip
                                                                label={`+${ingredient.allergens.length - 2}`}
                                                                size="small"
                                                                color="default"
                                                                sx={{ fontSize: '0.7rem', height: '16px' }}
                                                            />
                                                        )}
                                                    </Box>
                                                )}
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={ingredient.category.name}
                                                variant="outlined"
                                                size="small"
                                            />
                                        </TableCell>
                                        <TableCell>
                                            {ingredient.bio ? (
                                                <Chip label="Bio" color="success" size="small" />
                                            ) : (
                                                <Chip label="Konventionell" color="default" size="small" />
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            {currentPrice ? (
                                                <Box>
                                                    <Typography variant="body2">
                                                        {formatPrice(currentPrice.price)}
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                        {currentPrice.quantity} {currentPrice.unit.shortName}
                                                    </Typography>
                                                </Box>
                                            ) : (
                                                <Typography variant="body2" color="text.secondary">
                                                    Kein Preis
                                                </Typography>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            {currentPrice ? (
                                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                    {formatPrice(currentPrice.pricePerKilo)}/kg
                                                </Typography>
                                            ) : (
                                                <Typography variant="body2" color="text.secondary">
                                                    -
                                                </Typography>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            {currentPrice ? (
                                                <Typography variant="body2">
                                                    {currentPrice.provider}
                                                </Typography>
                                            ) : (
                                                <Typography variant="body2" color="text.secondary">
                                                    -
                                                </Typography>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={ingredient.active ? 'Aktiv' : 'Inaktiv'}
                                                color={ingredient.active ? 'success' : 'default'}
                                                size="small"
                                            />
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                                                <Tooltip title="Anzeigen">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => navigate(`/ingredients/${ingredient.id}`)}
                                                    >
                                                        <VisibilityIcon />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Bearbeiten">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => navigate(`/ingredients/${ingredient.id}/edit`)}
                                                    >
                                                        <EditIcon />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Löschen">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleDeleteClick(ingredient)}
                                                        color="error"
                                                    >
                                                        <DeleteIcon />
                                                    </IconButton>
                                                </Tooltip>
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>

                <TablePagination
                    component="div"
                    count={filteredIngredients.length}
                    page={page}
                    onPageChange={(_, newPage) => setPage(newPage)}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={(e) => {
                        setRowsPerPage(parseInt(e.target.value, 10));
                        setPage(0);
                    }}
                    rowsPerPageOptions={[10, 25, 50, 100]}
                    labelRowsPerPage="Zeilen pro Seite:"
                    labelDisplayedRows={({ from, to, count }) => `${from}-${to} von ${count}`}
                />
            </Card>

            {/* Delete Dialog */}
            <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, ingredient: null })}>
                <DialogTitle>Zutat löschen</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Möchten Sie die Zutat "{deleteDialog.ingredient?.name}" wirklich löschen?
                        Diese Aktion kann nicht rückgängig gemacht werden.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialog({ open: false, ingredient: null })}>
                        Abbrechen
                    </Button>
                    <Button onClick={handleDeleteConfirm} color="error" variant="contained">
                        Löschen
                    </Button>
                </DialogActions>
            </Dialog>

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
        </Fragment>
    );
};