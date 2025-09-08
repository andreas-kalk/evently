import { CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import React from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { ProductCategoriesPage } from './pages/ProductCategoriesPage';
import { ProductEditPage } from './pages/ProductEditPage';
import { ProductOverviewPage } from './pages/ProductOverviewPage';
import { theme } from './theme';

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppShell>
          <Routes>
            <Route path="/" element={<ProductCategoriesPage />} />
            <Route path="/products" element={<ProductOverviewPage />} />
            <Route path="/products/new" element={<ProductEditPage />} />
            <Route path="/products/:id" element={<ProductEditPage />} />
          </Routes>
        </AppShell>
      </Router>
    </ThemeProvider>
  );
};

export default App;
