import {
    Add as AddIcon
} from '@mui/icons-material';
import {
    Card
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { Fragment, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductCategory } from '../../types';
import { DeleteDialog } from '../dialogs/DeleteDialog';
import { FilterActionButton } from '../filter/FilterActionButton';
import { SearchFilterComponent } from '../filter/TextFilterComponent';
import { PageableTableComponent, TableColumn } from '../PageableTableComponent';
import { StatisticCardComponent } from '../StatisticCardComponent';

interface ProductCategoryTableProps {
    productCategories: ProductCategory[];
}

const tableColumns: TableColumn<ProductCategory>[] = [
    { field: 'name', headerName: 'Name' },
    { field: 'description', headerName: 'Beschreibung' }
];

export const ProductCategoryComponent = ({ productCategories }: ProductCategoryTableProps) => {
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [deleteDialog, setDeleteDialog] = useState<{
        open: boolean;
        element: ProductCategory | null;
    }>({ open: false, element: null });

    const filteredCategories = productCategories.filter(category =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (category.description && category.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const handleDeleteClick = (id: string) => {
        const config = productCategories.find(u => u.id === id);
        if (config) {
            setDeleteDialog({ open: true, element: config });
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
        navigate('/master-data/productCategories');
    };

    const handleEditClick = (category: ProductCategory) => {
        navigate(`/master-data/productCategories?id=${category.id}`);
    };


    return (
        <Fragment>
            {/* Filters and Actions */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 6, lg: 9 }}>
                    <SearchFilterComponent
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        placeholder="Produktkategorie suchen..."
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
                    <StatisticCardComponent title={productCategories.length} subtitle="Kategorien gesamt" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <StatisticCardComponent
                        title={filteredCategories.length}
                        titleColor='#8b5cf6'
                        subtitle="Gefilterte Ergebnisse"
                    />
                </Grid>
            </Grid>

            {/* Catering Config Table */}
            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '6px' }}>
                <PageableTableComponent
                    data={filteredCategories}
                    columns={tableColumns}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                    emptyMessage='Keine Produktkategorien vorhanden'
                />
            </Card>

            {/* Delete Dialog */}
            <DeleteDialog
                open={deleteDialog.open}
                onClose={handleDeleteCancel}
                onConfirm={handleDeleteConfirm}
                title="Produktkategorie löschen"
                item={deleteDialog.element}
                getItemName={(category) => category ? `${category.name}` : 'Produktkategorie'}
            />
        </Fragment>
    );
};