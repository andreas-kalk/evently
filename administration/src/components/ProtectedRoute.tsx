import { Box, CircularProgress, Typography } from '@mui/material';
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LoginPage } from '../pages/LoginPage';

interface ProtectedRouteProps {
    children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    const { isAuthenticated, isLoading } = useAuth();

    // Show loading spinner while checking authentication
    if (isLoading) {
        return (
            <Box
                sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: '#f8fafc'
                }}
            >
                <CircularProgress size={60} sx={{ color: '#3b82f6', mb: 2 }} />
                <Typography
                    variant="h6"
                    sx={{
                        color: '#64748b',
                        fontWeight: 500
                    }}
                >
                    Anmeldung wird überprüft...
                </Typography>
            </Box>
        );
    }

    // If not authenticated, show login page
    if (!isAuthenticated) {
        return <LoginPage />;
    }

    // If authenticated, render the protected content
    return <>{children}</>;
};
