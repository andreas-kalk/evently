import { Breadcrumbs, Link, Typography } from "@mui/material";
import { Link as RouterLink } from 'react-router-dom';

export type BreadcrumbItem = {
    label: string;
    to?: string;
}

export const BreadcrumbComponent = ({ breadcrumbs }: { breadcrumbs?: BreadcrumbItem[] }) => {

    const BreadcrumbLink = ({ link, label }: { link: string, label: string }) => {
        return <Link component={RouterLink} color="inherit" to={link} underline="hover" sx={{
            color: '#64748b',
            fontSize: '14px',
            '&:hover': { color: '#334155' }
        }}>
            {label}
        </Link>;
    }

    const BreadcrumbsSeparator = () => (
        <Typography sx={{ color: '#cbd5e1' }}>/</Typography>
    );

    const BreadcrumbText = ({ label }: { label: string }) => {
        return <Typography sx={{ color: '#334155', fontSize: '14px', fontWeight: 500 }}>
            {label}
        </Typography>;
    }

    return (
        <Breadcrumbs separator={<BreadcrumbsSeparator />} sx={{ '& .MuiBreadcrumbs-separator': { color: '#cbd5e1' } }}>
            {breadcrumbs && breadcrumbs.map((breadcrumb) => (
                breadcrumb.to ? (
                    <BreadcrumbLink key={breadcrumb.label} link={breadcrumb.to} label={breadcrumb.label} />
                ) : (
                    <BreadcrumbText label={breadcrumb.label} />
                )
            ))}
        </Breadcrumbs>
    )
}