import {
    Add as AddIcon
} from '@mui/icons-material';
import {
    Card
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { Fragment, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Unit } from '../../types';
import { DeleteDialog } from '../dialogs/DeleteDialog';
import { FilterActionButton } from '../filter/FilterActionButton';
import { SearchFilterComponent } from '../filter/TextFilterComponent';
import { PageableTableComponent, TableColumn } from '../PageableTableComponent';
import { StatisticCardComponent } from '../StatisticCardComponent';

interface UnitsComponentProps {
    units: Unit[];
}

const unitColumns: TableColumn<Unit>[] = [
    { field: 'name', headerName: 'Name' },
    { field: 'shortName', headerName: 'Kurzname' }
];

export const UnitsComponent = ({ units }: UnitsComponentProps) => {
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [deleteDialog, setDeleteDialog] = useState<{
        open: boolean;
        element: Unit | null;
    }>({ open: false, element: null });

    const filteredUnits = units.filter(unit =>
        unit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        unit.shortName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAddClick = () => {
        navigate('/master-data/units');
    };

    const handleEditClick = (unit: Unit) => {
        navigate(`/master-data/units?id=${unit.id}`);
    }

    const handleDeleteClick = (id: string) => {
        const unit = units.find(u => u.id === id);
        if (unit) {
            setDeleteDialog({ open: true, element: unit });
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

    return (
        <Fragment>
            {/* Filters and Actions */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 6, lg: 9 }}>
                    <SearchFilterComponent
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        placeholder="Einheiten suchen..."
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                    <FilterActionButton
                        onClick={handleAddClick}
                        label="Neue Einheit"
                        startIcon={<AddIcon />}
                    />
                </Grid>
            </Grid>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <StatisticCardComponent title={units.length} subtitle="Einheiten gesamt" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <StatisticCardComponent title={filteredUnits.length} titleColor='#3b82f6' subtitle="Gefilterte Ergebnisse" />
                </Grid>
            </Grid>

            {/* Units Table */}
            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '6px' }}>
                <PageableTableComponent
                    data={filteredUnits}
                    columns={unitColumns}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                    emptyMessage='Keine Einheiten vorhanden'
                />
            </Card>

            {/* Delete Dialog */}
            <DeleteDialog
                open={deleteDialog.open}
                onClose={handleDeleteCancel}
                onConfirm={handleDeleteConfirm}
                title="Einheit löschen"
                item={deleteDialog.element}
                getItemName={(unit) => unit ? `${unit.name} (${unit.shortName})` : 'Einheit'}
            />
        </Fragment>
    );
};