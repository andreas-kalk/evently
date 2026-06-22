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
import { Additive } from '../../types';
import { DeleteDialog } from '../dialogs/DeleteDialog';
import { FilterActionButton } from '../filter/FilterActionButton';
import { SearchFilterComponent } from '../filter/TextFilterComponent';
import { PageableTableComponent, TableColumn } from '../PageableTableComponent';
import { StatisticCardComponent } from '../StatisticCardComponent';

interface AdditivesComponentProps {
    additives: Additive[];
}

const tableColumns: TableColumn<Additive>[] = [
    { field: 'id', headerName: 'Code', render: (value) => <Chip label={value} color="secondary" size="small" variant="outlined" /> },
    { field: 'name', headerName: 'Name' },
    { field: 'description', headerName: 'Beschreibung' }
];

export const AdditivesComponent = ({ additives }: AdditivesComponentProps) => {
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [deleteDialog, setDeleteDialog] = useState<{
        open: boolean;
        element: Additive | null;
    }>({ open: false, element: null });

    const filteredAdditives = additives.filter(additive =>
        additive.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        additive.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (additive.description && additive.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );


    const handleDeleteClick = (id: string) => {
        const additive = additives.find(a => a.id === id);
        if (additive) {
            setDeleteDialog({ open: true, element: additive });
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
        navigate('/master-data/additives');
    };

    const handleEditClick = (additive: Additive) => {
        navigate(`/master-data/additives?id=${additive.id}`);
    };

    return (
        <Fragment>
            {/* Filters and Actions */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 6, lg: 9 }}>
                    <SearchFilterComponent
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        placeholder="Zusatzstoffe suchen..."
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                    <FilterActionButton
                        onClick={handleAddClick}
                        label="Neuer Zusatzstoff"
                        startIcon={<AddIcon />}
                    />
                </Grid>
            </Grid>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <StatisticCardComponent title={additives.length} subtitle="Zusatzstoffe gesamt" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <StatisticCardComponent
                        title={filteredAdditives.length}
                        titleColor='#8b5cf6'
                        subtitle="Gefilterte Ergebnisse"
                    />
                </Grid>
            </Grid>

            {/* Additives Table */}
            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '6px' }}>
                <PageableTableComponent data={filteredAdditives} columns={tableColumns} onEdit={handleEditClick} onDelete={handleDeleteClick} />
            </Card>

            {/* Delete Dialog */}
            <DeleteDialog
                open={deleteDialog.open}
                onClose={handleDeleteCancel}
                onConfirm={handleDeleteConfirm}
                title="Zusatzstoff löschen"
                item={deleteDialog.element}
                getItemName={(additive) => additive ? `${additive.name} (${additive.id})` : 'Zusatzstoff'}
            />
        </Fragment>
    );
};