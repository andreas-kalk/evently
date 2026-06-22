import {
    Add as AddIcon
} from '@mui/icons-material';
import {
    Card,
    Chip
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { Fragment, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Allergen } from '../../types';
import { DeleteDialog } from '../dialogs/DeleteDialog';
import { FilterActionButton } from '../filter/FilterActionButton';
import { SearchFilterComponent } from '../filter/TextFilterComponent';
import { PageableTableComponent, TableColumn } from '../PageableTableComponent';
import { StatisticCardComponent } from '../StatisticCardComponent';

interface AllergensComponentProps {
    allergens: Allergen[];
}

const tableColumns: TableColumn<Allergen>[] = [
    { field: 'id', headerName: 'Code', render: (value) => <Chip label={value} color="warning" size="small" variant="outlined" /> },
    { field: 'name', headerName: 'Name' },
    { field: 'description', headerName: 'Beschreibung' }
];

export const AllergensComponent = ({ allergens }: AllergensComponentProps) => {
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [deleteDialog, setDeleteDialog] = useState<{
        open: boolean;
        element: Allergen | null;
    }>({ open: false, element: null });

    const filteredAllergens = allergens.filter(allergen =>
        allergen.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        allergen.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (allergen.description && allergen.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const handleDeleteClick = (id: string) => {
        const allergen = allergens.find(a => a.id === id);
        if (allergen) {
            setDeleteDialog({ open: true, element: allergen });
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
        navigate('/master-data/allergens');
    };

    const handleEditClick = (allergen: Allergen) => {
        navigate(`/master-data/allergens?id=${allergen.id}`);
    };


    return (
        <Fragment>
            {/* Filters and Actions */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 6, lg: 9 }}>
                    <SearchFilterComponent
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        placeholder="Allergene suchen..."
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                    <FilterActionButton
                        onClick={handleAddClick}
                        label="Neues Allergen"
                        startIcon={<AddIcon />}
                    />
                </Grid>
            </Grid>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <StatisticCardComponent title={allergens.length} subtitle="Allergene gesamt" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <StatisticCardComponent
                        title={filteredAllergens.length}
                        titleColor='#ef4444'
                        subtitle="Gefilterte Ergebnisse"
                    />
                </Grid>
            </Grid>

            {/* Allergens Table */}
            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '6px' }}>
                <PageableTableComponent data={filteredAllergens} columns={tableColumns} onEdit={handleEditClick} onDelete={handleDeleteClick} />
            </Card>

            {/* Delete Dialog */}
            <DeleteDialog
                open={deleteDialog.open}
                onClose={handleDeleteCancel}
                onConfirm={handleDeleteConfirm}
                title="Allergen löschen"
                item={deleteDialog.element}
                getItemName={(allergen) => allergen ? `${allergen.name} (${allergen.id})` : 'Allergen'}
            />
        </Fragment>
    );
};