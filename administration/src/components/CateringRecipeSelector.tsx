import {
    Add as AddIcon,
    CheckCircle as CheckCircleIcon,
    Error as ErrorIcon,
    Remove as RemoveIcon,
    Search as SearchIcon,
    Warning as WarningIcon
} from '@mui/icons-material';
import {
    Alert,
    Box,
    Card,
    CardContent,
    Chip,
    FormControl,
    IconButton,
    InputAdornment,
    InputLabel,
    MenuItem,
    Paper,
    Select,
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
import {
    CateringPortionConfig,
    CateringRecipeSelection,
    CateringType,
    DietaryRestriction,
    FoodCategory,
    PersonCount,
    Recipe,
    RecipeWarning
} from '../types';

interface CateringRecipeSelectorProps {
    cateringType: CateringType;
    personCount: PersonCount;
    dietaryRestrictions: DietaryRestriction[];
    budget?: number;
    selectedRecipes: CateringRecipeSelection[];
    onRecipesChange: (recipes: CateringRecipeSelection[]) => void;
}

export const CateringRecipeSelector: React.FC<CateringRecipeSelectorProps> = ({
    cateringType,
    personCount,
    dietaryRestrictions,
    budget,
    selectedRecipes,
    onRecipesChange
}) => {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [portionConfigs, setPortionConfigs] = useState<CateringPortionConfig[]>([]);
    const [categories, setCategories] = useState<FoodCategory[]>([]);
    const [loading, setLoading] = useState(true);

    // New state for the 3-step process
    const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
    const [selectedCalculation, setSelectedCalculation] = useState<any | null>(null);

    // Filters
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [sortBy, setSortBy] = useState<'name' | 'category' | 'cost'>('name');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        // Recalculate recipe selections when dependencies change
        recalculateSelections();
    }, [cateringType, personCount, dietaryRestrictions]);

    const fetchData = async () => {
        try {
            const [recipesRes, configsRes, categoriesRes] = await Promise.all([
                fetch('http://localhost:8080/recipes'),
                fetch('http://localhost:8080/catering/portion-configs'),
                fetch('http://localhost:8080/foods/categories')
            ]);

            if (recipesRes.ok) {
                const recipesData = await recipesRes.json();
                setRecipes(recipesData);
            }

            if (configsRes.ok || configsRes.status === 404) {
                // Create dummy portion configs for demonstration
                const dummyConfigs: CateringPortionConfig[] = [
                    {
                        id: '1',
                        cateringType: 'buffet',
                        category: { id: '1', name: 'Fleisch' },
                        portions: { men: 200, women: 150, children: 100 },
                        unit: { id: '1', shortName: 'g', name: 'Gramm' }
                    },
                    {
                        id: '2',
                        cateringType: 'buffet',
                        category: { id: '2', name: 'Salat' },
                        portions: { men: 150, women: 100, children: 50 },
                        unit: { id: '1', shortName: 'g', name: 'Gramm' }
                    }
                ];
                setPortionConfigs(dummyConfigs);
            }

            if (categoriesRes.ok) {
                const categoriesData = await categoriesRes.json();
                setCategories(categoriesData);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const recalculateSelections = () => {
        const updatedSelections = selectedRecipes.map(selection => {
            const warnings = generateWarnings(selection.recipe);
            const calculatedQuantity = calculateRequiredQuantity(selection.recipe);
            const totalCost = calculatedQuantity * getCostPerUnit(selection.recipe);
            const costPerPortion = totalCost / getTotalPersons();

            return {
                ...selection,
                calculatedQuantity,
                warnings,
                usability: determineUsability(warnings),
                totalCost,
                costPerPortion
            };
        });

        onRecipesChange(updatedSelections);
    };

    const generateWarnings = (recipe: Recipe): RecipeWarning[] => {
        const warnings: RecipeWarning[] = [];

        // Check for dietary restrictions
        if (dietaryRestrictions.includes('vegetarian')) {
            // Check if recipe contains meat (simplified check)
            const hasMeat = recipe.ingredients.some(ingredient =>
                ingredient.ingredient?.category?.name?.toLowerCase().includes('fleisch')
            );
            if (hasMeat) {
                warnings.push({
                    type: 'dietary',
                    severity: 'high',
                    message: 'Enthält Fleisch',
                    reason: 'Vegetarische Ernährung gewünscht'
                });
            }
        }

        // Check for allergens
        recipe.allergens.forEach(allergen => {
            if (dietaryRestrictions.includes('gluten-free') && allergen.name.toLowerCase().includes('gluten')) {
                warnings.push({
                    type: 'allergen',
                    severity: 'high',
                    message: `Enthält ${allergen.name}`,
                    reason: 'Glutenfreie Ernährung gewünscht'
                });
            }
            if (dietaryRestrictions.includes('lactose-free') && allergen.name.toLowerCase().includes('laktose')) {
                warnings.push({
                    type: 'allergen',
                    severity: 'high',
                    message: `Enthält ${allergen.name}`,
                    reason: 'Laktosefreie Ernährung gewünscht'
                });
            }
        });

        return warnings;
    };

    const determineUsability = (warnings: RecipeWarning[]): 'unusable' | 'attention' | 'usable' => {
        const highSeverityWarnings = warnings.filter(w => w.severity === 'high');
        if (highSeverityWarnings.length > 0) return 'unusable';
        if (warnings.length > 0) return 'attention';
        return 'usable';
    };

    const calculateRequiredQuantity = (recipe: Recipe): number => {
        const totalPersons = getTotalPersons();
        if (totalPersons === 0) return 0;

        // Find matching portion config
        const config = portionConfigs.find(c =>
            c.cateringType === cateringType &&
            c.category.id === recipe.category?.id
        );

        if (!config) {
            // Default calculation if no config found
            return totalPersons * 100; // 100g per person as default
        }

        const totalPortionWeight =
            (personCount.men * config.portions.men) +
            (personCount.women * config.portions.women) +
            (personCount.children * config.portions.children);

        return totalPortionWeight;
    };

    const getCostPerUnit = (recipe: Recipe): number => {
        // Use the first calculation's cost per portion as base
        if (recipe.calculations.length > 0) {
            return recipe.calculations[0].costOfGoods || 0;
        }
        return 0;
    };

    const getTotalPersons = (): number => {
        return personCount.men + personCount.women + personCount.children;
    };

    const addRecipeToCaltering = () => {
        if (!selectedRecipe || !selectedCalculation) return;

        const warnings = generateWarnings(selectedRecipe);
        const calculatedQuantity = calculateRequiredQuantity(selectedRecipe);

        // Use the selling price from the selected calculation
        const sellingPricePerPortion = selectedCalculation.sellingPrice || 0;
        const totalCost = calculatedQuantity * sellingPricePerPortion;
        const costPerPortion = totalCost / getTotalPersons();

        const newSelection: CateringRecipeSelection = {
            recipe: selectedRecipe,
            selectedQuantity: calculatedQuantity,
            calculatedQuantity,
            warnings,
            usability: determineUsability(warnings),
            totalCost,
            costPerPortion,
            calculation: selectedCalculation
        };

        onRecipesChange([...selectedRecipes, newSelection]);

        // Reset selection
        setSelectedRecipe(null);
        setSelectedCalculation(null);
    };

    const selectRecipe = (recipe: Recipe) => {
        setSelectedRecipe(recipe);
        setSelectedCalculation(null); // Reset calculation when recipe changes
    };

    const selectCalculation = (calculation: any) => {
        setSelectedCalculation(calculation);
    };

    const removeRecipe = (recipeId: string) => {
        onRecipesChange(selectedRecipes.filter(s => s.recipe.id !== recipeId));
    };

    const updateQuantity = (recipeId: string, newQuantity: number) => {
        const updatedSelections = selectedRecipes.map(selection => {
            if (selection.recipe.id === recipeId) {
                // Use the selling price from the selected calculation
                const sellingPricePerPortion = selection.calculation?.sellingPrice || 0;
                const totalCost = newQuantity * sellingPricePerPortion;
                const costPerPortion = totalCost / getTotalPersons();
                return {
                    ...selection,
                    selectedQuantity: newQuantity,
                    totalCost,
                    costPerPortion
                };
            }
            return selection;
        });
        onRecipesChange(updatedSelections);
    };

    // Filter and sort recipes
    const filteredRecipes = recipes
        .filter(recipe => {
            const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = !categoryFilter || recipe.category?.id === categoryFilter;
            const notAlreadySelected = !selectedRecipes.some(s => s.recipe.id === recipe.id);
            return matchesSearch && matchesCategory && notAlreadySelected;
        })
        .sort((a, b) => {
            let comparison = 0;
            switch (sortBy) {
                case 'name':
                    comparison = a.title.localeCompare(b.title);
                    break;
                case 'category':
                    comparison = (a.category?.name || '').localeCompare(b.category?.name || '');
                    break;
                case 'cost':
                    const costA = getCostPerUnit(a);
                    const costB = getCostPerUnit(b);
                    comparison = costA - costB;
                    break;
            }
            return sortOrder === 'asc' ? comparison : -comparison;
        });

    const totalCost = selectedRecipes.reduce((sum, selection) => sum + selection.totalCost, 0);
    const budgetExceeded = budget && totalCost > budget;

    if (loading) {
        return (
            <Box sx={{ p: 3, textAlign: 'center' }}>
                <Typography>Lade Rezepte...</Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#0f172a', fontSize: '18px', mb: 3 }}>
                Rezeptauswahl für {cateringType} ({getTotalPersons()} Personen)
            </Typography>

            {/* Budget Alert */}
            {budgetExceeded && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    Budget überschritten: €{totalCost.toFixed(2)} von €{budget?.toFixed(2)}
                </Alert>
            )}

            {/* 3-Step Layout with larger cards */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>

                {/* Step 1: Recipe Selection */}
                <Card sx={{ border: '1px solid #e2e8f0' }}>
                    <CardContent>
                        <Typography variant="h6" sx={{ mb: 3, color: selectedRecipe ? '#059669' : 'inherit', fontSize: '20px' }}>
                            1. Rezept auswählen
                            {selectedRecipe && ` ✓`}
                        </Typography>

                        {/* Filters */}
                        <Box sx={{ display: 'flex', gap: 2, mb: 3, alignItems: 'center', flexWrap: 'wrap' }}>
                            <TextField
                                placeholder="Rezepte durchsuchen..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                size="medium"
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon />
                                        </InputAdornment>
                                    ),
                                }}
                                sx={{ minWidth: 300 }}
                            />

                            <FormControl size="medium" sx={{ minWidth: 200 }}>
                                <InputLabel>Kategorie</InputLabel>
                                <Select
                                    value={categoryFilter}
                                    label="Kategorie"
                                    onChange={(e) => setCategoryFilter(e.target.value)}
                                >
                                    <MenuItem value="">Alle Kategorien</MenuItem>
                                    {categories.map(category => (
                                        <MenuItem key={category.id} value={category.id}>
                                            {category.name}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>

                            <FormControl size="medium" sx={{ minWidth: 180 }}>
                                <InputLabel>Sortieren</InputLabel>
                                <Select
                                    value={`${sortBy}-${sortOrder}`}
                                    label="Sortieren"
                                    onChange={(e) => {
                                        const [newSortBy, newSortOrder] = e.target.value.split('-');
                                        setSortBy(newSortBy as any);
                                        setSortOrder(newSortOrder as any);
                                    }}
                                >
                                    <MenuItem value="name-asc">Name A-Z</MenuItem>
                                    <MenuItem value="name-desc">Name Z-A</MenuItem>
                                    <MenuItem value="category-asc">Kategorie A-Z</MenuItem>
                                    <MenuItem value="cost-asc">Preis niedrig-hoch</MenuItem>
                                    <MenuItem value="cost-desc">Preis hoch-niedrig</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>

                        {/* Recipe Cards Grid */}
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxHeight: '500px', overflowY: 'auto' }}>
                            {filteredRecipes.map(recipe => {
                                const warnings = generateWarnings(recipe);
                                const usability = determineUsability(warnings);
                                const isSelected = selectedRecipe?.id === recipe.id;
                                const calculatedQuantity = calculateRequiredQuantity(recipe);
                                const hasImage = recipe.imageName;

                                return (
                                    <Card
                                        key={recipe.id}
                                        sx={{
                                            border: isSelected ? '2px solid #059669' : '1px solid #e2e8f0',
                                            backgroundColor: isSelected ? '#f0f9ff' : 'white',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s ease',
                                            '&:hover': {
                                                boxShadow: 2,
                                                borderColor: isSelected ? '#059669' : '#94a3b8'
                                            }
                                        }}
                                        onClick={() => selectRecipe(recipe)}
                                    >
                                        <Box sx={{ display: 'flex', height: hasImage ? 180 : 'auto' }}>
                                            {hasImage && (
                                                <Box
                                                    sx={{
                                                        width: 180,
                                                        minWidth: 180,
                                                        backgroundImage: `url(http://localhost:8080/products/media/${recipe.imageName})`,
                                                        backgroundSize: 'cover',
                                                        backgroundPosition: 'center',
                                                        position: 'relative'
                                                    }}
                                                >
                                                    <Box sx={{
                                                        position: 'absolute',
                                                        top: 8,
                                                        right: 8,
                                                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                                        borderRadius: '50%',
                                                        width: 32,
                                                        height: 32,
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center'
                                                    }}>
                                                        <IconButton
                                                            size="small"
                                                            disabled={usability === 'unusable'}
                                                            color={isSelected ? 'primary' : 'default'}
                                                        >
                                                            {isSelected ? <CheckCircleIcon /> : <AddIcon />}
                                                        </IconButton>
                                                    </Box>
                                                </Box>
                                            )}

                                            <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                                                    <Typography variant="h6" sx={{
                                                        fontWeight: isSelected ? 600 : 500,
                                                        fontSize: '18px',
                                                        flexGrow: 1,
                                                        mr: 2
                                                    }}>
                                                        {recipe.title}
                                                    </Typography>
                                                    {!hasImage && (
                                                        <IconButton
                                                            size="small"
                                                            disabled={usability === 'unusable'}
                                                            color={isSelected ? 'primary' : 'default'}
                                                        >
                                                            {isSelected ? <CheckCircleIcon /> : <AddIcon />}
                                                        </IconButton>
                                                    )}
                                                </Box>

                                                {recipe.description && (
                                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: '14px', lineHeight: 1.4 }}>
                                                        {recipe.description.length > 120
                                                            ? `${recipe.description.substring(0, 120)}...`
                                                            : recipe.description
                                                        }
                                                    </Typography>
                                                )}

                                                <Box sx={{ display: 'flex', gap: 4, mb: 2, flexWrap: 'wrap' }}>
                                                    <Box>
                                                        <Typography variant="caption" color="text.secondary">
                                                            Kategorie
                                                        </Typography>
                                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                            {recipe.category?.name || '-'}
                                                        </Typography>
                                                    </Box>
                                                    <Box>
                                                        <Typography variant="caption" color="text.secondary">
                                                            Benötigte Menge
                                                        </Typography>
                                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                            {`${calculatedQuantity.toFixed(0)} ${recipe.baseUnit?.shortName || ''}`}
                                                        </Typography>
                                                    </Box>
                                                    <Box>
                                                        <Typography variant="caption" color="text.secondary">
                                                            Zubereitungszeit
                                                        </Typography>
                                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                            {recipe.estimatedTime ? `${recipe.estimatedTime} Min` : '-'}
                                                        </Typography>
                                                    </Box>
                                                </Box>

                                                <Box sx={{ display: 'flex', gap: 3, mb: 2 }}>
                                                    {recipe.ingredients && recipe.ingredients.length > 0 && (
                                                        <Box sx={{ flex: 1 }}>
                                                            <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
                                                                Hauptzutaten ({recipe.ingredients.length})
                                                            </Typography>
                                                            <Typography variant="body2" sx={{ fontSize: '13px', color: 'text.secondary' }}>
                                                                {recipe.ingredients.slice(0, 4).map(ing => ing.ingredient?.name).join(', ')}
                                                                {recipe.ingredients.length > 4 && '...'}
                                                            </Typography>
                                                        </Box>
                                                    )}

                                                    {recipe.allergens && recipe.allergens.length > 0 && (
                                                        <Box sx={{ flex: 1 }}>
                                                            <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
                                                                Allergene
                                                            </Typography>
                                                            <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                                                                {recipe.allergens.slice(0, 4).map((allergen, idx) => (
                                                                    <Chip
                                                                        key={idx}
                                                                        size="small"
                                                                        label={allergen.name}
                                                                        variant="outlined"
                                                                        sx={{ fontSize: '10px', height: '22px' }}
                                                                    />
                                                                ))}
                                                                {recipe.allergens.length > 4 && (
                                                                    <Chip
                                                                        size="small"
                                                                        label={`+${recipe.allergens.length - 4}`}
                                                                        variant="outlined"
                                                                        sx={{ fontSize: '10px', height: '22px' }}
                                                                    />
                                                                )}
                                                            </Box>
                                                        </Box>
                                                    )}
                                                </Box>

                                                {warnings.length > 0 && (
                                                    <Box sx={{ display: 'flex', gap: 0.5, mt: 'auto', flexWrap: 'wrap' }}>
                                                        {warnings.map((warning, idx) => (
                                                            <Chip
                                                                key={idx}
                                                                size="small"
                                                                icon={
                                                                    warning.severity === 'high'
                                                                        ? <ErrorIcon />
                                                                        : <WarningIcon />
                                                                }
                                                                label={warning.message}
                                                                color={warning.severity === 'high' ? 'error' : 'warning'}
                                                                variant="outlined"
                                                            />
                                                        ))}
                                                    </Box>
                                                )}
                                            </CardContent>
                                        </Box>
                                    </Card>
                                );
                            })}
                        </Box>

                        {filteredRecipes.length === 0 && (
                            <Box sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
                                <Typography variant="body1">
                                    Keine Rezepte gefunden
                                </Typography>
                            </Box>
                        )}
                    </CardContent>
                </Card>

                {/* Step 2: Price Calculation Selection */}
                <Card sx={{
                    border: '1px solid #e2e8f0',
                    opacity: selectedRecipe ? 1 : 0.5
                }}>
                    <CardContent>
                        <Typography variant="h6" sx={{ mb: 3, color: selectedCalculation ? '#059669' : 'inherit', fontSize: '20px' }}>
                            2. Preiskalkulation auswählen
                            {selectedCalculation && ` ✓`}
                        </Typography>

                        {!selectedRecipe ? (
                            <Box sx={{ textAlign: 'center', py: 6, color: 'text.secondary' }}>
                                <Typography variant="h6" sx={{ mb: 1 }}>
                                    Bitte wählen Sie zuerst ein Rezept aus
                                </Typography>
                                <Typography variant="body2">
                                    Wählen Sie aus Schritt 1 ein Rezept aus, um die verfügbaren Kalkulationen zu sehen
                                </Typography>
                            </Box>
                        ) : (
                            <>
                                <Typography variant="body1" sx={{ mb: 3, fontWeight: 500 }}>
                                    Kalkulationen für: <strong>{selectedRecipe.title}</strong>
                                </Typography>

                                {selectedRecipe.calculations && selectedRecipe.calculations.length > 0 ? (
                                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 2 }}>
                                        {selectedRecipe.calculations.sort((a, b) => a.label.localeCompare(b.label)).map((calculation, index) => {
                                            const isSelected = selectedCalculation === calculation;
                                            const calculatedQuantity = (calculateRequiredQuantity(selectedRecipe) / calculation.portionSize);
                                            const totalCostForCalculation = calculatedQuantity * ((calculation.sellingPrice / calculation.portionsCount) || 0);
                                            const profitMargin = calculation.sellingPrice && calculation.costOfGoods
                                                ? (((calculation.sellingPrice - calculation.costOfGoods) / calculation.sellingPrice) * 100)
                                                : 0;

                                            return (
                                                <Card
                                                    key={index}
                                                    sx={{
                                                        border: isSelected ? '2px solid #059669' : '1px solid #e2e8f0',
                                                        backgroundColor: isSelected ? '#f0f9ff' : 'white',
                                                        cursor: 'pointer',
                                                        transition: 'all 0.2s ease',
                                                        '&:hover': {
                                                            boxShadow: 2,
                                                            borderColor: isSelected ? '#059669' : '#94a3b8'
                                                        }
                                                    }}
                                                    onClick={() => selectCalculation(calculation)}
                                                >
                                                    <CardContent sx={{ p: 2.5 }}>
                                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                                            <Typography variant="h6" sx={{
                                                                fontWeight: isSelected ? 600 : 500,
                                                                fontSize: '16px',
                                                                flexGrow: 1,
                                                                mr: 1
                                                            }}>
                                                                {calculation.label}
                                                            </Typography>
                                                            <IconButton
                                                                size="small"
                                                                color={isSelected ? 'primary' : 'default'}
                                                            >
                                                                {isSelected ? <CheckCircleIcon /> : <AddIcon />}
                                                            </IconButton>
                                                        </Box>

                                                        <Box sx={{ textAlign: 'center', mb: 2 }}>
                                                            <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 0.5 }}>
                                                                {((calculation.sellingPrice / calculation.portionsCount) || 0).toFixed(2)} €
                                                            </Typography>
                                                            <Typography variant="body2" color="text.secondary">
                                                                pro Portion
                                                            </Typography>
                                                        </Box>

                                                        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5, mb: 2 }}>
                                                            <Box sx={{ textAlign: 'center', p: 1.5, bgcolor: '#f8fafc', borderRadius: 1 }}>
                                                                <Typography variant="h6" sx={{ fontWeight: 600, color: '#059669' }}>
                                                                    {calculation.portionSize} {calculation.portionUnit.shortName || ''}
                                                                </Typography>
                                                                <Typography variant="caption" color="text.secondary">
                                                                    Portionsgröße
                                                                </Typography>
                                                            </Box>
                                                            <Box sx={{ textAlign: 'center', p: 1.5, bgcolor: '#f8fafc', borderRadius: 1 }}>
                                                                <Typography variant="h6" sx={{ fontWeight: 600, color: '#059669' }}>
                                                                    {calculatedQuantity.toFixed(0)}
                                                                </Typography>
                                                                <Typography variant="caption" color="text.secondary">
                                                                    Portionen
                                                                </Typography>
                                                            </Box>
                                                        </Box>

                                                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
                                                            {calculation.costOfGoods && (
                                                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                    <Typography variant="body2" color="text.secondary">
                                                                        Wareneinsatz:
                                                                    </Typography>
                                                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                                        €{calculation.costOfGoods.toFixed(2)}
                                                                    </Typography>
                                                                </Box>
                                                            )}
                                                        </Box>
                                                    </CardContent>
                                                </Card>
                                            );
                                        })}
                                    </Box>
                                ) : (
                                    <Box sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
                                        <Typography variant="body1">
                                            Keine Kalkulationen für dieses Rezept verfügbar
                                        </Typography>
                                    </Box>
                                )}
                            </>
                        )}
                    </CardContent>
                </Card>

                {/* Step 3: Add to Catering */}
                <Card sx={{
                    border: '1px solid #e2e8f0',
                    opacity: selectedRecipe && selectedCalculation ? 1 : 0.5
                }}>

                    <CardContent>
                        <Typography variant="h6" sx={{ mb: 3, fontSize: '20px' }}>
                            3. Zum Catering hinzufügen
                        </Typography>

                        {
                            !selectedRecipe || !selectedCalculation ? (
                                <Box sx={{ textAlign: 'center', py: 6, color: 'text.secondary' }}>
                                    <Typography variant="h6" sx={{ mb: 1 }}>
                                        Bitte vervollständigen Sie Ihre Auswahl
                                    </Typography>
                                    <Typography variant="body2">
                                        Wählen Sie ein Rezept und eine Preiskalkulation aus, um fortzufahren
                                    </Typography>
                                </Box>
                            ) : (
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box sx={{ flexGrow: 1, mr: 4 }}>
                                        <Typography variant="body1" sx={{ mb: 2, fontWeight: 500 }}>
                                            Vorschau der Hinzufügung:
                                        </Typography>

                                        <Box sx={{ p: 3, bgcolor: '#f8fafc', borderRadius: 2, border: '1px solid #e2e8f0' }}>
                                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#1e293b' }}>
                                                {selectedRecipe.title}
                                            </Typography>

                                            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 2 }}>
                                                <Box>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Kalkulation
                                                    </Typography>
                                                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                                        {selectedCalculation.label}
                                                    </Typography>
                                                </Box>
                                                <Box>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Verkaufspreis
                                                    </Typography>
                                                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                                        €{((selectedCalculation.sellingPrice / selectedCalculation.portionsCount) || 0).toFixed(2)} / Portion
                                                    </Typography>
                                                </Box>
                                                <Box>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Benötigte Menge
                                                    </Typography>
                                                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                                        {calculateRequiredQuantity(selectedRecipe).toFixed(0)} {selectedRecipe.baseUnit?.shortName || ''}
                                                    </Typography>
                                                </Box>
                                                <Box>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Gesamtkosten
                                                    </Typography>
                                                    <Typography variant="h6" sx={{ fontWeight: 600, color: '#059669' }}>
                                                        €{((calculateRequiredQuantity(selectedRecipe) / selectedCalculation.portionSize) * ((selectedCalculation.sellingPrice / selectedCalculation.portionsCount) || 0)).toFixed(2)}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </Box>
                                    </Box>

                                    <Box sx={{ textAlign: 'center', minWidth: '120px' }}>
                                        <IconButton
                                            size="large"
                                            onClick={addRecipeToCaltering}
                                            sx={{
                                                bgcolor: '#059669',
                                                color: 'white',
                                                width: 80,
                                                height: 80,
                                                '&:hover': {
                                                    bgcolor: '#047857',
                                                    transform: 'scale(1.05)'
                                                },
                                                transition: 'all 0.2s ease'
                                            }}
                                        >
                                            <AddIcon sx={{ fontSize: 32 }} />
                                        </IconButton>
                                        <Typography variant="body1" sx={{ mt: 2, color: '#059669', fontWeight: 600 }}>
                                            Hinzufügen
                                        </Typography>
                                    </Box>
                                </Box>
                            )}
                    </CardContent>
                </Card>
            </Box>

            {/* Selected Recipes Overview */}
            {selectedRecipes.length > 0 && (
                <Card sx={{ border: '1px solid #e2e8f0', mt: 3 }}>
                    <CardContent>
                        <Typography variant="h6" sx={{ mb: 2 }}>
                            Ausgewählte Rezepte ({selectedRecipes.length})
                        </Typography>

                        <TableContainer component={Paper} sx={{ maxHeight: 300 }}>
                            <Table stickyHeader>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Rezept</TableCell>
                                        <TableCell>Kalkulation</TableCell>
                                        <TableCell>Menge</TableCell>
                                        <TableCell>Gesamtkosten</TableCell>
                                        <TableCell>Aktionen</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {selectedRecipes.map(selection => (
                                        <TableRow key={selection.recipe.id}>
                                            <TableCell>
                                                <Box>
                                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                        {selection.recipe.title}
                                                    </Typography>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                                                        {selection.usability === 'usable' && (
                                                            <Chip
                                                                size="small"
                                                                icon={<CheckCircleIcon />}
                                                                label="Verwendbar"
                                                                color="success"
                                                                variant="outlined"
                                                            />
                                                        )}
                                                        {selection.usability === 'attention' && (
                                                            <Chip
                                                                size="small"
                                                                icon={<WarningIcon />}
                                                                label="Achtung"
                                                                color="warning"
                                                                variant="outlined"
                                                            />
                                                        )}
                                                        {selection.usability === 'unusable' && (
                                                            <Chip
                                                                size="small"
                                                                icon={<ErrorIcon />}
                                                                label="Nicht verwendbar"
                                                                color="error"
                                                                variant="outlined"
                                                            />
                                                        )}
                                                    </Box>
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2">
                                                    {selection.calculation?.label}
                                                </Typography>
                                                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                                    €{((selection.calculation?.sellingPrice / selection.calculation?.portionsCount) || 0).toFixed(2)} / Portion
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <TextField
                                                    type="number"
                                                    size="small"
                                                    value={(selection.calculatedQuantity / selection.calculation?.portionSize).toFixed(0)}
                                                    onChange={(e) => updateQuantity(selection.recipe.id, Number(e.target.value))}
                                                    inputProps={{ min: 0, step: 0.1 }}
                                                    sx={{ width: 80 }}
                                                />
                                                <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary' }}>
                                                    Empf.: {(selection.calculatedQuantity / selection.calculation?.portionSize).toFixed(0)} / Portionen
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                    {(selection.calculatedQuantity / selection.calculation?.portionSize * selection.calculation?.sellingPrice / selection.calculation?.portionsCount).toFixed(2)} €
                                                </Typography>
                                                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                                    {((selection.calculatedQuantity / selection.calculation?.portionSize * selection.calculation?.sellingPrice / selection.calculation?.portionsCount) / (selection.calculatedQuantity / selection.calculation?.portionSize)).toFixed(2)} € / Person
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => removeRecipe(selection.recipe.id)}
                                                    color="error"
                                                >
                                                    <RemoveIcon />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>

                        {/* Summary */}
                        <Box sx={{ mt: 2, p: 2, bgcolor: '#f8fafc', borderRadius: 1 }}>
                            <Typography variant="h6" sx={{ mb: 1 }}>
                                Zusammenfassung
                            </Typography>
                            <Typography variant="body2">
                                Gesamtkosten: <strong>€{totalCost.toFixed(2)}</strong>
                            </Typography>
                            <Typography variant="body2">
                                Kosten pro Person: <strong>€{(totalCost / getTotalPersons() || 0).toFixed(2)}</strong>
                            </Typography>
                            {budget && (
                                <Typography variant="body2" color={budgetExceeded ? 'error' : 'success'}>
                                    Budget: €{budget.toFixed(2)} ({budgetExceeded ? 'überschritten' : 'eingehalten'})
                                </Typography>
                            )}
                        </Box>
                    </CardContent>
                </Card>
            )}
        </Box>
    );
};