import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle
} from "@mui/material";

export interface DeleteDialogProps<T = any> {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    item?: T;
    itemName?: string;
    getItemName?: (item: T) => string;
    loading?: boolean;
    customMessage?: string;
}

export const DeleteDialog = <T,>({
    open,
    onClose,
    onConfirm,
    title = "Eintrag löschen",
    item,
    itemName,
    getItemName,
    loading = false,
    customMessage
}: DeleteDialogProps<T>) => {

    const displayName = itemName ||
        (item && getItemName ? getItemName(item) :
            (item && typeof item === 'object' && 'name' in item ? (item as any).name :
                'diesen Eintrag'));

    const message = customMessage ||
        `Möchten Sie "${displayName}" wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.`;

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>{title}</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    {message}
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} disabled={loading}>
                    Abbrechen
                </Button>
                <Button
                    onClick={onConfirm}
                    color="error"
                    variant="contained"
                    disabled={loading}
                >
                    {loading ? 'Löscht...' : 'Löschen'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};