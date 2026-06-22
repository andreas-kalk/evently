import { CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import React from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';
import { CateringOverviewPage } from './pages/CateringOverviewPage';
import { CateringPlanPage } from './pages/CateringPlanPage';
import { EnhancedProductEditPage } from './pages/EnhancedProductEditPage';
import { EnhancedProductOverviewPage } from './pages/EnhancedProductOverviewPage';
import { IngredientsEditPage } from './pages/IngredientsEditPage';
import { IngredientsOverviewPage } from './pages/IngredientsOverviewPage';
import { MasterDataEditPage } from './pages/MasterDataEditPage';
import { MasterDataPage } from './pages/MasterDataPage';
import { RecipeEditPage } from './pages/RecipeEditPage';
import { RecipeOverviewPage } from './pages/RecipeOverviewPage';
import { theme } from './theme';

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <ProtectedRoute>
            <AppShell>
              <Routes>
                <Route path="/" element={<div><h1>Dashboard</h1></div>} />
                <Route path="/products" element={<EnhancedProductOverviewPage />} />
                <Route path="/recipes" element={<RecipeOverviewPage />} />
                <Route path="/recipes/new" element={<RecipeEditPage />} />
                <Route path="/recipes/:id" element={<RecipeEditPage />} />
                <Route path="/recipes/:id/edit" element={<RecipeEditPage />} />
                <Route path="/products/new" element={<EnhancedProductEditPage />} />
                <Route path="/products/:id" element={<EnhancedProductEditPage />} />
                <Route path="/master-data" element={<MasterDataPage />} />
                <Route path="/master-data/:entityType" element={<MasterDataEditPage />} />
                <Route path="/catering" element={<CateringOverviewPage />} />
                <Route path="/catering/plans/new" element={<CateringPlanPage />} />
                <Route path="/catering/plans/:id" element={<CateringPlanPage />} />
                <Route path="/ingredients" element={<IngredientsOverviewPage />} />
                <Route path="/ingredients/new" element={<IngredientsEditPage />} />
                <Route path="/ingredients/:id" element={<IngredientsEditPage />} />
                <Route path="/ingredients/:id/edit" element={<IngredientsEditPage />} />
              </Routes>
            </AppShell>
          </ProtectedRoute>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
