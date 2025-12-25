import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { ProductsCatalog } from './pages/ProductsCatalog';
import { ProductPage } from './pages/ProductPage';
import { Checkout } from './pages/Checkout';
import { OrderSuccess } from './pages/OrderSuccess';
import { Science } from './pages/Science';
import { About } from './pages/About';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { Contact } from './pages/Contact';
import { FAQ } from './pages/FAQ';
import { TermsAndPrivacy } from './pages/TermsAndPrivacy';
import { CartProvider } from './context/CartContext';
import { OrderProvider } from './context/OrderContext';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence } from 'framer-motion';

function AppContent() {
  const location = useLocation();
  return (
    <LanguageProvider>
      <HelmetProvider>
        <ThemeProvider>
          <Layout>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<ProductsCatalog />} />
                <Route path="/products/:id" element={<ProductPage />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-success" element={<OrderSuccess />} />
                <Route path="/science" element={<Science />} />
                <Route path="/about" element={<About />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:id" element={<BlogPost />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/terms" element={<TermsAndPrivacy />} />
              </Routes>
            </AnimatePresence>
          </Layout>
        </ThemeProvider>
      </HelmetProvider>
    </LanguageProvider>
  );
}

function App() {
  return (
    <CartProvider>
      <OrderProvider>
        <Router>
          <AppContent />
        </Router>
      </OrderProvider>
    </CartProvider>
  );
}

export default App;
