import { Box, Card, CardContent, Typography, useTheme } from "@mui/material";
import React from 'react';

interface FeatureCardProps {
    title: string;
    description: string;
    icon?: {
        element: React.ReactNode;
        color?: string;
    };
}

/**
 * FeatureCard component displays a feature with an icon, title, and description.
 * @param param0 - The props for the component.
 * @returns The rendered FeatureCard component.
 */
const FeatureCard = ({ title, description, icon }: FeatureCardProps) => {
    const theme = useTheme();

    const iconStyles = {
        fontSize: 48,
        color: icon?.color || theme.palette.primary.main,
        svg: {
            fontSize: 'inherit',
            color: 'inherit'
        }
    };

    return (
        <Card sx={{ textAlign: 'center', p: 2 }}>
            <CardContent sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <Box sx={iconStyles}>
                    {icon?.element}
                </Box>
                <Typography
                    variant="h6"
                    component="h4"
                    sx={{
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        mb: 1,
                    }}
                >
                    {title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {description}
                </Typography>
            </CardContent>
        </Card>
    )
}

export default FeatureCard;