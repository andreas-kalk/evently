import { Link, useTheme } from "@mui/material";
import { Link as RouterLink } from 'react-router-dom';

export interface LinkComponentProps {
    component?: React.ElementType;
    key: string;
    to: string;
    label: string;
    color?: string;
    hover?: string;
}

export interface FooterLinkProps {
    key: string;
    to: string;
    label: string;
}

/**
 * FooterLink component for displaying a link in the footer.
 * @param props - Props containing the link information.
 * @returns JSX.Element
 */
export const FooterLink = (props: FooterLinkProps) => {

    const theme = useTheme();

    return (
        <LinkComponent
            component={RouterLink}
            key={props.key}
            to={props.to}
            label={props.label}
            color="#eeeeeeff"
            hover={theme.palette.primary.main}
        />
    )
}

/**
 * LinkComponent for displaying a link.
 * @param props - Props containing the link information.
 * @returns JSX.Element
 */
const LinkComponent = (props: LinkComponentProps) => {

    const theme = useTheme();

    return (
        <Link
            component={props.component ?? "a"}
            key={props.key}
            to={props.to}
            sx={{
                color: props.color ?? theme.palette.primary.main,
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                '&:hover': { color: props.hover ?? theme.palette.primary.main }
            }}
        >
            {props.label}
        </Link>
    );
};
