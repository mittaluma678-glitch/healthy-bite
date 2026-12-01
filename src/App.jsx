import React, { useState, useEffect } from 'react';
import Header from './components/common/Header';
import BottomNav from './components/common/BottomNav';
import HomePage from './pages/HomePage';
import MarketplacePage from './pages/MarketplacePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartCheckoutPage from './pages/CartCheckoutPage';
import OrdersPage from './pages/OrdersPage';
import SellerHubPage from './pages/SellerHubPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';
import { PRODUCTS } from './data/products';

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    return hash || 'home';
  });

  const [selectedProduct, setSelectedProduct] = useState(() => {
    return PRODUCTS.find(p => p.id === 'chilla') || PRODUCTS[0];
  });

  // Keep URL hash in sync for clean back/forward browser support and bookmarking
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        if (hash.startsWith('product/')) {
          const prodId = hash.replace('product/', '');
          const match = PRODUCTS.find(p => p.id === prodId);
          if (match) setSelectedProduct(match);
          setCurrentPath('product-details');
        } else {
          setCurrentPath(hash);
        }
      } else {
        setCurrentPath('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path) => {
    window.location.hash = path;
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    window.location.hash = `product/${product.id}`;
    setCurrentPath('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-surface font-sans text-on-surface flex flex-col selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Universal Fixed Header */}
      <Header currentPath={currentPath} navigate={navigate} />

      {/* Main Content Area */}
      <main className="flex-1 w-full pt-16">
        <p className="text-center text-[11px] font-semibold px-4 py-1.5 bg-surface-container text-on-surface-variant">
          Student demo project. Orders, ratings, prices and figures are sample data.
        </p>
        {currentPath === 'home' && (
          <HomePage navigate={navigate} onSelectProduct={handleSelectProduct} />
        )}
        {currentPath === 'marketplace' && (
          <MarketplacePage navigate={navigate} onSelectProduct={handleSelectProduct} />
        )}
        {currentPath === 'product-details' && (
          <ProductDetailPage 
            product={selectedProduct} 
            navigate={navigate} 
            onBack={() => navigate('marketplace')} 
          />
        )}
        {currentPath === 'cart' && (
          <CartCheckoutPage navigate={navigate} />
        )}
        {currentPath === 'orders' && (
          <OrdersPage navigate={navigate} />
        )}
        {currentPath === 'seller-hub' && (
          <SellerHubPage navigate={navigate} />
        )}
        {currentPath === 'about' && (
          <AboutUsPage navigate={navigate} />
        )}
        {currentPath === 'contact' && (
          <ContactPage />
        )}
        {currentPath === 'login' && (
          <LoginPage navigate={navigate} />
        )}
        {currentPath === 'signup' && (
          <SignupPage navigate={navigate} />
        )}
        {currentPath === 'profile' && (
          <ProfilePage navigate={navigate} />
        )}
      </main>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <BottomNav currentPath={currentPath} navigate={navigate} />
    </div>
  );
}
