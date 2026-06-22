import {
    Add as AddIcon
} from '@mui/icons-material';
import {
    Card
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { Fragment, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PriceType } from '../../types';
import { DeleteDialog } from '../dialogs/DeleteDialog';
import { FilterActionButton } from '../filter/FilterActionButton';
import { SearchFilterComponent } from '../filter/TextFilterComponent';
import { PageableTableComponent, TableColumn } from '../PageableTableComponent';
import { StatisticCardComponent } from '../StatisticCardComponent';

interface PriceTypesTableProps {
    priceTypes: PriceType[];
}

const tableColumns: TableColumn<PriceType>[] = [
    { field: 'name', headerName: 'Name' },
    { field: 'label', headerName: 'Label' }
];

export const PriceTypesComponent = ({ priceTypes }: PriceTypesTableProps) => {
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [deleteDialog, setDeleteDialog] = useState<{
        open: boolean;
        element: PriceType | null;
    }>({ open: false, element: null });

    const filteredPriceTypes = priceTypes.filter(priceType =>
        priceType.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        priceType.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDeleteClick = (id: string) => {
        const unit = priceTypes.find(u => u.id === id);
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

    const handleAddClick = () => {
        navigate('/master-data/priceTypes');
    };

    const handleEditClick = (priceType: PriceType) => {
        navigate(`/master-data/priceTypes?id=${priceType.id}`);
    };

    return (
        <Fragment>
            {/* Filters and Actions */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 6, lg: 9 }}>
                    <SearchFilterComponent
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        placeholder="Preistypen suchen..."
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                    <FilterActionButton
                        onClick={handleAddClick}
                        label="Neuer Preistyp"
                        startIcon={<AddIcon />}
                    />
                </Grid>
            </Grid>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <StatisticCardComponent title={priceTypes.length} subtitle="Preistypen gesamt" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <StatisticCardComponent
                        title={priceTypes.filter(p => p.name.length > 5).length}
                        titleColor='#f59e0b'
                        subtitle="Lange Namen"
                    />
                </Grid>
            </Grid>

            {/* Price Types Table */}
            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: '6px' }}>
                <PageableTableComponent columns={tableColumns} data={filteredPriceTypes} onEdit={handleEditClick} emptyMessage='Keine Preistypen vorhanden' />
            </Card>

            {/* Delete Dialog */}
            <DeleteDialog
                open={deleteDialog.open}
                onClose={handleDeleteCancel}
                onConfirm={handleDeleteConfirm}
                title="Preistyp löschen"
                item={deleteDialog.element}
                getItemName={(priceType) => priceType ? `${priceType.name} (${priceType.label})` : 'Preistyp'}
            />
        </Fragment>
    );
};