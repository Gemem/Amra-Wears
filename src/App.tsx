import { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { WhatsAppButton } from './components/layout/WhatsAppButton';
import { Toast } from './components/common/Toast';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CustomOrderPage } from './pages/CustomOrderPage';
import { LookbookPage } from './pages/LookbookPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PRODUCTS, type Product } from './data/products';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [customOrderPrefill, setCustomOrderPrefill] = useState<string>('');
  const { dir } = useLanguage();

  // Toast state
  const [toast, setToast] = useState<{
    message: string;
    subMessage?: string;
    isVisible: boolean;
  }>({
    message: '',
    subMessage: '',
    isVisible: false,
  });

  const showToast = (message: string, subMessage?: string) => {
    setToast({ message, subMessage, isVisible: true });
  };

  // Synchronize hash in URL for smooth back/forward browser navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      if (hash.startsWith('product/')) {
        const prodId = hash.replace('product/', '');
        const found = PRODUCTS.find((p) => p.id === prodId);
        if (found) {
          setSelectedProduct(found);
          setCurrentPage('product-detail');
          return;
        }
      }
      setCurrentPage(hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: string) => {
    window.location.hash = page;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    window.location.hash = `product/${product.id}`;
    setCurrentPage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCustomOrderFromProduct = (productName?: string) => {
    setCustomOrderPrefill(productName || '');
    navigateTo('custom-orders');
  };

  return (
    <div 
      dir={dir}
      className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#111] selection:bg-[#111] selection:text-[#FDFBF7] transition-all"
    >
      {/* Editorial Navigation */}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
      />

      {/* Page Routing */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentPage === 'collection' && (
          <CollectionPage
            onSelectProduct={handleSelectProduct}
            onRequestCustom={() => navigateTo('custom-orders')}
          />
        )}

        {currentPage === 'product-detail' && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            onBack={() => navigateTo('collection')}
            onSelectProduct={handleSelectProduct}
            onNavigateToCustomOrder={handleCustomOrderFromProduct}
            onShowToast={showToast}
          />
        )}

        {currentPage === 'custom-orders' && (
          <CustomOrderPage
            initialDesign={customOrderPrefill}
            onShowToast={showToast}
            onNavigateHome={() => navigateTo('home')}
          />
        )}

        {currentPage === 'lookbook' && (
          <LookbookPage
            onNavigateToCollection={() => navigateTo('collection')}
            onNavigateToCustom={() => navigateTo('custom-orders')}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigateToCollection={() => navigateTo('collection')}
            onNavigateToCustom={() => navigateTo('custom-orders')}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onShowToast={showToast}
          />
        )}
      </main>

      {/* Global Floating WhatsApp Contact & Quick Consultation Drawer */}
      <WhatsAppButton />

      {/* Global Toast Notification */}
      <Toast
        message={toast.message}
        subMessage={toast.subMessage}
        isVisible={toast.isVisible}
        onClose={() => setToast((prev) => ({ ...prev, isVisible: false }))}
      />

      {/* Minimalist Editorial Luxury Footer */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
