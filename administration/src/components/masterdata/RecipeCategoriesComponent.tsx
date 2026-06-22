import {
    Add as AddIcon
} from '@mui/icons-material';
import {
    Card
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { Fragment, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RecipeCategory } from '../../types';
import { DeleteDialog } from '../dialogs/DeleteDialog';
import { FilterActionButton } from '../filter/FilterActionButton';
import { SearchFilterComponent } from '../filter/TextFilterComponent';
import { PageableTableComponent, TableColumn } from '../PageableTableComponent';
import { StatisticCardComponent } from '../StatisticCardComponent';

const tableColumns: TableColumn<RecipeCategory>[] = [
    { field: 'name', headerName: 'Name' },
    { field: 'description', headerName: 'Beschreibung' }
];

interface RecipeCategoriesComponentProps {
    recipeCategories: RecipeCategory[];
}

export const RecipeCategoriesComponent = ({ recipeCategories }: RecipeCategoriesComponentProps) => {
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [deleteDialog, setDeleteDialog] = useState<{
        open: boolean;
        element: RecipeCategory | null;
    }>({ open: false, element: null });

    const filteredCategories = recipeCategories.filter(category =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (category.description && category.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const handleDeleteClick = (id: string) => {
        const category = recipeCategories.find(c => c.id === id);
        if (category) {
            setDeleteDialog({ open: true, element: category });
        }
    };

    const handleDeleteConfirm = () => {
        if (deleteDialog.element) {
            // TODO call api to delete
            setDeleteDialog({ open: false, element: null });
        }
    };

    const handleDeleteCancel = () => {
        setDeleteDialog({ open: false, element: null });
    };

    const handleAddClick = () => {
        navigate('/master-data/recipeCategories');
    };

    const handleEditClick = (category: RecipeCategory) => {
        navigate(`/master-data/recipeCategories?id=${category.id}`);
    };


    return (
        <Fragment>
            {/* Filters and Actions */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 6, lg: 9 }}>
                    <SearchFilterComponent
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        placeholder="Rezeptkategorien suchen..."
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                    <FilterActionButton
                        onClick={handleAddClick}
                        label="Neue Kategorie"
                        startIcon={<AddIcon />}
                    />
                </Grid>
            </Grid>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <StatisticCardComponent title={recipeCategories.length} subtitle="Kategorien gesamt" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <StatisticCardComponent
                        title={filteredCategories.length}
                        titleColor='#8b5cf6'
                        subtitle="Gefilterte Ergebnisse"
                    />
                </Grid>
            </Grid>

            {/* Recipe Categories Table */}
            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '6px' }}>
                <PageableTableComponent
                    columns={tableColumns}
                    data={filteredCategories}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                />
            </Card>

            {/* Delete Dialog */}
            <DeleteDialog
                open={deleteDialog.open}
                onClose={handleDeleteCancel}
                onConfirm={handleDeleteConfirm}
                title="Rezeptkategorie löschen"
                item={deleteDialog.element}
                getItemName={(category) => category ? category.name : 'Kategorie'}
            />
        </Fragment>
    );
};