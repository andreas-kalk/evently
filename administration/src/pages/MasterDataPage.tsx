import {
    Box,
    Tab,
    Tabs,
    Typography
} from '@mui/material';
import Grid from '@mui/material/Grid';
import React, { Fragment, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { HeaderComponent } from '../components/HeaderComponent';
import { AdditivesComponent } from '../components/masterdata/AdditivesComponent';
import { AllergensComponent } from '../components/masterdata/AllergensComponent';
import { CateringConfigComponent } from '../components/masterdata/CateringConfigComponent';
import { IngredientCategoriesComponent } from '../components/masterdata/IngredientCategoriesComponent';
import { PriceTypesComponent } from '../components/masterdata/PriceTypesComponent';
import { ProductCategoryComponent } from '../components/masterdata/ProductCategoryComponent';
import { RecipeCategoriesComponent } from '../components/masterdata/RecipeCategoriesComponent';
import { UnitsComponent } from '../components/masterdata/UnitsComponent';
import {
    Additive,
    Allergen,
    CateringConfig,
    IngredientCategory,
    PriceType,
    ProductCategory,
    RecipeCategory,
    Unit
} from '../types';

// Tab panel interface
interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function TabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`master-data-tabpanel-${index}`}
            aria-labelledby={`master-data-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box sx={{ py: 3 }}>
                    {children}
                </Box>
            )}
        </div>
    );
}

export const MasterDataPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(true);
    const [tabValue, setTabValue] = useState(0);

    // Data states
    const [units, setUnits] = useState<Unit[]>([]);
    const [priceTypes, setPriceTypes] = useState<PriceType[]>([]);
    const [allergens, setAllergens] = useState<Allergen[]>([]);
    const [additives, setAdditives] = useState<Additive[]>([]);
    const [recipeCategories, setRecipeCategories] = useState<RecipeCategory[]>([]);
    const [ingredientCategories, setIngredientCategories] = useState<IngredientCategory[]>([]);
    const [cateringConfigs, setCateringConfigs] = useState<CateringConfig[]>([]);
    const [productCategories, setProductCategories] = useState<ProductCategory[]>([]);

    // Load data on component mount
    useEffect(() => {
        loadData();
    }, []);

    // Reload data when returning from edit page
    useEffect(() => {
        if (location.pathname === '/master-data') {
            loadData();
        }
    }, [location.pathname]);

    const loadData = async () => {
        setLoading(true);

        try {
            const [unitResponse, allergensResponse, additivesResponse, recipeCategoriesResponse, ingredientCategoriesResponse, cateringConfigsResponse, productCategoryResponse] = await Promise.all([
                fetch(`http://localhost:8080/units`),
                fetch(`http://localhost:8080/allergens`),
                fetch(`http://localhost:8080/additives`),
                fetch(`http://localhost:8080/categories/recipe`),
                fetch(`http://localhost:8080/categories/ingredient`),
                fetch(`http://localhost:8080/categories/catering`),
                fetch(`http://localhost:8080/categories/product`),
            ]);

            if (!unitResponse.ok) throw new Error('Failed to fetch units');
            if (!allergensResponse.ok) throw new Error('Failed to fetch allergens');
            if (!additivesResponse.ok) throw new Error('Failed to fetch additives');
            if (!recipeCategoriesResponse.ok) throw new Error('Failed to fetch recipe categories');
            if (!ingredientCategoriesResponse.ok) throw new Error('Failed to fetch ingredient categories');
            if (!cateringConfigsResponse.ok) throw new Error('Failed to fetch catering configs');
            if (!productCategoryResponse.ok) throw new Error('Failed to fetch product categories');

            const unitsData = await unitResponse.json();
            const allergensData = await allergensResponse.json();
            const additivesData = await additivesResponse.json();
            const recipeCategoriesData = await recipeCategoriesResponse.json();
            const ingredientCategoriesData = await ingredientCategoriesResponse.json();
            const cateringConfigsData = await cateringConfigsResponse.json();
            const productCategoriesData = await productCategoryResponse.json();

            setUnits(unitsData);
            setAllergens(allergensData);
            setAdditives(additivesData);
            setRecipeCategories(recipeCategoriesData);
            setIngredientCategories(ingredientCategoriesData);
            setCateringConfigs(cateringConfigsData);
            setProductCategories(productCategoriesData);
        } catch (error) {
            console.error('Error loading master data:', error);
        } finally {
            setLoading(false);
        }
    };

    const loadCateringConfigs = async () => {
        // TODO: Replace with actual API call
        setCateringConfigs([
            { id: '1', name: 'Standard Buffet', description: 'Standardkonfiguration für Buffets', isActive: true, allergens: ['A', 'C'], additives: ['E100', 'E101'] },
            { id: '2', name: 'Premium Menu', description: 'Premium Menükonfiguration', isActive: true, allergens: ['B'], additives: ['E102'] },
            { id: '3', name: 'Vegetarisches Catering', description: 'Rein vegetarische Optionen', isActive: false, allergens: ['A'], additives: [] }
        ]);
    };

    const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue);
    };

    if (loading) {
        return (
            <Fragment>
                <HeaderComponent title="Stammdaten" subtitle='Verwalten Sie alle Stammdaten für Ihre Event-Verwaltung'
                    breadcrumbs={[
                        { label: 'Dashboard', to: '/' },
                        { label: 'Stammdaten' }
                    ]} />
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12 }}>
                        <Typography>Lädt...</Typography>
                    </Grid>
                </Grid>
            </Fragment>
        );
    }

    return (
        <Fragment>
            <HeaderComponent title="Stammdaten" subtitle='Verwalten Sie alle Stammdaten für Ihre Event-Verwaltung'
                breadcrumbs={[
                    { label: 'Dashboard', to: '/' },
                    { label: 'Stammdaten' }
                ]} />

            <Grid container spacing={3}>
                <Grid size={{ xs: 12 }}>
                    <Box sx={{ width: '100%' }}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <Tabs
                                value={tabValue}
                                onChange={handleTabChange}
                                aria-label="master data tabs"
                                variant="scrollable"
                                scrollButtons="auto"
                            >
                                <Tab label="Einheiten" />
                                <Tab label="Preistypen" />
                                <Tab label="Allergene" />
                                <Tab label="Zusatzstoffe" />
                                <Tab label="Rezeptkategorien" />
                                <Tab label="Zutatenkategorien" />
                                <Tab label="Produktkategorien" />
                                <Tab label="Catering-Konfiguration" />
                            </Tabs>
                        </Box>

                        <TabPanel value={tabValue} index={0}>
                            <UnitsComponent units={units} />
                        </TabPanel>

                        <TabPanel value={tabValue} index={1}>
                            <PriceTypesComponent priceTypes={priceTypes} />
                        </TabPanel>

                        <TabPanel value={tabValue} index={2}>
                            <AllergensComponent allergens={allergens} />
                        </TabPanel>

                        <TabPanel value={tabValue} index={3}>
                            <AdditivesComponent additives={additives} />
                        </TabPanel>

                        <TabPanel value={tabValue} index={4}>
                            <RecipeCategoriesComponent recipeCategories={recipeCategories} />
                        </TabPanel>

                        <TabPanel value={tabValue} index={5}>
                            <IngredientCategoriesComponent ingredientCategories={ingredientCategories} />
                        </TabPanel>

                        <TabPanel value={tabValue} index={6}>
                            <ProductCategoryComponent productCategories={productCategories} />
                        </TabPanel>

                        <TabPanel value={tabValue} index={7}>
                            <CateringConfigComponent cateringConfigs={cateringConfigs} />
                        </TabPanel>
                    </Box>
                </Grid>
            </Grid>
        </Fragment>
    );
};