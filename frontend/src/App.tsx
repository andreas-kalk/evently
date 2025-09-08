import { CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { Cart } from './components/Cart';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { CartProvider, useCart } from './contexts/CartContext';
import './i18n'; // Initialize i18n
import { CartPage } from './pages/CartPage';
import { CateringPage } from './pages/CateringPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { ImpressumPage } from './pages/ImpressumPage';
import { LandingPage } from './pages/LandingPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { theme } from './theme';

const AppContent = () => {
  const { isCartOpen, setCartOpen } = useCart();

  return (
    <div
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}
    >
      <Header />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path='/' element={<LandingPage />} />
          <Route path='/products' element={<ProductsPage />} />
          <Route
            path='/products/eventmoebel'
            element={<ProductsPage filter='Eventmöbel' />}
          />
          <Route
            path='/products/lichttechnik'
            element={<ProductsPage filter='Lichttechnik' />}
          />
          <Route
            path='/products/tontechnik'
            element={<ProductsPage filter='Tontechnik' />}
          />
          <Route
            path='/products/gastronomie'
            element={<ProductsPage filter='Gastronomie' />}
          />
          <Route path='/catering' element={<CateringPage />} />
          <Route path='/gallery' element={<GalleryPage />} />
          <Route path='/cart' element={<CartPage />} />
          <Route path='/products/:id' element={<ProductDetailPage />} />
          <Route path='/contact' element={<ContactPage />} />
          <Route path='/impressum' element={<ImpressumPage />} />
        </Routes>
      </main>
      <Footer />
      <Cart isOpen={isCartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CartProvider>
        <Router>
          <AppContent />
        </Router>
      </CartProvider>
    </ThemeProvider>
  );
};

export default App;
