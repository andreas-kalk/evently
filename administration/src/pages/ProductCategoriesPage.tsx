import {
    Add as AddIcon,
    Delete as DeleteIcon,
    Edit as EditIcon,
    Save as SaveIcon
} from '@mui/icons-material';
import {
    Alert,
    Box,
    Button,
    Card,
    Checkbox,
    CircularProgress,
    Container,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    Grid,
    Snackbar,
    TextField,
    Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductCategory } from '../types';

export const ProductCategoriesPage = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState<ProductCategory[]>([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
    const [selectedCategories, setSelectedCategories] = useState<Set<string>>(new Set());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [sortAnchorEl, setSortAnchorEl] = useState<null | HTMLElement>(null);

    // Dialog states
    const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<ProductCategory | null>(null);
    const [formData, setFormData] = useState({ name: '' });
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:8080/products/categories');

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: ProductCategory[] = await response.json();
            setCategories(data);

            // Automatically select first category and load its products
            if (data.length > 0 && !selectedCategoryId) {
                setSelectedCategoryId(data[0].id);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load categories');
            console.error('Error fetching categories:', err);
        } finally {
            setLoading(false);
        }
    };

    // Category management functions
    const handleCategorySelect = (categoryId: string) => {
        if (selectedCategories.has(categoryId)) {
            setSelectedCategories(prev => {
                const newSet = new Set(prev);
                newSet.delete(categoryId);
                return newSet;
            });
        } else {
            setSelectedCategories(prev => new Set(prev).add(categoryId));
        }
    };

    const handleSelectAllToggle = () => {
        if (selectedCategories.size === categories.length) {
            setSelectedCategories(new Set());
        } else {
            setSelectedCategories(new Set(categories.map(cat => cat.id)));
        }
    };

    const handleCreateCategory = () => {
        setEditingCategory(null);
        setFormData({ name: '' });
        setIsFormDialogOpen(true);
    };

    const handleEditCategory = (category: ProductCategory) => {
        setEditingCategory(category);
        setFormData({ name: category.name });
        setIsFormDialogOpen(true);
    };

    const handleDeleteCategories = () => {
        if (selectedCategories.size === 0) return;
        setIsDeleteDialogOpen(true);
    };

    const handleFormSubmit = async () => {
        try {
            const url = editingCategory
                ? `http://localhost:8080/products/categories/${editingCategory.id}`
                : 'http://localhost:8080/products/categories';

            const method = editingCategory ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            setSnackbar({
                open: true,
                message: editingCategory ? 'Kategorie erfolgreich aktualisiert!' : 'Kategorie erfolgreich erstellt!',
                severity: 'success'
            });

            setIsFormDialogOpen(false);
            await fetchCategories();
        } catch (err) {
            setSnackbar({
                open: true,
                message: 'Fehler beim Speichern der Kategorie',
                severity: 'error'
            });
        }
    };

    const handleConfirmDelete = async () => {
        try {
            const deletePromises = Array.from(selectedCategories).map(categoryId =>
                fetch(`http://localhost:8080/products/categories/${categoryId}`, {
                    method: 'DELETE'
                })
            );

            await Promise.all(deletePromises);

            setSnackbar({
                open: true,
                message: `${selectedCategories.size} Kategorie(n) erfolgreich gelöscht!`,
                severity: 'success'
            });

            setSelectedCategories(new Set());
            setIsDeleteDialogOpen(false);
            await fetchCategories();
        } catch (err) {
            setSnackbar({
                open: true,
                message: 'Fehler beim Löschen der Kategorien',
                severity: 'error'
            });
        }
    };

    const handleSnackbarClose = () => {
        setSnackbar(prev => ({ ...prev, open: false }));
    };

    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
                <CircularProgress size={60} />
                <Typography variant="h6" sx={{ mt: 2 }}>
                    Loading categories...
                </Typography>
            </Container>
        );
    }

    if (error) {
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Alert severity="error">
                    Error loading categories: {error}
                </Alert>
            </Container>
        );
    }

    return (
        <Box
            sx={{
                bgcolor: 'background.surface',
                py: { xs: 4, md: 8 },
                minHeight: '100vh'
            }}
        >
            <Container maxWidth="xl" sx={{ px: { xs: 2, xl: 0 } }}>
                {/* Header Section */}
                <Box
                    sx={{
                        mb: { xs: 2, md: 4 },
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexDirection: { xs: 'column', sm: 'row' },
                        gap: 2
                    }}
                >
                    <Typography
                        variant="h3"
                        component="h1"
                        sx={{
                            fontSize: { xs: '1.5rem', sm: '2rem' },
                            fontWeight: 600,
                            color: 'text.primary'
                        }}
                    >
                        Kategorie-Verwaltung
                    </Typography>
                </Box>

                {/* Category Management Section */}
                <Box
                    sx={{
                        mb: 4,
                        p: 3,
                        bgcolor: 'background.paper',
                        borderRadius: 2,
                        border: '1px solid',
                        borderColor: 'divider'
                    }}
                >
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                        Kategorien verwalten
                    </Typography>

                    {/* Management Controls */}
                    <Box
                        sx={{
                            mb: 3,
                            display: 'flex',
                            flexDirection: { xs: 'column', sm: 'row' },
                            gap: 2,
                            justifyContent: 'space-between',
                            alignItems: { xs: 'stretch', sm: 'center' }
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={selectedCategories.size === categories.length && categories.length > 0}
                                        indeterminate={selectedCategories.size > 0 && selectedCategories.size < categories.length}
                                        onChange={handleSelectAllToggle}
                                    />
                                }
                                label="Alle auswählen"
                            />
                            {selectedCategories.size > 0 && (
                                <Typography variant="body2" color="text.secondary">
                                    {selectedCategories.size} von {categories.length} ausgewählt
                                </Typography>
                            )}
                        </Box>

                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                            <Button
                                variant="contained"
                                startIcon={<AddIcon />}
                                onClick={handleCreateCategory}
                                sx={{ minWidth: { xs: '100%', sm: 'auto' } }}
                            >
                                Neue Kategorie
                            </Button>

                            <Button
                                variant="contained"
                                color="secondary"
                                startIcon={<AddIcon />}
                                onClick={() => navigate('/products/new')}
                                sx={{ minWidth: { xs: '100%', sm: 'auto' } }}
                            >
                                Neues Produkt
                            </Button>

                            {selectedCategories.size === 1 && (
                                <Button
                                    variant="outlined"
                                    startIcon={<EditIcon />}
                                    onClick={() => {
                                        const categoryId = Array.from(selectedCategories)[0];
                                        const category = categories.find(cat => cat.id === categoryId);
                                        if (category) handleEditCategory(category);
                                    }}
                                    sx={{ minWidth: { xs: '100%', sm: 'auto' } }}
                                >
                                    Bearbeiten
                                </Button>
                            )}

                            {selectedCategories.size > 0 && (
                                <Button
                                    variant="outlined"
                                    color="error"
                                    startIcon={<DeleteIcon />}
                                    onClick={handleDeleteCategories}
                                    sx={{ minWidth: { xs: '100%', sm: 'auto' } }}
                                >
                                    Löschen ({selectedCategories.size})
                                </Button>
                            )}
                        </Box>
                    </Box>

                    {/* Categories Management Grid */}
                    <Grid container spacing={2}>
                        {categories.map((category) => (
                            <Grid
                                size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                                key={category.id}
                            >
                                <Card
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        p: 2,
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease-in-out',
                                        border: '1px solid',
                                        borderColor: selectedCategories.has(category.id) ? 'primary.main' : 'grey.200',
                                        bgcolor: selectedCategories.has(category.id) ? 'primary.light' : 'background.paper',
                                        '&:hover': {
                                            bgcolor: 'background.surface',
                                            transform: 'translateY(-1px)',
                                            boxShadow: 2,
                                        },
                                        position: 'relative'
                                    }}
                                    onClick={() => handleCategorySelect(category.id)}
                                >
                                    {/* Selection Checkbox */}
                                    <Checkbox
                                        checked={selectedCategories.has(category.id)}
                                        onChange={(e) => {
                                            e.stopPropagation();
                                            handleCategorySelect(category.id);
                                        }}
                                        sx={{
                                            position: 'absolute',
                                            top: 8,
                                            right: 8,
                                            zIndex: 1,
                                            p: 0.5,
                                            bgcolor: 'background.paper',
                                            borderRadius: 1,
                                            '&:hover': {
                                                bgcolor: 'action.hover',
                                            }
                                        }}
                                    />

                                    {/* Category Name */}
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontSize: '0.875rem',
                                            fontWeight: 500,
                                            color: selectedCategories.has(category.id) ? 'primary.main' : 'text.primary',
                                            textOverflow: 'ellipsis',
                                            overflow: 'hidden',
                                            whiteSpace: 'nowrap',
                                            flex: 1
                                        }}
                                    >
                                        {category.name}
                                    </Typography>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>


            </Container>

            {/* Category Form Dialog */}
            <Dialog
                open={isFormDialogOpen}
                onClose={() => setIsFormDialogOpen(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle>
                    {editingCategory ? 'Kategorie bearbeiten' : 'Neue Kategorie erstellen'}
                </DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Kategorie Name"
                        fullWidth
                        variant="outlined"
                        value={formData.name}
                        onChange={(e) => setFormData({ name: e.target.value })}
                        sx={{ mt: 2 }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setIsFormDialogOpen(false)}>
                        Abbrechen
                    </Button>
                    <Button
                        onClick={handleFormSubmit}
                        variant="contained"
                        disabled={!formData.name.trim()}
                        startIcon={<SaveIcon />}
                    >
                        {editingCategory ? 'Aktualisieren' : 'Erstellen'}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog
                open={isDeleteDialogOpen}
                onClose={() => setIsDeleteDialogOpen(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle>Kategorien löschen</DialogTitle>
                <DialogContent>
                    <Typography>
                        Sind Sie sicher, dass Sie {selectedCategories.size} Kategorie(n) löschen möchten?
                        Diese Aktion kann nicht rückgängig gemacht werden.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setIsDeleteDialogOpen(false)}>
                        Abbrechen
                    </Button>
                    <Button
                        onClick={handleConfirmDelete}
                        variant="contained"
                        color="error"
                        startIcon={<DeleteIcon />}
                    >
                        Löschen
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar for notifications */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleSnackbarClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert severity={snackbar.severity} onClose={handleSnackbarClose}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};
