import { Box, Typography } from "@mui/material";
import { Fragment } from "react/jsx-runtime";
import { BreadcrumbComponent, BreadcrumbItem } from "./BreadcrumbComponent";

export type HeaderComponentProps = {
    title: string;
    subtitle: string;
    breadcrumbs?: BreadcrumbItem[];
}

export const HeaderComponent = ({ title, subtitle, breadcrumbs }: HeaderComponentProps) => {

    return (
        <Fragment>
            <BreadcrumbComponent breadcrumbs={breadcrumbs} />
            <Box sx={{ mt: 1 }}>
                <Box sx={{ mb: 6 }}>
                    <Typography variant="h2" component="h1" sx={{
                        fontWeight: 600,
                        color: '#1e293b',
                        mb: 1,
                        letterSpacing: '-0.025em'
                    }}>
                        {title}
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#64748b', fontSize: '16px' }}>
                        {subtitle}
                    </Typography>
                </Box>
            </Box>
        </Fragment>
    );
}