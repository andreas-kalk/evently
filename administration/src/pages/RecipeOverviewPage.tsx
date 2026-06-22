import {
    Add as AddIcon,
    Delete as DeleteIcon,
    Edit as EditIcon,
    Restaurant as RestaurantIcon,
    AccessTime as TimeIcon,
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
    List,
    ListItem,
    ListItemText,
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
import { Recipe, RecipeCategory } from '../types';

export const RecipeOverviewPage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [categories, setCategories] = useState<RecipeCategory[]>([]);
    const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

    // Filters and search
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [activeFilter, setActiveFilter] = useState('active');

    // Pagination
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(25);

    // Delete dialog
    const [deleteDialog, setDeleteDialog] = useState({ open: false, recipe: null as Recipe | null });

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [recipes, searchTerm, categoryFilter, activeFilter]);

    const loadData = async () => {
        setLoading(true);
        try {
            await Promise.all([
                fetchRecipes(),
                fetchCategories()
            ]);
            setSnackbar({ open: true, message: 'Rezepte geladen', severity: 'success' });
        } catch (error) {
            console.error('Error loading recipes:', error);
            setSnackbar({ open: true, message: 'Fehler beim Laden der Rezepte', severity: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const fetchRecipes = async () => {
        try {
            const response = await fetch('http://localhost:8080/recipes');
            if (!response.ok) throw new Error('Failed to fetch recipes');
            const data = await response.json();
            setRecipes(data);
        } catch (err) {
            console.error('Error fetching recipes:', err);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await fetch('http://localhost:8080/categories/recipe');
            if (!response.ok) throw new Error('Failed to fetch categories');
            const data = await response.json();
            setCategories(data);
        } catch (err) {
            console.error('Error fetching categories:', err);
        }
    };

    const applyFilters = () => {
        let filtered = recipes;

        // Search filter
        if (searchTerm) {
            filtered = filtered.filter(recipe =>
                recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (recipe.description && recipe.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (recipe.category && recipe.category.name.toLowerCase().includes(searchTerm.toLowerCase()))
            );
        }

        // Category filter
        if (categoryFilter) {
            filtered = filtered.filter(recipe => recipe.category?.id === categoryFilter);
        }

        // Active filter
        if (activeFilter === 'active') {
            filtered = filtered.filter(recipe => recipe.active);
        } else if (activeFilter === 'inactive') {
            filtered = filtered.filter(recipe => !recipe.active);
        }

        setFilteredRecipes(filtered);
        setPage(0); // Reset pagination
    };

    const handleDeleteClick = (recipe: Recipe) => {
        setDeleteDialog({ open: true, recipe });
    };

    const handleDeleteConfirm = async () => {
        if (!deleteDialog.recipe) return;

        const url = `http://localhost:8080/recipes/${deleteDialog.recipe.id}`
        try {
            const response = await fetch(url, {
                method: "DELETE",
            });

            // Mock delete
            setRecipes(prev => prev.filter(r => r.id !== deleteDialog.recipe!.id));
            setSnackbar({ open: true, message: 'Rezept gelöscht', severity: 'success' });
        } catch (error) {
            console.error('Error deleting recipe:', error);
            setSnackbar({ open: true, message: 'Fehler beim Löschen', severity: 'error' });
        } finally {
            setDeleteDialog({ open: false, recipe: null });
        }
    };

    const formatTime = (minutes: number) => {
        if (minutes < 60) {
            return `${minutes} Min`;
        }
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}min` : `${hours}h`;
    };

    const getTotalCost = (recipe: Recipe) => {
        if (recipe.calculations.length === 0) return null;
        return recipe.calculations.reduce((total, calc) => total + calc.costOfGoods, 0);
    };

    const getSellingPrice = (recipe: Recipe) => {
        if (recipe.calculations.length === 0) return null;
        return recipe.calculations.reduce((total, calc) => total + calc.sellingPrice, 0);
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR',
            minimumFractionDigits: 2
        }).format(price);
    };

    const paginatedRecipes = filteredRecipes.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );

    return (
        <Fragment>
            {/* Header */}
            <HeaderComponent
                title="Rezepte"
                subtitle="Verwalten Sie alle Rezepte für Ihre Events"
                breadcrumbs={[
                    { label: 'Dashboard', to: '/' },
                    { label: 'Rezepte' }
                ]}
            />

            {/* Filters and Actions */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 6, lg: 4 }}>
                    <SearchFilterComponent
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        placeholder='Rezepte suchen...'
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                    <DropDownFilterComponent
                        label='Kategorie'
                        elements={categories.map(c => ({ id: c.id, label: c.name }))}
                        selectedValue={categoryFilter}
                        onChange={setCategoryFilter}
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 6, lg: 2 }}>
                    <DropDownFilterComponent
                        label='Status'
                        elements={[
                            { id: 'active', label: 'Aktiv' },
                            { id: 'inactive', label: 'Inaktiv' }
                        ]}
                        selectedValue={activeFilter}
                        onChange={setActiveFilter}
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 12, lg: 3 }}>
                    <FilterActionButton
                        onClick={() => { navigate('/recipes/new') }}
                        label="Neues Rezept"
                        startIcon={<AddIcon />}
                    />
                </Grid>
            </Grid>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatisticCardComponent
                        title={recipes.length}
                        subtitle="Rezepte gesamt"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatisticCardComponent
                        title={recipes.filter(r => r.active).length}
                        titleColor='#10b981'
                        subtitle="Aktive Rezepte"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatisticCardComponent
                        title={categories.length}
                        titleColor='#f59e0b'
                        subtitle="Kategorien"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatisticCardComponent
                        title={filteredRecipes.length}
                        titleColor='#6366f1'
                        subtitle="Gefilterte Ergebnisse"
                    />
                </Grid>
            </Grid>

            {/* Recipes Table */}
            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '6px' }}>
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ bgcolor: '#f8fafc' }}>
                                <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Kategorie</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Zeit</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Portionen</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Kosten</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Verkaufspreis</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                                <TableCell sx={{ fontWeight: 600 }} align="center">Aktionen</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {paginatedRecipes.map((recipe) => {
                                const totalCost = getTotalCost(recipe);
                                const sellingPrice = getSellingPrice(recipe);
                                return (
                                    <TableRow key={recipe.id} hover>
                                        <TableCell>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                    {recipe.title}
                                                </Typography>
                                                {recipe.description && (
                                                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                                                        {recipe.description.length > 60
                                                            ? `${recipe.description.substring(0, 60)}...`
                                                            : recipe.description
                                                        }
                                                    </Typography>
                                                )}
                                                {recipe.allergens.length > 0 && (
                                                    <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5 }}>
                                                        {recipe.allergens.slice(0, 3).map((allergen) => (
                                                            <Chip
                                                                key={allergen.id}
                                                                label={allergen.id}
                                                                size="small"
                                                                color="warning"
                                                                sx={{ fontSize: '0.7rem', height: '16px' }}
                                                            />
                                                        ))}
                                                        {recipe.allergens.length > 3 && (
                                                            <Chip
                                                                label={`+${recipe.allergens.length - 3}`}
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
                                            {recipe.category ? (
                                                <Chip
                                                    label={recipe.category.name}
                                                    variant="outlined"
                                                    size="small"
                                                />
                                            ) : (
                                                <Typography variant="body2" color="text.secondary">
                                                    Keine Kategorie
                                                </Typography>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                <TimeIcon fontSize="small" color="disabled" />
                                                <Typography variant="body2">
                                                    {formatTime(recipe.estimatedTime)}
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                <RestaurantIcon fontSize="small" color="disabled" />
                                                <Typography variant="body2">
                                                    {recipe.portions.length === 0 ? (
                                                        <Typography variant="body2" color="text.secondary">
                                                            Nicht definiert
                                                        </Typography>
                                                    ) : (
                                                        <>
                                                            {recipe.portions.sort((a, b) => a.quantity - b.quantity).map(p => `${p.quantity} ${p.unit.shortName}`).join(', ')}
                                                        </>
                                                    )}
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            {totalCost !== null ? (
                                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                    {formatPrice(totalCost)}
                                                </Typography>
                                            ) : (
                                                <Typography variant="body2" color="text.secondary">
                                                    Nicht kalkuliert
                                                </Typography>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            {recipe.calculations.length === 0 ? (
                                                <Typography variant="body2" color="text.secondary">
                                                    Nicht kalkuliert
                                                </Typography>
                                            ) : (
                                                <>
                                                    {
                                                        recipe.calculations.sort((a, b) => a.label.localeCompare(b.label)).map(calc => (
                                                            <Box key={calc.id}>
                                                                <List sx={{ py: 0 }}>
                                                                    <ListItem sx={{ py: 0, m: 0 }}>
                                                                        <ListItemText primary={calc.label}
                                                                            secondary={(calc.sellingPrice ? ` ${formatPrice(calc.sellingPrice / calc.portionsCount)} je ${calc.portionSize} ${calc.portionUnit.shortName}` : '') + (calc.portionsCount ? ` (${calc.portionsCount} Portionen)` : '')}>
                                                                        </ListItemText>
                                                                    </ListItem>
                                                                </List>
                                                            </Box>
                                                        ))
                                                    }
                                                </>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={recipe.active ? 'Aktiv' : 'Inaktiv'}
                                                color={recipe.active ? 'success' : 'default'}
                                                size="small"
                                            />
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                                                <Tooltip title="Anzeigen">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => navigate(`/recipes/${recipe.id}`)}
                                                    >
                                                        <VisibilityIcon />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Bearbeiten">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => navigate(`/recipes/${recipe.id}/edit`)}
                                                    >
                                                        <EditIcon />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Löschen">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleDeleteClick(recipe)}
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
                    count={filteredRecipes.length}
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
            <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, recipe: null })}>
                <DialogTitle>Rezept löschen</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Möchten Sie das Rezept "{deleteDialog.recipe?.title}" wirklich löschen?
                        Diese Aktion kann nicht rückgängig gemacht werden.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialog({ open: false, recipe: null })}>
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