import {
    Add as AddIcon
} from '@mui/icons-material';
import {
    Box,
    Card,
    Chip,
    Typography
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { Fragment, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CateringConfig } from '../../types';
import { DeleteDialog } from '../dialogs/DeleteDialog';
import { FilterActionButton } from '../filter/FilterActionButton';
import { SearchFilterComponent } from '../filter/TextFilterComponent';
import { PageableTableComponent, TableColumn } from '../PageableTableComponent';
import { StatisticCardComponent } from '../StatisticCardComponent';

interface CateringConfigTableProps {
    cateringConfigs: CateringConfig[];
}

const renderAllergens = (allergens: string[]) => {
    return (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {allergens && allergens.length > 0 ? (
                allergens.slice(0, 3).map((allergen: string, index: number) => (
                    <Chip
                        key={index}
                        label={allergen}
                        size="small"
                        variant="outlined"
                        color="warning"
                    />
                ))
            ) : (
                <Typography variant="body2" color="textSecondary">-</Typography>
            )}
            {allergens && allergens.length > 3 && (
                <Chip
                    label={`+${allergens.length - 3}`}
                    size="small"
                    variant="outlined"
                />
            )}
        </Box>
    );
}

const renderAdditives = (additives: string[]) => {

    return (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {additives && additives.length > 0 ? (
                additives.slice(0, 3).map((additive: string, index: number) => (
                    <Chip
                        key={index}
                        label={additive}
                        size="small"
                        variant="outlined"
                        color="info"
                    />
                ))
            ) : (
                <Typography variant="body2" color="textSecondary">-</Typography>
            )}
            {additives && additives.length > 3 && (
                <Chip
                    label={`+${additives.length - 3}`}
                    size="small"
                    variant="outlined"
                />
            )}
        </Box>
    )
}

const tableColumns: TableColumn<CateringConfig>[] = [
    { field: 'name', headerName: 'Name' },
    { field: 'description', headerName: 'Beschreibung' },
    { field: 'isActive', headerName: 'Status' },
    { field: 'allergens', headerName: 'Allergene', render: renderAllergens },
    { field: 'additives', headerName: 'Zusatzstoffe', render: renderAdditives }
];

export const CateringConfigComponent = ({ cateringConfigs }: CateringConfigTableProps) => {
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [deleteDialog, setDeleteDialog] = useState<{
        open: boolean;
        element: CateringConfig | null;
    }>({ open: false, element: null });

    const filteredConfigs = cateringConfigs.filter(config =>
        config.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (config.description && config.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (config.allergens && config.allergens.some((a: string) => a.toLowerCase().includes(searchTerm.toLowerCase()))) ||
        (config.additives && config.additives.some((a: string) => a.toLowerCase().includes(searchTerm.toLowerCase())))
    );

    const handleDeleteClick = (id: string) => {
        const config = cateringConfigs.find(u => u.id === id);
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
        navigate('/master-data/cateringConfigs');
    };

    const handleEditClick = (config: CateringConfig) => {
        navigate(`/master-data/cateringConfigs?id=${config.id}`);
    };


    return (
        <Fragment>
            {/* Filters and Actions */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 6, lg: 9 }}>
                    <SearchFilterComponent
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        placeholder="Catering-Konfigurationen suchen..."
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                    <FilterActionButton
                        onClick={handleAddClick}
                        label="Neue Konfiguration"
                        startIcon={<AddIcon />}
                    />
                </Grid>
            </Grid>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatisticCardComponent title={cateringConfigs.length} subtitle="Konfigurationen gesamt" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatisticCardComponent
                        title={cateringConfigs.filter(c => c.isActive).length}
                        titleColor='#10b981'
                        subtitle="Aktive Configs"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatisticCardComponent
                        title={cateringConfigs.filter(c => c.allergens && c.allergens.length > 0).length}
                        titleColor='#f59e0b'
                        subtitle="Mit Allergenen"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatisticCardComponent
                        title={filteredConfigs.length}
                        titleColor='#8b5cf6'
                        subtitle="Gefilterte Ergebnisse"
                    />
                </Grid>
            </Grid>

            {/* Catering Config Table */}
            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '6px' }}>
                <PageableTableComponent
                    data={filteredConfigs}
                    columns={tableColumns}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                    emptyMessage='Keine Catering-Konfigurationen vorhanden'
                />
            </Card>

            {/* Delete Dialog */}
            <DeleteDialog
                open={deleteDialog.open}
                onClose={handleDeleteCancel}
                onConfirm={handleDeleteConfirm}
                title="Catering-Konfiguration löschen"
                item={deleteDialog.element}
                getItemName={(config) => config ? `${config.name}` : 'Catering-Konfiguration'}
            />
        </Fragment>
    );
};