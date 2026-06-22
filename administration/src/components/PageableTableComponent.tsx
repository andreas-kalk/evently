import {
    Delete as DeleteIcon,
    Edit as EditIcon
} from '@mui/icons-material';
import {
    Box,
    IconButton,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    Tooltip,
    Typography
} from "@mui/material";
import { useState } from 'react';
import { Fragment } from "react/jsx-runtime";

export type TableColumn<T> = {
    field: keyof T;
    headerName: string;
    width?: number;
    render?: (value: any, row: T) => React.ReactNode;
    align?: 'left' | 'center' | 'right';
};

export type PageableTableProps<T extends { id: string }> = {
    data: T[];
    columns: TableColumn<T>[];
    title?: string;
    subtitle?: string;
    onEdit?: (item: T) => void;
    onDelete?: (id: string) => void;
    emptyMessage?: string;
    pageSize?: number;
};

export const PageableTableComponent = <T extends { id: string }>({
    data,
    columns,
    title,
    subtitle,
    onEdit,
    onDelete,
    emptyMessage = "Keine Daten vorhanden",
    pageSize = 25
}: PageableTableProps<T>) => {

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(pageSize);

    const paginatedData = data.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );

    return (
        <Fragment>
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow sx={{ bgcolor: '#f8fafc' }}>
                            {columns.map((column, index) => (
                                <TableCell
                                    key={index}
                                    sx={{ fontWeight: 600, width: column.width }}
                                    align={column.align || 'left'}
                                >
                                    {column.headerName}
                                </TableCell>
                            ))}
                            {(onEdit || onDelete) && (
                                <TableCell sx={{ fontWeight: 600 }} align="center">
                                    Aktionen
                                </TableCell>
                            )}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((item) => (
                            <TableRow key={item.id} hover>
                                {columns.map((column, index) => (
                                    <TableCell key={index} align={column.align || 'left'}>
                                        {column.render
                                            ? column.render(item[column.field], item)
                                            : String(item[column.field] || '-')
                                        }
                                    </TableCell>
                                ))}
                                {(onEdit || onDelete) && (
                                    <TableCell align="center">
                                        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                                            {onEdit && (
                                                <Tooltip title="Bearbeiten">
                                                    <IconButton size="small" onClick={() => onEdit(item)}>
                                                        <EditIcon />
                                                    </IconButton>
                                                </Tooltip>
                                            )}
                                            {onDelete && (
                                                <Tooltip title="Löschen">
                                                    <IconButton size="small" onClick={() => onDelete(item.id)} color="error">
                                                        <DeleteIcon />
                                                    </IconButton>
                                                </Tooltip>
                                            )}
                                        </Box>
                                    </TableCell>
                                )}
                            </TableRow>
                        ))}
                        {paginatedData.length === 0 && (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length + ((onEdit || onDelete) ? 1 : 0)}
                                    align="center"
                                    sx={{ py: 4 }}
                                >
                                    <Typography color="textSecondary">
                                        {emptyMessage}
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <TablePagination
                component="div"
                count={data.length}
                page={page}
                onPageChange={(_, newPage) => setPage(newPage)}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(e) => {
                    setRowsPerPage(parseInt(e.target.value, 10));
                    setPage(0);
                }}
                rowsPerPageOptions={[10, 25, 50, 100]}
                labelRowsPerPage="Zeilen pro Seite:"
                labelDisplayedRows={({ from, to, count }) => `${from}-${to} von ${count}`}
            />
        </Fragment>
    );
};