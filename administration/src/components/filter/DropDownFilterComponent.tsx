import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

export type DropDownFilterComponentProps = {
    label: string;
    elements: { id: string; label: string }[];
    selectedValue: string;
    onChange: (value: string) => void;
}

export const DropDownFilterComponent = ({ label, elements, selectedValue, onChange }: DropDownFilterComponentProps) => {
    return (
        <FormControl fullWidth>
            <InputLabel>{label}</InputLabel>
            <Select
                value={selectedValue}
                label={label}
                onChange={(e) => onChange(e.target.value)}
            >
                <MenuItem value="">Alle</MenuItem>
                {elements.map((element) => (
                    <MenuItem key={element.id} value={element.id}>
                        {element.label}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    )
}