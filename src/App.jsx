import React, { useState } from 'react';
import Hero from './components/Hero.jsx';
import Menu from './components/Menu.jsx';
import About from './components/About.jsx';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import Cart from './components/order/Cart.jsx';
import AuthModal from './components/auth/AuthModal.jsx';
import OrderModal from './components/order/OrderModal.jsx';
import Payment from './components/order/Payment.jsx';
import { AuthProvider } from './components/auth/AuthContext.jsx';
import { CartProvider, useCart } from './components/order/CartContext.jsx';

const appStyle = {
  fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale'
};

const AppContent = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [currentOrderNumber, setCurrentOrderNumber] = useState('');
  const { pendingCheckout, setPendingCheckout } = useCart();

  const handleAuthSuccess = () => {
    if (pendingCheckout) {
      setPendingCheckout(false);
      setIsOrderModalOpen(true);
    }
  };

  const handlePayment = (orderNumber) => {
    setCurrentOrderNumber(orderNumber);
    setIsPaymentOpen(true);
  };

  return (
    <div style={appStyle}>
      <Navbar onCartClick={() => setIsCartOpen(true)} onAuthClick={() => setIsAuthModalOpen(true)} />
      <Hero />
      <Menu />
      <About />
      <Footer />
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        setIsAuthModalOpen={setIsAuthModalOpen}
        setIsOrderModalOpen={setIsOrderModalOpen}
      />
      {isAuthModalOpen && (
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          onSuccess={handleAuthSuccess}
        />
      )}
      {isOrderModalOpen && (
        <OrderModal
          isOpen={isOrderModalOpen}
          onClose={() => setIsOrderModalOpen(false)}
          onPayment={handlePayment}
        />
      )}
      {isPaymentOpen && (
        <Payment
          isOpen={isPaymentOpen}
          onClose={() => setIsPaymentOpen(false)}
          orderNumber={currentOrderNumber}
        />
      )}
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
