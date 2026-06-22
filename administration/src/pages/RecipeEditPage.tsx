import {
    Add as AddIcon,
    ArrowBack as ArrowBackIcon,
    Calculate as CalculateIcon,
    Cancel as CancelIcon,
    Delete as DeleteIcon,
    Info as InfoIcon,
    Kitchen as KitchenIcon,
    Restaurant as RestaurantIcon,
    Save as SaveIcon,
    Upload as UploadIcon
} from '@mui/icons-material';
import {
    Alert,
    Autocomplete,
    Box,
    Breadcrumbs,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Container,
    Divider,
    FormControl,
    FormControlLabel,
    IconButton,
    InputAdornment,
    InputLabel,
    Link,
    MenuItem,
    Paper,
    Select,
    Snackbar,
    Stack,
    Switch,
    Tab,
    Tabs,
    TextField,
    Typography
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { GalleryUpload } from '../components/GalleryUpload';
import { ImageUpload } from '../components/ImageUpload';
import { RichTextEditor } from '../components/RichTextEditor';
import {
    Additive,
    Allergen,
    Ingredient,
    ProductImage,
    Recipe,
    RecipeCalculation,
    RecipeCategory,
    RecipeIngredient,
    RecipeIngredientRecipe,
    RecipePortion,
    Unit
} from '../types';

const TabPanel = ({ children, value, index, ...other }: any) => {
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`recipe-tabpanel-${index}`}
            aria-labelledby={`recipe-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
        </div>
    );
};

export const RecipeEditPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [tabValue, setTabValue] = useState(0);

    // Loading states
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

    // Data states
    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [ingredients, setFoods] = useState<Ingredient[]>([]);
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [units, setUnits] = useState<Unit[]>([]);
    const [categories, setCategories] = useState<RecipeCategory[]>([]);
    const [additives, setAdditives] = useState<Additive[]>([]);
    const [allergens, setAllergens] = useState<Allergen[]>([]);

    // Form state
    const [formData, setFormData] = useState({
        id: id || undefined,
        title: '',
        description: '',
        imageName: '',
        instructions: '',
        notes: '',
        totalQuantity: 1,
        totalUnitId: '',
        categoryId: '',
        active: true
    });

    const [recipeIngredients, setRecipeIngredients] = useState<RecipeIngredient[]>([]);
    const [recipeIngredientRecipes, setRecipeIngredientRecipes] = useState<RecipeIngredientRecipe[]>([]);
    const [portions, setPortions] = useState<RecipePortion[]>([]);
    const [selectedAdditives, setSelectedAdditives] = useState<Additive[]>([]);
    const [selectedAllergens, setSelectedAllergens] = useState<Allergen[]>([]);
    const [calculations, setCalculations] = useState<RecipeCalculation[]>([]);
    const [galleryImages, setGalleryImages] = useState<ProductImage[]>([]);

    useEffect(() => {
        fetchInitialData();
        if (id && id !== 'new') {
            fetchRecipe();
        } else {
            setLoading(false);
        }
    }, [id]);

    const fetchInitialData = async () => {
        try {
            const [foodsRes, unitsRes, categoriesRes, additivesRes, allergensRes, recipesRes] = await Promise.all([
                fetch('http://localhost:8080/ingredients'),
                fetch('http://localhost:8080/units'),
                fetch('http://localhost:8080/categories/recipe'),
                fetch('http://localhost:8080/additives'),
                fetch('http://localhost:8080/allergens'),
                fetch('http://localhost:8080/recipes')
            ]);

            const [foodsData, unitsData, categoriesData, additivesData, allergensData, recipesData] = await Promise.all([
                foodsRes.json(),
                unitsRes.json(),
                categoriesRes.json(),
                additivesRes.json(),
                allergensRes.json(),
                recipesRes.json()
            ]);

            setFoods(foodsData);
            setUnits(unitsData);
            setCategories(categoriesData);
            setAdditives(additivesData);
            setAllergens(allergensData);
            setRecipes(recipesData ?? []);

            // Set default unit if available
            if (unitsData.length > 0 && !formData.totalUnitId) {
                setFormData(prev => ({ ...prev, totalUnitId: unitsData[0].id }));
            }
        } catch (err) {
            console.error('Error fetching initial data:', err);
            setError('Fehler beim Laden der Grunddaten');
        }
    };

    const fetchRecipe = async () => {
        if (!id) return;

        try {
            setLoading(true);
            const response = await fetch(`http://localhost:8080/recipes/${id}`);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: Recipe = await response.json();
            setRecipe(data);

            setFormData({
                id: data.id,
                title: data.title,
                description: data.description || '',
                imageName: data.imageName || '',
                instructions: data.instructions || '',
                notes: data.notes || '',
                totalQuantity: data.totalQuantity,
                totalUnitId: data.baseUnit.id,
                categoryId: data.category?.id || '',
                active: data.active
            });

            setRecipeIngredients(data.ingredients || []);
            setRecipeIngredientRecipes(data.ingredientRecipes || []);
            setPortions(data.portions || []);
            setSelectedAdditives(data.additives || []);
            setSelectedAllergens(data.allergens || []);
            setCalculations(data.calculations || []);
            setGalleryImages(data.galleryImages || []);

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load recipe');
            console.error('Error fetching recipe:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        try {
            setSaving(true);

            const isNewRecipe = !id || id === 'new';
            const totalUnit = units.find(u => u.id === formData.totalUnitId);
            const category = categories.find(c => c.id === formData.categoryId);

            const recipeData: Partial<Recipe> = {
                ...formData,
                baseUnit: totalUnit!,
                category,
                ingredients: recipeIngredients,
                ingredientRecipes: recipeIngredientRecipes,
                portions,
                additives: selectedAdditives,
                allergens: selectedAllergens,
                calculations,
                galleryImages
            };

            const url = 'http://localhost:8080/recipes';
            const method = 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(recipeData),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();

            setSnackbar({
                open: true,
                message: isNewRecipe ? 'Rezept erfolgreich erstellt!' : 'Rezept erfolgreich gespeichert!',
                severity: 'success'
            });

            if (isNewRecipe && result.id) {
                setTimeout(() => {
                    navigate(`/recipes/${result.id}`);
                }, 1500);
            } else {
                setTimeout(() => {
                    navigate('/recipes');
                }, 1500);
            }

        } catch (err) {
            setSnackbar({
                open: true,
                message: 'Fehler beim Speichern des Rezepts',
                severity: 'error'
            });
        } finally {
            setSaving(false);
        }
    };

    const handleInputChange = (field: string) => (event: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: event.target.value
        }));
    };

    const handleSnackbarClose = () => {
        setSnackbar(prev => ({ ...prev, open: false }));
    };

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue);
    };

    // Ingredient management functions
    const addIngredient = () => {
        const newIngredient: RecipeIngredient = {
            quantity: 0,
            unit: units[0] || { id: '', shortName: '', name: '' },
            cost: 0
        };
        setRecipeIngredients(prev => [...prev, newIngredient]);
    };

    const addRecipeIngredient = () => {
        const newRecipeIngredient: RecipeIngredientRecipe = {
            quantity: 0,
            unit: units[0] || { id: '', shortName: '', name: '' },
            cost: 0
        };
        setRecipeIngredientRecipes(prev => [...prev, newRecipeIngredient]);
    };

    const updateIngredient = (index: number, field: string, value: any) => {
        setRecipeIngredients(prev => prev.map((ingredient, i) => {
            if (i === index) {
                if (field === 'ingredient') {
                    // Update the ingredient reference
                    const updated = { ...ingredient, ingredient: value };
                    // Recalculate cost
                    updated.cost = calculateIngredientCost(updated);
                    return updated;
                } else {
                    const updated = { ...ingredient, [field]: value };
                    // Recalculate cost when quantity or unit changes
                    if (field === 'quantity' || field === 'unit') {
                        updated.cost = calculateIngredientCost(updated);
                    }
                    return updated;
                }
            }
            return ingredient;
        }));
    };

    const updateRecipeIngredient = (index: number, field: string, value: any) => {
        setRecipeIngredientRecipes(prev => prev.map((recipeIngredient, i) => {
            if (i === index) {
                if (field === 'recipe') {
                    // Update the recipe reference
                    const updated = { ...recipeIngredient, recipe: value };
                    // Recalculate cost
                    updated.cost = calculateRecipeIngredientCost(updated);
                    return updated;
                } else {
                    const updated = { ...recipeIngredient, [field]: value };
                    // Recalculate cost when quantity or unit changes
                    if (field === 'quantity' || field === 'unit') {
                        updated.cost = calculateRecipeIngredientCost(updated);
                    }
                    return updated;
                }
            }
            return recipeIngredient;
        }));
    };

    const removeIngredient = (index: number) => {
        setRecipeIngredients(prev => prev.filter((_, i) => i !== index));
    };

    const removeRecipeIngredient = (index: number) => {
        setRecipeIngredientRecipes(prev => prev.filter((_, i) => i !== index));
    };

    const calculateIngredientCost = (ingredient: RecipeIngredient): number => {
        if (!ingredient.ingredient || !ingredient.ingredient.prices || ingredient.ingredient.prices.length === 0) {
            return 0;
        }

        // Get the latest price
        const latestPrice = ingredient.ingredient.prices.reduce((latest, current) => {
            return new Date(current.date) > new Date(latest.date) ? current : latest;
        });

        // Calculate proportional cost based on quantity
        const basePricePerUnit = latestPrice.pricePerKilo / ingredient.ingredient.quantity; // Price per unit
        return basePricePerUnit * ingredient.quantity;
    };

    const calculateRecipeIngredientCost = (recipeIngredient: RecipeIngredientRecipe): number => {
        if (!recipeIngredient.recipe) {
            return 0;
        }

        // For recipe ingredients, we would need to calculate based on the recipe's total cost
        // This is a simplified calculation - in a real scenario you'd need to calculate
        // the total cost of the referenced recipe
        const totalRecipeCostPerUnit = 1.0; // Placeholder - should be calculated from recipe's total cost
        return totalRecipeCostPerUnit * recipeIngredient.quantity;
    };

    const openCreateFoodDialog = (ingredientIndex: number) => {
        // This would open a dialog to quickly create a new food item
        // For now, we'll just show an alert
        alert('Dialog zum Erstellen einer neuen Zutat würde hier geöffnet werden');
    };

    // Portion management functions
    const addPortion = () => {
        const newPortion: RecipePortion = {
            quantity: 0,
            unit: units[0] || { id: '', shortName: '', name: '' }
        };
        setPortions(prev => [...prev, newPortion]);
    };

    const updatePortion = (index: number, field: keyof RecipePortion, value: any) => {
        setPortions(prev => prev.map((portion, i) =>
            i === index ? { ...portion, [field]: value } : portion
        ));
    };

    const removePortion = (index: number) => {
        setPortions(prev => prev.filter((_, i) => i !== index));
    };

    const calculatePortionsCount = (portion: RecipePortion): string => {
        if (formData.totalQuantity === 0 || portion.quantity === 0) {
            return '0';
        }
        const count = formData.totalQuantity / portion.quantity;
        return count.toFixed(1);
    };

    // Calculation management functions
    const addCalculation = () => {
        const totalCostOfGoods = calculateTotalCostOfGoods();
        const newCalculation: RecipeCalculation = {
            label: `Kalkulation ${calculations.length + 1}`,
            costOfGoods: totalCostOfGoods,
            sellingPrice: 0,
            grossMargin: 0,
            grossMarginPercent: 0,
            fixedCosts: 0,
            contributionMargin: 0,
            netMargin: 0,
            netMarginPercent: 0,
            // Portionswerte initial
            portionSize: portions.length > 0 ? portions[0].quantity : 1,
            portionUnit: portions.length > 0 ? portions[0].unit : (units[0] || { id: '', shortName: '', name: '' }),
            portionsCount: 0
        };
        setCalculations(prev => [...prev, newCalculation]);
    };

    const updateCalculation = (index: number, field: keyof RecipeCalculation, value: any) => {
        setCalculations(prev => prev.map((calc, i) => {
            if (i === index) {
                const updated = { ...calc, [field]: value };

                // Wenn Portionsgröße oder -einheit geändert wird, Verkaufspreis neu berechnen
                if (field === 'portionSize' || field === 'portionUnit') {
                    // Verkaufspreis pro Portion beibehalten
                    const currentSellingPricePerPortion = calc.portionsCount > 0 ? calc.sellingPrice / calc.portionsCount : 0;

                    // Neue Portionsanzahl berechnen
                    if (updated.portionSize && updated.portionSize > 0) {
                        updated.portionsCount = formData.totalQuantity / updated.portionSize;
                    } else {
                        updated.portionsCount = 0;
                    }

                    // Gesamtverkaufspreis neu berechnen
                    updated.sellingPrice = currentSellingPricePerPortion * updated.portionsCount;
                } else if (field === 'fixedCosts') {
                    // Berechne Portionsanzahl
                    if (updated.portionSize && updated.portionSize > 0) {
                        updated.portionsCount = formData.totalQuantity / updated.portionSize;
                    } else {
                        updated.portionsCount = 0;
                    }
                }

                // Neuberechnung der abhängigen Werte bei allen relevanten Änderungen
                if (field === 'fixedCosts' || field === 'portionSize' || field === 'portionUnit') {
                    updated.costOfGoods = calculateTotalCostOfGoods();
                    updated.grossMargin = updated.sellingPrice - updated.costOfGoods;
                    updated.grossMarginPercent = updated.sellingPrice > 0 ? (updated.grossMargin / updated.sellingPrice) * 100 : 0;
                    updated.contributionMargin = updated.grossMargin - updated.fixedCosts;
                    updated.netMargin = updated.contributionMargin;
                    updated.netMarginPercent = updated.sellingPrice > 0 ? (updated.netMargin / updated.sellingPrice) * 100 : 0;
                }

                return updated;
            }
            return calc;
        }));
    };

    // Update calculation with per-portion selling price
    const updateCalculationSellingPricePerPortion = (index: number, sellingPricePerPortion: number) => {
        setCalculations(prev => prev.map((calc, i) => {
            if (i === index) {
                const updated = { ...calc };

                // Berechne Portionsanzahl zuerst
                if (updated.portionSize && updated.portionSize > 0) {
                    updated.portionsCount = formData.totalQuantity / updated.portionSize;
                } else {
                    updated.portionsCount = 0;
                }

                // Berechne Gesamtverkaufspreis basierend auf Preis pro Portion
                updated.sellingPrice = sellingPricePerPortion * updated.portionsCount;

                // Neuberechnung der abhängigen Werte
                updated.costOfGoods = calculateTotalCostOfGoods();
                updated.grossMargin = updated.sellingPrice - updated.costOfGoods;
                updated.grossMarginPercent = updated.sellingPrice > 0 ? (updated.grossMargin / updated.sellingPrice) * 100 : 0;
                updated.contributionMargin = updated.grossMargin - updated.fixedCosts;
                updated.netMargin = updated.contributionMargin;
                updated.netMarginPercent = updated.sellingPrice > 0 ? (updated.netMargin / updated.sellingPrice) * 100 : 0;

                return updated;
            }
            return calc;
        }));
    };

    const removeCalculation = (index: number) => {
        setCalculations(prev => prev.filter((_, i) => i !== index));
    };

    const calculateTotalCostOfGoods = (): number => {
        const ingredientsCost = recipeIngredients.reduce((total, ingredient) => total + (ingredient.cost || 0), 0);
        const recipeIngredientsCost = recipeIngredientRecipes.reduce((total, recipeIngredient) => total + (recipeIngredient.cost || 0), 0);
        return ingredientsCost + recipeIngredientsCost;
    };

    // Helper functions to calculate per-portion values
    const calculatePerPortionValue = (calc: RecipeCalculation, totalValue: number): number => {
        return calc.portionsCount > 0 ? totalValue / calc.portionsCount : 0;
    };

    const getCostOfGoodsPerPortion = (calc: RecipeCalculation): number => {
        return calculatePerPortionValue(calc, calc.costOfGoods);
    };

    const getSellingPricePerPortion = (calc: RecipeCalculation): number => {
        return calculatePerPortionValue(calc, calc.sellingPrice);
    };

    const getGrossMarginPerPortion = (calc: RecipeCalculation): number => {
        return calculatePerPortionValue(calc, calc.grossMargin);
    };

    const getFixedCostsPerPortion = (calc: RecipeCalculation): number => {
        return calculatePerPortionValue(calc, calc.fixedCosts);
    };

    const getContributionMarginPerPortion = (calc: RecipeCalculation): number => {
        return calculatePerPortionValue(calc, calc.contributionMargin);
    };

    const getNetMarginPerPortion = (calc: RecipeCalculation): number => {
        return calculatePerPortionValue(calc, calc.netMargin);
    };

    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
                <CircularProgress size={60} />
                <Typography variant="h6" sx={{ mt: 2 }}>
                    Rezept wird geladen...
                </Typography>
            </Container>
        );
    }

    if (error) {
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Alert severity="error">
                    Error loading recipe: {error}
                </Alert>
            </Container>
        );
    }

    return (
        <Box
            sx={{
                bgcolor: '#f8fafc',
                minHeight: '100vh',
                py: 3
            }}
        >
            {/* <Container maxWidth="xl"> */}
            {/* Header */}
            <Box sx={{ mb: 4 }}>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate('/recipes')}
                    variant="text"
                    sx={{
                        mb: 3,
                        color: 'text.secondary',
                        '&:hover': {
                            bgcolor: 'rgba(0,0,0,0.04)'
                        }
                    }}
                >
                    Zurück zur Übersicht
                </Button>

                <Box sx={{ mb: 3 }}>
                    <Typography variant="h4" component="h1" sx={{
                        fontWeight: 700,
                        color: '#1e293b',
                        mb: 1,
                        letterSpacing: '-0.025em'
                    }}>
                        {id === 'new' ? 'Neues Rezept erstellen' : 'Rezept bearbeiten'}
                    </Typography>

                    <Typography variant="body1" sx={{
                        color: '#64748b',
                        fontSize: '16px'
                    }}>
                        Verwalten Sie alle Rezeptinformationen, Zutaten und Kalkulationen
                    </Typography>
                </Box>

                <Breadcrumbs
                    separator="/"
                    sx={{
                        '& .MuiBreadcrumbs-separator': {
                            color: '#cbd5e1'
                        }
                    }}
                >
                    <Link
                        color="inherit"
                        href="/recipes"
                        underline="hover"
                        sx={{
                            color: '#64748b',
                            fontSize: '14px',
                            '&:hover': {
                                color: '#334155'
                            }
                        }}
                    >
                        Rezepte
                    </Link>
                    <Typography sx={{ color: '#334155', fontSize: '14px', fontWeight: 500 }}>
                        {recipe?.title || (id === 'new' ? 'Neues Rezept' : 'Rezept bearbeiten')}
                    </Typography>
                </Breadcrumbs>
            </Box>

            <Grid container spacing={2}>
                {/* Main Content */}
                <Grid size={{ xs: 12, lg: 8 }}>
                    <Card sx={{
                        border: '1px solid #e2e8f0',
                        borderRadius: '6px',
                        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                        bgcolor: 'white'
                    }}>
                        <CardContent sx={{ p: 0 }}>
                            {/* Tabs */}
                            <Box sx={{ borderBottom: '1px solid #e2e8f0' }}>
                                <Tabs
                                    value={tabValue}
                                    onChange={handleTabChange}
                                    sx={{
                                        px: 3,
                                        '& .MuiTab-root': {
                                            fontWeight: 600,
                                            fontSize: '14px',
                                            textTransform: 'none',
                                            color: '#64748b',
                                            minHeight: '64px',
                                            '&.Mui-selected': {
                                                color: '#0f172a'
                                            }
                                        },
                                        '& .MuiTabs-indicator': {
                                            bgcolor: '#3b82f6',
                                            height: 2
                                        }
                                    }}
                                >
                                    <Tab icon={<InfoIcon />} iconPosition="start" label="Grundinformationen" />
                                    <Tab icon={<RestaurantIcon />} iconPosition="start" label="Zutaten" />
                                    <Tab icon={<KitchenIcon />} iconPosition="start" label="Mengen & Portionen" />
                                    <Tab icon={<CalculateIcon />} iconPosition="start" label="Kalkulation" />
                                    <Tab icon={<UploadIcon />} iconPosition="start" label="Medien" />
                                </Tabs>
                            </Box>

                            {/* Tab Panels will be added here */}
                            <TabPanel value={tabValue} index={0}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" sx={{
                                        fontWeight: 600,
                                        color: '#0f172a',
                                        fontSize: '18px',
                                        mb: 3
                                    }}>
                                        Grundinformationen
                                    </Typography>
                                    {/* Basic recipe info content will be added in next step */}
                                    <Grid container spacing={3}>
                                        <Grid size={{ xs: 12, md: 8 }}>
                                            <TextField
                                                fullWidth
                                                label="Rezepttitel"
                                                value={formData.title}
                                                onChange={handleInputChange('title')}
                                                required
                                                variant="outlined"
                                                sx={{
                                                    '& .MuiOutlinedInput-root': {
                                                        borderRadius: '4px',
                                                        '& fieldset': {
                                                            borderColor: '#e2e8f0'
                                                        },
                                                        '&.Mui-focused fieldset': {
                                                            borderColor: '#3b82f6'
                                                        }
                                                    },
                                                    '& .MuiInputLabel-root': {
                                                        color: '#64748b',
                                                        fontSize: '14px',
                                                        fontWeight: 500,
                                                        '&.Mui-focused': {
                                                            color: '#3b82f6'
                                                        }
                                                    }
                                                }}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 12, md: 4 }}>
                                            <FormControl fullWidth>
                                                <InputLabel sx={{
                                                    color: '#64748b',
                                                    fontSize: '14px',
                                                    fontWeight: 500,
                                                    '&.Mui-focused': {
                                                        color: '#3b82f6'
                                                    }
                                                }}>
                                                    Kategorie
                                                </InputLabel>
                                                <Select
                                                    value={formData.categoryId}
                                                    label="Kategorie"
                                                    onChange={handleInputChange('categoryId')}
                                                    sx={{
                                                        borderRadius: '4px',
                                                        '& .MuiOutlinedInput-notchedOutline': {
                                                            borderColor: '#e2e8f0'
                                                        },
                                                        '&:hover .MuiOutlinedInput-notchedOutline': {
                                                            borderColor: '#cbd5e1'
                                                        },
                                                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                            borderColor: '#3b82f6'
                                                        }
                                                    }}
                                                >
                                                    {categories.map((category) => (
                                                        <MenuItem key={category.id} value={category.id}>
                                                            {category.name}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>
                                        </Grid>

                                        <Grid size={{ xs: 12 }}>
                                            <TextField
                                                fullWidth
                                                label="Kurzbeschreibung"
                                                value={formData.description}
                                                onChange={handleInputChange('description')}
                                                multiline
                                                rows={3}
                                                sx={{
                                                    '& .MuiOutlinedInput-root': {
                                                        borderRadius: '4px',
                                                        '& fieldset': {
                                                            borderColor: '#e2e8f0'
                                                        },
                                                        '&.Mui-focused fieldset': {
                                                            borderColor: '#3b82f6'
                                                        }
                                                    },
                                                    '& .MuiInputLabel-root': {
                                                        color: '#64748b',
                                                        fontSize: '14px',
                                                        fontWeight: 500,
                                                        '&.Mui-focused': {
                                                            color: '#3b82f6'
                                                        }
                                                    }
                                                }}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 12 }}>
                                            <Typography variant="body2" sx={{
                                                mb: 3,
                                                fontWeight: 600,
                                                color: '#0f172a',
                                                fontSize: '14px'
                                            }}>
                                                Rezeptanleitung
                                            </Typography>
                                            <Paper sx={{
                                                border: '1px solid #e2e8f0',
                                                borderRadius: '4px',
                                                bgcolor: 'white',
                                                p: 3,
                                                boxShadow: 'none'
                                            }}>
                                                <RichTextEditor
                                                    value={formData.instructions}
                                                    onChange={(value) => setFormData(prev => ({ ...prev, instructions: value }))}
                                                    placeholder="Geben Sie die Zubereitungsschritte ein..."
                                                    minHeight={250}
                                                />
                                            </Paper>
                                        </Grid>

                                        <Grid size={{ xs: 12 }}>
                                            <TextField
                                                fullWidth
                                                label="Hinweise"
                                                value={formData.notes}
                                                onChange={handleInputChange('notes')}
                                                multiline
                                                rows={3}
                                                placeholder="Besondere Hinweise, Tipps oder Variationen..."
                                                sx={{
                                                    '& .MuiOutlinedInput-root': {
                                                        borderRadius: '4px',
                                                        '& fieldset': {
                                                            borderColor: '#e2e8f0'
                                                        },
                                                        '&.Mui-focused fieldset': {
                                                            borderColor: '#3b82f6'
                                                        }
                                                    },
                                                    '& .MuiInputLabel-root': {
                                                        color: '#64748b',
                                                        fontSize: '14px',
                                                        fontWeight: 500,
                                                        '&.Mui-focused': {
                                                            color: '#3b82f6'
                                                        }
                                                    }
                                                }}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 12 }}>
                                            <Box sx={{
                                                mt: 4,
                                                pt: 4,
                                                borderTop: '1px solid #e2e8f0'
                                            }}>
                                                <FormControlLabel
                                                    control={
                                                        <Switch
                                                            checked={formData.active}
                                                            onChange={handleInputChange('active')}
                                                            sx={{
                                                                '& .MuiSwitch-switchBase.Mui-checked': {
                                                                    color: '#3b82f6',
                                                                    '&:hover': {
                                                                        backgroundColor: 'rgba(59, 130, 246, 0.08)',
                                                                    },
                                                                },
                                                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                                                                    backgroundColor: '#3b82f6',
                                                                },
                                                            }}
                                                        />
                                                    }
                                                    label={
                                                        <Typography sx={{
                                                            color: '#0f172a',
                                                            fontWeight: 500,
                                                            fontSize: '14px'
                                                        }}>
                                                            Rezept ist aktiv
                                                        </Typography>
                                                    }
                                                />
                                            </Box>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </TabPanel>

                            {/* Placeholder for other tabs */}
                            <TabPanel value={tabValue} index={1}>
                                <Box sx={{ p: 3 }}>
                                    <Box sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        mb: 4
                                    }}>
                                        <Typography variant="h6" sx={{
                                            fontWeight: 600,
                                            color: '#0f172a',
                                            fontSize: '18px'
                                        }}>
                                            Zutaten-Management
                                        </Typography>
                                        <Stack direction="row" spacing={2}>
                                            <Button
                                                variant="contained"
                                                startIcon={<RestaurantIcon />}
                                                onClick={addIngredient}
                                                sx={{
                                                    bgcolor: '#3b82f6',
                                                    borderRadius: '4px',
                                                    textTransform: 'none',
                                                    fontWeight: 600,
                                                    fontSize: '14px',
                                                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                                                    '&:hover': {
                                                        bgcolor: '#2563eb',
                                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                                    }
                                                }}
                                            >
                                                Zutat hinzufügen
                                            </Button>
                                            <Button
                                                variant="outlined"
                                                startIcon={<KitchenIcon />}
                                                onClick={addRecipeIngredient}
                                                sx={{
                                                    borderColor: '#3b82f6',
                                                    color: '#3b82f6',
                                                    borderRadius: '4px',
                                                    textTransform: 'none',
                                                    fontWeight: 600,
                                                    fontSize: '14px',
                                                    '&:hover': {
                                                        borderColor: '#2563eb',
                                                        color: '#2563eb',
                                                        bgcolor: 'rgba(59, 130, 246, 0.04)'
                                                    }
                                                }}
                                            >
                                                Rezept hinzufügen
                                            </Button>
                                        </Stack>
                                    </Box>

                                    {/* Ingredients List */}
                                    <Stack spacing={4}>
                                        {/* Regular Ingredients Section */}
                                        {recipeIngredients.length > 0 && (
                                            <Box>
                                                <Typography variant="subtitle1" sx={{
                                                    fontWeight: 600,
                                                    color: '#0f172a',
                                                    fontSize: '16px',
                                                    mb: 2,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 1
                                                }}>
                                                    <RestaurantIcon sx={{ fontSize: 20 }} />
                                                    Zutaten
                                                </Typography>
                                                <Stack spacing={3}>
                                                    {recipeIngredients.map((recipeIngredient, index) => (
                                                        <Paper key={recipeIngredient.id} sx={{
                                                            border: '1px solid #e2e8f0',
                                                            borderRadius: '12px',
                                                            bgcolor: 'white',
                                                            p: 3
                                                        }}>
                                                            <Grid container spacing={3} alignItems="center">
                                                                <Grid size={{ xs: 12, md: 4 }}>
                                                                    <Autocomplete
                                                                        options={ingredients}
                                                                        getOptionLabel={(option) => option.name}
                                                                        value={recipeIngredient.ingredient || null}
                                                                        onChange={(event, newValue) => {
                                                                            updateIngredient(index, 'ingredient', newValue);
                                                                        }}
                                                                        renderInput={(params) => (
                                                                            <TextField
                                                                                {...params}
                                                                                label="Zutat"
                                                                                size="small"
                                                                                sx={{
                                                                                    '& .MuiOutlinedInput-root': {
                                                                                        borderRadius: '4px',
                                                                                        '& fieldset': {
                                                                                            borderColor: '#e2e8f0'
                                                                                        },
                                                                                        '&.Mui-focused fieldset': {
                                                                                            borderColor: '#3b82f6'
                                                                                        }
                                                                                    }
                                                                                }}
                                                                            />
                                                                        )}
                                                                        renderOption={(props, option) => (
                                                                            <Box component="li" {...props} sx={{
                                                                                display: 'flex',
                                                                                alignItems: 'center',
                                                                                gap: 1
                                                                            }}>
                                                                                <RestaurantIcon sx={{ fontSize: 16, color: '#64748b' }} />
                                                                                {option.name}
                                                                                {option.bio && (
                                                                                    <Chip
                                                                                        label="Bio"
                                                                                        size="small"
                                                                                        color="success"
                                                                                        sx={{ ml: 1, fontSize: '10px', height: 20 }}
                                                                                    />
                                                                                )}
                                                                            </Box>
                                                                        )}
                                                                    />
                                                                </Grid>

                                                                <Grid size={{ xs: 12, md: 2 }}>
                                                                    <TextField
                                                                        fullWidth
                                                                        label="Menge"
                                                                        type="number"
                                                                        size="small"
                                                                        value={recipeIngredient.quantity}
                                                                        onChange={(e) => updateIngredient(index, 'quantity', parseFloat(e.target.value) || 0)}
                                                                        inputProps={{ min: 0, step: 0.1 }}
                                                                        sx={{
                                                                            '& .MuiOutlinedInput-root': {
                                                                                borderRadius: '4px',
                                                                                '& fieldset': {
                                                                                    borderColor: '#e2e8f0'
                                                                                },
                                                                                '&.Mui-focused fieldset': {
                                                                                    borderColor: '#3b82f6'
                                                                                }
                                                                            }
                                                                        }}
                                                                    />
                                                                </Grid>

                                                                <Grid size={{ xs: 12, md: 2 }}>
                                                                    <FormControl fullWidth size="small">
                                                                        <InputLabel>Einheit</InputLabel>
                                                                        <Select
                                                                            value={recipeIngredient.unit.id}
                                                                            label="Einheit"
                                                                            onChange={(e) => {
                                                                                const selectedUnit = units.find(u => u.id === e.target.value);
                                                                                if (selectedUnit) {
                                                                                    updateIngredient(index, 'unit', selectedUnit);
                                                                                }
                                                                            }}
                                                                            sx={{
                                                                                borderRadius: '4px',
                                                                                '& .MuiOutlinedInput-notchedOutline': {
                                                                                    borderColor: '#e2e8f0'
                                                                                },
                                                                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                                                    borderColor: '#3b82f6'
                                                                                }
                                                                            }}
                                                                        >
                                                                            {units.map((unit) => (
                                                                                <MenuItem key={unit.id} value={unit.id}>
                                                                                    {unit.shortName} ({unit.name})
                                                                                </MenuItem>
                                                                            ))}
                                                                        </Select>
                                                                    </FormControl>
                                                                </Grid>

                                                                <Grid size={{ xs: 12, md: 2 }}>
                                                                    <TextField
                                                                        fullWidth
                                                                        label="Kosten"
                                                                        type="number"
                                                                        size="small"
                                                                        value={recipeIngredient.cost || 0}
                                                                        disabled
                                                                        InputProps={{
                                                                            startAdornment: <InputAdornment position="start">€</InputAdornment>,
                                                                        }}
                                                                        sx={{
                                                                            '& .MuiOutlinedInput-root': {
                                                                                borderRadius: '4px',
                                                                                bgcolor: '#f8fafc'
                                                                            }
                                                                        }}
                                                                    />
                                                                </Grid>

                                                                <Grid size={{ xs: 12, md: 2 }}>
                                                                    <Stack direction="row" spacing={1}>
                                                                        <Button
                                                                            variant="outlined"
                                                                            size="small"
                                                                            onClick={() => openCreateFoodDialog(index)}
                                                                            sx={{
                                                                                borderColor: '#e2e8f0',
                                                                                color: '#64748b',
                                                                                fontSize: '12px',
                                                                                '&:hover': {
                                                                                    borderColor: '#3b82f6',
                                                                                    color: '#3b82f6'
                                                                                }
                                                                            }}
                                                                        >
                                                                            Neu
                                                                        </Button>
                                                                        <IconButton
                                                                            color="error"
                                                                            size="small"
                                                                            onClick={() => removeIngredient(index)}
                                                                            sx={{
                                                                                bgcolor: '#fef2f2',
                                                                                border: '1px solid #fecaca',
                                                                                color: '#dc2626',
                                                                                '&:hover': {
                                                                                    bgcolor: '#fee2e2'
                                                                                }
                                                                            }}
                                                                        >
                                                                            <DeleteIcon fontSize="small" />
                                                                        </IconButton>
                                                                    </Stack>
                                                                </Grid>
                                                            </Grid>
                                                        </Paper>
                                                    ))}
                                                </Stack>
                                            </Box>
                                        )}

                                        {/* Recipe Ingredients Section */}
                                        {recipeIngredientRecipes.length > 0 && (
                                            <Box>
                                                <Typography variant="subtitle1" sx={{
                                                    fontWeight: 600,
                                                    color: '#0f172a',
                                                    fontSize: '16px',
                                                    mb: 2,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 1
                                                }}>
                                                    <KitchenIcon sx={{ fontSize: 20 }} />
                                                    Rezepte
                                                </Typography>
                                                <Stack spacing={3}>
                                                    {recipeIngredientRecipes.map((recipeIngredientRecipe, index) => (
                                                        <Paper key={recipeIngredientRecipe.id} sx={{
                                                            border: '1px solid #e2e8f0',
                                                            borderRadius: '12px',
                                                            bgcolor: 'white',
                                                            p: 3
                                                        }}>
                                                            <Grid container spacing={3} alignItems="center">
                                                                <Grid size={{ xs: 12, md: 4 }}>
                                                                    <Autocomplete
                                                                        options={recipes.filter(r => r.id !== recipe?.id)}
                                                                        getOptionLabel={(option) => option.title}
                                                                        value={recipeIngredientRecipe.recipe || null}
                                                                        onChange={(event, newValue) => {
                                                                            updateRecipeIngredient(index, 'recipe', newValue);
                                                                        }}
                                                                        renderInput={(params) => (
                                                                            <TextField
                                                                                {...params}
                                                                                label="Rezept"
                                                                                size="small"
                                                                                sx={{
                                                                                    '& .MuiOutlinedInput-root': {
                                                                                        borderRadius: '4px',
                                                                                        '& fieldset': {
                                                                                            borderColor: '#e2e8f0'
                                                                                        },
                                                                                        '&.Mui-focused fieldset': {
                                                                                            borderColor: '#3b82f6'
                                                                                        }
                                                                                    }
                                                                                }}
                                                                            />
                                                                        )}
                                                                        renderOption={(props, option) => (
                                                                            <Box component="li" {...props} sx={{
                                                                                display: 'flex',
                                                                                alignItems: 'center',
                                                                                gap: 1
                                                                            }}>
                                                                                <KitchenIcon sx={{ fontSize: 16, color: '#64748b' }} />
                                                                                {option.title}
                                                                            </Box>
                                                                        )}
                                                                    />
                                                                </Grid>

                                                                <Grid size={{ xs: 12, md: 2 }}>
                                                                    <TextField
                                                                        fullWidth
                                                                        label="Menge"
                                                                        type="number"
                                                                        size="small"
                                                                        value={recipeIngredientRecipe.quantity}
                                                                        onChange={(e) => updateRecipeIngredient(index, 'quantity', parseFloat(e.target.value) || 0)}
                                                                        inputProps={{ min: 0, step: 0.1 }}
                                                                        sx={{
                                                                            '& .MuiOutlinedInput-root': {
                                                                                borderRadius: '4px',
                                                                                '& fieldset': {
                                                                                    borderColor: '#e2e8f0'
                                                                                },
                                                                                '&.Mui-focused fieldset': {
                                                                                    borderColor: '#3b82f6'
                                                                                }
                                                                            }
                                                                        }}
                                                                    />
                                                                </Grid>

                                                                <Grid size={{ xs: 12, md: 2 }}>
                                                                    <FormControl fullWidth size="small">
                                                                        <InputLabel>Einheit</InputLabel>
                                                                        <Select
                                                                            value={recipeIngredientRecipe.unit.id}
                                                                            label="Einheit"
                                                                            onChange={(e) => {
                                                                                const selectedUnit = units.find(u => u.id === e.target.value);
                                                                                if (selectedUnit) {
                                                                                    updateRecipeIngredient(index, 'unit', selectedUnit);
                                                                                }
                                                                            }}
                                                                            sx={{
                                                                                borderRadius: '4px',
                                                                                '& .MuiOutlinedInput-notchedOutline': {
                                                                                    borderColor: '#e2e8f0'
                                                                                },
                                                                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                                                    borderColor: '#3b82f6'
                                                                                }
                                                                            }}
                                                                        >
                                                                            {units.map((unit) => (
                                                                                <MenuItem key={unit.id} value={unit.id}>
                                                                                    {unit.shortName} ({unit.name})
                                                                                </MenuItem>
                                                                            ))}
                                                                        </Select>
                                                                    </FormControl>
                                                                </Grid>

                                                                <Grid size={{ xs: 12, md: 2 }}>
                                                                    <TextField
                                                                        fullWidth
                                                                        label="Kosten"
                                                                        type="number"
                                                                        size="small"
                                                                        value={recipeIngredientRecipe.cost || 0}
                                                                        disabled
                                                                        InputProps={{
                                                                            startAdornment: <InputAdornment position="start">€</InputAdornment>,
                                                                        }}
                                                                        sx={{
                                                                            '& .MuiOutlinedInput-root': {
                                                                                borderRadius: '4px',
                                                                                bgcolor: '#f8fafc'
                                                                            }
                                                                        }}
                                                                    />
                                                                </Grid>

                                                                <Grid size={{ xs: 12, md: 2 }}>
                                                                    <IconButton
                                                                        color="error"
                                                                        size="small"
                                                                        onClick={() => removeRecipeIngredient(index)}
                                                                        sx={{
                                                                            bgcolor: '#fef2f2',
                                                                            border: '1px solid #fecaca',
                                                                            color: '#dc2626',
                                                                            '&:hover': {
                                                                                bgcolor: '#fee2e2'
                                                                            }
                                                                        }}
                                                                    >
                                                                        <DeleteIcon fontSize="small" />
                                                                    </IconButton>
                                                                </Grid>
                                                            </Grid>
                                                        </Paper>
                                                    ))}
                                                </Stack>
                                            </Box>
                                        )}

                                        {/* Empty state for both ingredient types */}
                                        {recipeIngredients.length === 0 && recipeIngredientRecipes.length === 0 && (
                                            <Paper sx={{
                                                p: 6,
                                                textAlign: 'center',
                                                bgcolor: '#f8fafc',
                                                border: '2px dashed #cbd5e1',
                                                borderRadius: '12px'
                                            }}>
                                                <RestaurantIcon sx={{ fontSize: 48, color: '#cbd5e1', mb: 2 }} />
                                                <Typography variant="body1" sx={{
                                                    fontWeight: 600,
                                                    color: '#475569',
                                                    mb: 1
                                                }}>
                                                    Noch keine Zutaten oder Rezepte hinzugefügt
                                                </Typography>
                                                <Typography variant="body2" sx={{ color: '#64748b' }}>
                                                    Klicken Sie auf "Zutat hinzufügen" oder "Rezept hinzufügen" um Zutaten zum Rezept hinzuzufügen.
                                                </Typography>
                                            </Paper>
                                        )}                                        {/* Additives and Allergens Section */}
                                        <Box sx={{ mt: 6 }}>
                                            <Typography variant="h6" sx={{
                                                fontWeight: 600,
                                                color: '#0f172a',
                                                fontSize: '16px',
                                                mb: 3
                                            }}>
                                                Zusatzstoffe & Allergene
                                            </Typography>

                                            <Grid container spacing={3}>
                                                <Grid size={{ xs: 12, md: 6 }}>
                                                    <Paper sx={{
                                                        border: '1px solid #e2e8f0',
                                                        borderRadius: '8px',
                                                        p: 3
                                                    }}>
                                                        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                                                            Zusatzstoffe
                                                        </Typography>
                                                        <Autocomplete
                                                            multiple
                                                            options={additives}
                                                            getOptionLabel={(option) => `${option.id} - ${option.name}`}
                                                            value={selectedAdditives}
                                                            onChange={(event, newValue) => setSelectedAdditives(newValue)}
                                                            renderTags={(value, getTagProps) =>
                                                                value.map((option, index) => (
                                                                    <Chip
                                                                        variant="outlined"
                                                                        label={option.id}
                                                                        size="small"
                                                                        {...getTagProps({ index })}
                                                                        key={option.id}
                                                                    />
                                                                ))
                                                            }
                                                            renderInput={(params) => (
                                                                <TextField
                                                                    {...params}
                                                                    size="small"
                                                                    placeholder="Zusatzstoffe auswählen..."
                                                                    sx={{
                                                                        '& .MuiOutlinedInput-root': {
                                                                            borderRadius: '4px'
                                                                        }
                                                                    }}
                                                                />
                                                            )}
                                                        />
                                                    </Paper>
                                                </Grid>

                                                <Grid size={{ xs: 12, md: 6 }}>
                                                    <Paper sx={{
                                                        border: '1px solid #e2e8f0',
                                                        borderRadius: '8px',
                                                        p: 3
                                                    }}>
                                                        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                                                            Allergene
                                                        </Typography>
                                                        <Autocomplete
                                                            multiple
                                                            options={allergens}
                                                            getOptionLabel={(option) => `${option.id} - ${option.name}`}
                                                            value={selectedAllergens}
                                                            onChange={(event, newValue) => setSelectedAllergens(newValue)}
                                                            renderTags={(value, getTagProps) =>
                                                                value.map((option, index) => (
                                                                    <Chip
                                                                        variant="outlined"
                                                                        label={option.id}
                                                                        size="small"
                                                                        color="warning"
                                                                        {...getTagProps({ index })}
                                                                        key={option.id}
                                                                    />
                                                                ))
                                                            }
                                                            renderInput={(params) => (
                                                                <TextField
                                                                    {...params}
                                                                    size="small"
                                                                    placeholder="Allergene auswählen..."
                                                                    sx={{
                                                                        '& .MuiOutlinedInput-root': {
                                                                            borderRadius: '4px'
                                                                        }
                                                                    }}
                                                                />
                                                            )}
                                                        />
                                                    </Paper>
                                                </Grid>
                                            </Grid>
                                        </Box>
                                    </Stack>
                                </Box>
                            </TabPanel>

                            <TabPanel value={tabValue} index={2}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" sx={{
                                        fontWeight: 600,
                                        color: '#0f172a',
                                        fontSize: '18px',
                                        mb: 4
                                    }}>
                                        Mengen & Portionen
                                    </Typography>

                                    <Grid container spacing={4}>
                                        {/* Total Quantity Section */}
                                        <Grid size={{ xs: 12 }}>
                                            <Paper sx={{
                                                border: '1px solid #e2e8f0',
                                                borderRadius: '12px',
                                                bgcolor: 'white',
                                                p: 3
                                            }}>
                                                <Typography variant="subtitle1" sx={{
                                                    mb: 3,
                                                    fontWeight: 600,
                                                    color: '#0f172a',
                                                    fontSize: '16px'
                                                }}>
                                                    Gesamtmenge
                                                </Typography>

                                                <Grid container spacing={3}>
                                                    <Grid size={{ xs: 12, md: 6 }}>
                                                        <TextField
                                                            fullWidth
                                                            label="Gesamtmenge"
                                                            type="number"
                                                            value={formData.totalQuantity}
                                                            onChange={handleInputChange('totalQuantity')}
                                                            inputProps={{ min: 0, step: 0.1 }}
                                                            sx={{
                                                                '& .MuiOutlinedInput-root': {
                                                                    borderRadius: '4px',
                                                                    '& fieldset': {
                                                                        borderColor: '#e2e8f0'
                                                                    },
                                                                    '&.Mui-focused fieldset': {
                                                                        borderColor: '#3b82f6'
                                                                    }
                                                                }
                                                            }}
                                                        />
                                                    </Grid>

                                                    <Grid size={{ xs: 12, md: 6 }}>
                                                        <FormControl fullWidth>
                                                            <InputLabel>Einheit</InputLabel>
                                                            <Select
                                                                value={formData.totalUnitId}
                                                                label="Einheit"
                                                                onChange={handleInputChange('totalUnitId')}
                                                                sx={{
                                                                    borderRadius: '4px',
                                                                    '& .MuiOutlinedInput-notchedOutline': {
                                                                        borderColor: '#e2e8f0'
                                                                    },
                                                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                                        borderColor: '#3b82f6'
                                                                    }
                                                                }}
                                                            >
                                                                {units.map((unit) => (
                                                                    <MenuItem key={unit.id} value={unit.id}>
                                                                        {unit.shortName} ({unit.name})
                                                                    </MenuItem>
                                                                ))}
                                                            </Select>
                                                        </FormControl>
                                                    </Grid>
                                                </Grid>
                                            </Paper>
                                        </Grid>

                                        {/* Portions Section */}
                                        <Grid size={{ xs: 12 }}>
                                            <Paper sx={{
                                                border: '1px solid #e2e8f0',
                                                borderRadius: '12px',
                                                bgcolor: 'white',
                                                p: 3
                                            }}>
                                                <Box sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    mb: 3
                                                }}>
                                                    <Typography variant="subtitle1" sx={{
                                                        fontWeight: 600,
                                                        color: '#0f172a',
                                                        fontSize: '16px'
                                                    }}>
                                                        Portionsaufteilung
                                                    </Typography>
                                                    <Button
                                                        variant="outlined"
                                                        startIcon={<AddIcon />}
                                                        onClick={addPortion}
                                                        size="small"
                                                        sx={{
                                                            borderColor: '#e2e8f0',
                                                            color: '#64748b',
                                                            textTransform: 'none',
                                                            fontWeight: 600,
                                                            fontSize: '12px'
                                                        }}
                                                    >
                                                        Portion hinzufügen
                                                    </Button>
                                                </Box>

                                                <Stack spacing={2}>
                                                    {portions.map((portion, index) => (
                                                        <Box key={portion.id} sx={{
                                                            border: '1px solid #f1f5f9',
                                                            borderRadius: '8px',
                                                            p: 2,
                                                            bgcolor: '#f8fafc'
                                                        }}>
                                                            <Grid container spacing={2} alignItems="center">
                                                                <Grid size={{ xs: 12, md: 4 }}>
                                                                    <TextField
                                                                        fullWidth
                                                                        label="Portionsgröße"
                                                                        type="number"
                                                                        size="small"
                                                                        value={portion.quantity}
                                                                        onChange={(e) => updatePortion(index, 'quantity', parseFloat(e.target.value) || 0)}
                                                                        inputProps={{ min: 0, step: 0.1 }}
                                                                        sx={{
                                                                            '& .MuiOutlinedInput-root': {
                                                                                borderRadius: '4px',
                                                                                bgcolor: 'white'
                                                                            }
                                                                        }}
                                                                    />
                                                                </Grid>

                                                                <Grid size={{ xs: 12, md: 4 }}>
                                                                    <FormControl fullWidth size="small">
                                                                        <InputLabel>Einheit</InputLabel>
                                                                        <Select
                                                                            value={portion.unit.id}
                                                                            label="Einheit"
                                                                            onChange={(e) => {
                                                                                const selectedUnit = units.find(u => u.id === e.target.value);
                                                                                if (selectedUnit) {
                                                                                    updatePortion(index, 'unit', selectedUnit);
                                                                                }
                                                                            }}
                                                                            sx={{
                                                                                borderRadius: '4px',
                                                                                bgcolor: 'white'
                                                                            }}
                                                                        >
                                                                            {units.map((unit) => (
                                                                                <MenuItem key={unit.id} value={unit.id}>
                                                                                    {unit.shortName} ({unit.name})
                                                                                </MenuItem>
                                                                            ))}
                                                                        </Select>
                                                                    </FormControl>
                                                                </Grid>

                                                                <Grid size={{ xs: 12, md: 2 }}>
                                                                    <Typography variant="body2" sx={{
                                                                        color: '#64748b',
                                                                        textAlign: 'center',
                                                                        fontSize: '12px'
                                                                    }}>
                                                                        ≈ {calculatePortionsCount(portion)} Portionen
                                                                    </Typography>
                                                                </Grid>

                                                                <Grid size={{ xs: 12, md: 2 }}>
                                                                    <IconButton
                                                                        color="error"
                                                                        size="small"
                                                                        onClick={() => removePortion(index)}
                                                                        sx={{
                                                                            bgcolor: '#fef2f2',
                                                                            border: '1px solid #fecaca',
                                                                            color: '#dc2626',
                                                                            '&:hover': {
                                                                                bgcolor: '#fee2e2'
                                                                            }
                                                                        }}
                                                                    >
                                                                        <DeleteIcon fontSize="small" />
                                                                    </IconButton>
                                                                </Grid>
                                                            </Grid>
                                                        </Box>
                                                    ))}

                                                    {portions.length === 0 && (
                                                        <Box sx={{
                                                            p: 4,
                                                            textAlign: 'center',
                                                            border: '2px dashed #cbd5e1',
                                                            borderRadius: '8px'
                                                        }}>
                                                            <Typography variant="body2" sx={{ color: '#64748b' }}>
                                                                Noch keine Portionen definiert. Klicken Sie auf "Portion hinzufügen".
                                                            </Typography>
                                                        </Box>
                                                    )}
                                                </Stack>
                                            </Paper>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </TabPanel>

                            <TabPanel value={tabValue} index={3}>
                                <Box sx={{ p: 3 }}>
                                    <Box sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        mb: 4
                                    }}>
                                        <Typography variant="h6" sx={{
                                            fontWeight: 600,
                                            color: '#0f172a',
                                            fontSize: '18px'
                                        }}>
                                            Kalkulation
                                        </Typography>
                                        <Button
                                            variant="contained"
                                            startIcon={<AddIcon />}
                                            onClick={addCalculation}
                                            sx={{
                                                bgcolor: '#3b82f6',
                                                borderRadius: '4px',
                                                textTransform: 'none',
                                                fontWeight: 600,
                                                fontSize: '14px',
                                                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                                                '&:hover': {
                                                    bgcolor: '#2563eb',
                                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                                }
                                            }}
                                        >
                                            Kalkulation hinzufügen
                                        </Button>
                                    </Box>

                                    {/* Cost of Goods Summary */}
                                    <Paper sx={{
                                        border: '1px solid #e2e8f0',
                                        borderRadius: '12px',
                                        bgcolor: '#f8fafc',
                                        p: 3,
                                        mb: 4
                                    }}>
                                        <Typography variant="subtitle1" sx={{
                                            mb: 2,
                                            fontWeight: 600,
                                            color: '#0f172a',
                                            fontSize: '16px'
                                        }}>
                                            Wareneinsatz (automatisch berechnet)
                                        </Typography>
                                        <Box sx={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            bgcolor: 'white',
                                            border: '1px solid #e2e8f0',
                                            borderRadius: '8px',
                                            p: 3
                                        }}>
                                            <Typography variant="body1" sx={{ color: '#64748b' }}>
                                                Gesamte Zutatenkosten:
                                            </Typography>
                                            <Typography variant="h5" sx={{
                                                fontWeight: 700,
                                                color: '#dc2626',
                                                fontSize: '20px'
                                            }}>
                                                €{calculateTotalCostOfGoods().toFixed(2)}
                                            </Typography>
                                        </Box>
                                    </Paper>

                                    {/* Calculations List */}
                                    <Stack spacing={3}>
                                        {calculations.map((calculation, index) => (
                                            <Paper key={calculation.id} sx={{
                                                border: '1px solid #e2e8f0',
                                                borderRadius: '12px',
                                                bgcolor: 'white',
                                                p: 3
                                            }}>
                                                <Box sx={{
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center',
                                                    mb: 3
                                                }}>
                                                    <TextField
                                                        value={calculation.label}
                                                        onChange={(e) => updateCalculation(index, 'label', e.target.value)}
                                                        placeholder="Name der Kalkulation"
                                                        variant="outlined"
                                                        size="small"
                                                        sx={{
                                                            '& .MuiOutlinedInput-root': {
                                                                fontWeight: 600,
                                                                fontSize: '16px'
                                                            }
                                                        }}
                                                    />
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => removeCalculation(index)}
                                                        sx={{
                                                            bgcolor: '#fef2f2',
                                                            border: '1px solid #fecaca',
                                                            color: '#dc2626',
                                                            '&:hover': {
                                                                bgcolor: '#fee2e2'
                                                            }
                                                        }}
                                                    >
                                                        <DeleteIcon />
                                                    </IconButton>
                                                </Box>

                                                <Grid container spacing={3}>
                                                    {/* Input Fields */}
                                                    <Grid size={{ xs: 12, md: 4 }}>
                                                        <Stack spacing={2}>
                                                            <Typography variant="subtitle2" sx={{
                                                                fontWeight: 600,
                                                                color: '#0f172a',
                                                                mb: 1
                                                            }}>
                                                                Gesamtwerte
                                                            </Typography>

                                                            <TextField
                                                                fullWidth
                                                                label="Verkaufspreis pro Portion"
                                                                type="number"
                                                                value={getSellingPricePerPortion(calculation)}
                                                                onChange={(e) => updateCalculationSellingPricePerPortion(index, parseFloat(e.target.value) || 0)}
                                                                helperText="Der Gesamtverkaufspreis wird automatisch berechnet"
                                                                InputProps={{
                                                                    startAdornment: <InputAdornment position="start">€</InputAdornment>,
                                                                }}
                                                                inputProps={{ min: 0, step: 0.01 }}
                                                                sx={{
                                                                    '& .MuiOutlinedInput-root': {
                                                                        borderRadius: '4px'
                                                                    }
                                                                }}
                                                            />

                                                            <TextField
                                                                fullWidth
                                                                label="Verkaufspreis (gesamt)"
                                                                type="number"
                                                                value={calculation.sellingPrice}
                                                                disabled
                                                                helperText="Automatisch berechnet: Preis/Portion × Anzahl Portionen"
                                                                InputProps={{
                                                                    startAdornment: <InputAdornment position="start">€</InputAdornment>,
                                                                }}
                                                                sx={{
                                                                    '& .MuiOutlinedInput-root': {
                                                                        borderRadius: '4px',
                                                                        bgcolor: '#f8fafc'
                                                                    }
                                                                }}
                                                            />

                                                            <TextField
                                                                fullWidth
                                                                label="Fixkosten (gesamt)"
                                                                type="number"
                                                                value={calculation.fixedCosts}
                                                                onChange={(e) => updateCalculation(index, 'fixedCosts', parseFloat(e.target.value) || 0)}
                                                                InputProps={{
                                                                    startAdornment: <InputAdornment position="start">€</InputAdornment>,
                                                                }}
                                                                inputProps={{ min: 0, step: 0.01 }}
                                                                sx={{
                                                                    '& .MuiOutlinedInput-root': {
                                                                        borderRadius: '4px'
                                                                    }
                                                                }}
                                                            />
                                                        </Stack>
                                                    </Grid>

                                                    {/* Portion Fields */}
                                                    <Grid size={{ xs: 12, md: 4 }}>
                                                        <Stack spacing={2}>
                                                            <Typography variant="subtitle2" sx={{
                                                                fontWeight: 600,
                                                                color: '#0f172a',
                                                                mb: 1
                                                            }}>
                                                                Portionseinstellungen
                                                            </Typography>

                                                            <TextField
                                                                fullWidth
                                                                label="Portionsgröße"
                                                                type="number"
                                                                value={calculation.portionSize || ''}
                                                                onChange={(e) => updateCalculation(index, 'portionSize', parseFloat(e.target.value) || 0)}
                                                                inputProps={{ min: 0, step: 0.1 }}
                                                                sx={{
                                                                    '& .MuiOutlinedInput-root': {
                                                                        borderRadius: '4px'
                                                                    }
                                                                }}
                                                            />

                                                            <FormControl fullWidth>
                                                                <InputLabel size="small">Portionseinheit</InputLabel>
                                                                <Select
                                                                    value={calculation.portionUnit?.id || ''}
                                                                    label="Portionseinheit"
                                                                    size="small"
                                                                    onChange={(e) => {
                                                                        const selectedUnit = units.find(u => u.id === e.target.value);
                                                                        updateCalculation(index, 'portionUnit', selectedUnit);
                                                                    }}
                                                                    sx={{
                                                                        borderRadius: '4px'
                                                                    }}
                                                                >
                                                                    {units.map((unit) => (
                                                                        <MenuItem key={unit.id} value={unit.id}>
                                                                            {unit.shortName} ({unit.name})
                                                                        </MenuItem>
                                                                    ))}
                                                                </Select>
                                                            </FormControl>

                                                            {calculation.portionsCount && calculation.portionsCount > 0 && (
                                                                <Paper sx={{
                                                                    bgcolor: '#e0f2fe',
                                                                    border: '1px solid #b3e5fc',
                                                                    borderRadius: '4px',
                                                                    p: 2,
                                                                    textAlign: 'center'
                                                                }}>
                                                                    <Typography variant="body2" sx={{
                                                                        fontWeight: 600,
                                                                        color: '#0277bd'
                                                                    }}>
                                                                        ≈ {calculation.portionsCount.toFixed(1)} Portionen
                                                                    </Typography>
                                                                </Paper>
                                                            )}
                                                        </Stack>
                                                    </Grid>

                                                    {/* Calculated Results */}
                                                    <Grid size={{ xs: 12, md: 4 }}>
                                                        <Stack spacing={2}>
                                                            {/* Gesamtwerte */}
                                                            <Paper sx={{
                                                                bgcolor: '#f8fafc',
                                                                border: '1px solid #e2e8f0',
                                                                borderRadius: '8px',
                                                                p: 3
                                                            }}>
                                                                <Typography variant="subtitle2" sx={{
                                                                    mb: 2,
                                                                    fontWeight: 600,
                                                                    color: '#0f172a'
                                                                }}>
                                                                    Gesamtwerte
                                                                </Typography>
                                                                <Stack spacing={1.5}>
                                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                        <Typography variant="body2" sx={{ color: '#64748b' }}>
                                                                            Wareneinsatz:
                                                                        </Typography>
                                                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                            €{calculation.costOfGoods.toFixed(2)}
                                                                        </Typography>
                                                                    </Box>
                                                                    <Divider />
                                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                        <Typography variant="body2" sx={{ color: '#64748b' }}>
                                                                            Bruttomarge:
                                                                        </Typography>
                                                                        <Typography variant="body2" sx={{
                                                                            fontWeight: 600,
                                                                            color: calculation.grossMargin >= 0 ? '#059669' : '#dc2626'
                                                                        }}>
                                                                            €{calculation.grossMargin.toFixed(2)} ({calculation.grossMarginPercent.toFixed(1)}%)
                                                                        </Typography>
                                                                    </Box>
                                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                        <Typography variant="body2" sx={{ color: '#64748b' }}>
                                                                            Deckungsbeitrag:
                                                                        </Typography>
                                                                        <Typography variant="body2" sx={{
                                                                            fontWeight: 600,
                                                                            color: calculation.contributionMargin >= 0 ? '#059669' : '#dc2626'
                                                                        }}>
                                                                            €{calculation.contributionMargin.toFixed(2)}
                                                                        </Typography>
                                                                    </Box>
                                                                    <Divider />
                                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                        <Typography variant="body1" sx={{
                                                                            fontWeight: 600,
                                                                            color: '#0f172a'
                                                                        }}>
                                                                            Netto Marge:
                                                                        </Typography>
                                                                        <Typography variant="body1" sx={{
                                                                            fontWeight: 700,
                                                                            color: calculation.netMargin >= 0 ? '#059669' : '#dc2626'
                                                                        }}>
                                                                            €{calculation.netMargin.toFixed(2)} ({calculation.netMarginPercent.toFixed(1)}%)
                                                                        </Typography>
                                                                    </Box>
                                                                </Stack>
                                                            </Paper>

                                                            {/* Pro Portion Werte */}
                                                            {calculation.portionsCount && calculation.portionsCount > 0 && (
                                                                <Paper sx={{
                                                                    bgcolor: '#f0fdf4',
                                                                    border: '1px solid #bbf7d0',
                                                                    borderRadius: '8px',
                                                                    p: 3
                                                                }}>
                                                                    <Typography variant="subtitle2" sx={{
                                                                        mb: 2,
                                                                        fontWeight: 600,
                                                                        color: '#15803d'
                                                                    }}>
                                                                        Pro Portion
                                                                    </Typography>
                                                                    <Stack spacing={1.5}>
                                                                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                            <Typography variant="body2" sx={{ color: '#166534' }}>
                                                                                Wareneinsatz:
                                                                            </Typography>
                                                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                €{getCostOfGoodsPerPortion(calculation).toFixed(2)}
                                                                            </Typography>
                                                                        </Box>
                                                                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                            <Typography variant="body2" sx={{ color: '#166534' }}>
                                                                                Verkaufspreis:
                                                                            </Typography>
                                                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                €{getSellingPricePerPortion(calculation).toFixed(2)}
                                                                            </Typography>
                                                                        </Box>
                                                                        <Divider />
                                                                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                            <Typography variant="body2" sx={{ color: '#166534' }}>
                                                                                Bruttomarge:
                                                                            </Typography>
                                                                            <Typography variant="body2" sx={{
                                                                                fontWeight: 600,
                                                                                color: getGrossMarginPerPortion(calculation) >= 0 ? '#059669' : '#dc2626'
                                                                            }}>
                                                                                €{getGrossMarginPerPortion(calculation).toFixed(2)}
                                                                            </Typography>
                                                                        </Box>
                                                                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                            <Typography variant="body2" sx={{ color: '#166534' }}>
                                                                                Fixkosten:
                                                                            </Typography>
                                                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                €{getFixedCostsPerPortion(calculation).toFixed(2)}
                                                                            </Typography>
                                                                        </Box>
                                                                        <Divider />
                                                                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                            <Typography variant="body1" sx={{
                                                                                fontWeight: 600,
                                                                                color: '#15803d'
                                                                            }}>
                                                                                Netto Marge:
                                                                            </Typography>
                                                                            <Typography variant="body1" sx={{
                                                                                fontWeight: 700,
                                                                                color: getNetMarginPerPortion(calculation) >= 0 ? '#059669' : '#dc2626'
                                                                            }}>
                                                                                €{getNetMarginPerPortion(calculation).toFixed(2)}
                                                                            </Typography>
                                                                        </Box>
                                                                    </Stack>
                                                                </Paper>
                                                            )}
                                                        </Stack>
                                                    </Grid>
                                                </Grid>
                                            </Paper>
                                        ))}

                                        {calculations.length === 0 && (
                                            <Paper sx={{
                                                p: 6,
                                                textAlign: 'center',
                                                bgcolor: '#f8fafc',
                                                border: '2px dashed #cbd5e1',
                                                borderRadius: '12px'
                                            }}>
                                                <CalculateIcon sx={{ fontSize: 48, color: '#cbd5e1', mb: 2 }} />
                                                <Typography variant="body1" sx={{
                                                    fontWeight: 600,
                                                    color: '#475569',
                                                    mb: 1
                                                }}>
                                                    Noch keine Kalkulationen erstellt
                                                </Typography>
                                                <Typography variant="body2" sx={{ color: '#64748b' }}>
                                                    Klicken Sie auf "Kalkulation hinzufügen" um verschiedene Kalkulationsszenarien zu vergleichen.
                                                </Typography>
                                            </Paper>
                                        )}

                                        {/* Comparison View */}
                                        {calculations.length > 1 && (
                                            <Paper sx={{
                                                border: '1px solid #e2e8f0',
                                                borderRadius: '12px',
                                                bgcolor: '#f8fafc',
                                                p: 3
                                            }}>
                                                <Typography variant="subtitle1" sx={{
                                                    mb: 3,
                                                    fontWeight: 600,
                                                    color: '#0f172a',
                                                    fontSize: '16px'
                                                }}>
                                                    Kalkulationsvergleich
                                                </Typography>

                                                <Stack spacing={3}>
                                                    {/* Gesamtwerte Vergleich */}
                                                    <Box>
                                                        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600, color: '#334155' }}>
                                                            Gesamtwerte
                                                        </Typography>
                                                        <Box sx={{ overflowX: 'auto' }}>
                                                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                                                <thead>
                                                                    <tr>
                                                                        <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #e2e8f0' }}>Kalkulation</th>
                                                                        <th style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #e2e8f0' }}>Verkaufspreis</th>
                                                                        <th style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #e2e8f0' }}>Bruttomarge</th>
                                                                        <th style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #e2e8f0' }}>Netto Marge</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {calculations.map((calc, index) => (
                                                                        <tr key={calc.id}>
                                                                            <td style={{ padding: '8px', borderBottom: '1px solid #f1f5f9' }}>
                                                                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                    {calc.label || `Kalkulation ${index + 1}`}
                                                                                </Typography>
                                                                            </td>
                                                                            <td style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #f1f5f9' }}>
                                                                                <Typography variant="body2">€{calc.sellingPrice.toFixed(2)}</Typography>
                                                                            </td>
                                                                            <td style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #f1f5f9' }}>
                                                                                <Typography variant="body2" sx={{
                                                                                    color: calc.grossMargin >= 0 ? '#059669' : '#dc2626',
                                                                                    fontWeight: 600
                                                                                }}>
                                                                                    €{calc.grossMargin.toFixed(2)} ({calc.grossMarginPercent.toFixed(1)}%)
                                                                                </Typography>
                                                                            </td>
                                                                            <td style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #f1f5f9' }}>
                                                                                <Typography variant="body2" sx={{
                                                                                    color: calc.netMargin >= 0 ? '#059669' : '#dc2626',
                                                                                    fontWeight: 600
                                                                                }}>
                                                                                    €{calc.netMargin.toFixed(2)} ({calc.netMarginPercent.toFixed(1)}%)
                                                                                </Typography>
                                                                            </td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </Box>
                                                    </Box>

                                                    {/* Pro Portion Vergleich */}
                                                    {calculations.some(calc => calc.portionsCount && calc.portionsCount > 0) && (
                                                        <Box>
                                                            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600, color: '#15803d' }}>
                                                                Pro Portion
                                                            </Typography>
                                                            <Box sx={{ overflowX: 'auto' }}>
                                                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                                                    <thead>
                                                                        <tr>
                                                                            <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #bbf7d0' }}>Kalkulation</th>
                                                                            <th style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #bbf7d0' }}>Portionsgröße</th>
                                                                            <th style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #bbf7d0' }}>Portionen</th>
                                                                            <th style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #bbf7d0' }}>Verkaufspreis/Portion</th>
                                                                            <th style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #bbf7d0' }}>Marge/Portion</th>
                                                                        </tr>
                                                                    </thead>
                                                                    <tbody>
                                                                        {calculations.filter(calc => calc.portionsCount && calc.portionsCount > 0).map((calc, index) => (
                                                                            <tr key={calc.id}>
                                                                                <td style={{ padding: '8px', borderBottom: '1px solid #f0fdf4' }}>
                                                                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                        {calc.label || `Kalkulation ${index + 1}`}
                                                                                    </Typography>
                                                                                </td>
                                                                                <td style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #f0fdf4' }}>
                                                                                    <Typography variant="body2">
                                                                                        {calc.portionSize} {calc.portionUnit?.shortName}
                                                                                    </Typography>
                                                                                </td>
                                                                                <td style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #f0fdf4' }}>
                                                                                    <Typography variant="body2">
                                                                                        {calc.portionsCount?.toFixed(1)}
                                                                                    </Typography>
                                                                                </td>
                                                                                <td style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #f0fdf4' }}>
                                                                                    <Typography variant="body2">
                                                                                        €{getSellingPricePerPortion(calc).toFixed(2)}
                                                                                    </Typography>
                                                                                </td>
                                                                                <td style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #f0fdf4' }}>
                                                                                    <Typography variant="body2" sx={{
                                                                                        color: getNetMarginPerPortion(calc) >= 0 ? '#059669' : '#dc2626',
                                                                                        fontWeight: 600
                                                                                    }}>
                                                                                        €{getNetMarginPerPortion(calc).toFixed(2)}
                                                                                    </Typography>
                                                                                </td>
                                                                            </tr>
                                                                        ))}
                                                                    </tbody>
                                                                </table>
                                                            </Box>
                                                        </Box>
                                                    )}
                                                </Stack>
                                            </Paper>
                                        )}
                                    </Stack>
                                </Box>
                            </TabPanel>

                            <TabPanel value={tabValue} index={4}>
                                <Box sx={{ p: 3 }}>
                                    <Grid container spacing={3}>
                                        <Grid size={{ xs: 12 }}>
                                            <Box sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                mb: 4
                                            }}>
                                                <UploadIcon sx={{ mr: 2, color: '#3b82f6', fontSize: 20 }} />
                                                <Typography variant="h6" sx={{
                                                    fontWeight: 600,
                                                    color: '#0f172a',
                                                    fontSize: '18px'
                                                }}>
                                                    Rezeptbilder
                                                </Typography>
                                            </Box>
                                        </Grid>

                                        <Grid size={{ xs: 12 }}>
                                            <Paper sx={{
                                                border: '1px solid #e2e8f0',
                                                borderRadius: '12px',
                                                bgcolor: 'white',
                                                p: 4
                                            }}>
                                                <Typography variant="subtitle1" sx={{
                                                    mb: 3,
                                                    fontWeight: 600,
                                                    color: '#0f172a',
                                                    fontSize: '16px'
                                                }}>
                                                    Hauptbild
                                                </Typography>
                                                <ImageUpload
                                                    value={formData.imageName}
                                                    onChange={(imageName) => setFormData(prev => ({ ...prev, imageName: imageName || '' }))}
                                                />
                                            </Paper>
                                        </Grid>

                                        <Grid size={{ xs: 12 }}>
                                            <Paper sx={{
                                                border: '1px solid #e2e8f0',
                                                borderRadius: '12px',
                                                bgcolor: 'white',
                                                p: 4
                                            }}>
                                                <Typography variant="subtitle1" sx={{
                                                    mb: 3,
                                                    fontWeight: 600,
                                                    color: '#0f172a',
                                                    fontSize: '16px'
                                                }}>
                                                    Rezeptgalerie
                                                </Typography>
                                                <GalleryUpload
                                                    images={galleryImages}
                                                    onChange={setGalleryImages}
                                                    maxImages={10}
                                                />
                                            </Paper>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </TabPanel>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Sidebar */}
                <Grid size={{ xs: 12, lg: 4 }}>
                    <Stack spacing={2}>
                        {/* Action Card */}
                        <Card sx={{
                            border: '1px solid #e2e8f0',
                            borderRadius: '6px',
                            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                            bgcolor: 'white'
                        }}>
                            <CardContent sx={{ p: 3 }}>
                                <Typography variant="h6" sx={{
                                    mb: 3,
                                    fontWeight: 600,
                                    color: '#0f172a',
                                    fontSize: '18px'
                                }}>
                                    Aktionen
                                </Typography>
                                <Stack spacing={2}>
                                    <Button
                                        variant="contained"
                                        startIcon={<SaveIcon />}
                                        onClick={handleSave}
                                        disabled={saving || !formData.title.trim()}
                                        fullWidth
                                        sx={{
                                            bgcolor: '#3b82f6',
                                            borderRadius: '6px',
                                            textTransform: 'none',
                                            fontWeight: 600,
                                            fontSize: '14px',
                                            py: 1.5,
                                            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                                            '&:disabled': {
                                                bgcolor: '#e2e8f0',
                                                color: '#94a3b8'
                                            }
                                        }}
                                    >
                                        {saving
                                            ? (id === 'new' ? 'Erstellen...' : 'Speichern...')
                                            : (id === 'new' ? 'Rezept erstellen' : 'Änderungen speichern')
                                        }
                                    </Button>

                                    <Button
                                        variant="outlined"
                                        startIcon={<CancelIcon />}
                                        onClick={() => navigate('/recipes')}
                                        fullWidth
                                        sx={{
                                            borderColor: '#e2e8f0',
                                            color: '#64748b',
                                            borderRadius: '6px',
                                            textTransform: 'none',
                                            fontWeight: 600,
                                            fontSize: '14px',
                                            py: 1.5
                                        }}
                                    >
                                        Abbrechen
                                    </Button>
                                </Stack>
                            </CardContent>
                        </Card>

                        {/* Recipe Preview Card */}
                        {formData.title && (
                            <Card sx={{
                                border: '1px solid #e2e8f0',
                                borderRadius: '6px',
                                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                                bgcolor: 'white'
                            }}>
                                <CardContent sx={{ p: 3 }}>
                                    <Typography variant="h6" sx={{
                                        mb: 3,
                                        fontWeight: 600,
                                        color: '#0f172a',
                                        fontSize: '18px'
                                    }}>
                                        Vorschau
                                    </Typography>
                                    <Box sx={{ textAlign: 'center' }}>
                                        {formData.imageName ? (
                                            <Box
                                                component="img"
                                                src={`http://localhost:8080/products/media/${formData.imageName}`}
                                                alt={formData.title}
                                                sx={{
                                                    width: '100%',
                                                    height: 200,
                                                    objectFit: 'cover',
                                                    borderRadius: '4px',
                                                    mb: 3,
                                                    border: '1px solid #e2e8f0'
                                                }}
                                            />
                                        ) : (
                                            <Box
                                                sx={{
                                                    width: '100%',
                                                    height: 200,
                                                    bgcolor: '#f8fafc',
                                                    borderRadius: '4px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    mb: 3,
                                                    border: '1px dashed #cbd5e1'
                                                }}
                                            >
                                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '14px' }}>
                                                    Kein Bild
                                                </Typography>
                                            </Box>
                                        )}
                                        <Typography variant="h6" sx={{
                                            fontWeight: 600,
                                            mb: 2,
                                            color: '#0f172a',
                                            fontSize: '16px'
                                        }}>
                                            {formData.title}
                                        </Typography>
                                        <Typography variant="body2" sx={{
                                            color: '#64748b',
                                            fontSize: '14px',
                                            lineHeight: 1.5
                                        }}>
                                            {formData.description}
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        )}
                    </Stack>
                </Grid>
            </Grid>
            {/* </Container> */}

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