import { Card, CardContent, Typography } from '@mui/material';

export type StatisticCardComponentProps = {
    title: string | number;
    titleColor?: string;
    subtitle: string;
    subtitleColor?: string;
}

export const StatisticCardComponent = ({ title, subtitle, titleColor, subtitleColor }: StatisticCardComponentProps) => {
    return (
        <Card sx={{ border: '1px solid #e2e8f0' }}>
            <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 600, color: titleColor || '#1e293b' }}>
                    {title}
                </Typography>
                <Typography variant="body2" sx={{ color: subtitleColor || 'text.secondary' }}>
                    {subtitle}
                </Typography>
            </CardContent>
        </Card>
    )
}