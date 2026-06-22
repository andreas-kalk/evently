import {
    Search as SearchIcon
} from '@mui/icons-material';
import { InputAdornment, TextField } from "@mui/material";

export type SearchFilterComponentProps = {
    placeholder?: string;
    searchTerm: string;
    setSearchTerm: (term: string) => void;
}

export const SearchFilterComponent = ({ searchTerm, setSearchTerm, placeholder }: SearchFilterComponentProps) => {
    return (
        <TextField
            fullWidth
            placeholder={placeholder || "Suchen..."}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            slotProps={{
                input: {
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchIcon sx={{ color: '#64748b' }} />
                        </InputAdornment>
                    )
                }
            }}
        />
    )
}