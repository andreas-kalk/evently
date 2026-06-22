import { Button } from '@mui/material';

export type FilterActionButtonProps = {
    label: string,
    startIcon: React.ReactNode,
    onClick: () => void
}

export const FilterActionButton = ({ label, startIcon, onClick }: FilterActionButtonProps) => {
    return (
        <Button
            variant="contained"
            startIcon={startIcon}
            onClick={onClick}
            sx={{
                bgcolor: '#3b82f6',
                '&:hover': { bgcolor: '#2563eb' },
                height: '56px',
                width: '100%'
            }}
        >
            {label}
        </Button>
    )
}